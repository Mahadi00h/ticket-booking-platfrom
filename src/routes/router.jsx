import { createBrowserRouter } from 'react-router-dom';

// Layouts
import { MainLayout, DashboardLayout, AuthLayout } from '../layouts';

// Route Guards
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';
import VendorRoute from './VendorRoute';
import UserRoute from './UserRoute';
import PublicRoute from './PublicRoute';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Contact from '../pages/public/Contact';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Ticket Pages
import AllTickets from '../pages/tickets/AllTickets';
import TicketDetails from '../pages/tickets/TicketDetails';

// User Dashboard Pages
import UserOverview from '../pages/dashboard/user/UserOverview';
import UserProfile from '../pages/dashboard/user/UserProfile';
import MyBookedTickets from '../pages/dashboard/user/MyBookedTickets';
import TransactionHistory from '../pages/dashboard/user/TransactionHistory';

// Vendor Dashboard Pages
import VendorOverview from '../pages/dashboard/vendor/VendorOverview';
import VendorProfile from '../pages/dashboard/vendor/VendorProfile';
import AddTicket from '../pages/dashboard/vendor/AddTicket';
import MyAddedTickets from '../pages/dashboard/vendor/MyAddedTickets';
import UpdateTicket from '../pages/dashboard/vendor/UpdateTicket';
import RequestedBookings from '../pages/dashboard/vendor/RequestedBookings';
import RevenueOverview from '../pages/dashboard/vendor/RevenueOverview';

// Admin Dashboard Pages
import AdminOverview from '../pages/dashboard/admin/AdminOverview';
import AdminProfile from '../pages/dashboard/admin/AdminProfile';
import ManageTickets from '../pages/dashboard/admin/ManageTickets';
import ManageUsers from '../pages/dashboard/admin/ManageUsers';
import AdvertiseTickets from '../pages/dashboard/admin/AdvertiseTickets';

// Error Pages
import NotFound from '../pages/errors/NotFound';
import Unauthorized from '../pages/errors/Unauthorized';
import ServerError from '../pages/errors/ServerError';

const router = createBrowserRouter([
  // Main Layout Routes
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ServerError />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'tickets',
        element: (
          <PrivateRoute>
            <AllTickets />
          </PrivateRoute>
        ),
      },
      {
        path: 'tickets/:id',
        element: (
          <PrivateRoute>
            <TicketDetails />
          </PrivateRoute>
        ),
      },
    ],
  },

  // Auth Layout Routes
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        ),
      },
      {
        path: 'register',
        element: (
          <PublicRoute>
            <Register />
          </PublicRoute>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        ),
      },
    ],
  },

  // User Dashboard Routes
  {
    path: '/dashboard/user',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <UserOverview />,
      },
      {
        path: 'profile',
        element: <UserProfile />,
      },
      {
        path: 'bookings',
        element: <MyBookedTickets />,
      },
      {
        path: 'transactions',
        element: <TransactionHistory />,
      },
    ],
  },

  // Vendor Dashboard Routes
  {
    path: '/dashboard/vendor',
    element: (
      <VendorRoute>
        <DashboardLayout />
      </VendorRoute>
    ),
    children: [
      {
        index: true,
        element: <VendorOverview />,
      },
      {
        path: 'profile',
        element: <VendorProfile />,
      },
      {
        path: 'add-ticket',
        element: <AddTicket />,
      },
      {
        path: 'my-tickets',
        element: <MyAddedTickets />,
      },
      {
        path: 'update-ticket/:id',
        element: <UpdateTicket />,
      },
      {
        path: 'requests',
        element: <RequestedBookings />,
      },
      {
        path: 'revenue',
        element: <RevenueOverview />,
      },
    ],
  },

  // Admin Dashboard Routes
  {
    path: '/dashboard/admin',
    element: (
      <AdminRoute>
        <DashboardLayout />
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: <AdminOverview />,
      },
      {
        path: 'profile',
        element: <AdminProfile />,
      },
      {
        path: 'tickets',
        element: <ManageTickets />,
      },
      {
        path: 'users',
        element: <ManageUsers />,
      },
      {
        path: 'advertise',
        element: <AdvertiseTickets />,
      },
    ],
  },

  // Error Pages
  {
    path: '/unauthorized',
    element: <Unauthorized />,
  },
  {
    path: '/error',
    element: <ServerError />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;