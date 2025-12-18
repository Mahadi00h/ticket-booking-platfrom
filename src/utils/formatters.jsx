import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns';

/**
 * Format currency
 */
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format price (short version)
 */
export const formatPrice = (price) => {
  if (price === null || price === undefined) return '$0.00';
  return `$${Number(price).toFixed(2)}`;
};

/**
 * Format number with commas
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return new Intl.NumberFormat('en-US').format(num);
};

/**
 * Format percentage
 */
export const formatPercentage = (value, decimals = 1) => {
  if (value === null || value === undefined) return '0%';
  return `${Number(value).toFixed(decimals)}%`;
};

/**
 * Format date
 */
export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  if (!date) return '';
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(parsedDate)) return '';
  return format(parsedDate, formatStr);
};

/**
 * Format date and time
 */
export const formatDateTime = (date, formatStr = 'MMM dd, yyyy hh:mm a') => {
  if (!date) return '';
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(parsedDate)) return '';
  return format(parsedDate, formatStr);
};

/**
 * Format time only
 */
export const formatTime = (time) => {
  if (!time) return '';
  
  // If time is in HH:mm format
  if (typeof time === 'string' && time.includes(':')) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  }
  
  return time;
};

/**
 * Format relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date) => {
  if (!date) return '';
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(parsedDate)) return '';
  return formatDistanceToNow(parsedDate, { addSuffix: true });
};

/**
 * Format departure date and time
 */
export const formatDeparture = (date, time) => {
  const formattedDate = formatDate(date, 'EEE, MMM dd, yyyy');
  const formattedTime = formatTime(time);
  return `${formattedDate} at ${formattedTime}`;
};

/**
 * Format route (From → To)
 */
export const formatRoute = (from, to) => {
  if (!from || !to) return '';
  return `${from} → ${to}`;
};

/**
 * Format transport type with icon
 */
export const formatTransportType = (type) => {
  const types = {
    bus: { label: 'Bus', emoji: '🚌' },
    train: { label: 'Train', emoji: '🚆' },
    launch: { label: 'Launch', emoji: '🚢' },
    plane: { label: 'Plane', emoji: '✈️' },
  };
  return types[type] || { label: type, emoji: '🎫' };
};

/**
 * Format booking status
 */
export const formatBookingStatus = (status) => {
  const statuses = {
    pending: { label: 'Pending', color: 'warning' },
    accepted: { label: 'Accepted', color: 'info' },
    rejected: { label: 'Rejected', color: 'error' },
    paid: { label: 'Paid', color: 'success' },
    cancelled: { label: 'Cancelled', color: 'neutral' },
  };
  return statuses[status] || { label: status, color: 'neutral' };
};

/**
 * Format ticket verification status
 */
export const formatVerificationStatus = (status) => {
  const statuses = {
    pending: { label: 'Pending', color: 'warning' },
    approved: { label: 'Approved', color: 'success' },
    rejected: { label: 'Rejected', color: 'error' },
  };
  return statuses[status] || { label: status, color: 'neutral' };
};

/**
 * Format user role
 */
export const formatUserRole = (role) => {
  const roles = {
    user: { label: 'User', color: 'info' },
    vendor: { label: 'Vendor', color: 'secondary' },
    admin: { label: 'Admin', color: 'primary' },
  };
  return roles[role] || { label: role, color: 'neutral' };
};

/**
 * Format file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Format phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
};

/**
 * Format countdown display
 */
export const formatCountdown = (days, hours, minutes, seconds) => {
  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0 || days > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours > 0 || days > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(' ');
};
