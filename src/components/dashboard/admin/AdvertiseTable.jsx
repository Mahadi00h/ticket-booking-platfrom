import { Badge } from '../../common';
import { DataTable } from '../shared';
import { TransportIcon } from '../../tickets';
import { formatPrice, formatDate } from '../../../utils/formatters';
import AdvertiseToggle from './AdvertiseToggle';

const AdvertiseTable = ({
  tickets,
  isLoading,
  onToggleAdvertise,
  togglingId,
  advertisedCount,
  maxAdvertised = 6,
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
        <span className="text-sm">{value?.name}</span>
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
      label: 'Available',
      render: (value) => (
        <Badge variant={value > 0 ? 'success' : 'error'}>
          {value} left
        </Badge>
      ),
    },
    {
      key: 'departureDate',
      label: 'Departure',
      render: (value) => (
        <span className="text-sm">
          {formatDate(value, 'MMM dd, yyyy')}
        </span>
      ),
    },
    {
      key: 'isAdvertised',
      label: 'Advertise',
      render: (value, row) => (
        <AdvertiseToggle
          isAdvertised={value}
          ticketId={row._id}
          onToggle={onToggleAdvertise}
          isLoading={togglingId === row._id}
          disabled={
            togglingId ||
            (!value && advertisedCount >= maxAdvertised)
          }
          disabledReason={
            !value && advertisedCount >= maxAdvertised
              ? `Max ${maxAdvertised} tickets can be advertised`
              : null
          }
        />
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={tickets}
      isLoading={isLoading}
      emptyTitle="No approved tickets"
      emptyDescription="There are no approved tickets to advertise."
      pagination={pagination}
    />
  );
};

export default AdvertiseTable;