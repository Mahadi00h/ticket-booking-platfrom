import { Link } from 'react-router-dom';
import { HiCalendar, HiClock, HiTicket, HiLocationMarker, HiPencil, HiTrash } from 'react-icons/hi';
import { Card, Badge, Button } from '../../common';
import { TransportIcon } from '../../tickets';
import { formatPrice, formatDate, formatTime, formatVerificationStatus } from '../../../utils/formatters';
import { cn } from '../../../utils/cn';

const VendorTicketCard = ({
  ticket,
  onEdit,
  onDelete,
  isDeleting = false,
}) => {
  const {
    _id,
    title,
    image,
    fromLocation,
    toLocation,
    transportType,
    price,
    quantity,
    departureDate,
    departureTime,
    verificationStatus,
    isAdvertised,
    totalBookings,
    totalRevenue,
  } = ticket;

  const statusInfo = formatVerificationStatus(verificationStatus);
  const isRejected = verificationStatus === 'rejected';
  const isApproved = verificationStatus === 'approved';

  return (
    <Card hover className="h-full flex flex-col">
      {/* Header with Image */}
      <div className="relative h-40 -m-4 mb-4 overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Status Badge */}
        <div className="absolute top-3 right-3 flex gap-2">
          {isAdvertised && (
            <Badge variant="warning">⭐ Advertised</Badge>
          )}
          <Badge variant={statusInfo.color}>{statusInfo.label}</Badge>
        </div>

        {/* Transport Icon */}
        <div className="absolute top-3 left-3">
          <TransportIcon type={transportType} size="sm" />
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-white dark:bg-base-100 px-3 py-1.5 rounded-lg shadow-lg">
            <span className="font-bold text-primary">{formatPrice(price)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-3">
        {/* Title */}
        <h3 className="font-semibold text-base-content line-clamp-1">
          {title}
        </h3>

        {/* Route */}
        <div className="flex items-center gap-2 text-sm text-base-content/70">
          <HiLocationMarker className="w-4 h-4 text-primary" />
          <span>{fromLocation}</span>
          <span>→</span>
          <span>{toLocation}</span>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-base-content/70">
            <HiCalendar className="w-4 h-4" />
            <span>{formatDate(departureDate, 'MMM dd, yyyy')}</span>
          </div>
          <div className="flex items-center gap-1 text-base-content/70">
            <HiClock className="w-4 h-4" />
            <span>{formatTime(departureTime)}</span>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-1 text-sm">
          <HiTicket className="w-4 h-4 text-primary" />
          <span className={cn(
            quantity > 0 ? 'text-success' : 'text-error'
          )}>
            {quantity} tickets available
          </span>
        </div>

        {/* Stats (if approved) */}
        {isApproved && (
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-base-300">
            <div className="text-center p-2 bg-base-200 rounded-lg">
              <p className="text-lg font-bold text-primary">{totalBookings || 0}</p>
              <p className="text-xs text-base-content/60">Bookings</p>
            </div>
            <div className="text-center p-2 bg-base-200 rounded-lg">
              <p className="text-lg font-bold text-success">{formatPrice(totalRevenue || 0)}</p>
              <p className="text-xs text-base-content/60">Revenue</p>
            </div>
          </div>
        )}

        {/* Rejection Notice */}
        {isRejected && (
          <div className="p-2 bg-error/10 border border-error/20 rounded-lg">
            <p className="text-xs text-error">
              This ticket was rejected. You cannot edit or delete it.
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-base-300 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={() => onEdit(ticket)}
          disabled={isRejected}
          leftIcon={<HiPencil className="w-4 h-4" />}
        >
          Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          onClick={() => onDelete(ticket)}
          disabled={isRejected || isDeleting}
          isLoading={isDeleting}
          className="text-error hover:bg-error/10"
          leftIcon={<HiTrash className="w-4 h-4" />}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
};

export default VendorTicketCard;