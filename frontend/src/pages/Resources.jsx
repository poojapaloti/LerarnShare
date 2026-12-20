
import React, { useEffect, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("ALL");

  async function loadResources(searchValue = "") {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/resources", {
        params: { search: searchValue }
      });

      // Display downloadable files only.
      const files = (response.data.resources || []).filter(
        resource =>
          !resource.external_url &&
          resource.file_path &&
          ["PDF", "PPT", "DOC", "VIDEO", "OTHER"].includes(
            String(resource.resource_type || "OTHER").toUpperCase()
          )
      );

      setResources(files);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load learning resources."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadResources();
  }, []);

  async function downloadResource(resource) {
    try {
      const response = await api.get(
        `/resources/${resource.id}/download`,
        { responseType: "blob" }
      );

      const blobUrl = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");

      const extension = {
        PDF: ".pdf",
        PPT: ".pptx",
        DOC: ".docx",
        VIDEO: ".mp4"
      };

      const ext = extension[
        String(resource.resource_type || "").toUpperCase()
      ] || "";

      const title = String(resource.title || "LearnShare Resource")
        .replace(/[<>:"/\\|?*]/g, "")
        .trim();

      link.href = blobUrl;
      link.download = title + ext;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("Download error:", err);
      alert("Download failed. Please try again.");
    }
  }

  async function bookmarkResource(id) {
    try {
      await api.post(`/bookmarks/resource/${id}`);
      alert("Resource added to bookmarks.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Could not bookmark resource."
      );
    }
  }

  function handleSearch(event) {
    const value = event.target.value;
    setSearch(value);
    loadResources(value);
  }

  const filteredResources = resources.filter(resource => {
    if (selectedType === "ALL") return true;

    return String(resource.resource_type || "").toUpperCase() === selectedType;
  });

  const pdfCount = resources.filter(
    r => String(r.resource_type).toUpperCase() === "PDF"
  ).length;

  const pptCount = resources.filter(
    r => String(r.resource_type).toUpperCase() === "PPT"
  ).length;

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page resources-page">

        <div className="resources-header">
          <div>
            <span className="resources-eyebrow">
              LEARNSHARE LIBRARY
            </span>
            <h1>Learning Resources</h1>
            <p>
              Explore subject-wise study notes and presentations
              prepared to support your learning.
            </p>
          </div>
        </div>

        <div className="resource-stats">
          <div className="resource-stat-card">
            <span>Total Materials</span>
            <strong>{resources.length}</strong>
          </div>

          <div className="resource-stat-card">
            <span>PDF Notes</span>
            <strong>{pdfCount}</strong>
          </div>

          <div className="resource-stat-card">
            <span>Presentations</span>
            <strong>{pptCount}</strong>
          </div>
        </div>

        <div className="resource-toolbar">
          <input
            className="search-input"
            type="text"
            placeholder="Search by subject or material name..."
            value={search}
            onChange={handleSearch}
          />

          <select
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
            className="resource-filter"
          >
            <option value="ALL">All materials</option>
            <option value="PDF">PDF notes</option>
            <option value="PPT">Presentations</option>
          </select>
        </div>

        <div className="resource-grid">
          {filteredResources.map(resource => {
            const type = String(
              resource.resource_type || "OTHER"
            ).toUpperCase();

            const icon =
              type === "PDF" ? "📕" :
              type === "PPT" ? "📊" :
              type === "VIDEO" ? "🎬" : "📄";

            return (
              <article
                className="resource-card"
                key={resource.id}
              >
                <div className="resource-card-top">
                  <div className="resource-icon">{icon}</div>
                  <span className="resource-type-badge">
                    {type}
                  </span>
                </div>

                <h2>{resource.title}</h2>

                <p className="resource-description">
                  {resource.description || "LearnShare study material"}
                </p>

                <div className="resource-information">
                  <p>
                    <strong>Subject:</strong>{" "}
                    {resource.subject || "General"}
                  </p>

                  <p>
                    <strong>Semester:</strong>{" "}
                    {resource.semester || "Not specified"}
                  </p>

                  <p>
                    <strong>Uploaded by:</strong>{" "}
                    {resource.uploader_name || "LearnShare Teacher"}
                  </p>

                  <p>
                    <strong>Downloads:</strong>{" "}
                    {resource.download_count || 0}
                  </p>
                </div>

                <div className="action-buttons">
                  <button
                    onClick={() => downloadResource(resource)}
                  >
                    ⬇ Download
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => bookmarkResource(resource.id)}
                  >
                    ♡ Bookmark
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {!loading && !error && filteredResources.length === 0 && (
          <div className="resource-empty">
            <h2>No learning materials found</h2>
            <p>
              Try another search or select a different material type.
            </p>
          </div>
        )}

      </div>
    </StatusMessage>
  );
}
