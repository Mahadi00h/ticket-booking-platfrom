import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { HiUsers, HiTicket, HiSpeakerphone, HiCurrencyDollar } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import {
  DashboardHeader,
  WelcomeCard,
  StatsCard,
  ChartCard,
} from '../../../components/dashboard/shared';
import { AdminStatsCards } from '../../../components/dashboard/admin';
import { Card, Button, Spinner } from '../../../components/common';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const AdminOverview = () => {
  const axiosSecure = useAxiosSecure();

  // Fetch admin stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const response = await axiosSecure.get('/admin/stats');
      return response.data.data;
    },
  });

  // Fetch revenue data
  const { data: revenueData, isLoading: revenueLoading } = useQuery({
    queryKey: ['admin-revenue'],
    queryFn: async () => {
      const response = await axiosSecure.get('/admin/revenue');
      return response.data.data;
    },
  });

  // Fetch system overview
  const { data: overview } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: async () => {
      const response = await axiosSecure.get('/admin/overview');
      return response.data.data;
    },
  });

  const quickStats = [
    { value: stats?.totalUsers || 0, label: 'Users' },
    { value: `$${stats?.totalRevenue?.toFixed(0) || 0}`, label: 'Revenue' },
  ];

  // Pie chart data for user roles
  const roleData = [
    { name: 'Users', value: stats?.roleDistribution?.users || 0, color: '#3b82f6' },
    { name: 'Vendors', value: stats?.roleDistribution?.vendors || 0, color: '#22c55e' },
    { name: 'Admins', value: stats?.roleDistribution?.admins || 0, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <WelcomeCard quickStats={quickStats} />

      {/* Stats Cards */}
      <AdminStatsCards stats={stats} isLoading={statsLoading} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <ChartCard
          title="Revenue Trend"
          subtitle="Monthly revenue overview"
          isLoading={revenueLoading}
        >
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData?.monthly || []}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
              <XAxis
                dataKey={(item) => `${item._id?.month}/${item._id?.year}`}
                className="text-xs"
                tick={{ fill: 'currentColor' }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: 'currentColor' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--b1))',
                  borderColor: 'hsl(var(--b3))',
                  borderRadius: '0.5rem',
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* User Distribution Pie Chart */}
        <ChartCard
          title="User Distribution"
          subtitle="Users by role"
          isLoading={statsLoading}
        >
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roleData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {roleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/dashboard/admin/users">
          <Card hover className="text-center py-6">
            <HiUsers className="w-8 h-8 mx-auto text-primary mb-2" />
            <h3 className="font-medium">Manage Users</h3>
            <p className="text-sm text-base-content/60">{stats?.totalUsers || 0} users</p>
          </Card>
        </Link>
        <Link to="/dashboard/admin/tickets">
          <Card hover className="text-center py-6">
            <HiTicket className="w-8 h-8 mx-auto text-warning mb-2" />
            <h3 className="font-medium">Manage Tickets</h3>
            <p className="text-sm text-base-content/60">{stats?.pendingTickets || 0} pending</p>
          </Card>
        </Link>
        <Link to="/dashboard/admin/advertise">
          <Card hover className="text-center py-6">
            <HiSpeakerphone className="w-8 h-8 mx-auto text-secondary mb-2" />
            <h3 className="font-medium">Advertise</h3>
            <p className="text-sm text-base-content/60">{stats?.advertisedTickets || 0} active</p>
          </Card>
        </Link>
        <Card className="text-center py-6 bg-gradient-to-br from-success/10 to-success/5">
          <HiCurrencyDollar className="w-8 h-8 mx-auto text-success mb-2" />
          <h3 className="font-medium">Total Revenue</h3>
          <p className="text-lg font-bold text-success">${stats?.totalRevenue?.toFixed(2) || '0.00'}</p>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          System Overview
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-base-200 rounded-lg">
            <p className="text-2xl font-bold text-primary">{overview?.todayBookings || 0}</p>
            <p className="text-sm text-base-content/60">Today's Bookings</p>
          </div>
          <div className="text-center p-4 bg-base-200 rounded-lg">
            <p className="text-2xl font-bold text-success">{overview?.todayRevenue || 0}</p>
            <p className="text-sm text-base-content/60">Today's Revenue</p>
          </div>
          <div className="text-center p-4 bg-base-200 rounded-lg">
            <p className="text-2xl font-bold text-warning">{overview?.pendingApprovals || 0}</p>
            <p className="text-sm text-base-content/60">Pending Approvals</p>
          </div>
          <div className="text-center p-4 bg-base-200 rounded-lg">
            <p className="text-2xl font-bold text-info">{overview?.activeTickets || 0}</p>
            <p className="text-sm text-base-content/60">Active Tickets</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminOverview;