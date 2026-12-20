import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Access Denied</h1>
        <p>You do not have permission to open this page.</p>
        <Link to="/">Return to Home</Link>
      </div>
    </div>
  );
}