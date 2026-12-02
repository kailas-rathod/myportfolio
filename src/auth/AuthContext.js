import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth, isFirebaseConfigured } from "./firebase";

const AuthContext = createContext(null);
const ADMIN_EMAIL = (process.env.REACT_APP_ADMIN_EMAIL || "kailas.rathod@yahoo.com").toLowerCase();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    return auth.onAuthStateChanged(async (nextUser) => {
      setUser(nextUser || null);
      setIsAdmin(false);

      if (nextUser && nextUser.email && nextUser.email.toLowerCase() === ADMIN_EMAIL) {
        try {
          const token = await nextUser.getIdTokenResult();
          setIsAdmin(token.claims.admin === true);
        } catch {
          setIsAdmin(false);
        }
      }
      setLoading(false);
    });
  }, []);

  const value = useMemo(() => ({
    user,
    isAdmin,
    loading,
    configured: isFirebaseConfigured,
    signIn: (email, password) => {
      if (!auth) throw new Error("Firebase is not configured yet. Follow the setup guide.");
      if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
        throw new Error("This email is not the configured administrator.");
      }
      return auth.signInWithEmailAndPassword(email.trim(), password);
    },
    signOut: () => auth ? auth.signOut() : Promise.resolve(),
  }), [user, isAdmin, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
