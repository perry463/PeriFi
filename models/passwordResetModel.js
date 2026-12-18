
import pool from "../config/db.js";
import { randomInt, createHmac, timingSafeEqual } from "crypto";

const CODE_EXPIRY_MINUTES = 10;
const MAX_ATTEMPTS = 5;

const resetSecret = process.env.VERIFICATION_SECRET;

if (!resetSecret) {
  throw new Error("VERIFICATION_SECRET is missing from environment variables.");
}

// Hash reset codes before storing them.
function hashCode(code) {
  return createHmac("sha256", resetSecret)
    .update(`password-reset:${code}`)
    .digest("hex");
}

// Create a new password-reset code.
export async function createPasswordResetCode(userId) {
  const code = randomInt(100000, 1000000).toString();
  const codeHash = hashCode(code);

  await pool.query(
    `INSERT INTO password_resets
      (user_id, code_hash, expires_at, attempts, created_at)
     VALUES (
       $1,
       $2,
       CURRENT_TIMESTAMP + ($3 * INTERVAL '1 minute'),
       0,
       CURRENT_TIMESTAMP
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

// Check how long before another code can be requested.
export async function getPasswordResetCooldown(userId) {
  const result = await pool.query(
    `SELECT GREATEST(
       0,
       60 - EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - created_at))
     ) AS seconds
     FROM password_resets
     WHERE user_id = $1`,
    [userId]
  );

  return result.rows.length
    ? Math.ceil(Number(result.rows[0].seconds))
    : 0;
}

// Verify the code, update the password, and delete the reset record.
export async function completePasswordReset(userId, submittedCode, passwordHash) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT code_hash, expires_at, attempts
       FROM password_resets
       WHERE user_id = $1
       FOR UPDATE`,
      [userId]
    );

    if (!result.rows.length) {
      await client.query("ROLLBACK");
      return "invalid";
    }

    const reset = result.rows[0];

    if (reset.attempts >= MAX_ATTEMPTS) {
      await client.query(
        "DELETE FROM password_resets WHERE user_id = $1",
        [userId]
      );

      await client.query("COMMIT");
      return "expired";
    }

    if (new Date(reset.expires_at) <= new Date()) {
      await client.query(
        "DELETE FROM password_resets WHERE user_id = $1",
        [userId]
      );

      await client.query("COMMIT");
      return "expired";
    }

    const submittedHash = Buffer.from(hashCode(submittedCode), "hex");
    const storedHash = Buffer.from(reset.code_hash, "hex");

    const codeIsValid =
      submittedHash.length === storedHash.length &&
      timingSafeEqual(submittedHash, storedHash);

    if (!codeIsValid) {
      const newAttempts = reset.attempts + 1;

      if (newAttempts >= MAX_ATTEMPTS) {
        await client.query(
          "DELETE FROM password_resets WHERE user_id = $1",
          [userId]
        );

        await client.query("COMMIT");
        return "expired";
      }

      await client.query(
        `UPDATE password_resets
         SET attempts = $1
         WHERE user_id = $2`,
        [newAttempts, userId]
      );

      await client.query("COMMIT");
      return "invalid";
    }

    await client.query(
      `UPDATE users
       SET password_hash = $1
       WHERE id = $2`,
      [passwordHash, userId]
    );

    await client.query(
      "DELETE FROM password_resets WHERE user_id = $1",
      [userId]
    );

    await client.query("COMMIT");
    return "success";

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
