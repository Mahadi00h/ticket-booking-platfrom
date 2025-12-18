import { HiExternalLink } from 'react-icons/hi';
import { CopyButton, Badge } from '../../common';
import { DataTable } from '../../dashboard/shared';
import { formatPrice, formatDateTime } from '../../../utils/formatters';

const TransactionTable = ({
  transactions,
  isLoading = false,
  pagination,
}) => {
  const columns = [
    {
      key: 'transactionId',
      label: 'Transaction ID',
      render: (value) => (
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm">{value?.slice(0, 12)}...</span>
          <CopyButton text={value} />
        </div>
      ),
    },
    {
      key: 'ticketTitle',
      label: 'Ticket',
      render: (value) => (
        <span className="font-medium">{value}</span>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value) => (
        <span className="font-semibold text-primary">{formatPrice(value)}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge variant={value === 'completed' ? 'success' : 'warning'}>
          {value}
        </Badge>
      ),
    },
    {
      key: 'paymentDate',
      label: 'Date',
      render: (value) => (
        <span className="text-sm text-base-content/70">
          {formatDateTime(value, 'MMM dd, yyyy hh:mm a')}
        </span>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={transactions}
      isLoading={isLoading}
      emptyTitle="No transactions yet"
      emptyDescription="Your payment history will appear here once you make a purchase."
      pagination={pagination}
    />
  );
};

export default TransactionTable;