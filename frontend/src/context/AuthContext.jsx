import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("expenseTrackerToken");
    if (!token) {
      setAuthLoading(false);
      return;
    }

    apiRequest("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("expenseTrackerToken");
        setUser(null);
      })
      .finally(() => setAuthLoading(false));

    const handleUnauthorized = () => {
      localStorage.removeItem("expenseTrackerToken");
      setUser(null);
    };
    window.addEventListener("expense-tracker:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("expense-tracker:unauthorized", handleUnauthorized);
  }, []);

  const register = async (formData) => {
    const data = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    localStorage.setItem("expenseTrackerToken", data.token);
    setUser(data.user);
    return data.user;
  };

  const login = async (credentials) => {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    localStorage.setItem("expenseTrackerToken", data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("expenseTrackerToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, authLoading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
