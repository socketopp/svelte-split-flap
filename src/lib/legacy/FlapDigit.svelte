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
		/** @type {number} Transition revision; odd/even alternates the flip animation name so every tick restarts it */
		revision = 0,
		/** @type {'alpha'|'words'|'num'} Display mode that affects width and behavior */
		mode = 'alpha',
		/** @type {number|undefined} Fixed width for the digit container in pixels */
		digitWidth = undefined,
		/** @type {number} Duration in milliseconds for flip animations */
		duration = 300,
		/**
		 * CSS easing function for the flip animations. Undefined (default):
		 * per-half curves from styles.css (top ease-in, bottom ease-out).
		 * @type {string|undefined}
		 */
		easing = undefined,
		/** @type {string} Text color for the flap characters */
		color = 'white',
		/** @type {'dDin'|'dinish'|'brains'|'mono'|'ibm'|'roboto'|'mont'|'barlow'|'cabin'|'cabinCondensed'|'ubuntuMono'} Font family */
		fontFamily = 'mono',
		/** @type {'extralight'|'light'|'medium'|'semibold'|'bold'} Font weight */
		fontWeight = 'medium',
		/** @type {StyleOverrides} Custom CSS styles for different components */
		styles = {}
	} = $props();

	/** @type {() => string} Computed numeric font weight value */
	let fontWeightValue = $derived(() => {
		const weightMap = {
			extralight: '200',
			light: '300',
			medium: '500',
			semibold: '600',
			bold: '700'
		};
		return weightMap[/** @type {keyof typeof weightMap} */ (fontWeight)] || '500';
	});

	/** @type {() => string} Computed font family inline style */
	let fontFamilyStyle = $derived(() => {
		const familyMap = {
			brains: '"JetBrains Mono", sans-serif',
			mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
			mont: '"Montserrat", sans-serif',
			// 'dDin' = Datto D-DIN and 'dinish' = DINish — both DIN 1451-style
			// faces licensed under the SIL OFL 1.1 (see src/lib/fonts/OFL.txt).
			// See the @font-face rules in styles.css.
			dDin: '"dDin", sans-serif',
			dinish: '"DINish", sans-serif',
			ibm: '"IBM Plex Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
			roboto: '"Roboto Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
			barlow: '"Barlow Condensed", sans-serif',
			cabin: '"Cabin", sans-serif',
			cabinCondensed: '"Cabin Condensed", sans-serif',
			ubuntuMono: '"Ubuntu Mono", monospace'
		};
		return familyMap[/** @type {keyof typeof familyMap} */ (fontFamily)] || familyMap.mono;
	});

	/** @type {string} Computed inline style */
	let digitStyle = $derived(
		`${digitWidth ? `width: ${digitWidth}px; ` : ''}color: ${color}; background-color: rgba(24, 34, 22, 1); transform-style: preserve-3d; font-family: ${fontFamilyStyle()}; font-weight: ${fontWeightValue()}; ${styles.digit || ''}`
	);
</script>

<div
	class={cn('sf-digit', {
		'sf-digit--alpha': mode === 'alpha',
		'sf-digit--words': mode === 'words',
		'sf-digit--num': mode !== 'alpha' && mode !== 'words'
	})}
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
	<Flap animated {final} phase={revision % 2} {duration} {easing} {styles}>
		{prevValue}
	</Flap>

	<!-- Animated bottom half appearing after top half flips -->
	{#if final}
		<Flap bottom animated {final} phase={revision % 2} {duration} {easing} {styles}>
			{value}
		</Flap>
	{/if}

	<!-- Hinge line -->
	<div class="sf-hinge" style={styles.hinge || ''}></div>
</div>
