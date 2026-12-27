/**
 * Shared JSDoc types for the split-flap library.
 *
 * These mirror the type definitions of the original React package
 * (chiakich/react-split-flap). The project is plain JavaScript, so the types
 * live here as JSDoc typedefs for documentation and editor IntelliSense;
 * other modules reference them as `import('./types.js').Name`.
 */

/** Color theme variant of a display. */
/** @typedef {'default' | 'light' | 'dark'} Theme */

/** Size preset of a display (font size in pixels). */
/** @typedef {'small' | 'medium' | 'large' | 'xlarge'} Size */

/** Where a value sits when shorter than `length`. */
/** @typedef {'auto' | 'left' | 'right'} Align */

/** 'chars' flips per character; 'words' shows the whole value on one flap. */
/** @typedef {'chars' | 'words'} Mode */

/** Physical character-set flavor of a digit. */
/** @typedef {'num' | 'alpha' | 'custom' | 'words'} FlapMode */

/**
 * One character slot on a board.
 * @typedef {object} FlapBoardDigit
 * @property {string[]} stack Physical character order (extended with an
 *   out-of-set fallback char when the value is missing from `chars`)
 * @property {string} stackKey Stable identity of `stack`; a change resets the
 *   digit's cursor
 * @property {number} value Target index within `stack`
 */

/**
 * Per-digit animation state, mirroring the React original's Cursor type.
 * @typedef {object} Cursor
 * @property {number} current Current index within the stack (-1 before the
 *   first flip when `animateOnMount` is on)
 * @property {number} previous Index of the face shown on the static bottom
 *   half
 * @property {number} target Index the digit is rolling toward
 * @property {string} stackKey Identity of the stack this cursor belongs to
 * @property {number} revision Increments on every flip; drives the phase
 *   a/b animation-name alternation
 * @property {number | null} settleAt `performance.now()` deadline at which
 *   the flip animation ends, or null while still rolling
 */

/**
 * One LongFlap face: a stable id plus arbitrary markup.
 * @typedef {object} LongFlapEntry
 * @property {string} id Stable identity of the flap face
 * @property {import('svelte').Snippet} content Arbitrary markup shown on the
 *   flap face
 */

/**
 * Per-part inline style overrides for a display (the `styles` prop) — the
 * legacy 1.x override bag, re-integrated in 2.0. Every value is a raw CSS
 * declaration string appended to that part's inline style (trailing
 * semicolons optional), e.g. `{ flap: 'box-shadow: inset 0 0 8px rgba(0,0,0,0.6)' }`.
 * Inline declarations win over the .sf-* stylesheet rules.
 *
 * Flip easing is deliberately NOT overridable: the two-stage curves (top
 * folds with ease-in, bottom unfolds with ease-out) are stylesheet-owned
 * react-parity behavior — the react package has no easing override either.
 * @typedef {object} StyleOverrides
 * @property {string} [container] The display root (.sf-display element)
 * @property {string} [digit] Each digit (.sf-digit element)
 * @property {string} [flap] Every flap half — all four .sf-part faces
 * @property {string} [flapTop] Top flap halves only (.sf-part--top)
 * @property {string} [flapBottom] Bottom flap halves only (.sf-part--bottom)
 * @property {string} [text] The glyph span (.sf-part-char)
 * @property {string} [hinge] The hinge line (.sf-hinge)
 */

// This file holds typedefs only; the empty export makes it a module so
// `import('./types.js').Name` references resolve in JSDoc type positions.
export {};
