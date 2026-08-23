import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * ProtectedRoute — wraps a route and redirects if:
 *   - user is not logged in → /login
 *   - user's type is not in allowedTypes → / (home)
 *
 * @param {string[]} allowedTypes - e.g. ["user"] or ["host"]
 */
export default function ProtectedRoute({ children, allowedTypes = [] }) {
  const { isLoggedIn, user, loading } = useAuth();

  // Don't redirect until the session check completes
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 text-lg">Loading...</p>
      </div>
    );  
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (allowedTypes.length > 0 && !allowedTypes.includes(user?.userType)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
