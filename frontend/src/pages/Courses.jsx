
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import StatusMessage from "../components/StatusMessage";

const getCourseId = (course) => {
  const id = course?._id || course?.id;
  return id ? String(id) : "";
};

const courseImages = [
  "photo1516321318423-f06f85e504b3",
  "photo1519389950473-47ba0277781c",
  "photo1515879218367-8466d910aaa4",
  "photo1555949963-ff9fe0c870eb",
  "photo1498050108023-c5249f4df085",
  "photo1516321318423-f06f85e504b3"
];

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [enrollingId, setEnrollingId] = useState("");

  const { user } = useAuth();

  useEffect(() => {
    let active = true;

    async function fetchCourses() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/courses");

        // Supports both array and object API responses
        const data = response.data;
        const courseList = Array.isArray(data)
          ? data
          : Array.isArray(data.courses)
          ? data.courses
          : [];

        if (active) {
          setCourses(courseList);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            "Unable to load courses."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchCourses();

    return () => {
      active = false;
    };
  }, []);

  async function enroll(courseId) {
    if (!courseId) {
      alert("Invalid course ID.");
      return;
    }

    try {
      setEnrollingId(courseId);

      const response = await api.post(
        `/courses/${courseId}/enroll`
      );

      alert(response.data.message || "Enrollment successful!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Enrollment failed."
      );
    } finally {
      setEnrollingId("");
    }
  }

  const filtered = courses.filter((course) =>
    `${course.title || ""} ${course.description || ""} ${course.subject || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page courses-page-premium">

        <div className="courses-heading">
          <div>
            <span className="courses-eyebrow">
              LEARNING LIBRARY
            </span>

            <h1>Explore Courses</h1>

            <p>
              Discover new skills, explore knowledge,
              and build your future with LearnShare.
            </p>
          </div>

          <div className="courses-count">
            <strong>{courses.length}</strong>
            <span>Available Courses</span>
          </div>
        </div>

        <div className="courses-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search courses by title, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="course-grid">

          {filtered.map((course, index) => {
            const id = getCourseId(course);

            const imageIndex = index % courseImages.length;

            const image = `https://images.unsplash.com/${courseImages[imageIndex]}?auto=format&fit=crop&w=900&q=85`;

            return (
              <article className="course-card" key={id || index}>

                <div className="course-cover">
                  <img
                    src={course.image || image}
                    alt={course.title || "Course"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="course-category">
                    {course.subject || "General"}
                  </span>
                </div>

                <div className="course-card-body">

                  <h2>
                    {course.title || "Untitled Course"}
                  </h2>

                  <p className="course-description">
                    {course.description ||
                      "Explore this learning course and improve your skills."}
                  </p>

                  <div className="course-meta">
                    <span>
                      Subject: {course.subject || "General"}
                    </span>

                    <span>
                      Semester: {course.semester || "All"}
                    </span>
                  </div>

                  <div className="course-actions">

                    {id ? (
                      <Link
                        className="primary-link"
                        to={`/courses/${encodeURIComponent(id)}`}
                      >
                        View Course →
                      </Link>
                    ) : (
                      <button disabled>
                        Course ID unavailable
                      </button>
                    )}

                    {user?.role === "student" && id && (
                      <button
                        className="enroll-button"
                        onClick={() => enroll(id)}
                        disabled={enrollingId === id}
                      >
                        {enrollingId === id
                          ? "Enrolling..."
                          : "Enroll Now"}
                      </button>
                    )}

                  </div>
                </div>
              </article>
            );
          })}

        </div>

        {filtered.length === 0 && !loading && !error && (
          <div className="empty-courses">
            <h2>No Courses Found</h2>
            <p>
              Try another search term or check back later.
            </p>
          </div>
        )}

      </div>
    </StatusMessage>
  );
}
