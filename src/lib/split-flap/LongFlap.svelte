<script>
	import { getContext, onDestroy } from 'svelte';
	import FlapStack from './FlapStack.svelte';
	import { FONT_FAMILIES, FONT_WEIGHTS } from './fonts';
	import { SOUND_GROUP_KEY, defaultSoundGroup, getBundledSoundUrl } from './sound.js';

	/**
	 * LongFlap — a single wide flap showing arbitrary content (Svelte
	 * snippets) instead of characters — the plain-Svelte port of the
	 * react-split-flap package's LongFlap. The flipping machinery is the same
	 * FlapStack words-mode cursor machine; the "stack" is a list of
	 * `{ id, content }` entries and `displayId` selects which entry is shown.
	 *
	 * The React original also accepts a `render` callback wrapping its output;
	 * in Svelte, consumers wrap `<LongFlap>` in their own markup instead.
	 *
	 * @typedef {import('./types.js').LongFlapEntry} LongFlapEntry
	 *
	 * @typedef {object} LongFlapProps
	 * @property {LongFlapEntry[]} flaps Available flap faces
	 * @property {string} displayId id of the face to show (falls back to the
	 *   first entry when unknown)
	 * @property {boolean} [animateOnMount] Roll from blank on mount
	 * @property {number} [digitWidth] Custom flap width in pixels
	 * @property {number} [digitHeight] Custom flap height in pixels
	 *   (default 50, like the react original — the flap halves are absolutely
	 *   positioned, so an unset height would collapse to zero)
	 * @property {number} [timing] Interval between flips in milliseconds
	 * @property {number} [duration] Duration of the final flap animation
	 * @property {boolean} [hinge] Show hinge line
	 * @property {import('./types.js').Theme} [theme] Theme variant
	 * @property {import('./types.js').Size | number} [size] Size variant —
	 *   'small'/'medium'/'large'/'xlarge', or a number for a custom font
	 *   size in pixels (replaces the preset)
	 * @property {string} [className] CSS class name
	 * @property {string | Record<string, string | number>} [style] CSS styles
	 *   (string or object; use a string for custom properties)
	 * @property {string} [background] Custom background for the flap
	 * @property {string} [fontColor] Custom font color for the flap text
	 * @property {boolean} [sound] Play the split-flap sound while the flap
	 *   rolls (default false; the browser's autoplay policy means audio only
	 *   starts after a user gesture)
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

	/** @type {LongFlapProps} */
	let {
		flaps,
		displayId,
		animateOnMount = true,
		digitWidth,
		digitHeight = 50,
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

	// Same performance-mode duration rule as SplitFlap.
	const effectiveDuration = $derived(
		duration ??
			(className
				.split(/\s+/)
				.some((c) => c === 'performance-mode' || c === 'sf-display--performance-mode')
				? 160
				: 300)
	);

	// Cursor identity follows the id list, so inline-defined flaps arrays are
	// safe (same trick as the React original's stackKey memo).
	const stackKey = $derived(flaps.map((flap) => String(flap.id)).join('\u0000'));

	const stack = $derived(flaps.map((flap) => flap.content));

	const currentIndex = $derived.by(() => {
		const index = flaps.findIndex((flap) => flap.id === displayId);
		return index !== -1 ? index : 0;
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
			// inline instead; the flap halves scale via em units).
			typeof size === 'number' ? '' : SIZE_CLASS[size],
			theme !== 'default' ? `sf-display--${theme}` : '',
			'sf-display--long-flap',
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

		parts.push(`--sf-digit-width: ${digitWidth ? `${digitWidth}px` : 'auto'}`);
		parts.push(`--sf-digit-height: ${digitHeight ? `${digitHeight}px` : 'auto'}`);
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
	// Same shared-voice wiring as SplitFlap: one voice per sound group
	// (or the page-wide default group when ungrouped), created lazily on the
	// first roll, client-side only.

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

<div class={displayClasses} style={combinedStyle} aria-hidden="true">
	<FlapStack
		{stack}
		{stackKey}
		value={currentIndex}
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
</div>
