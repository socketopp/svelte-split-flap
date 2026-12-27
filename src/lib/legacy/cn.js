/**
 * Joins class names into a single string, dropping falsy values.
 *
 * Dependency-free replacement for the old clsx + tailwind-merge helper:
 * the library ships hand-written, prefixed plain CSS (see styles.css), so
 * Tailwind conflict resolution is no longer needed.
 *
 * @param {...(string | number | boolean | null | undefined | object | any[])} inputs - Class name inputs:
 *   - Strings: 'class1 class2'
 *   - Objects: { 'class1': true, 'class2': false }
 *   - Arrays: ['class1', { 'class2': condition }]
 *   - Mixed: any combination of the above
 * @returns {string} Joined class string
 *
 * @example
 * cn('sf-board', isActive && 'sf-board--single', className)
 * // => 'sf-board sf-board--single my-class'
 */
export const cn = (...inputs) => {
	/**
	 * @param {any} input
	 * @returns {string[]}
	 */
	const flatten = (input) => {
		if (!input) return [];
		if (Array.isArray(input)) return input.flatMap(flatten);
		if (typeof input === 'object') {
			return Object.entries(/** @type {Record<string, unknown>} */ (input))
				.filter(([, value]) => value)
				.map(([key]) => key);
		}
		return String(input).split(' ').filter(Boolean);
	};
	return inputs.flatMap(flatten).join(' ');
};
