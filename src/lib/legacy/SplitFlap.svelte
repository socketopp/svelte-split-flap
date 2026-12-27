<script>
	import FlapStack from './FlapStack.svelte';
	import { cn } from './cn.js';
	import { SplitFlapSound } from './modernAudio.js';
	import { createAnimationContext, createAnimationProgress } from './animationContext.svelte.js';
	import soundFile from '$lib/sounds/split-flap-audio.mp3';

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
		/** @type {string} The text to display on the split-flap display */
		text = '',
		/** @type {string[]} Array of characters available for display */
		chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '.split(''),
		/** @type {number|undefined} Fixed length for the display (pads or truncates text) */
		length = undefined,
		/** @type {string} Character used for padding when text is shorter than length */
		padChar = ' ',
		/** @type {'auto'|'start'|'end'} Padding mode - 'auto' detects numeric vs text, 'start'/'end' for explicit control */
		padMode = 'auto',
		/** @type {number|undefined} Fixed width for individual digit containers in pixels */
		digitWidth = undefined,
		/** @type {number} Timing in milliseconds between character transitions during animation */
		timing = 60,
		/** @type {number} Duration in milliseconds for the final flip animation */
		duration = 300,
		/**
		 * CSS easing function for the flip animations. Default (undefined):
		 * per-half curves from styles.css — top folds with ease-in, bottom
		 * unfolds with ease-out (react-split-flap's mechanical feel). Passing
		 * a value overrides both halves inline.
		 * @type {string|undefined}
		 */
		easing = undefined,
		/** @type {number|string} Size variant or custom font size in pixels */
		size = /** @type {number|string} */ ('medium'),
		/** @type {string} URL of the sound file to play */
		soundUrl = 'default',
		/** @type {string} Text color for the flap characters */
		color = 'white',
		/** @type {'dDin'|'dinish'|'brains'|'mono'|'ibm'|'roboto'|'mont'|'barlow'|'cabin'|'cabinCondensed'|'ubuntuMono'} Font family */
		fontFamily = 'roboto',
		/** @type {'extralight'|'light'|'medium'|'semibold'|'bold'} Font weight */
		fontWeight = 'bold',
		/** @type {boolean} Whether to enable sound effects */
		soundEnabled = true,
		/** @type {StyleOverrides} Custom CSS styles for different components */
		styles = {},
		/** @type {string} Additional CSS class names appended to the root element */
		className = ''
	} = $props();

	/** @type {string} Processed text after padding/truncation and case conversion */
	let displayValue = $state('');
	/** @type {'alpha'|'num'} Display mode determined by character set content */
	let mode = $state('alpha');
	/** @type {string} Previous display value to detect changes */
	let previousDisplayValue = $state('');
	/** @type {string} Previous input text to detect actual text changes */
	let previousInputText = $state('');
	/** @type {boolean} Flag to track if audio is currently playing */
	let isAudioPlaying = $state(false);
	/** @type {boolean} Flag to track if this is the initial render */
	let isInitialRender = $state(true);
	/** @type {string} Track the core text content for which audio is currently playing */
	let audioPlayingForText = $state('');

	// Create animation context for this instance
	const animationContext = createAnimationContext();

	// Create unique audio instance for this SplitFlap component
	const audio = soundEnabled
		? new SplitFlapSound(soundUrl === 'default' ? soundFile : soundUrl)
		: null;

	// Generate a unique pan position for this instance to avoid phase interference
	// Random pan between -0.3 and 0.3 (subtle stereo separation)
	const instancePan = (Math.random() - 0.5) * 0.6;

	// Get reactive animation progress stores
	const { isAnimating, allComplete } = createAnimationProgress(animationContext);

	// React to animation state changes for audio control
	$effect(() => {
		if (!soundEnabled || !audio) return;

		const animating = $isAnimating;
		// Use core text content (without padding) for audio tracking to avoid
		// playing multiple times for the same text with different lengths
		const coreText = text.trim().toUpperCase();

		// Only start audio if animating AND not already playing audio for this core text content
		if (animating && !isAudioPlaying && audioPlayingForText !== coreText && coreText) {
			// Small delay to prevent rapid audio restarts
			setTimeout(() => {
				// Double-check conditions haven't changed during the delay
				if ($isAnimating && !isAudioPlaying && audioPlayingForText !== coreText) {
					isAudioPlaying = true;
					audioPlayingForText = coreText;

					audio.play({
						pan: instancePan,
						fade: { type: 'in', duration: 0.1 }
					});
				}
			}, 50);
		}
	});

	$effect(() => {
		if (!soundEnabled || !audio) return;

		const complete = $allComplete;
		if (complete && isAudioPlaying) {
			audio.fadeOut(0.3);
			isAudioPlaying = false;
			audioPlayingForText = ''; // Reset so audio can play for next text
		}
	});

	/**
	 * Text change handling effect - immediately stops current animation and starts new one
	 */
	$effect(() => {
		// Skip initial render or if text hasn't actually changed
		if (isInitialRender || text === previousInputText) return;

		// Update the previous input text to prevent loops
		previousInputText = text;
		handleImmediateChange();
	});

	/**
	 * Reactive effect that processes the input text and updates display state
	 * Handles padding, truncation, case conversion, and mode detection
	 */
	$effect(() => {
		/** @type {string} Working copy of the input text for processing */
		let processed = text;
		/** @type {number} Final length to use - either specified or text length */
		const actualLength = length || processed.length;

		// Handle padding
		if (processed.length < actualLength) {
			/** @type {number} Number of padding characters needed */
			const padCount = actualLength - processed.length;
			/** @type {string} Padding string to add */
			const padding = padChar.repeat(padCount);
			/** @type {boolean} Whether to pad at the end (right) or start (left) */
			const padEnd = padMode === 'auto' ? /^[0-9.,+-]*$/.test(processed) : padMode === 'end';
			processed = padEnd ? padding + processed : processed + padding;
		} else if (processed.length > actualLength) {
			processed = processed.substring(0, actualLength);
		}

		processed = processed.toUpperCase();

		// Detect text change and handle audio
		if (processed !== previousDisplayValue) {
			// Clear all previous flap states for new animation
			animationContext.clearAllFlaps();

			// Audio will be handled purely by the animation-based system
			// No audio management needed in text processing

			// Mark that initial render is complete
			if (isInitialRender) {
				isInitialRender = false;
			}
		}

		displayValue = processed;
		previousDisplayValue = processed;

		// Determine mode based on chars content
		/** @type {boolean} Whether the character set contains only numeric characters and spaces */
		const isNumeric = chars.every((/** @type {string} */ char) => /^[\s0-9]$/.test(char));
		mode = isNumeric ? 'num' : 'alpha';
	});

	/**
	 * Handle immediate text change - stops current animation and starts new one
	 */
	function handleImmediateChange() {
		// Immediately stop current audio - no fade, just stop
		if (isAudioPlaying && audio) {
			try {
				audio.stop(); // Immediate stop for immediate interruption mode
				isAudioPlaying = false;
				audioPlayingForText = '';
			} catch (error) {
				console.error('Error stopping audio:', error);
			}
		}

		// Clear animation context to stop any ongoing animations
		animationContext.clearAllFlaps();

		// Let the text processing effect handle the change normally
		// The new text will trigger new animations and audio
	}

	/**
	 * Finds the index of a character in the available character stack
	 * If character is not found, extends the stack to include it
	 * @param {string} char - The character to find
	 * @returns {{index: number, stack: string[]}} Object containing the character index and the stack used
	 */
	function findCharIndexInStack(char) {
		/** @type {number} Index of the character in the current stack, -1 if not found */
		const index = chars.findIndex((/** @type {string} */ item) => item === char);
		if (index !== -1) return { index, stack: chars };
		/** @type {string[]} Extended stack that includes the missing character */
		const extended = [...chars, char];
		return { index: extended.length - 1, stack: extended };
	}

	/** @type {() => string} Computed font size */
	let fontSize = $derived(() => {
		// If size is a number, use it directly as pixels
		if (typeof size === 'number') {
			return `${size}px`;
		}

		// Now TypeScript knows size can only be valid keys
		const sizeMap = {
			xsmall: '16px',
			small: '24px',
			medium: '48px',
			large: '72px',
			xlarge: '96px',
			'2xlarge': '120px',
			'3xlarge': '144px'
		};

		return sizeMap[/** @type {keyof typeof sizeMap} */ (size)] || sizeMap.medium;
	});
</script>

<div
	class={cn('sf-board', displayValue.length === 1 && 'sf-board--single', className)}
	style={`font-size: ${fontSize()}; ${styles.container || ''}`}
	aria-hidden="true"
	aria-label={text}
>
	{#if displayValue.length === 1}
		{#key displayValue}
			{@const { index, stack } = findCharIndexInStack(displayValue)}
			<FlapStack
				{color}
				{fontFamily}
				{fontWeight}
				{stack}
				value={index}
				mode="words"
				{timing}
				{digitWidth}
				{duration}
				{easing}
				flapId="single"
				{styles}
			/>
		{/key}
	{:else}
		{#each Array.from(displayValue) as char, i (i)}
			{@const { index, stack } = findCharIndexInStack(char)}
			<FlapStack
				{color}
				{fontFamily}
				{fontWeight}
				{stack}
				value={index}
				{mode}
				{timing}
				{digitWidth}
				{duration}
				{easing}
				flapId={`flap-${i}`}
				{styles}
			/>
		{/each}
	{/if}
</div>
