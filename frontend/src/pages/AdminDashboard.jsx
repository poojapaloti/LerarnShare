
import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [pendingResources, setPendingResources] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingUser, setUpdatingUser] = useState("");
  const [updatingResource, setUpdatingResource] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [statsRes, usersRes, resourcesRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/users"),
        api.get("/admin/resources/pending")
      ]);

      setStats(statsRes.data);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setPendingResources(
        Array.isArray(resourcesRes.data) ? resourcesRes.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return users.filter(user => {
      const matchesSearch =
        !term ||
        user.name?.toLowerCase().includes(term) ||
        user.email?.toLowerCase().includes(term);

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  async function updateUser(userId, changes) {
    try {
      setUpdatingUser(userId);

      const response = await api.patch(
        `/admin/users/${userId}`,
        changes
      );

      const updatedUser = response.data.user;

      setUsers(old =>
        old.map(user =>
          user.id === userId ? updatedUser : user
        )
      );

      await loadStatsOnly();
      alert(response.data.message || "User updated successfully.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to update user."
      );
    } finally {
      setUpdatingUser("");
    }
  }

  async function loadStatsOnly() {
    try {
      const response = await api.get("/admin/stats");
      setStats(response.data);
    } catch (err) {
      console.error("Could not refresh statistics:", err);
    }
  }

  async function approveResource(resourceId, approved) {
    try {
      setUpdatingResource(resourceId);

      const response = await api.patch(
        `/admin/resources/${resourceId}/approval`,
        { approved }
      );

      setPendingResources(old =>
        old.filter(resource => resource.id !== resourceId)
      );

      await loadStatsOnly();

      alert(response.data.message || "Resource updated.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Could not update resource."
      );
    } finally {
      setUpdatingResource("");
    }
  }

  const activeUsers = users.filter(user => user.isActive !== false).length;
  const inactiveUsers = users.length - activeUsers;

  if (loading) {
    return <StatusMessage loading={true} />;
  }

  return (
    <StatusMessage error={error}>
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage users and monitor LearnShare activities.</p>
          </div>

          <button onClick={loadData}>
            Refresh Dashboard
          </button>
        </div>

        <div className="stats-grid">
          {[
            ["Total Users", stats.users],
            ["Students", stats.students],
            ["Teachers", stats.teachers],
            ["Courses", stats.courses],
            ["Resources", stats.resources],
            ["Enrollments", stats.enrollments],
            ["Pending Doubts", stats.pendingDoubts],
            ["Pending Approvals", pendingResources.length]
          ].map(([label, value]) => (
            <div className="stat-card" key={label}>
              <span>{label}</span>
              <h2>{value ?? 0}</h2>
            </div>
          ))}
        </div>

        <section className="content-card">
          <h2>User Account Overview</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <span>Active Users</span>
              <h2>{activeUsers}</h2>
            </div>

            <div className="stat-card">
              <span>Inactive Users</span>
              <h2>{inactiveUsers}</h2>
            </div>
          </div>
        </section>

        <section className="content-card">
          <h2>Registered Users</h2>

          <div className="admin-filters">
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            <select
              value={roleFilter}
              onChange={event => setRoleFilter(event.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="student">Students</option>
              <option value="teacher">Teachers</option>
              <option value="admin">Admins</option>
            </select>
          </div>

          <p>
            Showing {filteredUsers.length} of {users.length} users
          </p>

          {filteredUsers.length === 0 ? (
            <p>No matching users found.</p>
          ) : (
            filteredUsers.map(user => (
              <div className="list-row" key={user.id}>
                <div className="user-details">
                  <strong>{user.name}</strong>
                  <p>{user.email}</p>
                  <span>
                    {user.isActive === false ? "Inactive" : "Active"}
                  </span>
                </div>

                <div className="action-buttons">
                  <select
                    value={user.role}
                    disabled={updatingUser === user.id}
                    onChange={event =>
                      updateUser(user.id, {
                        role: event.target.value
                      })
                    }
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="admin">Admin</option>
                  </select>

                  <button
                    disabled={updatingUser === user.id}
                    onClick={() =>
                      updateUser(user.id, {
                        isActive: user.isActive === false
                      })
                    }
                  >
                    {updatingUser === user.id
                      ? "Updating..."
                      : user.isActive === false
                      ? "Activate"
                      : "Deactivate"}
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="content-card">
          <h2>Pending Resource Approvals</h2>

          {pendingResources.length === 0 ? (
            <p>No resources are waiting for approval.</p>
          ) : (
            pendingResources.map(resource => (
              <div className="list-row" key={resource.id}>
                <div>
                  <strong>{resource.title}</strong>
                  <p>
                    Uploaded by:{" "}
                    {resource.uploader_name || "Unknown"}
                  </p>
                  <p>{resource.subject || resource.description}</p>
                </div>

                <div className="action-buttons">
                  <button
                    disabled={updatingResource === resource.id}
                    onClick={() =>
                      approveResource(resource.id, true)
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="danger-button"
                    disabled={updatingResource === resource.id}
                    onClick={() =>
                      approveResource(resource.id, false)
                    }
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </StatusMessage>
  );
}
