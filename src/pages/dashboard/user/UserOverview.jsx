import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { HiTicket, HiCreditCard, HiClock, HiCheckCircle } from 'react-icons/hi';
import { useAxiosSecure, useAuth } from '../../../hooks';
import {
  DashboardHeader,
  WelcomeCard,
  StatsCard,
} from '../../../components/dashboard/shared';
import { BookedTicketCard } from '../../../components/dashboard/user';
import { Card, Button, Spinner, EmptyState } from '../../../components/common';

const UserOverview = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  // Fetch user stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['user-stats', user?.email],
    queryFn: async () => {
      const response = await axiosSecure.get(`/users/stats/${user?.email}`);
      return response.data.data;
    },
    enabled: !!user?.email,
  });

  // Fetch recent bookings
  const { data: recentBookings, isLoading: bookingsLoading } = useQuery({
    queryKey: ['user-recent-bookings'],
    queryFn: async () => {
      const response = await axiosSecure.get('/bookings/my-bookings?limit=3');
      return response.data.data;
    },
  });

  const quickStats = [
    { value: stats?.totalBookings || 0, label: 'Bookings' },
    { value: stats?.completedBookings || 0, label: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <WelcomeCard quickStats={quickStats} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Bookings"
          value={stats?.totalBookings || 0}
          icon={HiTicket}
          color="primary"
        />
        <StatsCard
          title="Pending"
          value={stats?.pendingBookings || 0}
          icon={HiClock}
          color="warning"
        />
        <StatsCard
          title="Completed"
          value={stats?.completedBookings || 0}
          icon={HiCheckCircle}
          color="success"
        />
        <StatsCard
          title="Total Spent"
          value={stats?.totalSpent || 0}
          icon={HiCreditCard}
          color="info"
          prefix="$"
        />
      </div>

      {/* Recent Bookings */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-base-content">
            Recent Bookings
          </h2>
          <Link to="/dashboard/user/bookings">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>

        {bookingsLoading ? (
          <div className="flex justify-center py-8">
            <Spinner size="lg" />
          </div>
        ) : recentBookings?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentBookings.map((booking) => (
              <BookedTicketCard
                key={booking._id}
                booking={booking}
                onPay={() => {}}
                onCancel={() => {}}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<HiTicket className="w-12 h-12" />}
            title="No bookings yet"
            description="Start exploring tickets and make your first booking!"
            action
            actionLabel="Browse Tickets"
            onAction={() => window.location.href = '/tickets'}
          />
        )}
      </Card>
    </div>
  );
};

export default UserOverview;