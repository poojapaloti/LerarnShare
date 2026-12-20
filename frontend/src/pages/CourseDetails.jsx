
import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

const lessonId = (lesson) =>
  String(lesson?._id || lesson?.id || "");

const isDone = (lesson) =>
  Boolean(lesson?.completed || Number(lesson?.is_completed) === 1);

export default function CourseDetails() {
 const { id: courseId } = useParams();

  const validCourseId =
    Boolean(
      courseId &&
      courseId !== "undefined" &&
      courseId !== "null"
    );

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [certificateReady, setCertificateReady] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("learnshare_user") || "{}"
  );

  const loadCourse = useCallback(async () => {
    if (!validCourseId) {
      throw new Error(
        "Invalid course ID. Please return to Courses and select a valid course."
      );
    }

    setError("");

    const response = await api.get(`/courses/${courseId}`);

    const data = response.data.course || response.data;

    if (!data || (!data._id && !data.id)) {
      throw new Error("Course details could not be found.");
    }

    setCourse(data);

    let rows = Array.isArray(data.lessons)
      ? data.lessons
      : [];

    if (data.enrolled && user.role === "student") {
      const progressResponse = await api.get(
        `/learning/${courseId}`
      );

      rows = Array.isArray(progressResponse.data.lessons)
        ? progressResponse.data.lessons
        : rows;

      setCertificateReady(
        progressResponse.data.progress === 100
      );
    } else {
      setCertificateReady(false);
    }

    setLessons(rows);
  }, [courseId, validCourseId]);

  useEffect(() => {
    let alive = true;

    async function fetchCourse() {
      try {
        await loadCourse();
      } catch (err) {
        if (alive) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Could not load this course."
          );
        }
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    }

    fetchCourse();

    return () => {
      alive = false;
    };
  }, [loadCourse]);

  async function enroll() {
    setMessage("");
    setError("");

    if (!validCourseId) {
      setError("Invalid course ID.");
      return;
    }

    try {
      const response = await api.post(
        `/courses/${courseId}/enroll`
      );

      setMessage(
        response.data.message || "You are enrolled."
      );

      await loadCourse();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not enroll in this course."
      );
    }
  }

  async function completeLesson(lesson) {
    const key = lessonId(lesson);

    if (!key || isDone(lesson) || !validCourseId) {
      return;
    }

    setBusyId(key);
    setError("");
    setMessage("");

    try {
      const response = await api.put(
        `/learning/${courseId}/lessons/${key}`,
        { completed: true }
      );

      setLessons((oldLessons) =>
        oldLessons.map((item) =>
          lessonId(item) === key
            ? {
                ...item,
                completed: true,
                is_completed: 1
              }
            : item
        )
      );

      setCertificateReady(
        Boolean(
          response.data.courseCompleted ||
          response.data.progress === 100
        )
      );

      setMessage(
        `Progress saved: ${response.data.progress ?? 0}%`
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not save lesson progress."
      );
    } finally {
      setBusyId("");
    }
  }

  async function getCertificate() {
    if (!validCourseId) {
      setError("Invalid course ID.");
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await api.post(
        `/certificates/issue/${courseId}`
      );

      setMessage(
        response.data.message ||
        "Certificate issued. Open My Certificates to print it."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Certificate could not be issued."
      );
    }
  }

  const completed = lessons.filter(isDone).length;

  const progress = lessons.length
    ? Math.round((completed / lessons.length) * 100)
    : 0;

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page">
        <Link to="/courses" className="back-link">
          ← Back to Courses
        </Link>

        {course && (
          <>
            <section className="content-card">
              <h1>{course.title || "Course Lessons"}</h1>

              <p>
                {course.description ||
                  "Explore the lessons in this course."}
              </p>

              <p>
                <strong>Subject:</strong>{" "}
                {course.subject || "General"}
                {"  "}
                <strong>Level:</strong>{" "}
                {course.level || "Beginner"}
              </p>

              {course.enrolled ? (
                <>
                  <h3>Course Progress: {progress}%</h3>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p>
                    {completed} of {lessons.length} lessons completed
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Enroll in this course to save your learning
                    progress and earn a completion certificate.
                  </p>

                  {user.role === "student" && (
                    <button onClick={enroll}>
                      Enroll in Course
                    </button>
                  )}
                </>
              )}

              {message && (
                <p className="success-message" role="status">
                  {message}
                </p>
              )}
            </section>

            <section className="content-card">
              <h2>Course Lessons and Notes</h2>

              {lessons.map((lesson, index) => {
                const done = isDone(lesson);
                const key = lessonId(lesson);

                return (
                  <article
                    className="lesson-row"
                    key={key || index}
                  >
                    <div style={{ flex: 1 }}>
                      <strong>
                        {index + 1}. {lesson.title || "Untitled Lesson"}
                      </strong>

                      {lesson.description && (
                        <p>{lesson.description}</p>
                      )}

                      {lesson.content && (
                        <div
                          className="lesson-content"
                          style={{
                            whiteSpace: "pre-wrap",
                            marginTop: 10
                          }}
                        >
                          {lesson.content}
                        </div>
                      )}

                      {lesson.video_url && (
                        <p>
                          <a
                            href={lesson.video_url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Open lesson video
                          </a>
                        </p>
                      )}
                    </div>

                    {course.enrolled &&
                      user.role === "student" && (
                        <button
                          disabled={done || !key || busyId === key}
                          onClick={() => completeLesson(lesson)}
                        >
                          {done
                            ? "Completed ✓"
                            : busyId === key
                            ? "Saving..."
                            : "Mark Complete"}
                        </button>
                      )}

                    {done && (
                      <span aria-label="Completed">✓</span>
                    )}
                  </article>
                );
              })}

              {!lessons.length && (
                <p>
                  No lessons have been added to this course yet.
                </p>
              )}

              {course.enrolled &&
                user.role === "student" &&
                progress === 100 &&
                lessons.length > 0 && (
                  <div className="success-message">
                    <p>
                      Congratulations! You have completed every
                      lesson.
                    </p>

                    <button
                      onClick={getCertificate}
                      disabled={!certificateReady}
                    >
                      Issue My Certificate
                    </button>
                  </div>
                )}
            </section>
          </>
        )}
      </div>
    </StatusMessage>
  );
}
