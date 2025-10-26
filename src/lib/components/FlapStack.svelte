<script>
	import { onMount } from 'svelte';
	import FlapDigit from './FlapDigit.svelte';
	import { getAnimationContext } from './animationContext.svelte.js';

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
		/** @type {string[]} Array of characters that can be displayed in this stack */
		stack = [],
		/** @type {number} Target index in the stack to animate to */
		value = 0,
		/** @type {number} Timing in milliseconds between character transitions during cycling */
		timing = 60,
		/** @type {'alpha'|'words'|'num'} Display mode that affects sizing and behavior */
		mode = 'alpha',
		/** @type {number|undefined} Fixed width for the digit container in pixels */
		digitWidth = undefined,
		/** @type {number} Duration in milliseconds for the final flip animation */
		duration = 300,
		/** @type {string} CSS easing function for animations */
		easing = 'ease-in-out',
		/** @type {string} Unique identifier for this flap instance */
		flapId = '',
		/** @type {string} Text color for the flap characters */
		color = 'white',
		/** @type {'din'|'brains'|'mono'|'ibm'|'roboto'|'mont'|'barlow'|'cabin'|'cabinCondensed'} Font family */
		fontFamily = 'mono',
		/** @type {'extralight'|'light'|'medium'|'semibold'|'bold'} Font weight */
		fontWeight = 'medium',
		/** @type {StyleOverrides} Custom CSS styles for different components */
		styles = {}
	} = $props();

	// Get animation context from parent SplitFlap
	const animationContext = getAnimationContext();

	/** @type {{current: number, previous: number, target: number}} Cursor state tracking current, previous, and target character indices */
	let cursor = $state({ current: 0, previous: 0, target: 0 });
	/** @type {ReturnType<typeof setInterval>|null} Reference to the active interval timer for character cycling */
	let interval = null;

	/**
	 * Reset cursor when stack changes to prevent index out-of-bounds errors
	 * Equivalent to React useEffect with [stack] dependency
	 */
	$effect(() => {
		cursor = { current: 0, previous: 0, target: 0 };
	});

	/**
	 * Animation sequence when value changes
	 * Cycles through characters until reaching the target index
	 * Equivalent to React useEffect with [stack, value, timing] dependency
	 */
	$effect(() => {
		/** @type {number} Validated target index within stack bounds */
		const target = Math.max(0, Math.min(value, stack.length - 1));
		/** @type {string[]} Reference to current stack to avoid closure issues */
		const currentStack = stack;
		/** @type {number} Current cursor position */
		const current = cursor.current;

		// Continue animation if not at target
		if (current !== target) {
			// Start the animation (startFlap will handle duplicates)
			animationContext.startFlap(flapId, current, target);

			if (interval) clearInterval(interval);

			/** @type {ReturnType<typeof setInterval>} Timer for character cycling animation */
			const timer = setInterval(() => {
				/** @type {number} Previous character index for animation */
				const newPrevious = cursor.current;
				/** @type {number} Next character index, wrapping to 0 after last character */
				const newCurrent =
					cursor.current >= currentStack.length - 1 ? 0 : cursor.current + 1;

				cursor = {
					current: newCurrent,
					previous: newPrevious,
					target
				};

				if (newCurrent === target) {
					clearInterval(timer);
					// Report animation completion
					animationContext.completeFlap(flapId);
				}
			}, timing);

			interval = timer;
		} else {
			// Already at target - mark as complete immediately
			animationContext.completeFlap(flapId);
		}

		return () => {
			if (interval) clearInterval(interval);
		};
	});

	/**
	 * Component cleanup - ensure interval is cleared when component unmounts
	 */
	onMount(() => {
		return () => {
			if (interval) clearInterval(interval);
		};
	});
</script>

<FlapDigit
	value={stack[cursor.current] || ''}
	prevValue={stack[cursor.previous] || stack[cursor.current] || ''}
	final={cursor.current === cursor.target}
	{mode}
	{digitWidth}
	{duration}
	{easing}
	{color}
	{fontFamily}
	{fontWeight}
	{styles}
/>
