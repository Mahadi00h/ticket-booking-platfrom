import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks';
import { LoadingScreen } from '../components/common';

const VendorRoute = ({ children }) => {
  const { isAuthenticated, loading, dbUser } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen message="Checking permissions..." />;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  if (dbUser?.role !== 'vendor') return <Navigate to="/unauthorized" replace />;
  return children;
};

export default VendorRoute;