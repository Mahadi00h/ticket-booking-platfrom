import { axiosPublic } from '../config/axios.config';

const AUTH_URL = '/auth';

/**
 * Generate JWT token for user
 */
export const generateToken = async (email) => {
  const response = await axiosPublic.post(
    `${AUTH_URL}/jwt`,
    { email },
    { withCredentials: true }
  );
  return response.data;
};

/**
 * Logout user - clear JWT token
 */
export const logoutUser = async () => {
  const response = await axiosPublic.post(
    `${AUTH_URL}/logout`,
    {},
    { withCredentials: true }
  );
  return response.data;
};

/**
 * Save or update user after Firebase authentication
 */
export const saveUser = async (userData) => {
  const response = await axiosPublic.post(`${AUTH_URL}/users`, userData);
  return response.data;
};

/**
 * Verify if token is valid
 */
export const verifyToken = async () => {
  const response = await axiosPublic.get(`${AUTH_URL}/verify`, {
    withCredentials: true,
  });
  return response.data;
};

/**
 * Check if user exists in database
 */
export const checkUserExists = async (email) => {
  const response = await axiosPublic.get(`${AUTH_URL}/check/${email}`);
  return response.data;
};

export default {
  generateToken,
  logoutUser,
  saveUser,
  verifyToken,
  checkUserExists,
};
