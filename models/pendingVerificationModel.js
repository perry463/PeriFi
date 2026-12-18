
import pool from "../config/db.js";
import { randomInt, createHmac, timingSafeEqual } from "crypto";
import { createUser } from "./userModel.js";

const CODE_EXPIRY_MINUTES = 10;
const RESEND_COOLDOWN_SECONDS = 60;
const MAX_ATTEMPTS = 5;

const verificationSecret = process.env.VERIFICATION_SECRET;

if (!verificationSecret) {
  throw new Error("VERIFICATION_SECRET is missing from .env");
}

function hashCode(code) {
  return createHmac("sha256", verificationSecret)
    .update(code)
    .digest("hex");
}

// Create or replace a verification code for a pending registration.
export async function createPendingVerificationCode(registrationId) {
  const registrationResult = await pool.query(
    `SELECT id
     FROM pending_registrations
     WHERE id = $1
       AND expires_at > CURRENT_TIMESTAMP`,
    [registrationId]
  );

  if (!registrationResult.rows[0]) {
    throw new Error("This pending registration has expired or does not exist.");
  }

  const code = randomInt(100000, 1000000).toString();
  const codeHash = hashCode(code);

  await pool.query(
    `INSERT INTO pending_email_verifications
      (registration_id, code_hash, expires_at, attempts)
     VALUES (
       $1,
       $2,
       CURRENT_TIMESTAMP + ($3 * INTERVAL '1 minute'),
       0
     )
     ON CONFLICT (registration_id)
     DO UPDATE SET
       code_hash = EXCLUDED.code_hash,
       expires_at = EXCLUDED.expires_at,
       attempts = 0,
       created_at = CURRENT_TIMESTAMP`,
    [registrationId, codeHash, CODE_EXPIRY_MINUTES]
  );

  return code;
}

// Check how long before another code can be requested.
export async function getPendingVerificationCooldown(registrationId) {
  const result = await pool.query(
    `SELECT GREATEST(
      0,
      CEIL(EXTRACT(EPOCH FROM (
        created_at + ($2 * INTERVAL '1 second') - CURRENT_TIMESTAMP
      )))::INTEGER
    ) AS seconds_remaining
    FROM pending_email_verifications
    WHERE registration_id = $1`,
    [registrationId, RESEND_COOLDOWN_SECONDS]
  );

  return result.rows[0]?.seconds_remaining ?? 0;
}

// Verify the code and create the real user and wallets in one transaction.
export async function verifyPendingEmailCode(registrationId, submittedCode) {
  if (typeof submittedCode !== "string" || !/^\d{6}$/.test(submittedCode)) {
    return { success: false, message: "Invalid verification code." };
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const registrationResult = await client.query(
      `SELECT id, full_name, email, password_hash
       FROM pending_registrations
       WHERE id = $1
         AND expires_at > CURRENT_TIMESTAMP
       FOR UPDATE`,
      [registrationId]
    );

    const registration = registrationResult.rows[0];

    if (!registration) {
      await client.query("COMMIT");

      return {
        success: false,
        message: "Your registration has expired. Please register again."
      };
    }

    const verificationResult = await client.query(
      `SELECT code_hash, expires_at, attempts
       FROM pending_email_verifications
       WHERE registration_id = $1
       FOR UPDATE`,
      [registrationId]
    );

    const verification = verificationResult.rows[0];

    if (!verification) {
      await client.query("COMMIT");

      return {
        success: false,
        message: "No active verification code found. Please request a new one."
      };
    }

    if (new Date(verification.expires_at) <= new Date()) {
      await client.query(
        "DELETE FROM pending_email_verifications WHERE registration_id = $1",
        [registrationId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        message: "Your verification code has expired. Please request a new one."
      };
    }

    if (verification.attempts >= MAX_ATTEMPTS) {
      await client.query(
        "DELETE FROM pending_email_verifications WHERE registration_id = $1",
        [registrationId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        message: "Too many attempts. Please request a new code."
      };
    }

    const submittedHash = Buffer.from(hashCode(submittedCode), "hex");
    const storedHash = Buffer.from(verification.code_hash.trim(), "hex");

    const codeMatches = timingSafeEqual(submittedHash, storedHash);

    if (!codeMatches) {
      const newAttempts = verification.attempts + 1;

      if (newAttempts >= MAX_ATTEMPTS) {
        await client.query(
          "DELETE FROM pending_email_verifications WHERE registration_id = $1",
          [registrationId]
        );

        await client.query("COMMIT");

        return {
          success: false,
          message: "Too many attempts. Please request a new code."
        };
      }

      await client.query(
        `UPDATE pending_email_verifications
         SET attempts = $2
         WHERE registration_id = $1`,
        [registrationId, newAttempts]
      );

      await client.query("COMMIT");

      return {
        success: false,
        message: "Incorrect verification code."
      };
    }

    // Prevent creating an account if this email is already registered.
    const existingUser = await client.query(
      "SELECT id FROM users WHERE email = $1",
      [registration.email]
    );

    if (existingUser.rows.length > 0) {
      await client.query("ROLLBACK");

      return {
        success: false,
        message: "An account with this email already exists. Please log in."
      };
    }

    // Create the actual user and wallets using this transaction.
    const user = await createUser(
      registration.full_name,
      registration.email,
      registration.password_hash,
      client
    );

    // Deleting the registration also deletes its verification code.
    await client.query(
      "DELETE FROM pending_registrations WHERE id = $1",
      [registrationId]
    );

    await client.query("COMMIT");

    return {
      success: true,
      user
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Remove an active verification code.
export async function deletePendingVerificationCode(registrationId) {
  await pool.query(
    `DELETE FROM pending_email_verifications
     WHERE registration_id = $1`,
    [registrationId]
  );
}
