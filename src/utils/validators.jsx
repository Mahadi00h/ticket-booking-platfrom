import { PASSWORD_RULES } from './constants';

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password with rules
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (!password) {
    return { isValid: false, errors: ['Password is required'] };
  }
  
  if (password.length < PASSWORD_RULES.MIN_LENGTH) {
    errors.push(`Password must be at least ${PASSWORD_RULES.MIN_LENGTH} characters`);
  }
  
  if (PASSWORD_RULES.REQUIRE_UPPERCASE && !/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (PASSWORD_RULES.REQUIRE_LOWERCASE && !/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Calculate password strength
 */
export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'None', color: 'neutral' };
  
  let score = 0;
  
  // Length checks
  if (password.length >= 6) score += 1;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  
  // Character variety
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;
  
  const strengths = [
    { maxScore: 2, label: 'Weak', color: 'error' },
    { maxScore: 4, label: 'Fair', color: 'warning' },
    { maxScore: 6, label: 'Good', color: 'info' },
    { maxScore: Infinity, label: 'Strong', color: 'success' },
  ];
  
  const strength = strengths.find((s) => score <= s.maxScore);
  return { score, ...strength };
};

/**
 * Validate URL format
 */
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate image URL
 */
export const isValidImageUrl = (url) => {
  if (!isValidUrl(url)) return false;
  const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg)$/i;
  return imageExtensions.test(url) || url.includes('ibb.co');
};

/**
 * Validate phone number
 */
export const isValidPhone = (phone) => {
  // Accepts formats like +1 (555) 555-5555, 555-555-5555, 5555555555
  const phoneRegex = /^\+?(?:\(\d{1,4}\)|\d{1,4})[-\s.]?\d{3}[-\s.]?\d{4,6}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate time format (HH:mm)
 */
export const isValidTime = (time) => {
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
};

/**
 * Validate date is in future
 */
export const isFutureDate = (date) => {
  const inputDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return inputDate >= today;
};

/**
 * Validate positive number
 */
export const isPositiveNumber = (value) => {
  const num = Number(value);
  return !isNaN(num) && num > 0;
};

/**
 * Validate non-negative number
 */
export const isNonNegativeNumber = (value) => {
  const num = Number(value);
  return !isNaN(num) && num >= 0;
};

/**
 * Validate integer
 */
export const isInteger = (value) => {
  return Number.isInteger(Number(value));
};

/**
 * Validate quantity
 */
export const isValidQuantity = (value, max = 100) => {
  const num = Number(value);
  return Number.isInteger(num) && num >= 1 && num <= max;
};

/**
 * Validate booking quantity
 */
export const validateBookingQuantity = (requestedQty, availableQty) => {
  if (!isPositiveNumber(requestedQty)) {
    return { isValid: false, error: 'Quantity must be a positive number' };
  }
  
  if (!isInteger(requestedQty)) {
    return { isValid: false, error: 'Quantity must be a whole number' };
  }
  
  if (requestedQty > availableQty) {
    return { isValid: false, error: `Only ${availableQty} tickets available` };
  }
  
  if (requestedQty > 100) {
    return { isValid: false, error: 'Cannot book more than 100 tickets at once' };
  }
  
  return { isValid: true, error: null };
};

/**
 * Validate ticket form
 */
export const validateTicketForm = (data) => {
  const errors = {};
  
  if (!data.title?.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.length < 3) {
    errors.title = 'Title must be at least 3 characters';
  } else if (data.title.length > 100) {
    errors.title = 'Title cannot exceed 100 characters';
  }
  
  if (!data.fromLocation?.trim()) {
    errors.fromLocation = 'From location is required';
  }
  
  if (!data.toLocation?.trim()) {
    errors.toLocation = 'To location is required';
  }
  
  if (!data.transportType) {
    errors.transportType = 'Transport type is required';
  }
  
  if (!isPositiveNumber(data.price)) {
    errors.price = 'Price must be a positive number';
  }
  
  if (!isPositiveNumber(data.quantity) || !isInteger(data.quantity)) {
    errors.quantity = 'Quantity must be a positive integer';
  }
  
  if (!data.departureDate) {
    errors.departureDate = 'Departure date is required';
  } else if (!isFutureDate(data.departureDate)) {
    errors.departureDate = 'Departure date must be in the future';
  }
  
  if (!data.departureTime) {
    errors.departureTime = 'Departure time is required';
  } else if (!isValidTime(data.departureTime)) {
    errors.departureTime = 'Invalid time format';
  }
  
  if (!data.image) {
    errors.image = 'Image is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
