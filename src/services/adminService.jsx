import { axiosSecure } from '../config/axios.config';

const ADMIN_URL = '/admin';

/**
 * Get admin dashboard statistics
 */
export const getAdminDashboardStats = async () => {
  const response = await axiosSecure.get(`${ADMIN_URL}/stats`);
  return response.data;
};

/**
 * Get system overview
 */
export const getSystemOverview = async () => {
  const response = await axiosSecure.get(`${ADMIN_URL}/overview`);
  return response.data;
};

/**
 * Get revenue statistics
 */
export const getRevenueStats = async () => {
  const response = await axiosSecure.get(`${ADMIN_URL}/revenue`);
  return response.data;
};

/**
 * Get all tickets for admin management
 */
export const getAllTicketsAdmin = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${ADMIN_URL}/tickets?${queryParams}`);
  return response.data;
};

/**
 * Approve a ticket
 */
export const approveTicket = async (ticketId) => {
  const response = await axiosSecure.patch(`${ADMIN_URL}/tickets/${ticketId}/approve`);
  return response.data;
};

/**
 * Reject a ticket
 */
export const rejectTicket = async (ticketId, reason = null) => {
  const response = await axiosSecure.patch(`${ADMIN_URL}/tickets/${ticketId}/reject`, {
    reason,
  });
  return response.data;
};

/**
 * Toggle ticket advertisement status
 */
export const toggleAdvertise = async (ticketId, isAdvertised) => {
  const response = await axiosSecure.patch(`${ADMIN_URL}/tickets/${ticketId}/advertise`, {
    isAdvertised,
  });
  return response.data;
};

/**
 * Get all advertised tickets
 */
export const getAdvertisedTickets = async () => {
  const response = await axiosSecure.get(`${ADMIN_URL}/advertised`);
  return response.data;
};

/**
 * Get all bookings (Admin)
 */
export const getAllBookingsAdmin = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${ADMIN_URL}/bookings?${queryParams}`);
  return response.data;
};

/**
 * Get all transactions (Admin)
 */
export const getAllTransactionsAdmin = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${ADMIN_URL}/transactions?${queryParams}`);
  return response.data;
};

export default {
  getAdminDashboardStats,
  getSystemOverview,
  getRevenueStats,
  getAllTicketsAdmin,
  approveTicket,
  rejectTicket,
  toggleAdvertise,
  getAdvertisedTickets,
  getAllBookingsAdmin,
  getAllTransactionsAdmin,
};
