import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks';
import { LoadingScreen } from '../components/common';

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading, dbUser } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingScreen message="Loading..." />;
  }

  // If already authenticated, redirect to appropriate dashboard
  if (isAuthenticated) {
    const from = location.state?.from?.pathname;
    
    if (from) {
      return <Navigate to={from} replace />;
    }

    // Redirect based on role
    switch (dbUser?.role) {
      case 'admin':
        return <Navigate to="/dashboard/admin" replace />;
      case 'vendor':
        return <Navigate to="/dashboard/vendor" replace />;
      default:
        return <Navigate to="/dashboard/user" replace />;
    }
  }

  return children;
};

export default PublicRoute;