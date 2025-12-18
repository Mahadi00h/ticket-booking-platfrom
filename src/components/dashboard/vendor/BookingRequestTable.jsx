import { Avatar, Button, Badge } from '../../common';
import { DataTable } from '../shared';
import { formatPrice, formatDate } from '../../../utils/formatters';

const BookingRequestTable = ({
  bookings,
  isLoading,
  onAccept,
  onReject,
  isAccepting,
  isRejecting,
  pagination,
}) => {
  const columns = [
    {
      key: 'user',
      label: 'Customer',
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.user?.name} size="sm" />
          <div>
            <p className="font-medium text-base-content">{row.user?.name}</p>
            <p className="text-xs text-base-content/60">{row.user?.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'ticket',
      label: 'Ticket',
      render: (_, row) => (
        <div>
          <p className="font-medium text-base-content line-clamp-1">
            {row.ticket?.title || 'N/A'}
          </p>
          <p className="text-xs text-base-content/60">
            {row.ticket?.fromLocation} → {row.ticket?.toLocation}
          </p>
        </div>
      ),
    },
    {
      key: 'quantity',
      label: 'Qty',
      render: (value) => (
        <span className="font-medium">{value}</span>
      ),
    },
    {
      key: 'totalPrice',
      label: 'Total',
      render: (value) => (
        <span className="font-semibold text-primary">{formatPrice(value)}</span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Requested',
      render: (value) => (
        <span className="text-sm text-base-content/70">
          {formatDate(value, 'MMM dd, yyyy')}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge
          variant={
            value === 'pending'
              ? 'warning'
              : value === 'accepted'
              ? 'success'
              : 'error'
          }
        >
          {value}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        row.status === 'pending' ? (
          <div className="flex items-center gap-2">
            <Button
              variant="success"
              size="xs"
              onClick={() => onAccept(row._id)}
              isLoading={isAccepting === row._id}
              disabled={isAccepting || isRejecting}
            >
              Accept
            </Button>
            <Button
              variant="error"
              size="xs"
              onClick={() => onReject(row._id)}
              isLoading={isRejecting === row._id}
              disabled={isAccepting || isRejecting}
            >
              Reject
            </Button>
          </div>
        ) : (
          <span className="text-sm text-base-content/50">-</span>
        )
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={bookings}
      isLoading={isLoading}
      emptyTitle="No booking requests"
      emptyDescription="You don't have any booking requests yet."
      pagination={pagination}
    />
  );
};

export default BookingRequestTable;