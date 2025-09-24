<script>
	import Flap from './Flap.svelte';
	import { cn } from './cn.js';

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
		/** @type {'din'|'jetbrains'|'mono'|'ibm'|'roboto'|'mont'|'cprime'} Font family */
		fontFamily = 'mono',
		/** @type {'extralight'|'light'|'medium'|'semibold'|'bold'} Font weight */
		fontWeight = 'medium'
	} = $props();

	/** @type {string} Computed font weight class */
	let fontWeightClass = $derived(() => {
		const weightMap = {
			extralight: 'font-extralight',
			light: 'font-light',
			medium: 'font-medium',
			semibold: 'font-semibold',
			bold: 'font-bold'
		};
		return weightMap[fontWeight] || 'font-medium';
	});

	/** @type {string} Computed font family inline style */
	let fontFamilyStyle = $derived(() => {
		const familyMap = {
			jetbrains: '"JetBrains Mono", sans-serif',
			mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
			mont: '"Montserrat", sans-serif',
			cprime: '"Courier Prime", sans-serif',
			din: '"din2014", sans-serif',
			ibm: '"IBM Plex Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
			roboto:
				'"Roboto Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
		};
		return familyMap[fontFamily] || familyMap.mono;
	});

	/** @type {string} Computed inline style */
	let digitStyle = $derived(
		`${digitWidth ? `width: ${digitWidth}px; ` : ''}color: ${color}; background-color: rgba(24, 34, 22, 1); transform-style: preserve-3d; font-family: ${fontFamilyStyle()};`
		// `${digitWidth ? `width: ${digitWidth}px; ` : ''}color: ${color}; background-color: rgba(24, 34, 22, 1); transform-style: preserve-3d;`
	);

	// console.log('fontFamilyStyle', fontFamilyStyle());
	// console.log('fontWeightClass', fontWeightClass());
</script>

<!-- Dynamic font family and weight classes -->
<div
	class={cn(
		'font-din-2014 relative my-[1px] box-content h-[1em] overflow-hidden rounded-sm text-center leading-none font-extralight',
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
	<Flap {duration} {easing}>
		{value}
	</Flap>

	<!-- Static bottom half showing previous value -->
	<Flap bottom {duration} {easing}>
		{prevValue}
	</Flap>

	<!-- Animated top half flipping from previous to current -->
	<Flap animated {final} {duration} {easing}>
		{prevValue}
	</Flap>

	<!-- Animated bottom half appearing after top half flips -->
	{#if final}
		<Flap bottom animated {final} {duration} {easing}>
			{value}
		</Flap>
	{/if}

	<!-- Hinge line -->
	<div
		class="absolute top-1/2 right-0 left-0 z-30 h-[2px] -translate-y-1/2 bg-neutral-100 shadow-sm"
	></div>
</div>
