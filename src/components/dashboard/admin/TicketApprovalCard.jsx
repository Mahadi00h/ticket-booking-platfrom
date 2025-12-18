import { HiCheck, HiX, HiEye, HiLocationMarker, HiCalendar, HiClock } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { Card, Badge, Button } from '../../common';
import { TransportIcon } from '../../tickets';
import { formatPrice, formatDate, formatTime } from '../../../utils/formatters';

const TicketApprovalCard = ({
  ticket,
  onApprove,
  onReject,
  isApproving = false,
  isRejecting = false,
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
    vendor,
    verificationStatus,
  } = ticket;

  const isPending = verificationStatus === 'pending';

  return (
    <Card className="overflow-hidden">
      {/* Image */}
      <div className="relative h-40 -m-4 mb-4">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Transport Icon */}
        <div className="absolute top-3 left-3">
          <TransportIcon type={transportType} size="sm" />
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1 bg-white rounded-lg text-primary font-bold">
            {formatPrice(price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-semibold text-base-content line-clamp-1">
          {title}
        </h3>

        {/* Route */}
        <div className="flex items-center gap-2 text-sm text-base-content/70">
          <HiLocationMarker className="w-4 h-4 text-primary" />
          <span>{fromLocation} → {toLocation}</span>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-4 text-sm text-base-content/70">
          <div className="flex items-center gap-1">
            <HiCalendar className="w-4 h-4" />
            <span>{formatDate(departureDate, 'MMM dd')}</span>
          </div>
          <div className="flex items-center gap-1">
            <HiClock className="w-4 h-4" />
            <span>{formatTime(departureTime)}</span>
          </div>
        </div>

        {/* Vendor */}
        <div className="pt-2 border-t border-base-300">
          <p className="text-xs text-base-content/60">Vendor</p>
          <p className="text-sm font-medium">{vendor?.name}</p>
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-base-content/60">Quantity</span>
          <span className="font-medium">{quantity} tickets</span>
        </div>
      </div>

      {/* Actions */}
      {isPending && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-base-300">
          <Button
            variant="success"
            size="sm"
            fullWidth
            onClick={() => onApprove(_id)}
            isLoading={isApproving}
            disabled={isApproving || isRejecting}
            leftIcon={<HiCheck className="w-4 h-4" />}
          >
            Approve
          </Button>
          <Button
            variant="error"
            size="sm"
            fullWidth
            onClick={() => onReject(_id)}
            isLoading={isRejecting}
            disabled={isApproving || isRejecting}
            leftIcon={<HiX className="w-4 h-4" />}
          >
            Reject
          </Button>
        </div>
      )}
    </Card>
  );
};

export default TicketApprovalCard;