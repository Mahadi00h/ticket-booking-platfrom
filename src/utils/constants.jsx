// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    JWT: '/auth/jwt',
    LOGOUT: '/auth/logout',
    USERS: '/auth/users',
    VERIFY: '/auth/verify',
    CHECK: '/auth/check',
  },
  
  // Users
  USERS: {
    PROFILE: '/users/profile',
    ROLE: '/users/role',
    STATS: '/users/stats',
    ALL: '/users/all',
    FRAUD: '/users/fraud',
  },
  
  // Tickets
  TICKETS: {
    BASE: '/tickets',
    LATEST: '/tickets/latest',
    ADVERTISED: '/tickets/advertised',
    SEARCH: '/tickets/search',
    VENDOR: '/tickets/vendor/my-tickets',
    VENDOR_STATS: '/tickets/vendor/stats',
  },
  
  // Bookings
  BOOKINGS: {
    BASE: '/bookings',
    MY_BOOKINGS: '/bookings/my-bookings',
    USER_stats: '/bookings/user/stats',
    VENDOR_REQUESTS: '/bookings/vendor/requests',
    VENDOR_STATS: '/bookings/vendor/stats',
    ACCEPT: '/bookings/:id/accept',
    REJECT: '/bookings/:id/reject',
    CANCEL: '/bookings/:id/cancel',
  },
  
  // Payments
  PAYMENTS: {
    CREATE_INTENT: '/payments/create-payment-intent',
    CONFIRM: '/payments/confirm',
    TRANSACTIONS: '/payments/transactions',
    VENDOR_REVENUE: '/payments/vendor/revenue',
    ADMIN_STATS: '/payments/admin/stats',
  },
  
  // Admin
  ADMIN: {
    STATS: '/admin/stats',
    OVERVIEW: '/admin/overview',
    REVENUE: '/admin/revenue',
    TICKETS: '/admin/tickets',
    APPROVE: '/admin/tickets/:id/approve',
    REJECT: '/admin/tickets/:id/reject',
    ADVERTISE: '/admin/tickets/:id/advertise',
    ADVERTISED: '/admin/advertised',
    BOOKINGS: '/admin/bookings',
    TRANSACTIONS: '/admin/transactions',
  },
};

// Status Constants
export const BOOKING_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  PAID: 'paid',
  CANCELLED: 'cancelled',
};

export const TICKET_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const USER_ROLES = {
  USER: 'user',
  VENDOR: 'vendor',
  ADMIN: 'admin',
};

// Transport Types
export const TRANSPORT_TYPES = {
  BUS: 'bus',
  TRAIN: 'train',
  LAUNCH: 'launch',
  PLANE: 'plane',
};

// Sort Options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'departure', label: 'Departure Date' },
];

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 9,
  LIMITS: [6, 9, 12, 15],
};

// Password Validation
export const PASSWORD_RULES = {
  MIN_LENGTH: 6,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
};

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
};

// Max Advertisement Tickets
export const MAX_ADVERTISED_TICKETS = 6;
