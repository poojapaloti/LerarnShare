import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadQuizzes() {
      try {
        const response = await api.get("/quizzes");

        if (active) {
          setQuizzes(Array.isArray(response.data) ? response.data : []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || "Could not load quizzes."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadQuizzes();

    return () => {
      active = false;
    };
  }, []);

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page">
        <h1>Practice Quizzes</h1>

        <p>Test your knowledge and improve your skills.</p>

        {quizzes.length === 0 ? (
          <div className="content-card">
            <h3>No quizzes available</h3>
            <p>
              There are currently no practice quizzes available.
              Please check again later.
            </p>
          </div>
        ) : (
          <div className="course-grid">
            {quizzes.map((quiz) => (
              <article className="course-card" key={quiz.id}>
                <div className="course-icon">Quiz</div>

                <h3>{quiz.title}</h3>

                <p>
                  {quiz.description || "Test your knowledge with this quiz."}
                </p>

                <div className="resource-information">
                  <span>
                    Questions: {quiz.question_count ?? 0}
                  </span>

                  <span>
                    Total Marks: {quiz.total_marks ?? 0}
                  </span>
                </div>

                {quiz.id ? (
                  <Link
                    to={`/quizzes/${quiz.id}`}
                    className="primary-btn"
                  >
                    Start Quiz
                  </Link>
                ) : (
                  <p>Quiz ID is unavailable.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </StatusMessage>
  );
}