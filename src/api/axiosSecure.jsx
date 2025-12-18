import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://ticket-booking-platform-osz1dabyh.vercel.app/api';

/**
 * Secure Axios instance
 * Used for endpoints that require authentication
 */
const axiosSecure = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for cookies
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds
});

/**
 * Setup interceptors with navigation callback
 * This should be called from a component/hook that has access to navigate
 */
export const setupInterceptors = (navigate, logout) => {
  // Request interceptor
  const requestInterceptor = axiosSecure.interceptors.request.use(
    (config) => {
      // Token is handled via cookies, but you can add additional headers here
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  const responseInterceptor = axiosSecure.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      const originalRequest = error.config;

      if (error.response) {
        const { status, data } = error.response;

        // Handle 401 Unauthorized
        if (status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          // Token expired or invalid - logout user
          if (logout) {
            await logout();
          }

          if (navigate) {
            navigate('/login', {
              state: { message: 'Session expired. Please login again.' },
            });
          }

          return Promise.reject(error);
        }

        // Handle 403 Forbidden
        if (status === 403) {
          const errorCode = data.code;

          switch (errorCode) {
            case 'ADMIN_REQUIRED':
            case 'VENDOR_REQUIRED':
              if (navigate) {
                navigate('/unauthorized');
              }
              break;
            case 'FRAUD_VENDOR':
              if (navigate) {
                navigate('/fraud-notice');
              }
              break;
            default:
              console.error('Forbidden:', data.message);
          }

          return Promise.reject(error);
        }

        // Handle other errors
        switch (status) {
          case 400:
            console.error('Bad Request:', data.message);
            break;
          case 404:
            console.error('Not Found:', data.message);
            break;
          case 500:
            console.error('Server Error:', data.message);
            break;
          default:
            console.error('API Error:', data.message);
        }
      } else if (error.request) {
        console.error('Network Error: No response received');
      } else {
        console.error('Request Error:', error.message);
      }

      return Promise.reject(error);
    }
  );

  // Return cleanup function
  return () => {
    axiosSecure.interceptors.request.eject(requestInterceptor);
    axiosSecure.interceptors.response.eject(responseInterceptor);
  };
};

export default axiosSecure;
