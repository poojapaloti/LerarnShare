
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";

export default function Doubts() {
  const { user } = useAuth();
  const [doubts, setDoubts] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState([]);
const [followUps, setFollowUps] = useState([]);

  const loadDoubts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/doubts");
      const data = res.data;
      setDoubts(Array.isArray(data) ? data : data.doubts || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load doubts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoubts();
  }, []);

  const submitDoubt = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!title.trim() || !description.trim()) {
      setError("Please enter both title and description.");
      return;
    }

    try {
      await api.post("/doubts", {
        title: title.trim(),
        description: description.trim(),
        subject: subject.trim()
      });

      setTitle("");
      setDescription("");
      setSubject("");
      setMessage("Your doubt was submitted successfully.");
      await loadDoubts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit your doubt.");
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Doubt Solving</h1>
          <p>Ask questions and learn from teachers and other learners.</p>
        </div>
      </div>

      {user?.role === "student" && <div className="content-card">
        <h2>Ask a New Doubt</h2>

        {message && <StatusMessage type="success" message={message} />}
        {error && <StatusMessage type="error" message={error} />}

        <form onSubmit={submitDoubt} className="form-stack">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter doubt title"
            required
          />

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (example: DBMS, Java, DSA)"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain your question..."
            rows="5"
            required
          />

          <button type="submit" className="primary-btn">
            Submit Doubt
          </button>
        </form>
      </div>}

      <div className="content-card">
        <h2>Recent Doubts</h2>

        {loading ? (
          <p>Loading doubts...</p>
        ) : doubts.length === 0 ? (
          <p>No doubts available yet.</p>
        ) : (
          <div className="item-list">
            {doubts.map((doubt) => (
              <div className="item-card" key={doubt.id}>
                <div>
                  <h3>{doubt.title}</h3>
                  <p>{doubt.description}</p>
                  <small>
                    Subject: {doubt.subject || "General"} | Status:{" "}
                    {doubt.status || "Open"}
                  </small>
                </div>

                <Link
                  className="primary-link"
                  to={`/doubts/${doubt.id}`}
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
