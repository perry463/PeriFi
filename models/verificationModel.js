
import pool from "../config/db.js";
import { randomInt, createHmac, timingSafeEqual } from "crypto";

const CODE_EXPIRY_MINUTES = 10;
const MAX_ATTEMPTS = 5;

const verificationSecret = process.env.VERIFICATION_SECRET;

if (!verificationSecret) {
  throw new Error("VERIFICATION_SECRET is missing from .env");
}

// Securely hash a verification code using a private server secret.
function hashCode(code) {
  return createHmac("sha256", verificationSecret)
    .update(code)
    .digest("hex");
}

// Generate and save a new verification code.
export async function createVerificationCode(userId) {

  const userResult = await pool.query(
    "SELECT email_verified FROM users WHERE id = $1",
    [userId]
  );

  if (!userResult.rows[0] || userResult.rows[0].email_verified) {
    throw new Error("This account does not need email verification.");
  }

  const code = randomInt(100000, 1000000).toString();
  const codeHash = hashCode(code);

  await pool.query(
    `INSERT INTO email_verifications
      (user_id, code_hash, expires_at, attempts)
     VALUES (
       $1,
       $2,
       CURRENT_TIMESTAMP + ($3 * INTERVAL '1 minute'),
       0
     )
     ON CONFLICT (user_id)
     DO UPDATE SET
       code_hash = EXCLUDED.code_hash,
       expires_at = EXCLUDED.expires_at,
       attempts = 0,
       created_at = CURRENT_TIMESTAMP`,
    [userId, codeHash, CODE_EXPIRY_MINUTES]
  );

  return code;
}

// Verify a submitted code.
export async function verifyEmailCode(userId, submittedCode) {
  if (typeof submittedCode !== "string" || !/^\d{6}$/.test(submittedCode)) {
    return {
      success: false,
      message: "Invalid verification code."
    };
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const userResult = await client.query(
  "SELECT email_verified FROM users WHERE id = $1 FOR UPDATE",
  [userId]
);

if (!userResult.rows[0] || userResult.rows[0].email_verified) {
  await client.query("COMMIT");

  return {
    success: false,
    message: "This account is already verified or does not exist."
  };
}

    const result = await client.query(
      `SELECT code_hash, expires_at, attempts
       FROM email_verifications
       WHERE user_id = $1
       FOR UPDATE`,
      [userId]
    );

    const verification = result.rows[0];

    if (!verification) {
      await client.query("COMMIT");

      return {
        success: false,
        message: "No active verification code found."
      };
    }

    // Check code expiry.
    if (new Date(verification.expires_at) <= new Date()) {
      await client.query(
        "DELETE FROM email_verifications WHERE user_id = $1",
        [userId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        message: "Your verification code has expired."
      };
    }

    // Check maximum attempts.
    if (verification.attempts >= MAX_ATTEMPTS) {
      await client.query(
        "DELETE FROM email_verifications WHERE user_id = $1",
        [userId]
      );

      await client.query("COMMIT");

      return {
        success: false,
        message: "Too many attempts. Please request a new code."
      };
    }

    // Compare hashes safely.
    const submittedHash = Buffer.from(hashCode(submittedCode), "hex");
    const storedHash = Buffer.from(verification.code_hash.trim(), "hex");

    const codeMatches = timingSafeEqual(submittedHash, storedHash);

    if (!codeMatches) {
      const newAttempts = verification.attempts + 1;

      if (newAttempts >= MAX_ATTEMPTS) {
        await client.query(
          "DELETE FROM email_verifications WHERE user_id = $1",
          [userId]
        );

        await client.query("COMMIT");

        return {
          success: false,
          message: "Too many attempts. Please request a new code."
        };
      }

      await client.query(
        `UPDATE email_verifications
         SET attempts = $2
         WHERE user_id = $1`,
        [userId, newAttempts]
      );

      await client.query("COMMIT");

      return {
        success: false,
        message: "Incorrect verification code."
      };
    }

    // Mark the email as verified.
    await client.query(
      `UPDATE users
       SET email_verified = TRUE
       WHERE id = $1`,
      [userId]
    );

    // Delete the used verification code.
    await client.query(
      "DELETE FROM email_verifications WHERE user_id = $1",
      [userId]
    );

    await client.query("COMMIT");

    return { success: true };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}
export async function getVerificationCooldown(userId) {
  const result = await pool.query(
    `SELECT GREATEST(
      0,
      CEIL(EXTRACT(EPOCH FROM (
        created_at + INTERVAL '60 seconds' - CURRENT_TIMESTAMP
      )))::INTEGER
    ) AS seconds_remaining
    FROM email_verifications
    WHERE user_id = $1`,
    [userId]
  );

  return result.rows[0]?.seconds_remaining ?? 0;
}
export async function deleteVerificationCode(userId) {
  await pool.query(
    "DELETE FROM email_verifications WHERE user_id = $1",
    [userId]
  );
}