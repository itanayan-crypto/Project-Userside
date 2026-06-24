import { Navigate, useLocation } from 'react-router-dom';
import { isLoggedIn } from '../utils/adminAuth';

// Mirrors the original fmRequireAuth() guard: bounces to the admin
// login screen if there's no active session.
function RequireAdminAuth({ children }) {
  const location = useLocation();

  if (!isLoggedIn()) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
}

export default RequireAdminAuth;
