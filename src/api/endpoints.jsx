/**
 * API Endpoints Configuration
 * Centralized location for all API endpoint definitions
 */

const API_BASE = import.meta.env.VITE_API_URL || 'https://ticket-booking-platform-osz1dabyh.vercel.app/api';

export const ENDPOINTS = {
  // Base URL
  BASE: API_BASE,

  // Auth Endpoints
  AUTH: {
    JWT: '/auth/jwt',
    LOGOUT: '/auth/logout',
    USERS: '/auth/users',
    VERIFY: '/auth/verify',
    CHECK: (email) => `/auth/check/${email}`,
  },

  // User Endpoints
  USERS: {
    PROFILE: (email) => `/users/profile/${email}`,
    ROLE: (email) => `/users/role/${email}`,
    STATS: (email) => `/users/stats/${email}`,
    ALL: '/users/all',
    UPDATE_ROLE: (id) => `/users/role/${id}`,
    FRAUD: (id) => `/users/fraud/${id}`,
    DELETE: (id) => `/users/${id}`,
  },

  // Ticket Endpoints
  TICKETS: {
    BASE: '/tickets',
    LATEST: '/tickets/latest',
    ADVERTISED: '/tickets/advertised',
    SEARCH: '/tickets/search',
    BY_ID: (id) => `/tickets/${id}`,
    VENDOR: {
      MY_TICKETS: '/tickets/vendor/my-tickets',
      STATS: '/tickets/vendor/stats',
    },
  },

  // Booking Endpoints
  BOOKINGS: {
    BASE: '/bookings',
    MY_BOOKINGS: '/bookings/my-bookings',
    BY_ID: (id) => `/bookings/${id}`,
    USER_STATS: '/bookings/user/stats',
    CANCEL: (id) => `/bookings/${id}/cancel`,
    VENDOR: {
      REQUESTS: '/bookings/vendor/requests',
      STATS: '/bookings/vendor/stats',
    },
    ACCEPT: (id) => `/bookings/${id}/accept`,
    REJECT: (id) => `/bookings/${id}/reject`,
  },

  // Payment Endpoints
  PAYMENTS: {
    CREATE_INTENT: '/payments/create-payment-intent',
    CONFIRM: '/payments/confirm',
    TRANSACTIONS: '/payments/transactions',
    TRANSACTION_BY_ID: (id) => `/payments/transactions/${id}`,
    VENDOR_REVENUE: '/payments/vendor/revenue',
    ADMIN_STATS: '/payments/admin/stats',
  },

  // Admin Endpoints
  ADMIN: {
    STATS: '/admin/stats',
    OVERVIEW: '/admin/overview',
    REVENUE: '/admin/revenue',
    TICKETS: '/admin/tickets',
    APPROVE_TICKET: (id) => `/admin/tickets/${id}/approve`,
    REJECT_TICKET: (id) => `/admin/tickets/${id}/reject`,
    ADVERTISE_TICKET: (id) => `/admin/tickets/${id}/advertise`,
    ADVERTISED: '/admin/advertised',
    BOOKINGS: '/admin/bookings',
    TRANSACTIONS: '/admin/transactions',
  },
};

/**
 * Build URL with query parameters
 */
export const buildUrl = (endpoint, params = {}) => {
  const url = new URL(endpoint, API_BASE);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.append(key, value);
    }
  });

  return url.pathname + url.search;
};

/**
 * Common query parameter builders
 */
export const queryBuilders = {
  pagination: (page = 1, limit = 10) => ({
    page,
    limit,
  }),

  sorting: (sort = 'newest') => ({
    sort,
  }),

  ticketFilters: (filters = {}) => ({
    from: filters.from,
    to: filters.to,
    transportType: filters.transportType,
    search: filters.search,
    ...queryBuilders.pagination(filters.page, filters.limit),
    ...queryBuilders.sorting(filters.sort),
  }),

  userFilters: (filters = {}) => ({
    role: filters.role,
    search: filters.search,
    ...queryBuilders.pagination(filters.page, filters.limit),
  }),
};

export default ENDPOINTS;
