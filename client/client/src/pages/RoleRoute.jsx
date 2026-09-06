import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export function RoleRoute({ allowedRole, children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}