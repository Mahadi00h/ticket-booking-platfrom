import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { HiTicket, HiCurrencyDollar, HiClipboardList, HiCheckCircle, HiPlus } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import {
  DashboardHeader,
  WelcomeCard,
  StatsCard,
} from '../../../components/dashboard/shared';
import { RevenueChart, SalesChart } from '../../../components/dashboard/vendor';
import { Card, Button, Spinner } from '../../../components/common';

const VendorOverview = () => {
  const axiosSecure = useAxiosSecure();

  // Fetch vendor stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['vendor-stats'],
    queryFn: async () => {
      const response = await axiosSecure.get('/tickets/vendor/stats');
      return response.data.data;
    },
  });

  // Fetch booking stats
  const { data: bookingStats } = useQuery({
    queryKey: ['vendor-booking-stats'],
    queryFn: async () => {
      const response = await axiosSecure.get('/bookings/vendor/stats');
      return response.data.data;
    },
  });

  // Fetch revenue data
  const { data: revenueData, isLoading: revenueLoading } = useQuery({
    queryKey: ['vendor-revenue'],
    queryFn: async () => {
      const response = await axiosSecure.get('/payments/vendor/revenue');
      return response.data.data;
    },
  });

  const quickStats = [
    { value: stats?.totalTickets || 0, label: 'Tickets' },
    { value: stats?.totalRevenue ? `$${stats.totalRevenue.toFixed(0)}` : '$0', label: 'Revenue' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <WelcomeCard quickStats={quickStats} />

      {/* Quick Action */}
      <Card className="bg-gradient-to-r from-secondary/10 to-secondary/5 border-secondary/20">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-semibold text-base-content">Add New Ticket</h3>
            <p className="text-sm text-base-content/60">
              Create a new ticket listing for your customers
            </p>
          </div>
          <Link to="/dashboard/vendor/add-ticket">
            <Button variant="secondary" leftIcon={<HiPlus className="w-5 h-5" />}>
              Add Ticket
            </Button>
          </Link>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Tickets"
          value={stats?.totalTickets || 0}
          icon={HiTicket}
          color="primary"
        />
        <StatsCard
          title="Approved Tickets"
          value={stats?.approvedTickets || 0}
          icon={HiCheckCircle}
          color="success"
        />
        <StatsCard
          title="Pending Requests"
          value={bookingStats?.pendingRequests || 0}
          icon={HiClipboardList}
          color="warning"
        />
        <StatsCard
          title="Total Revenue"
          value={stats?.totalRevenue || 0}
          icon={HiCurrencyDollar}
          color="info"
          prefix="$"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData?.monthly || []} isLoading={revenueLoading} />
        <SalesChart data={revenueData?.monthly || []} isLoading={revenueLoading} />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/dashboard/vendor/my-tickets">
          <Card hover className="text-center py-6">
            <HiTicket className="w-8 h-8 mx-auto text-primary mb-2" />
            <h3 className="font-medium">My Tickets</h3>
            <p className="text-sm text-base-content/60">Manage your listings</p>
          </Card>
        </Link>
        <Link to="/dashboard/vendor/requests">
          <Card hover className="text-center py-6">
            <HiClipboardList className="w-8 h-8 mx-auto text-warning mb-2" />
            <h3 className="font-medium">Booking Requests</h3>
            <p className="text-sm text-base-content/60">Accept or reject bookings</p>
          </Card>
        </Link>
        <Link to="/dashboard/vendor/revenue">
          <Card hover className="text-center py-6">
            <HiCurrencyDollar className="w-8 h-8 mx-auto text-success mb-2" />
            <h3 className="font-medium">Revenue</h3>
            <p className="text-sm text-base-content/60">View earnings overview</p>
          </Card>
        </Link>
      </div>
    </div>
  );
};

export default VendorOverview;