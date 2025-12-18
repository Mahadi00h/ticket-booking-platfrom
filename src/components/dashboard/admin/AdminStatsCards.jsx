import { HiUsers, HiTicket, HiCurrencyDollar, HiClipboardList, HiShieldCheck, HiExclamation } from 'react-icons/hi';
import { StatsCard } from '../shared';

const AdminStatsCards = ({ stats = {}, isLoading = false }) => {
  const statsConfig = [
    {
      title: 'Total Users',
      value: stats.totalUsers || 0,
      icon: HiUsers,
      color: 'primary',
    },
    {
      title: 'Total Vendors',
      value: stats.totalVendors || 0,
      icon: HiShieldCheck,
      color: 'secondary',
    },
    {
      title: 'Total Tickets',
      value: stats.totalTickets || 0,
      icon: HiTicket,
      color: 'info',
    },
    {
      title: 'Pending Tickets',
      value: stats.pendingTickets || 0,
      icon: HiClipboardList,
      color: 'warning',
    },
    {
      title: 'Total Revenue',
      value: stats.totalRevenue || 0,
      icon: HiCurrencyDollar,
      color: 'success',
      prefix: '$',
    },
    {
      title: 'Fraud Vendors',
      value: stats.fraudVendors || 0,
      icon: HiExclamation,
      color: 'error',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statsConfig.map((stat, index) => (
        <StatsCard
          key={index}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          color={stat.color}
          prefix={stat.prefix}
        />
      ))}
    </div>
  );
};

export default AdminStatsCards;