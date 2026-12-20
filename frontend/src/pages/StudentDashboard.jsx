
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [resources, setResources] = useState([]);
  const [doubts, setDoubts] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [warnings, setWarnings] = useState([]);

  useEffect(() => {
    async function loadDashboard() {
      const requests = [
        { name: "My Learning", request: () => api.get("/learning") },
        { name: "Resources", request: () => api.get("/resources") },
        { name: "Doubts", request: () => api.get("/doubts") },
        {
          name: "Quiz Results",
          request: () => api.get("/quizzes/results/my")
        },
        {
          name: "Certificates",
          request: () => api.get("/certificates")
        }
      ];

      try {
        const results = await Promise.allSettled(
          requests.map((item) => item.request())
        );

        const failed = [];

        results.forEach((result, index) => {
          if (result.status === "rejected") {
            failed.push(requests[index].name);
            return;
          }

          const data = result.value.data;

          switch (requests[index].name) {
            case "My Learning":
              setCourses(Array.isArray(data) ? data : []);
              break;

            case "Resources":
              setResources(
                Array.isArray(data)
                  ? data
                  : Array.isArray(data?.resources)
                    ? data.resources
                    : []
              );
              break;

            case "Doubts":
              setDoubts(Array.isArray(data) ? data : []);
              break;

            case "Quiz Results":
              setQuizResults(Array.isArray(data) ? data : []);
              break;

            case "Certificates":
              setCertificates(
                Array.isArray(data?.certificates)
                  ? data.certificates
                  : []
              );
              break;

            default:
              break;
          }
        });

        setWarnings(failed);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load the student dashboard."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const averageProgress =
    courses.length > 0
      ? Math.round(
          courses.reduce(
            (total, course) =>
              total + Math.min(100, Math.max(0, Number(course.progress) || 0)),
            0
          ) / courses.length
        )
      : 0;

  const averageQuizScore =
    quizResults.length > 0
      ? Math.round(
          quizResults.reduce((total, result) => {
            const score = Number(result.score) || 0;
            const maximum = Number(result.total_marks) || 0;

            return total + (maximum > 0 ? (score / maximum) * 100 : 0);
          }, 0) / quizResults.length
        )
      : 0;

  const pendingDoubts = doubts.filter(
    (doubt) => doubt.status === "pending"
  ).length;

  if (loading || error) {
    return (
      <StatusMessage loading={loading} error={error}>
        <div />
      </StatusMessage>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome to your LearnShare learning space.</p>
        </div>
      </div>

      {warnings.length > 0 && (
        <div className="content-card">
          <p>
            Some dashboard information could not be loaded:{" "}
            {warnings.join(", ")}. Other available information is still shown.
          </p>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <span>My Courses</span>
          <h2>{courses.length}</h2>
        </div>

        <div className="stat-card">
          <span>Available Resources</span>
          <h2>{resources.length}</h2>
        </div>

        <div className="stat-card">
          <span>My Doubts</span>
          <h2>{doubts.length}</h2>
          <small>{pendingDoubts} pending</small>
        </div>

        <div className="stat-card">
          <span>Quiz Attempts</span>
          <h2>{quizResults.length}</h2>
        </div>

        <div className="stat-card">
          <span>Certificates</span>
          <h2>{certificates.length}</h2>
        </div>

        <div className="stat-card">
          <span>Average Quiz Score</span>
          <h2>{averageQuizScore}%</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="content-card">
          <h2>My Learning</h2>

          <p>Average course progress: {averageProgress}%</p>

          {courses.length === 0 ? (
            <p>You have not enrolled in any courses yet.</p>
          ) : (
            courses.slice(0, 5).map((course) => {
              const progress = Math.min(
                100,
                Math.max(0, Number(course.progress) || 0)
              );

              return (
                <div className="list-row" key={course.id || course.course_id}>
                  <div>
                    <strong>
                      {course.title || course.course_title || "Untitled Course"}
                    </strong>
                    <p>Progress: {progress}%</p>
                    <div
                      style={{
                        height: "8px",
                        background: "#e5e7eb",
                        borderRadius: "8px",
                        overflow: "hidden",
                        marginTop: "8px"
                      }}
                    >
                      <div
                        style={{
                          width: `${progress}%`,
                          height: "100%",
                          background: "#7c3aed",
                          borderRadius: "8px"
                        }}
                      />
                    </div>
                  </div>

                  <Link to="/my-learning">View</Link>
                </div>
              );
            })
          )}

          <Link to="/courses">Explore courses</Link>
        </section>

        <section className="content-card">
          <h2>Recent Quiz Results</h2>

          {quizResults.length === 0 ? (
            <p>No quiz attempts yet. Start practising!</p>
          ) : (
            quizResults.slice(0, 5).map((result) => {
              const score = Number(result.score) || 0;
              const total = Number(result.total_marks) || 0;
              const percentage =
                total > 0 ? Math.round((score / total) * 100) : 0;

              return (
                <div className="list-row" key={result.id}>
                  <div>
                    <strong>{result.quiz_title || "Quiz"}</strong>
                    <p>
                      Score: {score}/{total} ({percentage}%)
                    </p>
                  </div>
                  <span>{percentage}%</span>
                </div>
              );
            })
          )}

          <Link to="/quizzes">Practice Quizzes</Link>
        </section>

        <section className="content-card">
          <h2>My Doubts</h2>

          {doubts.length === 0 ? (
            <p>You have not asked any doubts yet.</p>
          ) : (
            doubts.slice(0, 5).map((doubt) => (
              <div className="list-row" key={doubt.id || doubt._id}>
                <div>
                  <strong>{doubt.title}</strong>
                  <p>Status: {doubt.status || "Pending"}</p>
                </div>
                <Link to="/doubts">View</Link>
              </div>
            ))
          )}

          <Link to="/doubts">Ask a Doubt</Link>
        </section>

        <section className="content-card">
          <h2>My Certificates</h2>

          {certificates.length === 0 ? (
            <p>No certificates earned yet. Complete a course to earn one.</p>
          ) : (
            certificates.slice(0, 5).map((certificate) => (
              <div className="list-row" key={certificate.id}>
                <div>
                  <strong>
                    {certificate.course_title || "Completed Course"}
                  </strong>
                  <p>
                    Certificate: {certificate.certificate_code}
                  </p>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="content-card">
          <h2>Quick Access</h2>

          <div className="quick-links">
            <Link to="/courses">Explore Courses</Link>
            <Link to="/my-learning">My Learning</Link>
            <Link to="/resources">Browse Resources</Link>
            <Link to="/quizzes">Practice Quizzes</Link>
            <Link to="/doubts">Ask a Doubt</Link>
            <Link to="/chatbot">Ask AI Assistant</Link>
            <Link to="/bookmarks">My Bookmarks</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
