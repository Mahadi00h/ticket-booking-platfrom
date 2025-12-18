import { HiCheck, HiX } from 'react-icons/hi';
import { Avatar, Button, Badge } from '../../common';
import { formatPrice, formatDate } from '../../../utils/formatters';

const BookingRequestRow = ({
  booking,
  onAccept,
  onReject,
  isAccepting = false,
  isRejecting = false,
}) => {
  const { _id, user, ticket, quantity, totalPrice, status, createdAt } = booking;
  const isPending = status === 'pending';

  return (
    <tr className="hover:bg-base-200/50 transition-colors">
      {/* Customer */}
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <Avatar name={user?.name} size="sm" />
          <div>
            <p className="font-medium text-base-content">{user?.name}</p>
            <p className="text-xs text-base-content/60">{user?.email}</p>
          </div>
        </div>
      </td>

      {/* Ticket */}
      <td className="py-4 px-4">
        <div>
          <p className="font-medium text-base-content line-clamp-1">
            {ticket?.title || 'N/A'}
          </p>
          <p className="text-xs text-base-content/60">
            {ticket?.fromLocation} → {ticket?.toLocation}
          </p>
        </div>
      </td>

      {/* Quantity */}
      <td className="py-4 px-4">
        <span className="font-medium">{quantity}</span>
      </td>

      {/* Total */}
      <td className="py-4 px-4">
        <span className="font-semibold text-primary">{formatPrice(totalPrice)}</span>
      </td>

      {/* Date */}
      <td className="py-4 px-4">
        <span className="text-sm text-base-content/70">
          {formatDate(createdAt, 'MMM dd, yyyy')}
        </span>
      </td>

      {/* Status */}
      <td className="py-4 px-4">
        <Badge
          variant={
            status === 'pending'
              ? 'warning'
              : status === 'accepted'
              ? 'success'
              : status === 'paid'
              ? 'info'
              : 'error'
          }
        >
          {status}
        </Badge>
      </td>

      {/* Actions */}
      <td className="py-4 px-4">
        {isPending ? (
          <div className="flex items-center gap-2">
            <Button
              variant="success"
              size="xs"
              onClick={() => onAccept(_id)}
              isLoading={isAccepting}
              disabled={isAccepting || isRejecting}
              leftIcon={<HiCheck className="w-3 h-3" />}
            >
              Accept
            </Button>
            <Button
              variant="error"
              size="xs"
              onClick={() => onReject(_id)}
              isLoading={isRejecting}
              disabled={isAccepting || isRejecting}
              leftIcon={<HiX className="w-3 h-3" />}
            >
              Reject
            </Button>
          </div>
        ) : (
          <span className="text-sm text-base-content/50">-</span>
        )}
      </td>
    </tr>
  );
};

export default BookingRequestRow;