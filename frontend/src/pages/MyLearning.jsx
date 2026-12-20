
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function MyLearning() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("learnshare_user") || "{}"
  );

  useEffect(() => {
    let active = true;

    async function loadCourses() {
      try {
        const response = await api.get("/learning");

        if (active) {
          setCourses(
            Array.isArray(response.data) ? response.data : []
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            "Unable to load your learning."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCourses();

    return () => {
      active = false;
    };
  }, []);

  const getProgress = (course) =>
    Math.max(
      0,
      Math.min(100, Number(course.progress) || 0)
    );

  const completedCourses = courses.filter(
    course => getProgress(course) === 100
  ).length;

  const inProgressCourses = courses.filter(
    course =>
      getProgress(course) > 0 &&
      getProgress(course) < 100
  ).length;

  const notStartedCourses = courses.filter(
    course => getProgress(course) === 0
  ).length;

  const isTeacher = user.role === "teacher";

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page">

        <h1>
          {isTeacher ? "My Teaching Courses" : "My Learning"}
        </h1>

        <p>
          {isTeacher
            ? "View and manage the courses you teach."
            : "Track your enrolled courses and learning progress."}
        </p>

        {!isTeacher && (
          <div
            className="dashboard-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16,
              marginBottom: 24
            }}
          >
            <article className="content-card">
              <h3>Total Enrolled</h3>
              <h2>{courses.length}</h2>
            </article>

            <article className="content-card">
              <h3>Completed</h3>
              <h2>{completedCourses}</h2>
            </article>

            <article className="content-card">
              <h3>In Progress</h3>
              <h2>{inProgressCourses}</h2>
            </article>

            <article className="content-card">
              <h3>Not Started</h3>
              <h2>{notStartedCourses}</h2>
            </article>
          </div>
        )}

        {courses.map(course => {
          const progress = getProgress(course);
          const courseId = course.course_id || course.id;
          const title = course.title || course.course_title;

          return (
            <article
              className="content-card learning-card"
              key={courseId}
            >
              <h2>{title}</h2>

              <p>
                Teacher: {course.teacher_name || "Not specified"}
              </p>

              {!isTeacher && (
                <>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p>{progress}% completed</p>

                  <p>
                    {progress === 100
                      ? "Course completed"
                      : progress > 0
                      ? "Keep learning!"
                      : "Ready to start learning"}
                  </p>
                </>
              )}

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  marginTop: 12
                }}
              >
                <Link to={`/courses/${courseId}`}>
                  {isTeacher ? "View Course" : "Continue Learning"}
                </Link>

                {isTeacher && (
                  <Link to="/manage-courses">
                    Manage Courses
                  </Link>
                )}

                {!isTeacher && progress === 100 && (
                  <Link to="/certificates">
                    View My Certificates
                  </Link>
                )}
              </div>
            </article>
          );
        })}

        {courses.length === 0 && (
          <div className="content-card">
            <p>
              {isTeacher
                ? "You have not created any courses yet."
                : "You have not enrolled in any courses yet."}
            </p>

            <Link to={isTeacher ? "/manage-courses" : "/courses"}>
              {isTeacher ? "Create a Course" : "Explore Courses"}
            </Link>
          </div>
        )}

      </div>
    </StatusMessage>
  );
}
