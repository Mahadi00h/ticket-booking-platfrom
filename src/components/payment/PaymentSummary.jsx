import { Card } from '../common';
import { TransportIcon, RouteDisplay } from '../tickets';
import { formatPrice, formatDate, formatTime } from '../../utils/formatters';

const PaymentSummary = ({ booking }) => {
  const { ticket, quantity, unitPrice, totalPrice } = booking;

  return (
    <Card className="bg-base-200 border-0">
      <h4 className="font-semibold text-base-content mb-4">Payment Summary</h4>

      {/* Ticket Info */}
      <div className="flex items-start gap-3 mb-4 pb-4 border-b border-base-300">
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <img
            src={ticket?.image}
            alt={ticket?.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h5 className="font-medium text-base-content line-clamp-1">
            {ticket?.title}
          </h5>
          <div className="flex items-center gap-2 mt-1">
            <TransportIcon type={ticket?.transportType} size="sm" />
            <span className="text-sm text-base-content/60 capitalize">
              {ticket?.transportType}
            </span>
          </div>
        </div>
      </div>

      {/* Route */}
      <div className="mb-4 pb-4 border-b border-base-300">
        <p className="text-sm text-base-content/60 mb-1">Route</p>
        <RouteDisplay from={ticket?.fromLocation} to={ticket?.toLocation} />
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-base-300">
        <div>
          <p className="text-sm text-base-content/60">Date</p>
          <p className="font-medium">{formatDate(ticket?.departureDate, 'MMM dd, yyyy')}</p>
        </div>
        <div>
          <p className="text-sm text-base-content/60">Time</p>
          <p className="font-medium">{formatTime(ticket?.departureTime)}</p>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-base-content/70">Unit Price</span>
          <span>{formatPrice(unitPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-base-content/70">Quantity</span>
          <span>× {quantity}</span>
        </div>
        <div className="pt-2 mt-2 border-t border-base-300 flex justify-between">
          <span className="font-semibold">Total Amount</span>
          <span className="text-xl font-bold text-primary">
            {formatPrice(totalPrice)}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default PaymentSummary;