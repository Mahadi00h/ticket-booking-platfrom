const PREFIX = 'ticketbari_';

/**
 * Get item from localStorage
 */
export const getItem = (key) => {
  try {
    const item = localStorage.getItem(PREFIX + key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return null;
  }
};

/**
 * Set item to localStorage
 */
export const setItem = (key, value) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error setting ${key} to localStorage:`, error);
    return false;
  }
};

/**
 * Remove item from localStorage
 */
export const removeItem = (key) => {
  try {
    localStorage.removeItem(PREFIX + key);
    return true;
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
    return false;
  }
};

/**
 * Clear all items with prefix
 */
export const clearAll = () => {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

/**
 * Get item from sessionStorage
 */
export const getSessionItem = (key) => {
  try {
    const item = sessionStorage.getItem(PREFIX + key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error getting ${key} from sessionStorage:`, error);
    return null;
  }
};

/**
 * Set item to sessionStorage
 */
export const setSessionItem = (key, value) => {
  try {
    sessionStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error setting ${key} to sessionStorage:`, error);
    return false;
  }
};

/**
 * Remove item from sessionStorage
 */
export const removeSessionItem = (key) => {
  try {
    sessionStorage.removeItem(PREFIX + key);
    return true;
  } catch (error) {
    console.error(`Error removing ${key} from sessionStorage:`, error);
    return false;
  }
};

// Storage keys
export const STORAGE_KEYS = {
  THEME: 'theme',
  USER: 'user',
  TOKEN: 'token',
  SEARCH_HISTORY: 'search_history',
  RECENT_ROUTES: 'recent_routes',
  FILTERS: 'filters',
};
