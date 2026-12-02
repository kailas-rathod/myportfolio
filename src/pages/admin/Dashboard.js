import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "./admin.css";

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const logout = async () => {
    try { await signOut(); } catch { /* Firebase will report sign-out errors through its SDK. */ }
  };

  return (
    <main className="admin-shell">
      <section className="admin-panel">
        <p className="admin-eyebrow">Kailas Rathod · Portfolio</p>
        <h1>Admin dashboard</h1>
        <p>Signed in as <strong>{user?.email}</strong>.</p>
        <div className="admin-notice">Your administrator sign-in is active. Portfolio content editing and message storage are not enabled yet; this dashboard intentionally does not expose public data-write operations.</div>
        <div className="admin-actions">
          <Link to="/">View portfolio</Link>
          <button type="button" onClick={logout}>Sign out</button>
        </div>
      </section>
    </main>
  );
}
