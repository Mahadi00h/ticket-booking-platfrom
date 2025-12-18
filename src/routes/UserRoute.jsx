import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks';
import { LoadingScreen } from '../components/common';

const UserRoute = ({ children }) => {
  const { isAuthenticated, loading, dbUser } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingScreen message="Checking permissions..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Allow only regular users (not admin or vendor)
  if (dbUser?.role !== 'user') {
    // Redirect to appropriate dashboard
    if (dbUser?.role === 'admin') {
      return <Navigate to="/dashboard/admin" replace />;
    }
    if (dbUser?.role === 'vendor') {
      return <Navigate to="/dashboard/vendor" replace />;
    }
  }

  return children;
};

export default UserRoute;