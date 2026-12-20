
import React, { useState } from "react";
import api from "../services/api";

export default function Feedback() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!message.trim()) {
      setError("Please enter your feedback.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/feedback", {
        subject: subject.trim(),
        message: message.trim(),
        rating
      });

      if (response.data?.success) {
        setSuccess(
          response.data.message || "Thank you for your feedback."
        );
        setSubject("");
        setMessage("");
        setRating(5);
      } else {
        setError(response.data?.message || "Feedback submission failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not submit feedback."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard-page">
      <h1>Feedback</h1>
      <p>Help us improve LearnShare.</p>

      {success && (
        <div className="success-message" role="status">
          <span>✓</span> {success}
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <form className="content-card form-stack" onSubmit={submit}>
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <label>
          Rating
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option value={n} key={n}>{n} / 5</option>
            ))}
          </select>
        </label>

        <textarea
          required
          placeholder="Write your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
}
