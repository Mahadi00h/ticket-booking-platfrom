import { axiosSecure } from '../config/axios.config';

const BOOKINGS_URL = '/bookings';

/**
 * Create a new booking
 */
export const createBooking = async (bookingData) => {
  const response = await axiosSecure.post(BOOKINGS_URL, bookingData);
  return response.data;
};

/**
 * Get user's bookings
 */
export const getUserBookings = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${BOOKINGS_URL}/my-bookings?${queryParams}`);
  return response.data;
};

/**
 * Get single booking details
 */
export const getBookingById = async (bookingId) => {
  const response = await axiosSecure.get(`${BOOKINGS_URL}/${bookingId}`);
  return response.data;
};

/**
 * Get user's booking statistics
 */
export const getUserBookingStats = async () => {
  const response = await axiosSecure.get(`${BOOKINGS_URL}/user/stats`);
  return response.data;
};

/**
 * Cancel booking (only pending bookings)
 */
export const cancelBooking = async (bookingId) => {
  const response = await axiosSecure.patch(`${BOOKINGS_URL}/${bookingId}/cancel`);
  return response.data;
};

/**
 * Get vendor's booking requests
 */
export const getVendorBookingRequests = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${BOOKINGS_URL}/vendor/requests?${queryParams}`);
  return response.data;
};

/**
 * Get vendor's booking statistics
 */
export const getVendorBookingStats = async () => {
  const response = await axiosSecure.get(`${BOOKINGS_URL}/vendor/stats`);
  return response.data;
};

/**
 * Accept booking request (Vendor only)
 */
export const acceptBooking = async (bookingId) => {
  const response = await axiosSecure.patch(`${BOOKINGS_URL}/${bookingId}/accept`);
  return response.data;
};

/**
 * Reject booking request (Vendor only)
 */
export const rejectBooking = async (bookingId, reason = null) => {
  const response = await axiosSecure.patch(`${BOOKINGS_URL}/${bookingId}/reject`, {
    reason,
  });
  return response.data;
};

export default {
  createBooking,
  getUserBookings,
  getBookingById,
  getUserBookingStats,
  cancelBooking,
  getVendorBookingRequests,
  getVendorBookingStats,
  acceptBooking,
  rejectBooking,
};
