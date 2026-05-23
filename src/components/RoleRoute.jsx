import { useAuth0 } from "@auth0/auth0-react";
import { Navigate } from "react-router-dom";
import { getUserRoles } from "../auth/roles";

export default function RoleRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, isLoading, user } = useAuth0();

  if (isLoading) {
    return <p style={{ padding: "24px" }}>Cargando...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const roles = getUserRoles(user);
  const isAllowed = allowedRoles.some((role) => roles.includes(role));

  if (!isAllowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}