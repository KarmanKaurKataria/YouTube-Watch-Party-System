import clsx, { type ClassValue } from 'clsx';

/**
 * Thin wrapper around clsx for conditional class composition.
 * Keeping this as a utility avoids importing clsx directly everywhere,
 * making it easy to swap in tailwind-merge later without touching call sites.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
