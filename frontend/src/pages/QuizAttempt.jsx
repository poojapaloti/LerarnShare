
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function QuizAttempt() {
  const { id } = useParams();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadQuestions() {
      try {
        if (!id || id === "undefined") {
          throw new Error("Invalid quiz ID. Return to the quiz list.");
        }

        const response = await api.get(
          `/quizzes/${encodeURIComponent(id)}/questions`
        );

        if (active) {
          setQuestions(
            Array.isArray(response.data) ? response.data : []
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Could not load quiz questions."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadQuestions();

    return () => {
      active = false;
    };
  }, [id]);

  function selectAnswer(questionId, option) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: option
    }));
  }

  async function submitQuiz(e) {
    e.preventDefault();

    if (submitting || result) return;

    if (!questions.length) {
      setError("No questions are available.");
      return;
    }

    const answeredCount = questions.filter(
      (question) => answers[question.id]
    ).length;

    if (answeredCount !== questions.length) {
      setError("Please answer every question before submitting.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const response = await api.post(
        `/quizzes/${encodeURIComponent(id)}/submit`,
        { answers }
      );

      if (response.data?.success) {
        setResult(response.data);
      } else {
        setError(
          response.data?.message || "Could not submit quiz."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Quiz submission failed."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <p>Loading quiz questions...</p>
      </div>
    );
  }

  if (result) {
    const score = Number(result.score || 0);
    const total = Number(result.total_marks || 0);
    const percentage = total > 0
      ? Math.round((score / total) * 100)
      : 0;

    return (
      <div className="dashboard-page">
        <div className="content-card">
          <h1>Quiz Completed!</h1>
          <p>Your answers have been submitted successfully.</p>

          <h2>
            Your Score: {score} / {total}
          </h2>

          <h3>Percentage: {percentage}%</h3>

          <p>
            Correct Answers: {result.correct_answers ?? 0}
          </p>

          <Link to="/quiz-results" className="primary-btn">
            View My Quiz Results
          </Link>

          <br />
          <br />

          <Link to="/quizzes">Back to Quizzes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Link to="/quizzes">← Back to Quizzes</Link>

      <h1>Attempt Quiz</h1>
      <p>Select one answer for every question.</p>

      {error && (
        <StatusMessage type="error" message={error} />
      )}

      {questions.length === 0 ? (
        <div className="content-card">
          <p>No questions are available for this quiz.</p>
        </div>
      ) : (
        <form onSubmit={submitQuiz}>
          {questions.map((question, index) => (
            <section
              className="content-card"
              key={question.id}
            >
              <h3>
                Question {index + 1}
              </h3>

              <p>{question.question}</p>

              {["A", "B", "C", "D"].map((option) => {
                const optionText =
                  question[`option_${option.toLowerCase()}`];

                return (
                  <label
                    key={option}
                    style={{
                      display: "block",
                      margin: "12px 0",
                      cursor: "pointer"
                    }}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={option}
                      checked={answers[question.id] === option}
                      onChange={() =>
                        selectAnswer(question.id, option)
                      }
                      disabled={submitting}
                    />

                    {" "}{option}. {optionText}
                  </label>
                );
              })}
            </section>
          ))}

          <button
            type="submit"
            className="primary-btn"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        </form>
      )}
    </div>
  );
}
