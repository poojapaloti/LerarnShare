
import React, { useState } from "react";
import api from "../services/api";

const initialForm = {
  title: "",
  description: "",
  subject: "",
  semester: "",
  external_url: ""
};

const allowedExtensions = [
  ".pdf", ".doc", ".docx", ".ppt", ".pptx",
  ".mp4", ".txt", ".png", ".jpg", ".jpeg"
];

export default function UploadResource() {
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChange(e) {
    setForm(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }

  function handleFileChange(e) {
    const selectedFile = e.target.files?.[0] || null;

    setError("");
    setMessage("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    const extension = selectedFile.name
      .slice(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Unsupported file type.");
      e.target.value = "";
      setFile(null);
      return;
    }

    if (selectedFile.size > 15 * 1024 * 1024) {
      setError("File size must not exceed 15 MB.");
      e.target.value = "";
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }

  async function submit(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!file && !form.external_url.trim()) {
      setError("Please upload a file or provide a resource URL.");
      return;
    }

    setBusy(true);

    try {
      const data = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (file) {
        data.append("file", file);
      }

      const response = await api.post("/resources", data);

      setMessage(
        response.data?.message || "Resource submitted successfully."
      );

      setForm(initialForm);
      setFile(null);
      e.target.reset();
    } catch (err) {
      setError(
        err.response?.data?.message || "Resource upload failed."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="dashboard-page">
      <h1>Upload Learning Resource</h1>

      <p>
        Share study materials with students. Teacher uploads
        are reviewed by an administrator.
      </p>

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
        <h2>Resource Details</h2>

        <form className="form-stack" onSubmit={submit}>
          <label>
            Resource Title
            <input
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Enter resource title"
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the resource"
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

          <label>
            Choose File (Maximum 15 MB)
            <input
              type="file"
              accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.txt,.png,.jpg,.jpeg"
              onChange={handleFileChange}
            />
          </label>

          {file && (
            <p>
              Selected: <strong>{file.name}</strong>
            </p>
          )}

          <p>Or provide an external resource URL:</p>

          <input
            name="external_url"
            type="url"
            value={form.external_url}
            onChange={handleChange}
            placeholder="https://example.com/resource"
          />

          <button
            type="submit"
            className="primary-btn"
            disabled={busy}
          >
            {busy ? "Uploading..." : "Submit Resource"}
          </button>
        </form>
      </section>
    </div>
  );
}
