
import React, { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [busyAction, setBusyAction] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadNotifications = useCallback(async () => {
    try {
      setError("");
      const res = await api.get("/notifications");

      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.notifications || [];

      setNotifications(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load notifications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markRead = async (id) => {
    try {
      setBusyId(id);
      setBusyAction("read");
      setError("");
      setMessage("");

      await api.patch(`/notifications/${id}/read`);

      setNotifications((old) =>
        old.map((item) =>
          item.id === id ? { ...item, is_read: true } : item
        )
      );

      setMessage("Notification marked as read.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update notification."
      );
    } finally {
      setBusyId("");
      setBusyAction("");
    }
  };

  const markAllRead = async () => {
    try {
      setBusyAction("all");
      setError("");
      setMessage("");

      await api.patch("/notifications/read-all");

      setNotifications((old) =>
        old.map((item) => ({ ...item, is_read: true }))
      );

      setMessage("All notifications marked as read.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update notifications."
      );
    } finally {
      setBusyAction("");
    }
  };

  const deleteNotification = async (id) => {
    if (!window.confirm("Delete this notification?")) return;

    try {
      setBusyId(id);
      setBusyAction("delete");
      setError("");
      setMessage("");

      await api.delete(`/notifications/${id}`);

      setNotifications((old) =>
        old.filter((item) => item.id !== id)
      );

      setMessage("Notification deleted.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete notification."
      );
    } finally {
      setBusyId("");
      setBusyAction("");
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.is_read
  ).length;

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated about your LearnShare activities.</p>
          <p>
            <strong>{unreadCount}</strong> unread notification(s)
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            className="secondary-btn"
            onClick={markAllRead}
            disabled={Boolean(busyAction)}
          >
            {busyAction === "all"
              ? "Updating..."
              : "Mark All as Read"}
          </button>
        )}
      </div>

      {message && (
        <StatusMessage type="success" message={message} />
      )}

      {error && (
        <StatusMessage type="error" message={error} />
      )}

      <div className="content-card">
        {loading ? (
          <p>Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <div className="empty-state">
            <h3>No notifications yet</h3>
            <p>Your LearnShare updates will appear here.</p>
          </div>
        ) : (
          <div className="item-list">
            {notifications.map((item) => (
              <div
                className="item-card"
                key={item.id}
                style={{
                  borderLeft: item.is_read
                    ? "4px solid #64748b"
                    : "4px solid #8b5cf6"
                }}
              >
                <div>
                  <h3>
                    {item.title || item.type || "Notification"}
                  </h3>

                  <p>{item.message}</p>

                  <small>
                    {item.created_at
                      ? new Date(item.created_at).toLocaleString()
                      : ""}
                  </small>

                  <p>
                    <strong>
                      {item.is_read ? "Read" : "Unread"}
                    </strong>
                  </p>
                </div>

                <div className="action-buttons">
                  {!item.is_read && (
                    <button
                      className="secondary-btn"
                      onClick={() => markRead(item.id)}
                      disabled={Boolean(busyAction)}
                    >
                      {busyId === item.id &&
                      busyAction === "read"
                        ? "Updating..."
                        : "Mark Read"}
                    </button>
                  )}

                  <button
                    className="danger-btn"
                    onClick={() => deleteNotification(item.id)}
                    disabled={Boolean(busyAction)}
                  >
                    {busyId === item.id &&
                    busyAction === "delete"
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
