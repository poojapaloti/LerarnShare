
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
              LEARN • PRACTICE • GROW
            </span>
            <h1>Explore Courses</h1>
            <p>
              Discover new skills and build your future with free learning courses.
            </p>
          </div>

          <div className="courses-heading-decoration">
            <span>✦</span>
          </div>
        </div>

        <div className="courses-search-wrap">
          <span className="courses-search-icon">⌕</span>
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

                  <span className="course-cover-symbol">✦</span>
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
                      View Course <span>→</span>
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
            <span>⌕</span>
            <h2>No courses found</h2>
            <p>Try searching with another course name or subject.</p>
          </div>
        )}
      </div>
    </StatusMessage>
  );
}

/* =========================================
   PREMIUM COURSE IMAGE CARDS
========================================= */

.courses-page-premium {
  max-width: 1500px;
  margin: 0 auto;
}

.courses-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 26px;
}

.courses-eyebrow {
  display: inline-block;
  color: #7659e9;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  margin-bottom: 8px;
}

.courses-heading h1 {
  margin: 0 0 8px;
  font-size: clamp(27px, 3vw, 36px);
}

.courses-heading p {
  margin: 0;
}

.courses-heading-decoration {
  width: 65px;
  height: 65px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  color: white;
  font-size: 32px;
  background: linear-gradient(135deg, #7055e8, #ad8bff);
  box-shadow: 0 12px 30px rgba(112,85,232,.25);
  animation: softFloat 4s ease-in-out infinite;
}

.courses-search-wrap {
  position: relative;
  max-width: 620px;
  margin-bottom: 17px;
}

.courses-search {
  width: 100%;
  padding: 16px 18px 16px 48px;
  border: 1px solid #e5e0f5;
  border-radius: 13px;
  background: rgba(255,255,255,.95);
  box-shadow: 0 5px 18px rgba(54,37,112,.05);
}

.courses-search-icon {
  position: absolute;
  z-index: 1;
  left: 17px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 25px;
  color: #8065e9;
}

.courses-result-count {
  color: #77778f;
  font-size: 13px;
  margin: 18px 0;
}

.courses-result-count strong {
  color: #6045d4;
}

.course-grid-premium {
  align-items: stretch;
  gap: 24px;
}

.course-card-premium {
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(225,220,245,.9);
  background: #fff;
  border-radius: 19px;
  animation: fadeUp .55s ease both;
}

.course-cover {
  height: 180px;
  width: 100%;
  overflow: hidden;
  position: relative;
  background: linear-gradient(135deg, #28204e, #7658df);
}

.course-cover img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .65s cubic-bezier(.2,.7,.2,1);
}

.course-card-premium:hover .course-cover img {
  transform: scale(1.09);
}

.course-cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(19,16,42,.03) 15%,
    rgba(19,16,42,.7) 100%
  );
}

.course-category-badge {
  position: absolute;
  left: 15px;
  bottom: 15px;
  color: #fff;
  background: rgba(28,23,61,.65);
  border: 1px solid rgba(255,255,255,.25);
  backdrop-filter: blur(10px);
  border-radius: 30px;
  padding: 7px 12px;
  font-size: 11px;
  font-weight: 700;
}

.course-cover-symbol {
  position: absolute;
  right: 17px;
  top: 14px;
  color: white;
  font-size: 23px;
  text-shadow: 0 2px 10px rgba(0,0,0,.3);
}

.course-card-body {
  padding: 20px;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.course-card-premium h2 {
  margin: 0 0 10px;
  font-size: 19px;
  line-height: 1.4;
  color: #201b3d;
}

.course-card-premium .course-description {
  color: #77758a;
  font-size: 13px;
  line-height: 1.65;
  margin: 0 0 14px;
  flex: 1;
}

.course-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: #77758a;
  font-size: 12px;
  padding: 12px 0;
  border-top: 1px solid #f0edf8;
}

.course-meta strong {
  color: #484264;
}

.course-actions-premium {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.course-actions-premium .course-view-btn,
.course-actions-premium .course-enroll-btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  min-height: 43px;
  padding: 10px 15px;
  flex: 1;
  border-radius: 10px;
  text-align: center;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: transform .25s ease, box-shadow .25s ease,
              background .25s ease;
}

/* VIEW COURSE: navy with white text */

.course-actions-premium .course-view-btn {
  color: #fff !important;
  background: linear-gradient(120deg, #252047, #40366f) !important;
  border: 1px solid #40366f;
  opacity: 1 !important;
}

/* ENROLL NOW: bright violet gradient */

.course-actions-premium .course-enroll-btn {
  color: #fff !important;
  background: linear-gradient(120deg, #6546df, #9870f5) !important;
  border: 1px solid #7654e9;
  opacity: 1 !important;
}

.course-actions-premium .course-view-btn:hover,
.course-actions-premium .course-enroll-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 9px 22px rgba(91,66,190,.25);
}

.course-actions-premium .course-view-btn:hover {
  background: linear-gradient(120deg, #40366f, #59499c) !important;
}

.course-actions-premium .course-enroll-btn:hover {
  background: linear-gradient(120deg, #7957ed, #a483ff) !important;
}

.courses-empty {
  padding: 55px 20px;
  text-align: center;
  border: 1px dashed #cfc5f2;
  background: rgba(255,255,255,.75);
  border-radius: 18px;
}

.courses-empty > span {
  font-size: 38px;
  color: #7659e9;
}

.courses-empty h2 {
  color: #282044;
}

.courses-empty p {
  color: #77778f;
}

@media (max-width: 650px) {
  .courses-heading-decoration {
    width: 48px;
    height: 48px;
    font-size: 24px;
  }

  .course-cover {
    height: 155px;
  }

  .course-card-body {
    padding: 16px;
  }

  .course-actions-premium {
    flex-direction: column;
  }

  .course-actions-premium .course-view-btn,
  .course-actions-premium .course-enroll-btn {
    width: 100%;
  }
}
