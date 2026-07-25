import { createContext, useContext, useState, useCallback } from "react";
import LoginService from "../service/LoginService";

const AuthContext = createContext(null);

// The real session lives in httpOnly cookies (not readable by JS). We keep a
// non-sensitive user profile in localStorage purely as the "logged in" signal
// for the UI; the axios interceptor handles expiry/refresh.
const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  const login = useCallback(async (credentials) => {
    const res = await LoginService.create(credentials);
    const profile = res.data.data;
    localStorage.setItem("user", JSON.stringify(profile));
    setUser(profile);
    return profile;
  }, []);

  const logout = useCallback(async () => {
    try {
      await LoginService.logout();
    } finally {
      localStorage.removeItem("user");
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
