
import React, { useEffect, useState } from "react";
import api from "../services/api";

const initialForm = {
  name: "",
  phone: "",
  college: "",
  department: "",
  semester: "",
  bio: ""
};

export default function Profile() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const response = await api.get("/users/profile");

        if (active) {
          setForm({
            ...initialForm,
            ...response.data.user
          });
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            "Could not load profile."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  }

  async function save(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      setSaving(true);

      const response = await api.put("/users/profile", {
        name: form.name,
        phone: form.phone,
        college: form.college,
        department: form.department,
        semester: form.semester,
        bio: form.bio
      });

      if (response.data?.success) {
        const updatedUser = response.data.user || {};

        const existingUser = JSON.parse(
          localStorage.getItem("learnshare_user") || "{}"
        );

        localStorage.setItem(
          "learnshare_user",
          JSON.stringify({
            ...existingUser,
            ...updatedUser
          })
        );

        setForm(previous => ({
          ...previous,
          ...updatedUser
        }));

        setMessage("Profile updated successfully.");
      } else {
        setError(
          response.data?.message || "Profile update failed."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not update profile."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <h1>My Profile</h1>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <h1>My Profile</h1>
      <p>Manage your LearnShare account information.</p>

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
        <form className="form-stack" onSubmit={save}>
          {["name", "phone", "college", "department", "semester"].map(key => (
            <label key={key}>
              {key.charAt(0).toUpperCase() + key.slice(1)}

              <input
                name={key}
                type={key === "semester" ? "number" : "text"}
                value={form[key] ?? ""}
                onChange={handleChange}
              />
            </label>
          ))}

          <label>
            Bio
            <textarea
              name="bio"
              value={form.bio ?? ""}
              onChange={handleChange}
              placeholder="Tell us about yourself..."
            />
          </label>

          <button
            type="submit"
            className="primary-btn"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </section>
    </div>
  );
}
