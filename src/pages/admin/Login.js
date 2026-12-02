import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "./admin.css";

export default function AdminLogin() {
  const { user, isAdmin, signIn, loading, configured } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState(process.env.REACT_APP_ADMIN_EMAIL || "kailas.rathod@yahoo.com");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!loading && user && isAdmin) return <Navigate to="/admin" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err.code === "auth/invalid-credential" || err.code === "auth/wrong-password"
        ? "Email or password is incorrect."
        : err.message || "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="admin-shell">
      <section className="admin-panel">
        <p className="admin-eyebrow">Kailas Rathod · Portfolio</p>
        <h1>Administrator sign in</h1>
        <p>Sign in with the administrator account to manage your portfolio.</p>
        {!configured && <div className="admin-notice">Firebase is not configured yet. Complete the setup steps in <code>FIREBASE_SETUP.md</code> and add the required GitHub Pages build variables.</div>}
        {location.state?.setupRequired && <div className="admin-notice">Firebase configuration is required before sign-in can work.</div>}
        {error && <div className="admin-error" role="alert">{error}</div>}
        <form onSubmit={submit}>
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" disabled={busy || !configured}>{busy ? "Signing in…" : "Sign in"}</button>
        </form>
        <Link to="/">← Back to portfolio</Link>
      </section>
    </main>
  );
}
