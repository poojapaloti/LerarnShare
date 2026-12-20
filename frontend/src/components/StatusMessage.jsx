
import React from "react";

export default function StatusMessage({ loading, error, children }) {
  if (loading) {
    return <div className="content-card">Loading, please wait...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return children;
}
