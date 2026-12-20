
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import StatusMessage from "../components/StatusMessage";

const courseImages = [
  {
    keywords: ["operating system", "os"],
    image: "photo-1518770660439-4636190af475",
    label: "Operating Systems"
  },
  {
    keywords: ["data structure", "algorithm", "dsa"],
    image: "photo-1515879218367-8466d910aaa4",
    label: "Data Structures"
  },
  {
    keywords: ["dbms", "database", "sql"],
    image: "photo-1544383835-bda2bc66a55d",
    label: "Database"
  },
  {
    keywords: ["javascript"],
    image: "photo-1627398242454-45a1465c2479",
    label: "JavaScript"
  },
  {
    keywords: ["css"],
    image: "photo-1523437113738-bbd3cc89fb19",
    label: "CSS Design"
  },
  {
    keywords: ["html", "web development", "web development"],
    image: "photo-1498050108023-c5249f4df085",
    label: "Web Development"
  },
  {
    keywords: ["python"],
    image: "photo-1526379095098-d400fd0bf935",
    label: "Python"
  },
  {
    keywords: ["java"],
    image: "photo-1517694712202-14dd9538aa97",
    label: "Java"
  },
  {
    keywords: ["c++", "cpp"],
    image: "photo-1555066931-4365d14bab8c",
    label: "C++ Programming"
  },
  {
    keywords: ["typescript"],
    image: "photo-1515879218367-8466d910aaa4",
    label: "TypeScript"
  },
  {
    keywords: ["artificial intelligence", "machine learning", "ai", "ml"],
    image: "photo-1677442136019-21780ecad995",
    label: "Artificial Intelligence"
  },
  {
    keywords: ["network", "computer networks"],
    image: "photo-1558494949-ef010cbdcc31",
    label: "Computer Networks"
  },
  {
    keywords: ["c programming", "programming fundamentals"],
    image: "photo-1515879218367-8466d910aaa4",
    label: "C Programming"
  }
];

const fallbackImage =
  "photo-1516321318423-f06f85e504b3";

function getCourseVisual(course) {
  const text =
    `${course.title || ""} ${course.subject || ""}`.toLowerCase();

  const match = courseImages.find(item =>
    item.keywords.some(keyword => text.includes(keyword))
  );

  return match || {
    image: fallbackImage,
    label: course.subject || "Learning Course"
  };
}

function getImageUrl(imageId) {
  return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=900&q=85`;
}

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    api.get("/courses")
      .then(res => {
        setCourses(Array.isArray(res.data) ? res.data : []);
      })
      .catch(err => {
        setError(
          err.response?.data?.message || "Unable to load courses."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  async function enroll(courseId) {
    try {
      const response = await api.post(`/courses/${courseId}/enroll`);
      alert(response.data.message || "Enrollment successful!");
    } catch (err) {
      alert(err.response?.data?.message || "Enrollment failed.");
    }
  }

  const filtered = courses.filter(course =>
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
              LEARN â€¢ PRACTICE â€¢ GROW
            </span>
            <h1>Explore Courses</h1>
            <p>
              Discover new skills and build your future with free learning courses.
            </p>
          </div>

          <div className="courses-heading-decoration">
            <span>âœ¦</span>
          </div>
        </div>

        <div className="courses-search-wrap">
          <span className="courses-search-icon">âŒ•</span>
          <input
            className="search-input courses-search"
            placeholder="Search courses, subjects or skills..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="courses-result-count">
          Showing <strong>{filtered.length}</strong> courses
        </div>

        <div className="course-grid course-grid-premium">
          {filtered.map((course, index) => {
            const visual = getCourseVisual(course);
            const courseId = course.id || course._id;

            return (
              <article
                className="course-card course-card-premium"
                key={courseId || index}
                style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
              >
                <div className="course-cover">
                  <img
                    src={getImageUrl(visual.image)}
                    alt={`${course.title} course cover`}
                    loading="lazy"
                    onError={e => {
                      e.currentTarget.src = getImageUrl(fallbackImage);
                    }}
                  />

                  <div className="course-cover-overlay" />

                  <span className="course-category-badge">
                    {visual.label}
                  </span>

                  <span className="course-cover-symbol">âœ¦</span>
                </div>

                <div className="course-card-body">
                  <h2>{course.title}</h2>

                  <p className="course-description">
                    {course.description || "Explore this learning course and develop practical skills."}
                  </p>

                  <div className="course-meta">
                    <span>
                      <strong>Subject:</strong> {course.subject || "General"}
                    </span>
                    <span>
                      <strong>Semester:</strong> {course.semester || "All"}
                    </span>
                  </div>

                  <div className="action-buttons course-actions-premium">
                    <Link
                      className="course-view-btn"
                      to={`/courses/${courseId}`}
                    >
                      View Course <span>â†’</span>
                    </Link>

                    {user?.role === "student" && (
                      <button
                        className="course-enroll-btn"
                        onClick={() => enroll(courseId)}
                      >
                        Enroll Now
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="courses-empty">
            <span>âŒ•</span>
            <h2>No courses found</h2>
            <p>Try searching with another course name or subject.</p>
          </div>
        )}
      </div>
    </StatusMessage>
  );
}

