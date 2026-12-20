
import React, { useEffect, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function Bookmarks() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadBookmarks() {
    try {
      const response = await api.get("/bookmarks");
      setItems(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load bookmarks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookmarks();
  }, []);

  async function removeBookmark(item) {
    try {
      if (item.course_id) {
        await api.delete(`/bookmarks/course/${item.course_id}`);
      } else if (item.resource_id) {
        await api.delete(`/bookmarks/resource/${item.resource_id}`);
      }

      setItems(old => old.filter(saved => saved.id !== item.id));
    } catch (err) {
      alert(err.response?.data?.message || "Could not remove bookmark.");
    }
  }

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page">
        <h1>My Bookmarks</h1>
        <p>Your saved courses and learning resources.</p>

        {items.map(item => (
          <div className="content-card list-row" key={item.id}>
            <div>
              <strong>
                {item.course_title || item.resource_title || item.title}
              </strong>
              <p>{item.course_id ? "Course" : "Resource"}</p>
            </div>

            <button
              className="danger-button"
              onClick={() => removeBookmark(item)}
            >
              Remove
            </button>
          </div>
        ))}

        {items.length === 0 && (
          <div className="content-card">
            <p>You have not saved any bookmarks yet.</p>
          </div>
        )}
      </div>
    </StatusMessage>
  );
}
