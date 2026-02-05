import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = localStorage.getItem("crm_logged_user");
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return children;
}

