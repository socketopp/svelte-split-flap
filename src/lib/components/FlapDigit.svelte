<script>
	import Flap from './Flap.svelte';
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
		/** @type {string} Current character to display */
		value = '',
		/** @type {string} Previous character for animation reference */
		prevValue = '',
		/** @type {boolean} Whether this is the final animation frame (triggers flip effect) */
		final = false,
		/** @type {'alpha'|'words'|'num'} Display mode that affects width and behavior */
		mode = 'alpha',
		/** @type {number|undefined} Fixed width for the digit container in pixels */
		digitWidth = undefined,
		/** @type {number} Duration in milliseconds for flip animations */
		duration = 300,
		/** @type {string} CSS easing function for animations */
		easing = 'ease-in-out',
		/** @type {string} Text color for the flap characters */
		color = 'white',
		/** @type {'din'|'brains'|'mono'|'ibm'|'roboto'|'mont'|'barlow'|'cabin'|'cabinCondensed'} Font family */
		fontFamily = 'mono',
		/** @type {'extralight'|'light'|'medium'|'semibold'|'bold'} Font weight */
		fontWeight = 'medium',
		/** @type {StyleOverrides} Custom CSS styles for different components */
		styles = {}
	} = $props();

	/** @type {() => string} Computed font weight class */
	let fontWeightClass = $derived(() => {
		const weightMap = {
			extralight: 'font-extralight',
			light: 'font-light',
			medium: 'font-medium',
			semibold: 'font-semibold',
			bold: 'font-bold'
		};
		return weightMap[/** @type {keyof typeof weightMap} */ (fontWeight)] || 'font-medium';
	});

	/** @type {() => string} Computed font family inline style */
	let fontFamilyStyle = $derived(() => {
		const familyMap = {
			brains: '"JetBrains Mono", sans-serif',
			mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
			mont: '"Montserrat", sans-serif',
			din: '"din2014", sans-serif',
			ibm: '"IBM Plex Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
			roboto: '"Roboto Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
			barlow: '"Barlow Condensed", sans-serif',
			cabin: '"Cabin", sans-serif',
			cabinCondensed: '"Cabin Condensed", sans-serif'
		};
		return familyMap[/** @type {keyof typeof familyMap} */ (fontFamily)] || familyMap.mono;
	});

	/** @type {string} Computed inline style */
	let digitStyle = $derived(
		`${digitWidth ? `width: ${digitWidth}px; ` : ''}color: ${color}; background-color: rgba(24, 34, 22, 1); transform-style: preserve-3d; font-family: ${fontFamilyStyle()}; ${styles.digit || ''}`
	);
</script>

<!-- Dynamic font family and weight classes -->
<div
	class={cn(
		'relative my-[1px] box-content h-[1em] overflow-hidden rounded-sm text-center leading-none ',
		fontWeightClass(), // Only use Tailwind for weights
		{
			'w-[1.7ch]': mode === 'alpha',
			'w-full min-w-[2ch]': mode === 'words',
			'w-[1.1ch]': mode !== 'alpha' && mode !== 'words'
		}
	)}
	style={digitStyle}
	data-mode={mode}
>
	<!-- Static top half showing current value -->
	<Flap {duration} {easing} {styles}>
		{value}
	</Flap>

	<!-- Static bottom half showing previous value -->
	<Flap bottom {duration} {easing} {styles}>
		{prevValue}
	</Flap>

	<!-- Animated top half flipping from previous to current -->
	<Flap animated {final} {duration} {easing} {styles}>
		{prevValue}
	</Flap>

	<!-- Animated bottom half appearing after top half flips -->
	{#if final}
		<Flap bottom animated {final} {duration} {easing} {styles}>
			{value}
		</Flap>
	{/if}

	<!-- Hinge line -->
	<div
		class="absolute top-1/2 right-0 left-0 z-30 h-[2px] -translate-y-1/2 bg-neutral-100 shadow-sm"
		style={styles.hinge || ''}
	></div>
</div>
