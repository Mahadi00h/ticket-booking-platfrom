import { useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { Button, ErrorMessage } from '../common';
import { formatPrice } from '../../utils/formatters';
import { HiLockClosed } from 'react-icons/hi';

const CheckoutForm = ({ booking, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage('');

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/dashboard/user/bookings`,
        },
        redirect: 'if_required',
      });

      if (error) {
        setErrorMessage(error.message || 'Payment failed. Please try again.');
        onError?.(error);
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        onSuccess?.(paymentIntent);
      }
    } catch (err) {
      setErrorMessage('An unexpected error occurred. Please try again.');
      onError?.(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Payment Element */}
      <div className="bg-base-100 rounded-lg p-4 border border-base-300">
        <PaymentElement
          options={{
            layout: 'tabs',
          }}
        />
      </div>

      {/* Error Message */}
      {errorMessage && <ErrorMessage message={errorMessage} />}

      {/* Order Summary */}
      <div className="bg-base-200 rounded-lg p-4">
        <h4 className="font-medium text-base-content mb-3">Order Summary</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-base-content/70">Ticket</span>
            <span className="font-medium">{booking?.ticket?.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-base-content/70">Quantity</span>
            <span className="font-medium">{booking?.quantity}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-base-content/70">Unit Price</span>
            <span className="font-medium">{formatPrice(booking?.unitPrice)}</span>
          </div>
          <div className="pt-2 mt-2 border-t border-base-300 flex justify-between">
            <span className="font-semibold text-base-content">Total</span>
            <span className="font-bold text-primary text-lg">
              {formatPrice(booking?.totalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Security Note */}
      <div className="flex items-center gap-2 text-sm text-base-content/60">
        <HiLockClosed className="w-4 h-4" />
        <span>Your payment is secured with SSL encryption</span>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isProcessing}
        disabled={!stripe || !elements || isProcessing}
      >
        {isProcessing ? 'Processing...' : `Pay ${formatPrice(booking?.totalPrice)}`}
      </Button>
    </form>
  );
};

export default CheckoutForm;