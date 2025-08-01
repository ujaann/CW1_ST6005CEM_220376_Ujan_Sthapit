
import { Navigate } from "react-router-dom";
import { useAuth } from "../utils/auth_context";

const NotFound = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
    </div>
  ) : (
    <Navigate to="/login" replace />
  );
};

export default NotFound;
