import { axiosPublic, axiosSecure } from '../config/axios.config';

const TICKETS_URL = '/tickets';

/**
 * Get all approved tickets with filters
 */
export const getAllTickets = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosPublic.get(`${TICKETS_URL}?${queryParams}`);
  return response.data;
};

/**
 * Get latest tickets for homepage
 */
export const getLatestTickets = async (limit = 8) => {
  const response = await axiosPublic.get(`${TICKETS_URL}/latest?limit=${limit}`);
  return response.data;
};

/**
 * Get advertised tickets for homepage
 */
export const getAdvertisedTickets = async () => {
  const response = await axiosPublic.get(`${TICKETS_URL}/advertised`);
  return response.data;
};

/**
 * Search tickets
 */
export const searchTickets = async (searchParams) => {
  const queryParams = new URLSearchParams(searchParams).toString();
  const response = await axiosPublic.get(`${TICKETS_URL}/search?${queryParams}`);
  return response.data;
};

/**
 * Get single ticket details (requires auth)
 */
export const getTicketById = async (ticketId) => {
  const response = await axiosSecure.get(`${TICKETS_URL}/${ticketId}`);
  return response.data;
};

/**
 * Get vendor's own tickets
 */
export const getVendorTickets = async () => {
  const response = await axiosSecure.get(`${TICKETS_URL}/vendor/my-tickets`);
  return response.data;
};

/**
 * Get vendor's ticket statistics
 */
export const getVendorTicketStats = async () => {
  const response = await axiosSecure.get(`${TICKETS_URL}/vendor/stats`);
  return response.data;
};

/**
 * Add new ticket (Vendor only)
 */
export const addTicket = async (ticketData) => {
  const response = await axiosSecure.post(TICKETS_URL, ticketData);
  return response.data;
};

/**
 * Update ticket (Vendor only)
 */
export const updateTicket = async (ticketId, ticketData) => {
  const response = await axiosSecure.put(`${TICKETS_URL}/${ticketId}`, ticketData);
  return response.data;
};

/**
 * Partially update ticket (Vendor only)
 */
export const patchTicket = async (ticketId, ticketData) => {
  const response = await axiosSecure.patch(`${TICKETS_URL}/${ticketId}`, ticketData);
  return response.data;
};

/**
 * Delete ticket (Vendor only)
 */
export const deleteTicket = async (ticketId) => {
  const response = await axiosSecure.delete(`${TICKETS_URL}/${ticketId}`);
  return response.data;
};

export default {
  getAllTickets,
  getLatestTickets,
  getAdvertisedTickets,
  searchTickets,
  getTicketById,
  getVendorTickets,
  getVendorTicketStats,
  addTicket,
  updateTicket,
  patchTicket,
  deleteTicket,
};
