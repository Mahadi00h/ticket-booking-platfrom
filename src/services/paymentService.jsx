import { axiosSecure } from '../config/axios.config';

const PAYMENTS_URL = '/payments';

/**
 * Create Stripe payment intent
 */
export const createPaymentIntent = async (bookingId, amount) => {
  const response = await axiosSecure.post(`${PAYMENTS_URL}/create-payment-intent`, {
    bookingId,
    amount,
  });
  return response.data;
};

/**
 * Confirm payment and update records
 */
export const confirmPayment = async (paymentData) => {
  const response = await axiosSecure.post(`${PAYMENTS_URL}/confirm`, paymentData);
  return response.data;
};

/**
 * Get user's transaction history
 */
export const getUserTransactions = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${PAYMENTS_URL}/transactions?${queryParams}`);
  return response.data;
};

/**
 * Get single transaction details
 */
export const getTransactionById = async (transactionId) => {
  const response = await axiosSecure.get(`${PAYMENTS_URL}/transactions/${transactionId}`);
  return response.data;
};

/**
 * Get vendor's revenue data
 */
export const getVendorRevenue = async () => {
  const response = await axiosSecure.get(`${PAYMENTS_URL}/vendor/revenue`);
  return response.data;
};

/**
 * Get payment statistics (Admin only)
 */
export const getPaymentStats = async () => {
  const response = await axiosSecure.get(`${PAYMENTS_URL}/admin/stats`);
  return response.data;
};

export default {
  createPaymentIntent,
  confirmPayment,
  getUserTransactions,
  getTransactionById,
  getVendorRevenue,
  getPaymentStats,
};
