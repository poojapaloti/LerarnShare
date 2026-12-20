import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  const links = [
    { path: "/", label: "Dashboard" },
    { path: "/courses", label: "Courses" },
    ...(user?.role === "teacher" || user?.role === "admin" ? [{ path: "/manage-courses", label: "Manage Courses" }] : []),
    { path: "/resources", label: "Resources" },
    ...(user?.role === "teacher" || user?.role === "admin" ? [
      { path: "/upload-resource", label: "Upload Resource" },
      { path: "/manage-quizzes", label: "Manage Quizzes" }
    ] : []),
    { path: "/my-learning", label: "My Learning" },
    { path: "/bookmarks", label: "Bookmarks" },
    { path: "/quizzes", label: "Quizzes" },
    { path: "/doubts", label: "Doubts" },
    { path: "/messages", label: "Teacher Inbox" },
    { path: "/chatbot", label: "AI Chatbot" },
    { path: "/qr-tools", label: "QR Tools" },
    { path: "/certificates", label: "Certificates" },
    { path: "/notifications", label: "Notifications" },
    { path: "/feedback", label: "Feedback" },
    { path: "/profile", label: "Profile" },
    { path: "/quiz-results", label: "Quiz Results" }
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <Link to="/" className="sidebar-brand">LearnShare</Link>

        <div className="user-info">
          <strong>{user?.name}</strong>
          <span>{user?.role}</span>
        </div>

        <nav>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Free Education. Shared Knowledge.</span>
          <strong>{user?.name}</strong>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}