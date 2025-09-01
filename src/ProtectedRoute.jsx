// Protectedroute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "./pages/components/context/Authcontext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // spinner / skeleton optional
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role_id)) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
