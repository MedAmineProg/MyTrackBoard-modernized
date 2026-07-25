import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Real guard: redirect to /login unless the user is authenticated.
export default function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
