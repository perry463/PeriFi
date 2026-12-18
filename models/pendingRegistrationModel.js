
import pool from "../config/db.js";

// Create a temporary registration.
// If the same email already has a pending registration,
// replace its details and restart the 24-hour expiry.
export async function createPendingRegistration(fullName, email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO pending_registrations
      (full_name, email, password_hash, expires_at)
     VALUES (
       $1,
       $2,
       $3,
       CURRENT_TIMESTAMP + INTERVAL '24 hours'
     )
     ON CONFLICT (email)
     DO UPDATE SET
       full_name = EXCLUDED.full_name,
       password_hash = EXCLUDED.password_hash,
       created_at = CURRENT_TIMESTAMP,
       expires_at = CURRENT_TIMESTAMP + INTERVAL '24 hours'
     RETURNING id, full_name, email, expires_at`,
    [fullName, email, passwordHash]
  );

  return result.rows[0];
}

// Find a pending registration using its ID.
export async function findPendingRegistrationById(registrationId) {
  const result = await pool.query(
    `SELECT id, full_name, email, expires_at
     FROM pending_registrations
     WHERE id = $1
       AND expires_at > CURRENT_TIMESTAMP`,
    [registrationId]
  );

  return result.rows[0] || null;
}

// Find a pending registration using its email.
export async function findPendingRegistrationByEmail(email) {
  const result = await pool.query(
    `SELECT id, full_name, email, password_hash, expires_at
     FROM pending_registrations
     WHERE email = $1
       AND expires_at > CURRENT_TIMESTAMP`,
    [email]
  );

  return result.rows[0] || null;
}

// Delete a pending registration.
// Its verification record is automatically deleted too.
export async function deletePendingRegistration(registrationId) {
  await pool.query(
    "DELETE FROM pending_registrations WHERE id = $1",
    [registrationId]
  );
}

// Remove registrations that have passed their 24-hour expiry.
export async function cleanupExpiredPendingRegistrations() {
  const result = await pool.query(
    `DELETE FROM pending_registrations
     WHERE expires_at <= CURRENT_TIMESTAMP`
  );

  return result.rowCount;
}
