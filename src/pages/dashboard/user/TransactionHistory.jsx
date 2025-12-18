import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { HiCreditCard, HiDownload } from 'react-icons/hi';
import { useAxiosSecure } from '../../../hooks';
import { DashboardHeader, StatsCard } from '../../../components/dashboard/shared';
import { TransactionTable } from '../../../components/dashboard/user';
import { Card, Button, EmptyState, Select } from '../../../components/common';
import { formatPrice } from '../../../utils/formatters';

const TransactionHistory = () => {
  const axiosSecure = useAxiosSecure();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const limit = 10;

  // Fetch transactions
  const { data, isLoading } = useQuery({
    queryKey: ['user-transactions', currentPage, sortBy],
    queryFn: async () => {
      const response = await axiosSecure.get(
        `/payments/transactions?page=${currentPage}&limit=${limit}&sort=${sortBy}`
      );
      return response.data;
    },
  });

  const transactions = data?.data || [];
  const pagination = data?.pagination || { total: 0, pages: 1 };
  const totalSpent = data?.totalSpent || 0;

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'amount_high', label: 'Amount: High to Low' },
    { value: 'amount_low', label: 'Amount: Low to High' },
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Transaction History"
        subtitle="View all your payment transactions"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Total Transactions"
          value={pagination.total}
          icon={HiCreditCard}
          color="primary"
        />
        <StatsCard
          title="Total Spent"
          value={totalSpent}
          icon={HiCreditCard}
          color="success"
          prefix="$"
        />
        <StatsCard
          title="This Month"
          value={data?.thisMonthSpent || 0}
          icon={HiCreditCard}
          color="info"
          prefix="$"
        />
      </div>

      {/* Transactions Table */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-base-content">
            All Transactions
          </h2>
          <div className="flex items-center gap-3">
            <Select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              options={sortOptions}
              className="w-48"
            />
          </div>
        </div>

        <TransactionTable
          transactions={transactions}
          isLoading={isLoading}
          pagination={{
            currentPage,
            totalPages: pagination.pages,
            onPageChange: setCurrentPage,
          }}
        />
      </Card>
    </div>
  );
};

export default TransactionHistory;