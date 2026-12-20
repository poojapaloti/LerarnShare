
import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [pendingResources, setPendingResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updating, setUpdating] = useState("");

  async function loadData() {
    try {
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
    return users.filter(user => {
      const term = search.toLowerCase();

      const matchesSearch =
        (user.name || "").toLowerCase().includes(term) ||
        (user.email || "").toLowerCase().includes(term);

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && user.isActive !== false) ||
        (statusFilter === "inactive" && user.isActive === false);

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  async function updateUser(userId, changes) {
    try {
      setUpdating(userId);

      const response = await api.patch(
        `/admin/users/${userId}`,
        changes
      );

      setUsers(old =>
        old.map(user =>
          user.id === userId ? response.data.user : user
        )
      );

      alert(response.data.message || "User updated successfully.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to update user."
      );
    } finally {
      setUpdating("");
    }
  }

  async function approveResource(id, approved) {
    try {
      const response = await api.patch(
        `/admin/resources/${id}/approval`,
        { approved }
      );

      setPendingResources(old =>
        old.filter(resource => resource.id !== id)
      );

      alert(response.data.message || "Resource updated.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to update resource."
      );
    }
  }

  return (
    <StatusMessage loading={loading} error={error}>
      <div className="dashboard-page">
        <h1>Admin Dashboard</h1>
        <p>Manage LearnShare platform activities.</p>

        <div className="stats-grid">
          {[
            ["Total Users", stats.users],
            ["Students", stats.students],
            ["Teachers", stats.teachers],
            ["Courses", stats.courses],
            ["Resources", stats.resources],
            ["Enrollments", stats.enrollments],
            ["Pending Doubts", stats.pendingDoubts]
          ].map(([label, value]) => (
            <div className="stat-card" key={label}>
              <span>{label}</span>
              <h2>{value ?? 0}</h2>
            </div>
          ))}
        </div>

        <section className="content-card">
          <h2>Pending Resource Approvals</h2>

          {pendingResources.length === 0 ? (
            <p>No pending resources.</p>
          ) : (
            pendingResources.map(resource => (
              <div className="list-row" key={resource.id}>
                <div>
                  <strong>{resource.title}</strong>
                  <p>
                    Uploaded by: {resource.uploader_name || "Unknown"}
                  </p>
                </div>

                <div className="action-buttons">
                  <button
                    onClick={() =>
                      approveResource(resource.id, true)
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="danger-button"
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

        <section className="content-card">
          <h2>Registered Users</h2>
          <p>Search and manage registered users.</p>

          <div className="admin-user-filters">
            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="student">Students</option>
              <option value="teacher">Teachers</option>
              <option value="admin">Admins</option>
            </select>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button onClick={loadData}>Refresh Users</button>
          </div>

          <p>
            Showing {filteredUsers.length} of {users.length} users.
          </p>

          {filteredUsers.length === 0 ? (
            <p>No matching users found.</p>
          ) : (
            filteredUsers.map(user => (
              <div className="list-row admin-user-row" key={user.id}>
                <div>
                  <strong>{user.name}</strong>
                  <p>{user.email}</p>
                  <span>
                    Account:{" "}
                    {user.isActive === false ? "Inactive" : "Active"}
                  </span>
                </div>

                <div className="action-buttons">
                  <select
                    value={user.role}
                    disabled={updating === user.id}
                    onChange={e =>
                      updateUser(user.id, {
                        role: e.target.value
                      })
                    }
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="admin">Admin</option>
                  </select>

                  <button
                    disabled={updating === user.id}
                    className={
                      user.isActive === false
                        ? ""
                        : "danger-button"
                    }
                    onClick={() =>
                      updateUser(user.id, {
                        isActive: user.isActive === false
                          ? true
                          : false
                      })
                    }
                  >
                    {updating === user.id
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
      </div>
    </StatusMessage>
  );
}
