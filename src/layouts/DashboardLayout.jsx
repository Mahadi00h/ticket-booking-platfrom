import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Sidebar, DashboardNav } from '../components/layout';
import { useAuth } from '../hooks';
import { LoadingScreen } from '../components/common';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const { loading, isAuthenticated, dbUser } = useAuth();
  const navigate = useNavigate();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Redirect based on role
  useEffect(() => {
    if (!loading && isAuthenticated && dbUser) {
      const currentRole = pathname.split('/')[2]; // Get role from URL
      const userRole = dbUser.role;

      // If user is accessing wrong dashboard, redirect
      if (currentRole && currentRole !== userRole) {
        switch (userRole) {
          case 'admin':
            navigate('/dashboard/admin');
            break;
          case 'vendor':
            navigate('/dashboard/vendor');
            break;
          default:
            navigate('/dashboard/user');
        }
      }
    }
  }, [loading, isAuthenticated, dbUser, pathname, navigate]);

  if (loading) {
    return <LoadingScreen message="Loading dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
          {/* Dashboard Navbar */}
          <DashboardNav onMenuClick={() => setIsSidebarOpen(true)} />

          {/* Page Content */}
          <main className="flex-1 p-4 lg:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;