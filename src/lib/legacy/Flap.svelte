<script>
	import { cn } from './cn.js';

	/**
	 * @typedef {Object} StyleOverrides
	 * @property {string} [container] - CSS string for the main container
	 * @property {string} [digit] - CSS string for individual digit containers
	 * @property {string} [flap] - CSS string for flap elements (both halves)
	 * @property {string} [flapTop] - CSS string for top flap half only
	 * @property {string} [flapBottom] - CSS string for bottom flap half only
	 * @property {string} [text] - CSS string for text content
	 * @property {string} [hinge] - CSS string for the hinge line
	 */

	/**
	 * Component props - destructured from $props()
	 */
	let {
		/** @type {boolean} Whether this is the bottom half of a flap (affects clipping and rotation origin) */
		bottom = false,
		/** @type {boolean} Whether this flap is part of an animated transition */
		animated = false,
		/** @type {boolean} Whether this is the final frame of animation (triggers actual flip) */
		final = false,
		/** @type {number} 0 or 1; picks the animation-name phase so consecutive ticks restart the flip */
		phase = 0,
		/** @type {number} Duration in milliseconds for flip animations */
		duration = 300,
		/**
		 * CSS easing function for this flap's animation. Undefined (default):
		 * the per-half curve from styles.css applies (top ease-in, bottom
		 * ease-out) — the inline declaration below would override it.
		 * @type {string|undefined}
		 */
		easing = undefined,
		/** @type {StyleOverrides} Custom CSS styles for different components */
		styles = {},
		/** @type {import('svelte').Snippet} Slot content to render inside the flap */
		children
	} = $props();

	// Consumer style overrides for this half (base + position-specific). The
	// easing is emitted inline ONLY when explicitly passed: the inline
	// declaration would otherwise beat the per-half animation-timing-function
	// rules in styles.css (top ease-in / bottom ease-out).
	let flapSpecificStyle = $derived(
		`${styles.flap || ''} ${bottom ? styles.flapBottom || '' : styles.flapTop || ''}`
	);
	let flapStyle = $derived(
		`animation-duration: ${duration}ms; ${easing ? `animation-timing-function: ${easing}; ` : ''}${flapSpecificStyle}`
	);
</script>

<div
	class={cn(
		'sf-flap',
		// Animated flaps sit above static ones
		animated && 'sf-flap--animated',
		// Bottom vs top half (position, squared inner corners, rotation origin)
		bottom ? 'sf-flap--bottom' : 'sf-flap--top',
		// Animation classes; the phase class alternates the animation-name
		// per tick so a CSS restart happens even when `final` stays true
		{
			'flap-animate-bottom': animated && final && bottom,
			'flap-animate-top': animated && final && !bottom,
			'phase-a': animated && final && phase % 2 === 0,
			'phase-b': animated && final && phase % 2 === 1
		},
		// Waiting top half is dimmed and pre-rotated
		animated && !final && !bottom && 'sf-flap--preview'
	)}
	style={flapStyle}
>
	<span class="sf-flap-text" style={styles.text || ''}>
		{@render children?.()}
	</span>
</div>
