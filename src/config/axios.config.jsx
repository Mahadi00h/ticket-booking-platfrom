import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://ticket-booking-platform-osz1dabyh.vercel.app/api';

// Public axios instance (no auth required)
export const axiosPublic = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Secure axios instance (auth required)
export const axiosSecure = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosPublic;
