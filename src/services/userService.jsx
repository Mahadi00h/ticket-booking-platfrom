import { axiosSecure } from '../config/axios.config';

const USERS_URL = '/users';

/**
 * Get user profile by email
 */
export const getUserProfile = async (email) => {
  const response = await axiosSecure.get(`${USERS_URL}/profile/${email}`);
  return response.data;
};

/**
 * Update user profile
 */
export const updateUserProfile = async (email, data) => {
  const response = await axiosSecure.patch(`${USERS_URL}/profile/${email}`, data);
  return response.data;
};

/**
 * Get user role
 */
export const getUserRole = async (email) => {
  const response = await axiosSecure.get(`${USERS_URL}/role/${email}`);
  return response.data;
};

/**
 * Get user statistics
 */
export const getUserStats = async (email) => {
  const response = await axiosSecure.get(`${USERS_URL}/stats/${email}`);
  return response.data;
};

/**
 * Get all users (Admin only)
 */
export const getAllUsers = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosSecure.get(`${USERS_URL}/all?${queryParams}`);
  return response.data;
};

/**
 * Update user role (Admin only)
 */
export const updateUserRole = async (userId, role) => {
  const response = await axiosSecure.patch(`${USERS_URL}/role/${userId}`, { role });
  return response.data;
};

/**
 * Mark/unmark vendor as fraud (Admin only)
 */
export const markAsFraud = async (userId, isFraud) => {
  const response = await axiosSecure.patch(`${USERS_URL}/fraud/${userId}`, { isFraud });
  return response.data;
};

/**
 * Delete user (Admin only)
 */
export const deleteUser = async (userId) => {
  const response = await axiosSecure.delete(`${USERS_URL}/${userId}`);
  return response.data;
};

export default {
  getUserProfile,
  updateUserProfile,
  getUserRole,
  getUserStats,
  getAllUsers,
  updateUserRole,
  markAsFraud,
  deleteUser,
};
