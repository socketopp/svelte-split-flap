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
		/** @type {number} Duration in milliseconds for flip animations */
		duration = 300,
		/** @type {string} CSS easing function for animations */
		easing = 'ease-in-out',
		/** @type {StyleOverrides} Custom CSS styles for different components */
		styles = {},
		/** @type {import('svelte').Snippet} Slot content to render inside the flap */
		children
	} = $props();

	// Determine which style to use based on flap position with auto-fallback
	let flapSpecificStyle = $derived(() => {
		const baseStyle = styles.flap || '';
		const specificStyle = bottom ? styles.flapBottom || '' : styles.flapTop || '';
		const combined = `${baseStyle} ${specificStyle}`;

		// Ensure we always have a background to prevent text bleed-through
		if (!combined.includes('background')) {
			return `background: linear-gradient(145deg, #1a1a1a 0%, #191919 15%); ${combined}`;
		}
		return combined;
	});
</script>

<div
	class={cn(
		'absolute flex h-full w-full items-center justify-center rounded-sm border border-gray-700',
		// Base z-index and positioning
		animated ? 'z-20' : 'z-10',
		// Bottom vs top positioning and clipping
		{
			'flap-clip-bottom origin-top-center items-end': bottom,
			'flap-clip-top origin-bottom-center items-start pb-1': !bottom
		},
		// Animation classes
		{
			'flap-animate-bottom': animated && final && bottom,
			'flap-animate-top': animated && final && !bottom,
			'opacity-40': animated && !final && !bottom
		}
	)}
	style={`
		animation-duration: ${duration}ms; 
		animation-timing-function: ${easing};
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
		backface-visibility: hidden;
		animation-fill-mode: forwards;
		${animated && !final && !bottom ? 'transform: rotateX(50deg);' : ''}
		${flapSpecificStyle()}
	`}
>
	<span class="block leading-none text-inherit" style={styles.text || ''}>
		{@render children?.()}
	</span>
</div>
