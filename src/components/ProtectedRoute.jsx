import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/" />;

  if (role && (!userRole || userRole.toUpperCase() !== role.toUpperCase())) {
    return <Navigate to="/home" />;
  }

  return children;
}