
import React, { useEffect, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function QuizResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/quizzes/results/my")
      .then(res => {
        setResults(Array.isArray(res.data) ? res.data : []);
      })
      .catch(err => {
        setError(err.response?.data?.message || "Could not load quiz results.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page">
        <h1>My Quiz Results</h1>
        <p>Review your previous quiz attempts.</p>

        <div className="content-card">
          {results.length === 0 ? (
            <p>You have not attempted any quizzes yet.</p>
          ) : (
            results.map(result => (
              <div className="list-row" key={result.id}>
                <div>
                  <strong>
                    {result.quiz_title || result.title || `Quiz #${result.quiz_id}`}
                  </strong>
                  <p>
                    Attempted: {result.attempted_at
                      ? new Date(result.attempted_at).toLocaleString()
                      : "Date unavailable"}
                  </p>
                </div>

                <strong>
                  {result.score ?? 0} / {result.total_marks ?? 0}
                </strong>
              </div>
            ))
          )}
        </div>
      </div>
    </StatusMessage>
  );
}
