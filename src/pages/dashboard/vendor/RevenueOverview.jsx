import { useQuery } from '@tanstack/react-query';
import { HiCurrencyDollar, HiTicket, HiTrendingUp, HiCalendar } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader, StatsCard } from '../../../components/dashboard/shared';
import { RevenueChart, SalesChart } from '../../../components/dashboard/vendor';
import { Card, Spinner } from '../../../components/common';
import { formatPrice } from '../../../utils/formatters';

const RevenueOverview = () => {
  const axiosSecure = useAxiosSecure();

  // Fetch revenue data
  const { data: revenueData, isLoading } = useQuery({
    queryKey: ['vendor-revenue-details'],
    queryFn: async () => {
      const response = await axiosSecure.get('/payments/vendor/revenue');
      return response.data.data;
    },
  });

  // Fetch ticket stats
  const { data: ticketStats } = useQuery({
    queryKey: ['vendor-ticket-stats'],
    queryFn: async () => {
      const response = await axiosSecure.get('/tickets/vendor/stats');
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="xl" />
      </div>
    );
  }

  const stats = {
    totalRevenue: revenueData?.totalRevenue || 0,
    totalTicketsSold: revenueData?.totalTicketsSold || 0,
    totalTicketsAdded: ticketStats?.totalTickets || 0,
    thisMonthRevenue: revenueData?.thisMonthRevenue || 0,
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Revenue Overview"
        subtitle="Track your earnings and performance"
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Revenue"
          value={stats.totalRevenue}
          icon={HiCurrencyDollar}
          color="success"
          prefix="$"
        />
        <StatsCard
          title="Tickets Sold"
          value={stats.totalTicketsSold}
          icon={HiTicket}
          color="primary"
        />
        <StatsCard
          title="Total Tickets Added"
          value={stats.totalTicketsAdded}
          icon={HiTrendingUp}
          color="info"
        />
        <StatsCard
          title="This Month"
          value={stats.thisMonthRevenue}
          icon={HiCalendar}
          color="warning"
          prefix="$"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData?.monthly || []} />
        <SalesChart data={revenueData?.monthly || []} />
      </div>

      {/* Monthly Breakdown Table */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Monthly Breakdown
        </h3>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-base-200">
                <th>Month</th>
                <th>Tickets Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {revenueData?.monthly?.length > 0 ? (
                revenueData.monthly.map((item, index) => (
                  <tr key={index} className="hover:bg-base-200/50">
                    <td>
                      {item._id.month}/{item._id.year}
                    </td>
                    <td>{item.count}</td>
                    <td className="font-semibold text-primary">
                      {formatPrice(item.revenue)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center text-base-content/60">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default RevenueOverview;