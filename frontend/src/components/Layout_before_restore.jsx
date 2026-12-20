
import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const dashboardLinks = [
  { path: "/", label: "Dashboard", icon: "▦" }
];

export default function Layout() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const role = user?.role || "student";
  const isTeacher = role === "teacher";
  const isAdmin = role === "admin";
  const isStudent = role === "student";

  const groups = [
    {
      title: "OVERVIEW",
      links: dashboardLinks
    },
    {
      title: "LEARNING",
      links: [
        { path: "/courses", label: "Explore Courses", icon: "▤" },
        { path: "/resources", label: "Study Resources", icon: "▧" },
        ...(isStudent
          ? [
              { path: "/my-learning", label: "My Learning", icon: "◷" },
              { path: "/bookmarks", label: "Bookmarks", icon: "☆" }
            ]
          : []),
        { path: "/quizzes", label: "Quizzes", icon: "✓" },
        { path: "/quiz-results", label: "Quiz Results", icon: "▥" },
        { path: "/certificates", label: "Certificates", icon: "♧" }
      ]
    },
    {
      title: "COMMUNITY",
      links: [
        { path: "/doubts", label: "Discussion & Doubts", icon: "◎" },
        { path: "/messages", label: "Teacher Inbox", icon: "✉" },
        { path: "/chatbot", label: "AI Learning Assistant", icon: "✧" }
      ]
    },
    {
      title: "TOOLS",
      links: [
        { path: "/qr-tools", label: "QR Tools", icon: "▦" },
        { path: "/notifications", label: "Notifications", icon: "♢" },
        { path: "/feedback", label: "Feedback", icon: "♡" }
      ]
    },
    ...(isTeacher || isAdmin
      ? [
          {
            title: "TEACHING",
            links: [
              { path: "/manage-courses", label: "Manage Courses", icon: "▤" },
              { path: "/upload-resource", label: "Upload Resources", icon: "⇧" },
              { path: "/manage-quizzes", label: "Manage Quizzes", icon: "☷" }
            ]
          }
        ]
      : []),
    ...(isAdmin
      ? [
          {
            title: "ADMINISTRATION",
            links: [
              { path: "/admin", label: "Admin Dashboard", icon: "⚙" }
            ]
          }
        ]
      : [])
  ];

  const filteredGroups = groups
    .map(group => ({
      ...group,
      links: group.links.filter(link =>
        link.label.toLowerCase().includes(search.toLowerCase())
      )
    }))
    .filter(group => group.links.length > 0);

  const initials = (user?.name || "User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join("");

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-layout">
      {menuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={closeMenu}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <Link to="/" className="sidebar-brand" onClick={closeMenu}>
          <span className="brand-symbol">L</span>
          <span>
            Learn<span className="brand-highlight">Share</span>
            <small>LEARN • GROW • SHARE</small>
          </span>
        </Link>

        <div className="sidebar-profile">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-details">
            <strong>{user?.name || "Learner"}</strong>
            <span>{role} account</span>
          </div>
          <span className="online-indicator" title="Signed in" />
        </div>

        <div className="sidebar-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Find a page..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            aria-label="Search navigation"
          />
          <kbd>/</kbd>
        </div>

        <nav className="sidebar-navigation">
          {filteredGroups.map(group => (
            <div className="nav-group" key={group.title}>
              <p className="nav-group-title">{group.title}</p>

              {group.links.map(link => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "nav-link-active" : ""}`
                  }
                >
                  <span className="nav-icon">{link.icon}</span>
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          ))}

          {filteredGroups.length === 0 && (
            <p className="nav-empty">No matching pages found.</p>
          )}
        </nav>

        <div className="sidebar-bottom">
          <Link
            to="/profile"
            className="sidebar-settings"
            onClick={closeMenu}
          >
            <span>⚙</span> Account Settings
          </Link>

          <button className="logout-button" onClick={logout}>
            <span>↪</span> Sign Out
          </button>

          <div className="sidebar-footer">
            <span>LearnShare Platform</span>
            <span>Version 1.0</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
            >
              ☰
            </button>
            <div>
              <span className="topbar-eyebrow">LEARNING MANAGEMENT PLATFORM</span>
              <p className="topbar-heading">Your learning workspace</p>
            </div>
          </div>

          <div className="topbar-actions">
            <Link
              to="/notifications"
              className="topbar-icon-button"
              title="Notifications"
              aria-label="Notifications"
            >
              ♢
            </Link>

            <Link to="/profile" className="topbar-user">
              <span className="topbar-avatar">{initials}</span>
              <span className="topbar-user-details">
                <strong>{user?.name || "User"}</strong>
                <small>{role}</small>
              </span>
              <span className="topbar-chevron">⌄</span>
            </Link>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>

        <footer className="main-footer">
          <span>© {new Date().getFullYear()} LearnShare</span>
          <span>Free Education. Shared Knowledge.</span>
        </footer>
      </main>
    </div>
  );
}
