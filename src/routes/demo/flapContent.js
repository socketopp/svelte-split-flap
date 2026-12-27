import { createRawSnippet } from 'svelte';

/**
 * Shared LongFlap face builder — createRawSnippet so face entries can live
 * in script; the class strings inside the HTML are still picked up by
 * Tailwind's source scanner.
 *
 * @param {string} html
 * @returns {import('svelte').Snippet}
 */
export const flapContent = (html) => createRawSnippet(() => ({ render: () => html }));
