import {
  getUserNotifications,
  getUnreadNotificationCount
} from "../models/notificationModel.js";

export async function showNotifications(req, res) {
  try {
    const [notifications, unreadCount] = await Promise.all([
      getUserNotifications(req.session.userId, 100),
      getUnreadNotificationCount(req.session.userId)
    ]);

    return res.render("notifications/index", {
      notifications,
      unreadCount
    });

  } catch (error) {
    console.error("Notifications page error:", error);

    return res.status(500).render("error", {
      message: "Unable to load your notifications."
    });
  }
}