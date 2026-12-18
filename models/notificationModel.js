
import pool from "../config/db.js";

// Map notification types to the user's Settings preferences.
const notificationPreferenceMap = {
  deposit_confirmed: "deposit_notifications",
  withdrawal_confirmed: "withdrawal_notifications",
  sale_completed: "transaction_notifications",
  swap_completed: "transaction_notifications",
  incoming_transfer: "transaction_notifications",
  transfer_rejected: "transaction_notifications",
  transfer_sent: "transaction_notifications"
};

// Create a notification only when the user has enabled its category.
export async function createNotification({
  userId,
  title,
  message,
  type,
  reference = null
}) {
  const preferenceColumn = notificationPreferenceMap[type];

  if (preferenceColumn) {
    const preferenceResult = await pool.query(
      `SELECT ${preferenceColumn}
       FROM users
       WHERE id = $1`,
      [userId]
    );

    if (!preferenceResult.rows[0] || !preferenceResult.rows[0][preferenceColumn]) {
      return null;
    }
  }

  const result = await pool.query(
    `INSERT INTO notifications (
      user_id,
      title,
      message,
      notification_type,
      reference
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *`,
    [userId, title, message, type, reference]
  );

  return result.rows[0];
}

// Get a user's notifications.
export async function getUserNotifications(userId, limit = 30) {
  const result = await pool.query(
    `SELECT *
     FROM notifications
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT $2`,
    [userId, limit]
  );

  return result.rows;
}

// Get unread notification count.
export async function getUnreadNotificationCount(userId) {
  const result = await pool.query(
    `SELECT COUNT(*) AS count
     FROM notifications
     WHERE user_id = $1
       AND is_read = FALSE`,
    [userId]
  );

  return Number(result.rows[0].count);
}

// Mark one notification as read.
export async function markNotificationAsRead(notificationId, userId) {
  const result = await pool.query(
    `UPDATE notifications
     SET is_read = TRUE
     WHERE id = $1
       AND user_id = $2
     RETURNING *`,
    [notificationId, userId]
  );

  return result.rows[0];
}

// Mark all notifications as read.
export async function markAllNotificationsAsRead(userId) {
  const result = await pool.query(
    `UPDATE notifications
     SET is_read = TRUE
     WHERE user_id = $1
       AND is_read = FALSE`,
    [userId]
  );

  return result.rowCount;
}

// Get saved notification preferences.
export async function getNotificationPreferences(userId) {
  const result = await pool.query(
    `SELECT
      deposit_notifications,
      withdrawal_notifications,
      transaction_notifications,
      security_notifications,
      price_notifications
     FROM users
     WHERE id = $1`,
    [userId]
  );

  return result.rows[0] || null;
}

// Update notification preferences.
export async function updateNotificationPreferences(userId, preferences) {
  const result = await pool.query(
    `UPDATE users
     SET
       deposit_notifications = $1,
       withdrawal_notifications = $2,
       transaction_notifications = $3,
       security_notifications = $4,
       price_notifications = $5
     WHERE id = $6
     RETURNING
       deposit_notifications,
       withdrawal_notifications,
       transaction_notifications,
       security_notifications,
       price_notifications`,
    [
      preferences.depositNotifications,
      preferences.withdrawalNotifications,
      preferences.transactionNotifications,
      preferences.securityNotifications,
      preferences.priceNotifications,
      userId
    ]
  );

  return result.rows[0] || null;
}
