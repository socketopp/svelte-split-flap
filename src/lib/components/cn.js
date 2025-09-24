import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

/**
 * Utility function that combines clsx and tailwind-merge for intelligent class name handling
 * 
 * This function:
 * 1. Uses clsx to handle conditional classes (objects, arrays, strings)
 * 2. Uses twMerge to resolve Tailwind CSS class conflicts intelligently
 * 
 * @param {...any} inputs - Class name inputs in any format supported by clsx:
 *   - Strings: 'class1 class2'
 *   - Objects: { 'class1': true, 'class2': false }
 *   - Arrays: ['class1', { 'class2': condition }]
 *   - Mixed: any combination of the above
 * @returns {string} Merged and conflict-resolved class string
 * 
 * @example
 * // Basic usage
 * cn('px-4 py-2', 'bg-blue-500')
 * // => 'px-4 py-2 bg-blue-500'
 * 
 * @example
 * // Conditional classes
 * cn('base-class', { 'active-class': isActive, 'disabled-class': isDisabled })
 * 
 * @example
 * // Conflict resolution (last class wins)
 * cn('bg-blue-500', 'bg-red-500')
 * // => 'bg-red-500' (red overwrites blue)
 */
export const cn = (/** @type {any[]} */ ...inputs) => {
  return twMerge(clsx(inputs));
};
