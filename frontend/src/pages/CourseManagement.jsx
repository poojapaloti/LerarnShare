
import React, { useCallback, useEffect, useState } from "react";
import api from "../services/api";

const emptyForm = {
  title: "",
  description: "",
  subject: "",
  semester: ""
};

export default function CourseManagement() {
  const [form, setForm] = useState(emptyForm);
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [actionId, setActionId] = useState(null);

  const loadCourses = useCallback(async () => {
    try {
      setError("");

      const response = await api.get("/courses");
      const currentUser = JSON.parse(
        localStorage.getItem("learnshare_user") || "{}"
      );

      const allCourses = Array.isArray(response.data)
        ? response.data
        : [];

      setCourses(
        allCourses.filter(course =>
          currentUser.role === "admin" ||
          String(course.teacher_id?._id || course.teacher_id) ===
            String(currentUser.id)
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load courses."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  function handleChange(e) {
    setForm(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }

  function startEdit(course) {
    setEditingId(course.id);

    setForm({
      title: course.title || "",
      description: course.description || "",
      subject: course.subject || "",
      semester: course.semester ?? ""
    });

    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
  }

  async function submit(e) {
    e.preventDefault();

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const payload = {
        ...form,
        semester: form.semester === "" ? undefined : Number(form.semester)
      };

      if (editingId) {
        await api.put(`/courses/${editingId}`, payload);
        setMessage("Course updated successfully.");
      } else {
        await api.post("/courses", payload);
        setMessage("Course created successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadCourses();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not save course."
      );
    } finally {
      setBusy(false);
    }
  }

  async function toggle(course) {
    setActionId(course.id);
    setError("");
    setMessage("");

    try {
      const nextStatus =
        course.status === "active" ? "inactive" : "active";

      await api.put(`/courses/${course.id}`, {
        status: nextStatus
      });

      setMessage(`Course ${nextStatus} successfully.`);
      await loadCourses();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update course status."
      );
    } finally {
      setActionId(null);
    }
  }

  async function remove(course) {
    if (!window.confirm(`Delete "${course.title}"?`)) return;

    setActionId(course.id);
    setError("");
    setMessage("");

    try {
      await api.delete(`/courses/${course.id}`);

      setMessage("Course deleted successfully.");

      if (editingId === course.id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      await loadCourses();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete course."
      );
    } finally {
      setActionId(null);
    }
  }

  async function addLesson(course) {
    const title = window.prompt("Enter lesson title:");

    if (!title?.trim()) return;

    const description =
      window.prompt("Enter lesson description (optional):") || "";

    setActionId(course.id);
    setError("");
    setMessage("");

    try {
      await api.post(`/courses/${course.id}/lessons`, {
        title: title.trim(),
        description
      });

      setMessage(`Lesson added to ${course.title}.`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not add lesson."
      );
    } finally {
      setActionId(null);
    }
  }

  return (
    <div className="dashboard-page">
      <h1>Course Management</h1>
      <p>Create, edit and manage your learning courses.</p>

      {message && (
        <div className="success-message" role="status">
          ✓ {message}
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <section className="content-card">
        <h2>{editingId ? "Edit Course" : "Create a Course"}</h2>

        <form className="form-stack" onSubmit={submit}>
          <label>
            Course Title
            <input
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Enter course title"
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe this course"
            />
          </label>

          <label>
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Enter subject"
            />
          </label>

          <label>
            Semester
            <input
              name="semester"
              type="number"
              min="1"
              max="12"
              value={form.semester}
              onChange={handleChange}
              placeholder="Enter semester"
            />
          </label>

          <div className="action-buttons">
            <button
              type="submit"
              className="primary-btn"
              disabled={busy}
            >
              {busy
                ? "Saving..."
                : editingId
                  ? "Update Course"
                  : "Create Course"}
            </button>

            {editingId && (
              <button
                type="button"
                className="secondary-btn"
                onClick={cancelEdit}
                disabled={busy}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="content-card">
        <h2>My Courses ({courses.length})</h2>

        {loading ? (
          <p>Loading courses...</p>
        ) : courses.length === 0 ? (
          <p>You have not created any courses yet.</p>
        ) : (
          courses.map(course => (
            <div className="list-row" key={course.id}>
              <div>
                <strong>{course.title}</strong>
                <p>
                  {course.subject || "General"} ·{" "}
                  {course.status || "active"}
                </p>
                <small>
                  {course.description || "No description available."}
                </small>
              </div>

              <div className="action-buttons">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => startEdit(course)}
                  disabled={actionId === course.id}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => addLesson(course)}
                  disabled={actionId === course.id}
                >
                  {actionId === course.id ? "Working..." : "Add Lesson"}
                </button>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => toggle(course)}
                  disabled={actionId === course.id}
                >
                  {course.status === "active" ? "Deactivate" : "Activate"}
                </button>

                <button
                  type="button"
                  className="danger-btn"
                  onClick={() => remove(course)}
                  disabled={actionId === course.id}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
