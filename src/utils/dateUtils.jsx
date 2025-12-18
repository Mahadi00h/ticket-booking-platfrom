import {
  format,
  parseISO,
  isValid,
  isBefore,
  isAfter,
  addDays,
  addHours,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  startOfDay,
  endOfDay,
  startOfMonth,
  endOfMonth,
  isToday,
  isTomorrow,
  isPast,
  isFuture,
} from 'date-fns';

/**
 * Parse date string to Date object
 */
export const parseDate = (dateString) => {
  if (!dateString) return null;
  if (dateString instanceof Date) return dateString;
  const parsed = parseISO(dateString);
  return isValid(parsed) ? parsed : null;
};

/**
 * Check if date is valid
 */
export const isValidDate = (date) => {
  const parsed = parseDate(date);
  return parsed !== null && isValid(parsed);
};

/**
 * Get today's date
 */
export const getToday = () => {
  return startOfDay(new Date());
};

/**
 * Get tomorrow's date
 */
export const getTomorrow = () => {
  return addDays(getToday(), 1);
};

/**
 * Check if departure has passed
 */
export const isDeparturePassed = (date, time) => {
  const departureDate = parseDate(date);
  if (!departureDate) return true;
  
  const [hours, minutes] = (time || '00:00').split(':');
  departureDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  
  return isPast(departureDate);
};

/**
 * Get time until departure
 */
export const getTimeUntilDeparture = (date, time) => {
  const departureDate = parseDate(date);
  if (!departureDate) return null;
  
  const [hours, minutes] = (time || '00:00').split(':');
  departureDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  
  const now = new Date();
  
  if (isPast(departureDate)) {
    return { passed: true };
  }
  
  return {
    passed: false,
    days: differenceInDays(departureDate, now),
    hours: differenceInHours(departureDate, now) % 24,
    minutes: differenceInMinutes(departureDate, now) % 60,
    seconds: differenceInSeconds(departureDate, now) % 60,
    total: departureDate - now,
  };
};

/**
 * Format date for input field
 */
export const formatDateForInput = (date) => {
  const parsed = parseDate(date);
  if (!parsed) return '';
  return format(parsed, 'yyyy-MM-dd');
};

/**
 * Format time for input field
 */
export const formatTimeForInput = (time) => {
  if (!time) return '';
  // Ensure HH:mm format
  const [hours, minutes] = time.split(':');
  return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
};

/**
 * Get date range for filters
 */
export const getDateRange = (range) => {
  const today = getToday();
  
  switch (range) {
    case 'today':
      return { start: today, end: endOfDay(today) };
    case 'tomorrow':
      return { start: getTomorrow(), end: endOfDay(getTomorrow()) };
    case 'week':
      return { start: today, end: addDays(today, 7) };
    case 'month':
      return { start: today, end: endOfMonth(today) };
    case 'all':
    default:
      return { start: null, end: null };
  }
};

/**
 * Get departure status label
 */
export const getDepartureStatus = (date, time) => {
  const departureDate = parseDate(date);
  if (!departureDate) return { label: 'Unknown', color: 'neutral' };
  
  const [hours, minutes] = (time || '00:00').split(':');
  departureDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  
  if (isPast(departureDate)) {
    return { label: 'Departed', color: 'neutral' };
  }
  
  if (isToday(departureDate)) {
    return { label: 'Today', color: 'warning' };
  }
  
  if (isTomorrow(departureDate)) {
    return { label: 'Tomorrow', color: 'info' };
  }
  
  const daysUntil = differenceInDays(departureDate, new Date());
  if (daysUntil <= 7) {
    return { label: `In ${daysUntil} days`, color: 'success' };
  }
  
  return { label: format(departureDate, 'MMM dd'), color: 'success' };
};

/**
 * Get min date for date picker (today)
 */
export const getMinDate = () => {
  return formatDateForInput(new Date());
};

/**
 * Get max date for date picker (1 year from now)
 */
export const getMaxDate = () => {
  return formatDateForInput(addDays(new Date(), 365));
};
