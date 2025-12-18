import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with clsx
 * This utility handles conditional classes and merges Tailwind classes properly
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default cn;
