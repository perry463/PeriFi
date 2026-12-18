import pool from "../config/db.js";
import { randomInt, createHmac, timingSafeEqual } from "node:crypto";

const CODE_EXPIRY_MINUTES = 10;
const RESEND_COOLDOWN_SECONDS = 60;
const MAX_ATTEMPTS = 5;

// Hash verification codes before storing them.
function hashVerificationCode(code) {
  const secret = process.env.VERIFICATION_SECRET;

  if (!secret) {
    throw new Error("VERIFICATION_SECRET is missing from your .env file.");
  }

  return createHmac("sha256", secret)
    .update(`password-change:${code}`)
    .digest("hex");
}

// Create and store a password-change verification code.
export async function createPasswordChangeCode(userId, pendingPasswordHash) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `SELECT id, email, full_name, email_verified
       FROM users
       WHERE id = $1
       FOR UPDATE`,
      [userId]
    );

    const user = userResult.rows[0];

    if (!user) {
      throw new Error("User not found.");
    }

    if (!user.email_verified) {
      throw new Error("A verified email address is required.");
    }

    const existingResult = await client.query(
      `SELECT last_sent_at
       FROM password_change_codes
       WHERE user_id = $1
       FOR UPDATE`,
      [userId]
    );

    if (existingResult.rows.length > 0) {
      const lastSentAt = new Date(existingResult.rows[0].last_sent_at);
      const elapsedSeconds = (Date.now() - lastSentAt.getTime()) / 1000;

      if (elapsedSeconds < RESEND_COOLDOWN_SECONDS) {
        throw new Error("Please wait before requesting another code.");
      }
    }

    const code = String(randomInt(100000, 1000000));
    const codeHash = hashVerificationCode(code);

    await client.query(
      `INSERT INTO password_change_codes (
         user_id,
         code_hash,
         pending_password_hash,
         attempts,
         expires_at,
         last_sent_at
       )
       VALUES (
         $1,
         $2,
         $3,
         0,
         CURRENT_TIMESTAMP + INTERVAL '10 minutes',
         CURRENT_TIMESTAMP
       )
       ON CONFLICT (user_id)
       DO UPDATE SET
         code_hash = EXCLUDED.code_hash,
         pending_password_hash = EXCLUDED.pending_password_hash,
         attempts = 0,
         expires_at = EXCLUDED.expires_at,
         last_sent_at = CURRENT_TIMESTAMP`,
      [userId, codeHash, pendingPasswordHash]
    );

    await client.query("COMMIT");

    return {
      code,
      email: user.email,
      fullName: user.full_name
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
}

// Verify the code and save the pending password hash.
export async function completePasswordChange(userId, submittedCode) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT
         code_hash,
         pending_password_hash,
         attempts,
         expires_at
       FROM password_change_codes
       WHERE user_id = $1
       FOR UPDATE`,
      [userId]
    );

    const request = result.rows[0];

    if (!request) {
      await client.query("COMMIT");
      return { success: false, reason: "missing" };
    }

    if (new Date(request.expires_at).getTime() <= Date.now()) {
      await client.query(
        `DELETE FROM password_change_codes WHERE user_id = $1`,
        [userId]
      );

      await client.query("COMMIT");
      return { success: false, reason: "expired" };
    }

    if (Number(request.attempts) >= MAX_ATTEMPTS) {
      await client.query(
        `DELETE FROM password_change_codes WHERE user_id = $1`,
        [userId]
      );

      await client.query("COMMIT");
      return { success: false, reason: "locked" };
    }

    const submittedHash = Buffer.from(
      hashVerificationCode(submittedCode),
      "hex"
    );

    const storedHash = Buffer.from(request.code_hash, "hex");

    const isValid =
      submittedHash.length === storedHash.length &&
      timingSafeEqual(submittedHash, storedHash);

    if (!isValid) {
      const attempts = Number(request.attempts) + 1;

      if (attempts >= MAX_ATTEMPTS) {
        await client.query(
          `DELETE FROM password_change_codes WHERE user_id = $1`,
          [userId]
        );
      } else {
        await client.query(
          `UPDATE password_change_codes
           SET attempts = $1
           WHERE user_id = $2`,
          [attempts, userId]
        );
      }

      await client.query("COMMIT");

      return {
        success: false,
        reason: attempts >= MAX_ATTEMPTS ? "locked" : "invalid",
        attemptsRemaining: Math.max(0, MAX_ATTEMPTS - attempts)
      };
    }

    await client.query(
      `UPDATE users
       SET password_hash = $1
       WHERE id = $2`,
      [request.pending_password_hash, userId]
    );

    await client.query(
      `DELETE FROM password_change_codes
       WHERE user_id = $1`,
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

// Remove a pending password-change request.
export async function deletePasswordChangeCode(userId) {
  await pool.query(
    `DELETE FROM password_change_codes
     WHERE user_id = $1`,
    [userId]
  );
}