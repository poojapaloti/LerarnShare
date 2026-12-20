
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";

export default function DoubtDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [doubt, setDoubt] = useState(null);
  const [answer, setAnswer] = useState("");
  const [followUp, setFollowUp] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const isTeacher = ["teacher", "admin"].includes(user?.role);

  const loadDoubt = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/doubts/${id}`);

      setDoubt(res.data.doubt || res.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load doubt."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoubt();
  }, [id]);

  const submitAnswer = async (e) => {
    e.preventDefault();

    if (!answer.trim()) return;

    try {
      setError("");
      setMessage("");

      await api.post(`/doubts/${id}/answer`, {
        answer: answer.trim()
      });

      setAnswer("");
      setMessage("Answer submitted successfully.");

      await loadDoubt();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit answer."
      );
    }
  };

  const submitFollowUp = async (e) => {
    e.preventDefault();

    if (!followUp.trim()) return;

    try {
      setError("");
      setMessage("");

      await api.post(`/doubts/${id}/follow-ups`, {
        message: followUp.trim()
      });

      setFollowUp("");
      setMessage("Follow-up submitted successfully.");

      await loadDoubt();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit follow-up."
      );
    }
  };

  const voteAnswer = async (answerId) => {
    try {
      setError("");

      await api.post(`/doubts/answers/${answerId}/vote`, {
        vote: "helpful"
      });

      setMessage("Thank you for your feedback.");

      await loadDoubt();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit vote."
      );
    }
  };

  const resolveDoubt = async () => {
    try {
      setError("");

      await api.patch(`/doubts/${id}/resolve`);

      setMessage("Doubt marked as resolved.");

      await loadDoubt();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to resolve doubt."
      );
    }
  };

  if (loading) {
    return (
      <div className="content-card">
        Loading doubt details...
      </div>
    );
  }

  if (!doubt) {
    return (
      <div className="content-card">
        <StatusMessage
          type="error"
          message={error || "Doubt not found."}
        />
      </div>
    );
  }

  const answers = doubt.answers || [];
  const followUps = doubt.follow_ups || doubt.followUps || [];

  const isResolved =
    String(doubt.status || "").toLowerCase() === "resolved";

  return (
    <div className="page-container">
      <div className="content-card">
        <h1>{doubt.title}</h1>

        <p>{doubt.description}</p>

        <p>
          <strong>Subject:</strong>{" "}
          {doubt.subject || "General"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {doubt.status || "Open"}
        </p>

        {message && (
          <StatusMessage type="success" message={message} />
        )}

        {error && (
          <StatusMessage type="error" message={error} />
        )}

        {!isResolved && (
          <button
            type="button"
            className="secondary-btn"
            onClick={resolveDoubt}
          >
            Mark as Resolved
          </button>
        )}

        {isResolved && (
          <p><strong>This doubt has been resolved.</strong></p>
        )}
      </div>

      <div className="content-card">
        <h2>Answers</h2>

        {answers.length === 0 ? (
          <p>No answers yet.</p>
        ) : (
          answers.map((item) => (
            <div className="item-card" key={item.id}>
              <div>
                <p>{item.answer}</p>

                <small>
                  {item.teacher_name || item.name || "Teacher"}
                </small>
              </div>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => voteAnswer(item.id)}
              >
                Helpful
              </button>
            </div>
          ))
        )}

        {isTeacher && !isResolved && (
          <form
            onSubmit={submitAnswer}
            className="form-stack"
          >
            <h3>Write an Answer</h3>

            <textarea
              rows="4"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter your answer..."
              required
            />

            <button type="submit" className="primary-btn">
              Submit Answer
            </button>
          </form>
        )}
      </div>

      <div className="content-card">
        <h2>Follow-up Questions</h2>

        {followUps.length === 0 ? (
          <p>No follow-up questions yet.</p>
        ) : (
          followUps.map((item, index) => (
            <div
              className="item-card"
              key={item.id || index}
            >
              <p>{item.message || item.question}</p>
            </div>
          ))
        )}

        {!isResolved && (
          <form
            onSubmit={submitFollowUp}
            className="form-stack"
          >
            <textarea
              rows="3"
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              placeholder="Ask a follow-up question..."
              required
            />

            <button type="submit" className="primary-btn">
              Submit Follow-up
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
