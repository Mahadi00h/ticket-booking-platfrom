import { Link } from 'react-router-dom';
import { HiCalendar, HiClock, HiTicket, HiLocationMarker } from 'react-icons/hi';
import { Card, Badge, Button } from '../../common';
import { TransportIcon, TicketCountdown } from '../../tickets';
import { formatPrice, formatDate, formatTime, formatBookingStatus } from '../../../utils/formatters';
import { isDeparturePassed } from '../../../utils/dateUtils';
import { cn } from '../../../utils/cn';

const BookedTicketCard = ({
  booking,
  onPay,
  onCancel,
  isPayLoading = false,
}) => {
  const {
    _id,
    ticket,
    quantity,
    totalPrice,
    status,
    createdAt,
  } = booking;

  const statusInfo = formatBookingStatus(status);
  const isExpired = ticket ? isDeparturePassed(ticket.departureDate, ticket.departureTime) : true;
  const canPay = status === 'accepted' && !isExpired;
  const canCancel = status === 'pending';

  return (
    <Card hover className="h-full flex flex-col">
      {/* Header with Image */}
      <div className="relative h-32 -m-4 mb-4 overflow-hidden rounded-t-xl">
        <img
          src={ticket?.image || 'https://via.placeholder.com/400x200'}
          alt={ticket?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <Badge variant={statusInfo.color}>{statusInfo.label}</Badge>
        </div>

        {/* Transport Icon */}
        <div className="absolute top-3 left-3">
          <TransportIcon type={ticket?.transportType} size="sm" />
        </div>

        {/* Title */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-semibold text-white line-clamp-1">
            {ticket?.title || 'Ticket Unavailable'}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-3">
        {/* Route */}
        {ticket && (
          <div className="flex items-center gap-2 text-sm text-base-content/70">
            <HiLocationMarker className="w-4 h-4 text-primary" />
            <span>{ticket.fromLocation}</span>
            <span>→</span>
            <span>{ticket.toLocation}</span>
          </div>
        )}

        {/* Date & Time */}
        {ticket && (
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1 text-base-content/70">
              <HiCalendar className="w-4 h-4" />
              <span>{formatDate(ticket.departureDate, 'MMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center gap-1 text-base-content/70">
              <HiClock className="w-4 h-4" />
              <span>{formatTime(ticket.departureTime)}</span>
            </div>
          </div>
        )}

        {/* Quantity & Price */}
        <div className="flex items-center justify-between py-2 border-t border-base-300">
          <div className="flex items-center gap-1 text-sm">
            <HiTicket className="w-4 h-4 text-primary" />
            <span>{quantity} ticket(s)</span>
          </div>
          <span className="font-bold text-primary">{formatPrice(totalPrice)}</span>
        </div>

        {/* Countdown */}
        {ticket && status !== 'rejected' && !isExpired && (
          <div className="pt-2 border-t border-base-300">
            <p className="text-xs text-base-content/60 mb-2">Departing in:</p>
            <TicketCountdown
              departureDate={ticket.departureDate}
              departureTime={ticket.departureTime}
              size="sm"
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-base-300 space-y-2">
        {canPay && (
          <Button
            variant="primary"
            fullWidth
            onClick={() => onPay(booking)}
            isLoading={isPayLoading}
          >
            Pay Now
          </Button>
        )}

        {canCancel && (
          <Button
            variant="ghost"
            fullWidth
            onClick={() => onCancel(booking)}
            className="text-error hover:bg-error/10"
          >
            Cancel Booking
          </Button>
        )}

        {status === 'paid' && ticket && (
          <Link to={`/tickets/${ticket._id}`}>
            <Button variant="outline" fullWidth>
              View Ticket
            </Button>
          </Link>
        )}

        {status === 'rejected' && (
          <p className="text-sm text-error text-center">
            Booking was rejected by vendor
          </p>
        )}
      </div>
    </Card>
  );
};

export default BookedTicketCard;