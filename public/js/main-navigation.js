
// =========================================================
// PERIFI — SHARED MAIN NAVIGATION
// Notification dropdown
// =========================================================

const notificationBell = document.getElementById("notificationBell");
const notificationDropdown = document.getElementById("notificationDropdown");
const notificationCount = document.getElementById("notificationCount");
const notificationList = document.getElementById("notificationList");
const notificationUnreadText = document.getElementById("notificationUnreadText");

// Open and close the notification dropdown
notificationBell?.addEventListener("click", event => {
  event.stopPropagation();
  notificationDropdown?.classList.toggle("hidden");
});

// Close the dropdown when clicking outside
document.addEventListener("click", event => {
  if (
    notificationBell &&
    notificationDropdown &&
    !event.target.closest(".notification-wrapper")
  ) {
    notificationDropdown.classList.add("hidden");
  }
});

// Safely display notification text
function escapeNotificationText(value) {
  const element = document.createElement("div");
  element.textContent = value ?? "";
  return element.innerHTML;
}

// Load notifications
async function loadNotifications() {
  if (
    !notificationList ||
    !notificationCount ||
    !notificationUnreadText
  ) {
    return;
  }

  try {
    const response = await fetch("/api/notifications", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Unable to load notifications.");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Unable to load notifications.");
    }

    const unreadCount = Number(data.unreadCount) || 0;

    notificationCount.textContent =
      unreadCount > 99 ? "99+" : unreadCount;

    notificationCount.classList.toggle(
      "hidden",
      unreadCount === 0
    );

    notificationUnreadText.textContent =
      `${unreadCount} unread`;

    if (!Array.isArray(data.notifications) || data.notifications.length === 0) {
      notificationList.innerHTML = `
        <p class="notification-empty">
          You're all caught up. No notifications yet.
        </p>
      `;

      return;
    }

    notificationList.innerHTML = data.notifications.map(notification => `
      <div
        class="notification-item ${notification.is_read ? "" : "unread"}"
        data-notification-id="${escapeNotificationText(notification.id)}"
      >
        <div class="notification-item-content">
          <strong>${escapeNotificationText(notification.title)}</strong>
          <p>${escapeNotificationText(notification.message)}</p>
          <small>${new Date(notification.created_at).toLocaleString()}</small>
        </div>
      </div>
    `).join("");

  } catch (error) {
    console.error("Notification loading error:", error);
  }
}

// Mark a notification as read when clicked
notificationList?.addEventListener("click", async event => {
  const notificationItem = event.target.closest(".notification-item");

  if (!notificationItem || !notificationItem.classList.contains("unread")) {
    return;
  }

  const notificationId = notificationItem.dataset.notificationId;

  if (!notificationId) return;

  try {
    const response = await fetch(
      `/api/notifications/${encodeURIComponent(notificationId)}/read`,
      { method: "POST" }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to mark notification as read."
      );
    }

    await loadNotifications();

  } catch (error) {
    console.error("Mark notification as read error:", error);
  }
});

// Initial notification loading
loadNotifications();
