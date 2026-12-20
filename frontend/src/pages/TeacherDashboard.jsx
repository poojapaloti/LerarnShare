
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function TeacherDashboard() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [doubts, setDoubts] = useState([]);
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        api.get("/learning"),
        api.get("/doubts"),
        api.get("/messages/threads")
      ]);

      if (!active) return;

      const [courseResult, doubtResult, threadResult] = results;
      const errors = [];

      if (courseResult.status === "fulfilled") {
        const data = courseResult.value.data;
        setCourses(Array.isArray(data) ? data : []);
      } else {
        setCourses([]);
        errors.push("Courses");
      }

      if (doubtResult.status === "fulfilled") {
        const data = doubtResult.value.data;
        setDoubts(Array.isArray(data) ? data : []);
      } else {
        setDoubts([]);
        errors.push("Doubts");
      }

      if (threadResult.status === "fulfilled") {
        const data = threadResult.value.data;
        setThreads(Array.isArray(data) ? data : []);
      } else {
        setThreads([]);
        errors.push("Messages");
      }

      if (errors.length > 0) {
        setError(
          `Unable to load: ${errors.join(", ")}. Please refresh or check the server.`
        );
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const quickActions = [
    {
      title: "Manage Courses",
      description: "Create, edit and manage your courses.",
      path: "/manage-courses",
      icon: "📚"
    },
    {
      title: "Upload Resources",
      description: "Share learning materials with students.",
      path: "/upload-resource",
      icon: "📁"
    },
    {
      title: "Manage Quizzes",
      description: "Create and manage practice quizzes.",
      path: "/manage-quizzes",
      icon: "📝"
    },
    {
      title: "Teacher Inbox",
      description: "View student conversations and messages.",
      path: "/messages",
      icon: "💬"
    }
  ];

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page teacher-dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Teacher Dashboard</h1>
            <p>
              Manage your courses, support students and share knowledge.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="primary-button"
          >
            Refresh Dashboard
          </button>
        </div>

        {/* Dashboard statistics */}
        <div className="stats-grid">
          <div className="stat-card">
            <span>My Courses</span>
            <h2>{courses.length}</h2>
            <p>Courses created by you</p>
          </div>

          <div className="stat-card">
            <span>Student Doubts</span>
            <h2>{doubts.length}</h2>
            <p>Assigned and pending doubts</p>
          </div>

          <div className="stat-card">
            <span>Conversations</span>
            <h2>{threads.length}</h2>
            <p>Your student conversations</p>
          </div>
        </div>

        {/* Quick actions */}
        <section className="content-card">
          <h2>Quick Actions</h2>

          <div className="stats-grid">
            {quickActions.map((action) => (
              <button
                type="button"
                className="teacher-action-card"
                key={action.path}
                onClick={() => navigate(action.path)}
              >
                <span className="teacher-action-icon">
                  {action.icon}
                </span>

                <strong>{action.title}</strong>
                <p>{action.description}</p>
              </button>
            ))}
          </div>
        </section>

        {/* My courses */}
        <section className="content-card">
          <div className="section-heading">
            <h2>My Courses</h2>

            <button
              type="button"
              onClick={() => navigate("/manage-courses")}
              className="secondary-button"
            >
              Manage Courses
            </button>
          </div>

          {courses.length === 0 ? (
            <p>
              No courses found. Create your first course using Manage Courses.
            </p>
          ) : (
            courses.map((course) => (
              <div className="list-row" key={course.id}>
                <div>
                  <strong>{course.title || course.course_title}</strong>
                  <p>{course.description || "Learning course"}</p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/manage-courses")}
                  className="secondary-button"
                >
                  Manage
                </button>
              </div>
            ))
          )}
        </section>

        {/* Student doubts */}
        <section className="content-card">
          <div className="section-heading">
            <h2>Student Doubts</h2>

            <button
              type="button"
              onClick={() => navigate("/doubts")}
              className="secondary-button"
            >
              View All Doubts
            </button>
          </div>

          {doubts.length === 0 ? (
            <p>No student doubts are available.</p>
          ) : (
            doubts.slice(0, 8).map((doubt) => (
              <div className="list-row" key={doubt.id}>
                <div>
                  <strong>{doubt.title || "Student Question"}</strong>
                  <p>
                    {doubt.subject || "General"}
                    {" · "}
                    {doubt.status || "Pending"}
                  </p>
                  <small>
                    Student: {doubt.student_name || "Student"}
                  </small>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/doubts/${doubt.id}`)}
                  className="secondary-button"
                >
                  View / Answer
                </button>
              </div>
            ))
          )}
        </section>

        {/* Teacher inbox */}
        <section className="content-card">
          <div className="section-heading">
            <h2>Teacher Inbox</h2>

            <button
              type="button"
              onClick={() => navigate("/messages")}
              className="secondary-button"
            >
              Open Inbox
            </button>
          </div>

          {threads.length === 0 ? (
            <p>No student conversations are available yet.</p>
          ) : (
            threads.slice(0, 5).map((thread) => (
              <div className="list-row" key={thread.id}>
                <div>
                  <strong>
                    {thread.subject || "Student Conversation"}
                  </strong>
                  <p>
                    Student: {thread.student_name || "Student"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/messages")}
                  className="secondary-button"
                >
                  Open
                </button>
              </div>
            ))
          )}
        </section>
      </div>
    </StatusMessage>
  );
}
