import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Modal, Spinner } from '../common';
import { useAxiosSecure } from '../../hooks';
import StripeProvider from './StripeProvider';
import CheckoutForm from './CheckoutForm';
import PaymentSuccess from './PaymentSuccess';
import PaymentError from './PaymentError';
import { showSuccess, showError } from '../../utils/toastUtils';

const PaymentModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [clientSecret, setClientSecret] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, loading, success, error
  const [paymentError, setPaymentError] = useState('');

  // Create payment intent
  useEffect(() => {
    if (isOpen && booking) {
      createPaymentIntent();
    }
    
    return () => {
      setClientSecret('');
      setPaymentStatus('idle');
      setPaymentError('');
    };
  }, [isOpen, booking]);

  const createPaymentIntent = async () => {
    setPaymentStatus('loading');
    try {
      const response = await axiosSecure.post('/payments/create-payment-intent', {
        bookingId: booking._id,
        amount: booking.totalPrice,
      });
      setClientSecret(response.data.clientSecret);
      setPaymentStatus('idle');
    } catch (error) {
      setPaymentError(error.response?.data?.message || 'Failed to initialize payment');
      setPaymentStatus('error');
    }
  };

  // Confirm payment mutation
  const confirmMutation = useMutation({
    mutationFn: async (paymentIntent) => {
      const response = await axiosSecure.post('/payments/confirm', {
        bookingId: booking._id,
        paymentIntentId: paymentIntent.id,
        transactionId: paymentIntent.id,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-bookings']);
      queryClient.invalidateQueries(['user-transactions']);
      setPaymentStatus('success');
    },
    onError: (error) => {
      setPaymentError(error.response?.data?.message || 'Failed to confirm payment');
      setPaymentStatus('error');
    },
  });

  const handlePaymentSuccess = (paymentIntent) => {
    confirmMutation.mutate(paymentIntent);
  };

  const handlePaymentError = (error) => {
    setPaymentError(error.message || 'Payment failed');
    setPaymentStatus('error');
  };

  const handleClose = () => {
    if (paymentStatus === 'success') {
      onSuccess?.();
    }
    onClose();
  };

  const handleRetry = () => {
    setPaymentError('');
    createPaymentIntent();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={paymentStatus === 'success' ? 'Payment Successful' : 'Complete Payment'}
      size="md"
      closeOnOverlayClick={paymentStatus !== 'loading'}
    >
      {/* Loading State */}
      {paymentStatus === 'loading' && (
        <div className="flex flex-col items-center justify-center py-12">
          <Spinner size="xl" />
          <p className="mt-4 text-base-content/70">Initializing payment...</p>
        </div>
      )}

      {/* Success State */}
      {paymentStatus === 'success' && (
        <PaymentSuccess
          booking={booking}
          onClose={handleClose}
        />
      )}

      {/* Error State */}
      {paymentStatus === 'error' && (
        <PaymentError
          message={paymentError}
          onRetry={handleRetry}
          onClose={handleClose}
        />
      )}

      {/* Payment Form */}
      {paymentStatus === 'idle' && clientSecret && (
        <StripeProvider clientSecret={clientSecret}>
          <CheckoutForm
            booking={booking}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
          />
        </StripeProvider>
      )}
    </Modal>
  );
};

export default PaymentModal;