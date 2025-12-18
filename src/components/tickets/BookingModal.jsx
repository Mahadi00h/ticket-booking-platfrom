import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { HiTicket, HiCash, HiExclamation } from 'react-icons/hi';
import { Modal, Button, Input } from '../common';
import { formatPrice, formatRoute, formatDeparture } from '../../utils/formatters';
import { validateBookingQuantity } from '../../utils/validators';
import { calculateTotalPrice } from '../../utils/priceUtils';
import TransportIcon from './TransportIcon';
import { cn } from '../../utils/cn';

const BookingModal = ({
  isOpen,
  onClose,
  ticket,
  onSubmit,
  isLoading = false,
}) => {
  const [quantity, setQuantity] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      quantity: 1,
    },
  });

  const watchQuantity = watch('quantity', 1);
  const totalPrice = calculateTotalPrice(ticket?.price, watchQuantity);

  const handleClose = () => {
    reset();
    setQuantity(1);
    onClose();
  };

  const handleFormSubmit = (data) => {
    onSubmit({
      ticketId: ticket._id,
      quantity: parseInt(data.quantity),
      totalPrice,
    });
  };

  if (!ticket) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Book Ticket" size="md">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Ticket Summary */}
        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-start gap-4">
            <TransportIcon type={ticket.transportType} size="lg" />
            <div className="flex-1">
              <h3 className="font-semibold text-base-content mb-1">
                {ticket.title}
              </h3>
              <p className="text-sm text-base-content/70">
                {formatRoute(ticket.fromLocation, ticket.toLocation)}
              </p>
              <p className="text-sm text-base-content/70">
                {formatDeparture(ticket.departureDate, ticket.departureTime)}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-base-300 flex items-center justify-between">
            <span className="text-sm text-base-content/70">Price per ticket</span>
            <span className="font-semibold text-primary">
              {formatPrice(ticket.price)}
            </span>
          </div>
        </div>

        {/* Availability Warning */}
        {ticket.quantity <= 5 && (
          <div className="flex items-center gap-2 p-3 bg-warning/10 border border-warning/20 rounded-lg text-warning text-sm">
            <HiExclamation className="w-5 h-5 flex-shrink-0" />
            <span>Only {ticket.quantity} tickets left!</span>
          </div>
        )}

        {/* Quantity Input */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1.5">
            Number of Tickets
          </label>
          <div className="flex items-center gap-4">
            <input
              type="number"
              min="1"
              max={ticket.quantity}
              {...register('quantity', {
                required: 'Quantity is required',
                min: {
                  value: 1,
                  message: 'Minimum 1 ticket required',
                },
                max: {
                  value: ticket.quantity,
                  message: `Only ${ticket.quantity} tickets available`,
                },
                validate: (value) => {
                  const result = validateBookingQuantity(value, ticket.quantity);
                  return result.isValid || result.error;
                },
              })}
              className={cn(
                'input input-bordered w-24 text-center',
                errors.quantity && 'input-error'
              )}
            />
            <span className="text-sm text-base-content/60">
              of {ticket.quantity} available
            </span>
          </div>
          {errors.quantity && (
            <p className="text-error text-xs mt-1">{errors.quantity.message}</p>
          )}
        </div>

        {/* Price Breakdown */}
        <div className="bg-base-200 rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-base-content/70">
              {formatPrice(ticket.price)} × {watchQuantity} ticket(s)
            </span>
            <span className="text-base-content">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <div className="pt-2 border-t border-base-300 flex items-center justify-between">
            <span className="font-medium text-base-content">Total</span>
            <span className="text-xl font-bold text-primary">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>

        {/* Info Note */}
        <div className="text-xs text-base-content/60 bg-info/10 p-3 rounded-lg">
          <p>
            <strong>Note:</strong> Your booking will be pending until the vendor
            accepts it. You'll be notified once it's accepted and can proceed
            with payment.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            type="button"
            variant="ghost"
            fullWidth
            onClick={handleClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
            leftIcon={<HiTicket className="w-5 h-5" />}
          >
            Book Now
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default BookingModal;