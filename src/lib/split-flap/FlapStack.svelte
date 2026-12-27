<script>
	import { untrack } from 'svelte';
	import FlapDigit from './FlapDigit.svelte';
	import { subscribeTick } from './ticker';

	/**
	 * Words mode: the whole value on a single flap — the plain-Svelte port of
	 * the react-split-flap package's FlapStack.
	 *
	 * @typedef {object} FlapStackProps
	 * @property {(string | import('svelte').Snippet)[]} stack Flap faces —
	 *   characters for the core components, or snippets when used by LongFlap
	 * @property {string} stackKey Stable identity of the stack contents; a change resets the cursor
	 * @property {number} value
	 * @property {number} timing
	 * @property {number} duration
	 * @property {import('./types.js').FlapMode} mode
	 * @property {boolean} hinge
	 * @property {number} [digitWidth]
	 * @property {import('./types.js').StyleOverrides} [styles] Per-part inline
	 *   style overrides, forwarded to the digit
	 * @property {boolean} [animateOnMount=true]
	 * @property {() => void} [onAnimationStart] Fired when a roll begins (a
	 *   pending target appears — covers animateOnMount and mid-flight changes)
	 * @property {() => void} [onAnimationEnd] Fired once the roll has settled
	 *   (cursor landed and the final flap animation completed)
	 */

	/** @type {FlapStackProps} */
	let {
		stack,
		stackKey,
		value,
		timing,
		duration,
		mode,
		hinge,
		digitWidth,
		styles = {},
		animateOnMount = true,
		onAnimationStart,
		onAnimationEnd
	} = $props();

	const stackLength = $derived(stack.length);

	/**
	 * @typedef {object} CursorState
	 * @property {number} current
	 * @property {number} previous
	 * @property {number} target
	 * @property {number} revision
	 */

	/**
	 * @returns {CursorState}
	 */
	const initialCursor = () => {
		if (animateOnMount) {
			return { current: -1, previous: -1, target: 0, revision: 0 };
		}
		const target = Math.max(0, Math.min(value, stack.length - 1));
		return { current: target, previous: target, target, revision: 0 };
	};

	/** @type {CursorState} */
	let cursorState = $state(initialCursor());

	// Reset cursor when the flap set changes (identity via stackKey, not array
	// reference). The first run only records the key, mirroring the React
	// original's mountedRef guard.
	/** @type {string | null} */
	let lastStackKey = null;
	$effect(() => {
		const key = stackKey;
		if (lastStackKey === null) {
			lastStackKey = key;
			return;
		}
		if (lastStackKey !== key) {
			lastStackKey = key;
			cursorState = { current: -1, previous: -1, target: 0, revision: 0 };
		}
	});

	// Animation sequence when value changes
	$effect(() => {
		// Read to keep `stackKey` a dependency of this effect (a changed key
		// resets the cursor and must re-arm the roll); intentionally unused.
		// eslint-disable-next-line no-unused-vars -- tracking dependency
		const currentStackKey = stackKey;
		const currentStackLength = stackLength;
		const currentTiming = timing;
		// Untracked so a changing callback identity can't re-run this effect
		// (and re-fire the start) — consumers may pass inline functions.
		const currentOnAnimationStart = untrack(() => onAnimationStart);

		const target = Math.max(0, Math.min(value, currentStackLength - 1));

		// A pending target means a roll is about to run — notify listeners
		// (sound, etc.) that animation has started. Covers animateOnMount
		// (cursor starts at -1) and mid-flight target changes.
		if (currentOnAnimationStart && untrack(() => cursorState).current !== target) {
			currentOnAnimationStart();
		}

		let unsubscribe = () => {};
		unsubscribe = subscribeTick(() => {
			// Runs from the rAF loop, outside any reactive context.
			const prevCursor = untrack(() => cursorState);

			if (prevCursor.current === target) {
				unsubscribe();
				cursorState = prevCursor.target === target ? prevCursor : { ...prevCursor, target };
				return;
			}

			const newCurrent =
				prevCursor.current >= currentStackLength - 1 ? 0 : prevCursor.current + 1;

			if (newCurrent === target) {
				unsubscribe();
			}
			cursorState = {
				current: newCurrent,
				previous: prevCursor.current,
				target,
				revision: prevCursor.revision + 1
			};
		}, currentTiming);

		return unsubscribe;
	});

	// After the flip animation finishes, promote the current face to the
	// static bottom layer (previous := current) and report the animation as
	// settled.
	$effect(() => {
		const { current, previous, target, revision } = cursorState;
		if (current !== target || previous === current) return;
		const currentOnAnimationEnd = untrack(() => onAnimationEnd);
		const timer = setTimeout(() => {
			const now = untrack(() => cursorState);
			if (now.revision !== revision || now.current !== now.target) return;
			if (currentOnAnimationEnd) currentOnAnimationEnd();
			cursorState = { ...now, previous: now.current };
		}, duration);
		return () => clearTimeout(timer);
	});
</script>

<FlapDigit
	value={stack[cursorState.current] || ''}
	prevValue={stack[cursorState.previous] || ''}
	final={cursorState.current === cursorState.target}
	revision={cursorState.revision}
	{mode}
	{hinge}
	{digitWidth}
	{styles}
/>
