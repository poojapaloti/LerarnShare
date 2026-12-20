
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    role: "student",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const loggedInUser = await login(form.email, form.password);

      const actualRole = String(loggedInUser?.role || "").toLowerCase();

      // Check whether the selected role matches the database role.
      if (actualRole !== form.role) {
        logout();
        setError(
          `This account is registered as ${actualRole || "an unknown role"}. Please select the correct login option.`
        );
        return;
      }

      if (actualRole === "admin") {
        navigate("/admin");
      } else if (actualRole === "teacher") {
        navigate("/teacher");
      } else if (actualRole === "student") {
        navigate("/student");
      } else {
        logout();
        setError("Invalid account role. Please contact the administrator.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand-logo">LearnShare</div>

        <h1>Welcome Back!</h1>
        <p>Login to continue your learning journey.</p>

        <form onSubmit={handleSubmit}>
          <label>Login As</label>

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            required
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : `Login as ${form.role}`}
          </button>
        </form>

        <p className="auth-bottom">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
