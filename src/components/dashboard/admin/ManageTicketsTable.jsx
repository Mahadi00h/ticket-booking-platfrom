import { HiCheck, HiX, HiEye } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { Avatar, Badge, Button, Tooltip } from '../../common';
import { DataTable } from '../shared';
import { TransportIcon } from '../../tickets';
import { formatPrice, formatDate, formatVerificationStatus } from '../../../utils/formatters';
import { cn } from '../../../utils/cn';

const ManageTicketsTable = ({
  tickets,
  isLoading,
  onApprove,
  onReject,
  approvingId,
  rejectingId,
  pagination,
}) => {
  const columns = [
    {
      key: 'ticket',
      label: 'Ticket',
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={row.image}
              alt={row.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-medium text-base-content line-clamp-1">
              {row.title}
            </p>
            <p className="text-xs text-base-content/60">
              {row.fromLocation} → {row.toLocation}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'transportType',
      label: 'Type',
      render: (value) => (
        <TransportIcon type={value} size="sm" showLabel />
      ),
    },
    {
      key: 'vendor',
      label: 'Vendor',
      render: (value) => (
        <div>
          <p className="font-medium text-sm">{value?.name}</p>
          <p className="text-xs text-base-content/60">{value?.email}</p>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      render: (value) => (
        <span className="font-semibold text-primary">{formatPrice(value)}</span>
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
      key: 'departureDate',
      label: 'Departure',
      render: (value, row) => (
        <span className="text-sm">
          {formatDate(value, 'MMM dd, yyyy')}
        </span>
      ),
    },
    {
      key: 'verificationStatus',
      label: 'Status',
      render: (value) => {
        const status = formatVerificationStatus(value);
        return <Badge variant={status.color}>{status.label}</Badge>;
      },
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-1">
          {row.verificationStatus === 'pending' && (
            <>
              <Tooltip content="Approve">
                <button
                  onClick={() => onApprove(row._id)}
                  disabled={approvingId === row._id || rejectingId}
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    'text-success hover:bg-success/10',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                >
                  <HiCheck className="w-5 h-5" />
                </button>
              </Tooltip>
              <Tooltip content="Reject">
                <button
                  onClick={() => onReject(row._id)}
                  disabled={rejectingId === row._id || approvingId}
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    'text-error hover:bg-error/10',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                >
                  <HiX className="w-5 h-5" />
                </button>
              </Tooltip>
            </>
          )}
          <Tooltip content="View">
            <Link
              to={`/tickets/${row._id}`}
              className="p-2 rounded-lg text-info hover:bg-info/10 transition-colors"
            >
              <HiEye className="w-5 h-5" />
            </Link>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={tickets}
      isLoading={isLoading}
      emptyTitle="No tickets found"
      emptyDescription="There are no tickets to manage."
      pagination={pagination}
    />
  );
};

export default ManageTicketsTable;