import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, authLoading } = useAuth();
  if (authLoading) return <div className="auth-loading">Loading your account...</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
