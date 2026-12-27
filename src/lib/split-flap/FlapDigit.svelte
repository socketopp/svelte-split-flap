<script>
	import Flap from './Flap.svelte';

	/**
	 * One digit: four flap faces (static top/bottom + animated top/bottom) and
	 * the optional hinge line — the plain-CSS translation of the
	 * react-split-flap package's `.split-flap-digit` element.
	 *
	 * @typedef {object} FlapDigitProps
	 * @property {string | import('svelte').Snippet} value Character (or, for
	 *   LongFlap, snippet) shown on the top half (current)
	 * @property {string | import('svelte').Snippet} prevValue Character (or
	 *   snippet) shown on the static bottom half
	 * @property {boolean} final Whether the current transition has landed
	 * @property {number} revision Increments on every flip; drives the phase
	 *   a/b animation-name alternation
	 * @property {import('./types.js').FlapMode} mode 'num' | 'alpha' | 'custom' | 'words'
	 * @property {boolean} hinge Show the hinge line
	 * @property {number} [digitWidth] Custom digit width in pixels
	 * @property {import('./types.js').StyleOverrides} [styles] Per-part inline
	 *   style overrides — `digit` for this element, `hinge` for the hinge
	 *   line, forwarded to the four flap halves
	 */

	/** @type {FlapDigitProps} */
	let { value, prevValue, final, revision, mode, hinge, digitWidth, styles = {} } = $props();

	const digitStyle = $derived.by(() => {
		/** @type {string[]} */
		const declarations = [];
		if (digitWidth !== undefined) declarations.push(`width: ${digitWidth}px`);
		if (styles.digit) declarations.push(styles.digit);
		return declarations.length ? declarations.join('; ') : undefined;
	});
	const hasTransition = $derived(revision > 0 && value !== prevValue);
	const shouldAnimate = $derived(final && hasTransition);
	const phase = $derived(/** @type {0 | 1} */ (revision % 2));
</script>

<div class="sf-digit" data-kind="digit" data-mode={mode} style={digitStyle}>
	<!--
		value/prevValue are characters for the core components, or snippets for
		LongFlap — render whichever kind we got. String values keep the exact
		port behavior; snippets only occur via LongFlap.
	-->

	<!-- Static top half showing current value -->
	<Flap {styles}>
		{#if typeof value === 'function'}{@render value()}{:else}{value}{/if}
	</Flap>

	<!-- Static bottom half showing previous value -->
	<Flap bottom {styles}>
		{#if typeof prevValue === 'function'}{@render prevValue()}{:else}{prevValue}{/if}
	</Flap>

	<!-- Animated top half flipping from previous to current -->
	<Flap animated final={shouldAnimate} {phase} idle={!hasTransition} {styles}>
		{#if typeof prevValue === 'function'}{@render prevValue()}{:else}{prevValue}{/if}
	</Flap>

	<!-- Animated bottom half appearing after top half flips (hidden via CSS until final) -->
	<Flap bottom animated final={shouldAnimate} {phase} idle={!hasTransition} {styles}>
		{#if typeof value === 'function'}{@render value()}{:else}{value}{/if}
	</Flap>

	<!-- All four flap faces meet at the same hinge, so one overlay is enough. -->
	{#if hinge}
		<div class="sf-hinge" data-kind="hinge" style={styles.hinge || undefined}></div>
	{/if}
</div>
