import { HiCheckCircle, HiDownload, HiTicket } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { Button } from '../common';
import { PDFDownloadButton } from '../pdf';
import { formatPrice } from '../../utils/formatters';

const PaymentSuccess = ({ booking, onClose }) => {
  return (
    <div className="text-center py-6">
      {/* Success Icon */}
      <div className="w-20 h-20 mx-auto mb-6 bg-success/10 rounded-full flex items-center justify-center">
        <HiCheckCircle className="w-12 h-12 text-success" />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-base-content mb-2">
        Payment Successful!
      </h3>
      <p className="text-base-content/60 mb-6">
        Your payment of {formatPrice(booking?.totalPrice)} has been processed successfully.
      </p>

      {/* Booking Reference */}
      <div className="bg-base-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-base-content/60 mb-1">Booking Reference</p>
        <p className="text-lg font-mono font-bold text-primary">
          {booking?.bookingReference || booking?._id?.slice(-8).toUpperCase()}
        </p>
      </div>

      {/* Summary */}
      <div className="text-left bg-base-200 rounded-lg p-4 mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-base-content/60">Ticket</span>
          <span className="font-medium">{booking?.ticket?.title}</span>
        </div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-base-content/60">Quantity</span>
          <span className="font-medium">{booking?.quantity}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-base-content/60">Route</span>
          <span className="font-medium">
            {booking?.ticket?.fromLocation} → {booking?.ticket?.toLocation}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {/* PDF Download */}
        <PDFDownloadButton booking={booking} />

        {/* View Bookings */}
        <Link to="/dashboard/user/bookings" onClick={onClose}>
          <Button
            variant="outline"
            fullWidth
            leftIcon={<HiTicket className="w-5 h-5" />}
          >
            View My Bookings
          </Button>
        </Link>

        {/* Close */}
        <Button variant="ghost" fullWidth onClick={onClose}>
          Close
        </Button>
      </div>

      {/* Note */}
      <p className="text-xs text-base-content/50 mt-4">
        A confirmation email has been sent to your registered email address.
      </p>
    </div>
  );
};

export default PaymentSuccess;