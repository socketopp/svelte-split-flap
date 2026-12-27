<script>
	import { getContext, onDestroy } from 'svelte';
	import FlapBoard from './FlapBoard.svelte';
	import FlapStack from './FlapStack.svelte';
	import { Presets } from './presets';
	import { FONT_FAMILIES, FONT_WEIGHTS } from './fonts';
	import { SOUND_GROUP_KEY, defaultSoundGroup, getBundledSoundUrl } from './sound.js';

	// Joiner unlikely to appear in user-provided chars
	const KEY_SEPARATOR = '\u0000';

	/**
	 * @typedef {object} SplitFlapProps
	 * @property {string} value The value to display
	 * @property {string[]} [chars] Characters available for display (defaults to Presets.NUM)
	 * @property {number} [length] Number of digits to display (defaults to value.length); ignored in words mode
	 * @property {import('./types.js').Mode} [mode] 'chars' flips per character; 'words' shows the whole value on a single flap
	 * @property {string} [padChar] Character used for padding
	 * @property {import('./types.js').Align} [align] Where the value sits when shorter than length; 'auto' right-aligns numbers, left-aligns text
	 * @property {boolean} [animateOnMount] Roll from blank to the initial value on mount (default true)
	 * @property {number} [digitWidth] Custom width for each digit (in pixels)
	 * @property {number} [timing] Interval between flips in milliseconds
	 * @property {number} [duration] Duration of the final flap animation in milliseconds
	 * @property {boolean} [hinge] Show hinge line
	 * @property {import('./types.js').Theme} [theme] Theme variant
	 * @property {import('./types.js').Size | number} [size] Size variant —
	 *   'small'/'medium'/'large'/'xlarge' (20/36/54/84px), or a number for a
	 *   custom font size in pixels (replaces the preset)
	 * @property {string} [className] CSS class name
	 * @property {string | Record<string, string | number>} [style] CSS styles (string or object; use a string for custom properties)
	 * @property {string} [background] Custom background color or gradient for the flaps
	 * @property {string} [fontColor] Custom font color for the flap text
	 * @property {boolean} [sound] Play the split-flap sound while the flaps roll
	 *   (default false; the browser's autoplay policy means audio only starts
	 *   after a user gesture)
	 * @property {string} [soundUrl] Sound file URL — 'default' uses the mp3
	 *   bundled with the package
	 * @property {import('./fonts.js').FontFamilyKey} [fontFamily] Named font
	 *   family (default: local Ubuntu Mono, then Monaco/Menlo/monospace).
	 *   Google-Fonts families need their opt-in sheet imported; see fonts.js
	 * @property {import('./fonts.js').FontWeightKey} [fontWeight] Named font
	 *   weight 'extralight'-'bold' (default 'bold'; families lacking the
	 *   weight render with the nearest available one)
	 * @property {import('./types.js').StyleOverrides} [styles] Per-part inline
	 *   style overrides (container/digit/flap/flapTop/flapBottom/text/hinge) —
	 *   raw CSS declaration strings appended to each part's inline style;
	 *   flip easing is not overridable (see the README's Style overrides
	 *   section)
	 */

	/** @type {SplitFlapProps} */
	let {
		value,
		chars = Presets.NUM,
		length,
		mode,
		padChar = ' ',
		align,
		animateOnMount = true,
		digitWidth,
		timing = 60,
		duration,
		hinge = true,
		theme = 'default',
		size = 'medium',
		className = '',
		style,
		background,
		fontColor,
		sound = false,
		soundUrl = 'default',
		fontFamily,
		fontWeight,
		styles = {}
	} = $props();

	// The `performance-mode` class (kept React-package-compatible) drops the
	// default duration to 160ms; the library modifier form works the same.
	const effectiveDuration = $derived(
		duration ??
			(className
				.split(/\s+/)
				.some((c) => c === 'performance-mode' || c === 'sf-display--performance-mode')
				? 160
				: 300)
	);

	// Legacy: length === 1 used to mean words mode
	const wordsMode = $derived(mode === 'words' || (mode === undefined && length === 1));
	const displayLength = $derived(length ?? value.length);

	const charsKey = $derived(chars.join(KEY_SEPARATOR));

	// Only uppercase the value when the char set itself is uppercase,
	// so lowercase char sets stay matchable
	const uppercase = $derived(chars.every((char) => char === char.toUpperCase()));

	/** @type {import('./types.js').FlapMode} */
	const digitMode = $derived(chars.every((char) => /^[\s0-9]$/.test(char)) ? 'num' : 'alpha');

	const displayValue = $derived.by(() => {
		let processedValue = uppercase ? value.toUpperCase() : value;

		if (wordsMode) return processedValue;

		if (processedValue.length < displayLength) {
			const padding = padChar.repeat(displayLength - processedValue.length);
			const effectiveAlign = align ?? 'auto';
			const padStart =
				effectiveAlign === 'right' ||
				(effectiveAlign === 'auto' && /^[0-9.,+-]*$/.test(processedValue));

			processedValue = padStart ? padding + processedValue : processedValue + padding;
		} else if (processedValue.length > displayLength) {
			processedValue = processedValue.substring(0, displayLength);
		}

		return processedValue;
	});

	// Chars missing from the set get an extended stack: a full rotation
	// through all chars before landing on the fallback
	/**
	 * @param {string} char
	 * @returns {{ index: number, stack: string[], key: string }}
	 */
	const findCharInStack = (char) => {
		const index = chars.indexOf(char);

		if (index !== -1) {
			return { index, stack: chars, key: charsKey };
		}

		const extendedStack = [...chars, char];
		return {
			index: extendedStack.length - 1,
			stack: extendedStack,
			key: charsKey + KEY_SEPARATOR + char
		};
	};

	/** @type {import('./types.js').FlapBoardDigit[]} */
	const digits = $derived.by(() => {
		if (wordsMode) return [];

		/** @type {import('./types.js').FlapBoardDigit[]} */
		const result = [];
		for (let i = 0; i < displayLength; i++) {
			const char = displayValue[i] || padChar;
			const { index, stack, key } = findCharInStack(char);

			result.push({ stack, stackKey: key, value: index });
		}
		return result;
	});

	const wordsFlap = $derived.by(() => {
		if (!wordsMode) return null;
		const { index, stack, key } = findCharInStack(displayValue);
		return { index, stack, key };
	});

	/** @type {Record<import('./types.js').Size, string>} */
	const SIZE_CLASS = {
		small: 'sf-display--small',
		medium: 'sf-display--medium',
		large: 'sf-display--large',
		xlarge: 'sf-display--xlarge'
	};

	const displayClasses = $derived(
		[
			'sf-display',
			// A numeric size replaces the preset class (font-size is set
			// inline instead; the digits scale via ch/em units).
			typeof size === 'number' ? '' : SIZE_CLASS[size],
			theme !== 'default' ? `sf-display--${theme}` : '',
			wordsMode ? 'sf-display--words' : '',
			className
		]
			.filter(Boolean)
			.join(' ')
	);

	const combinedStyle = $derived.by(() => {
		/** @type {string[]} */
		const parts = [];

		if (style) {
			if (typeof style === 'string') {
				const trimmed = style.trim().replace(/;+$/, '');
				if (trimmed) parts.push(trimmed);
			} else {
				for (const [key, val] of Object.entries(style)) {
					parts.push(`${key}: ${val}`);
				}
			}
		}

		parts.push(`--sf-flap-animation-duration: ${effectiveDuration}ms`);
		if (typeof size === 'number' && size > 0) parts.push(`font-size: ${size}px`);
		if (background) parts.push(`--sf-flap-background: ${background}`);
		if (fontColor) parts.push(`--sf-flap-font-color: ${fontColor}`);
		// Font selection: unset props keep the stylesheet's var() fallback
		// (default stack, bold) with zero inline styles.
		if (fontFamily) parts.push(`--sf-flap-font-family: ${FONT_FAMILIES[fontFamily]}`);
		if (fontWeight) parts.push(`--sf-flap-font-weight: ${FONT_WEIGHTS[fontWeight]}`);
		// Style overrides: the container key lands last so it wins over the
		// declarations above (legacy 1.x semantics).
		if (styles.container) parts.push(styles.container);

		return parts.join('; ');
	});

	// --- Sound (opt-in via the `sound` prop) --------------------------------
	// All displays share ONE voice per sound group instead of one voice per
	// component: parallel copies of the same file comb-filter into an echo.
	// Instances inside a <SplitFlapSoundGroup> share the group's voice;
	// ungrouped instances share the page-wide default group. The voice is
	// created lazily on the first roll (client-side effects only), so nothing
	// is touched before user interaction (the autoplay-policy requirement).

	/** @type {import('./sound.js').SoundGroup} */
	const soundGroup = getContext(SOUND_GROUP_KEY) ?? defaultSoundGroup;
	/** Whether this instance currently holds the group's voice. */
	let soundActive = false;

	/** @type {() => void} */
	const handleAnimationStart = () => {
		if (!sound || soundActive) return;
		soundActive = true;
		soundGroup.start(soundUrl === 'default' ? getBundledSoundUrl() : soundUrl);
	};

	/** @type {() => void} */
	const handleAnimationEnd = () => {
		if (!soundActive) return;
		soundActive = false;
		soundGroup.stop();
	};

	onDestroy(() => {
		if (soundActive) {
			soundActive = false;
			soundGroup.stop();
		}
	});
</script>

<!-- role="img" exposes the label while keeping the flap internals out of the a11y tree -->
<div class={displayClasses} style={combinedStyle} role="img" aria-label={value}>
	{#if wordsMode && wordsFlap}
		<FlapStack
			stack={wordsFlap.stack}
			stackKey={wordsFlap.key}
			value={wordsFlap.index}
			{timing}
			duration={effectiveDuration}
			mode="words"
			{hinge}
			{digitWidth}
			{styles}
			{animateOnMount}
			onAnimationStart={handleAnimationStart}
			onAnimationEnd={handleAnimationEnd}
		/>
	{:else}
		<FlapBoard
			{digits}
			{timing}
			duration={effectiveDuration}
			mode={digitMode}
			{hinge}
			{digitWidth}
			{styles}
			{animateOnMount}
			onAnimationStart={handleAnimationStart}
			onAnimationEnd={handleAnimationEnd}
		/>
	{/if}
</div>
