<script>
	/**
	 * One flap half (top or bottom) — the plain-CSS translation of the
	 * react-split-flap package's `.split-flap-part` element. All geometry,
	 * shading and animation rules live in src/lib/styles.css under the
	 * .sf-part / .sf-flap-* classes; this component only composes them.
	 *
	 * @typedef {object} FlapProps
	 * @property {import('svelte').Snippet} [children] The glyph rendered inside
	 *   the half (clipped to the half by overflow)
	 * @property {boolean} [bottom=false] Render the bottom half instead of the top
	 * @property {boolean} [animated=false] The part participates in the flip animation
	 * @property {boolean} [final=false] Last flip of the current transition
	 * @property {0 | 1} [phase=0] Animation-name phase; alternates per flip so
	 *   every flip restarts the keyframes
	 * @property {boolean} [idle=false] The part is parked (hidden until its flip)
	 * @property {import('./types.js').StyleOverrides} [styles] Per-part inline
	 *   style overrides — `flap` applies to this half, `flapTop`/`flapBottom`
	 *   to the respective half only, `text` to the glyph span
	 */

	/** @type {FlapProps} */
	let {
		children,
		bottom = false,
		animated = false,
		final = false,
		phase = 0,
		idle = false,
		styles = {}
	} = $props();

	const partClasses = $derived.by(() => {
		/** @type {string[]} */
		const parts = ['sf-part', bottom ? 'sf-part--bottom' : 'sf-part--top'];

		if (animated) {
			parts.push('sf-part--animated');
			if (final) {
				// Cancels the waiting-preview rule on the animated top and the
				// hidden rule on the animated bottom in styles.css — the
				// reference instead drops its per-state preview/invisible
				// classes here (same declarations, selector-driven vs
				// class-driven). Without this class the second half of the
				// choreography never renders.
				parts.push('sf-part--final');
				// Phase a/b use identical keyframes (as in the react-split-flap
				// original); alternating the animation name guarantees a fresh
				// restart on every flip.
				if (bottom) parts.push(phase === 0 ? 'sf-flap-bottom-a' : 'sf-flap-bottom-b');
				else parts.push(phase === 0 ? 'sf-flap-top-a' : 'sf-flap-top-b');
			}
			if (idle) parts.push('sf-part--idle');
		}

		return parts.join(' ');
	});

	// Per-part style overrides (legacy 1.x `styles` bag): raw declaration
	// strings appended to the inline style — `flap` for this half plus the
	// top/bottom-specific key. Omitted entirely when no overrides are given,
	// so untouched flaps carry no style attribute.
	const partStyle = $derived.by(() => {
		/** @type {string[]} */
		const declarations = [];
		if (styles.flap) declarations.push(styles.flap);
		const specific = bottom ? styles.flapBottom : styles.flapTop;
		if (specific) declarations.push(specific);
		return declarations.length ? declarations.join('; ') : undefined;
	});
	const textStyle = $derived(styles.text || undefined);
</script>

<div class={partClasses} style={partStyle}>
	<span class="sf-part-char" style={textStyle}>{@render children?.()}</span>
</div>
