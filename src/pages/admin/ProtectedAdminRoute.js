import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

export default function ProtectedAdminRoute({ children }) {
  const { user, isAdmin, loading, configured } = useAuth();

  if (loading) return <main className="admin-shell"><p>Checking administrator access…</p></main>;
  if (!configured) return <Navigate to="/admin/login" replace state={{ setupRequired: true }} />;
  if (!user) return <Navigate to="/admin/login" replace />;
  if (!isAdmin) return <main className="admin-shell"><h1>Access denied</h1><p>This account has not been granted administrator permissions.</p></main>;
  return children;
}
