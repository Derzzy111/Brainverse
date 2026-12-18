import { useState } from "react";
import notificationsData from "../../data/notifications";

function Notifications() {
  const [notifications, setNotifications] = useState(notificationsData);
  const [activeTab, setActiveTab] = useState("all");

  const unreadCount = notifications.filter(
    notification => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === "unread") return !notification.read;
    return true;
  });

  function markAsRead(id) {
    setNotifications(previous =>
      previous.map(notification =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  function markAllAsRead() {
    setNotifications(previous =>
      previous.map(notification => ({
        ...notification,
        read: true
      }))
    );
  }

  function deleteNotification(id) {
    setNotifications(previous =>
      previous.filter(notification => notification.id !== id)
    );
  }

  const icons = {
    friend: "👥",
    competition: "🏆",
    achievement: "🎖️",
    result: "📊"
  };

  return (
    <div className="notifications-page">

      <div className="notifications-header">
        <p className="page-label">BRAINVERSE UPDATES</p>
        <h1>Notifications 🔔</h1>
        <p>Stay updated with everything happening in Brainverse.</p>
      </div>

      <div className="notifications-summary">
        <div>
          <h2>{notifications.length}</h2>
          <p>Total Notifications</p>
        </div>

        <div>
          <h2>{unreadCount}</h2>
          <p>Unread Notifications</p>
        </div>

        <button onClick={markAllAsRead}>
          Mark All as Read
        </button>
      </div>

      <div className="notifications-tabs">
        <button
          className={activeTab === "all" ? "active" : ""}
          onClick={() => setActiveTab("all")}
        >
          All
        </button>

        <button
          className={activeTab === "unread" ? "active" : ""}
          onClick={() => setActiveTab("unread")}
        >
          Unread ({unreadCount})
        </button>
      </div>

      <div className="notifications-list">

        {filteredNotifications.map(notification => (
          <div
            className={`notification-card ${
              !notification.read ? "unread" : ""
            }`}
            key={notification.id}
          >
            <div className="notification-icon">
              {icons[notification.type]}
            </div>

            <div className="notification-content">
              <h3>{notification.title}</h3>
              <p>{notification.message}</p>
              <span>{notification.time}</span>
            </div>

            <div className="notification-actions">
              {!notification.read && (
                <button onClick={() => markAsRead(notification.id)}>
                  Mark Read
                </button>
              )}

              <button
                className="delete-notification"
                onClick={() => deleteNotification(notification.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}

        {filteredNotifications.length === 0 && (
          <div className="notifications-empty">
            <span>🔔</span>
            <h3>You're all caught up!</h3>
            <p>No notifications to show.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Notifications;