<script>
	import { untrack } from 'svelte';
	import FlapDigit from './FlapDigit.svelte';
	import { subscribeTick } from './ticker';

	/**
	 * Per-character board: one shared ticker subscription and one cursor array
	 * for all digits — the plain-Svelte port of the react-split-flap package's
	 * FlapBoard.
	 *
	 * @typedef {object} FlapBoardProps
	 * @property {import('./types.js').FlapBoardDigit[]} digits
	 * @property {number} timing
	 * @property {number} duration
	 * @property {import('./types.js').FlapMode} mode
	 * @property {boolean} hinge
	 * @property {number} [digitWidth]
	 * @property {import('./types.js').StyleOverrides} [styles] Per-part inline
	 *   style overrides, forwarded to every digit
	 * @property {boolean} [animateOnMount=true]
	 * @property {() => void} [onAnimationStart] Fired when a roll begins (a
	 *   pending target appears — covers animateOnMount and mid-flight changes)
	 * @property {() => void} [onAnimationEnd] Fired once every digit has
	 *   settled (landed and its final flap animation completed)
	 */

	/** @type {FlapBoardProps} */
	let {
		digits,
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

	/**
	 * @param {import('./types.js').FlapBoardDigit} digit
	 * @param {boolean} animate
	 * @returns {import('./types.js').Cursor}
	 */
	const createCursor = (digit, animate) => ({
		current: animate ? -1 : digit.value,
		previous: animate ? -1 : digit.value,
		target: digit.value,
		stackKey: digit.stackKey,
		revision: 0,
		settleAt: null
	});

	// Character displays share one cursor array and one ticker subscription,
	// exactly like the React original: a large board performs at most one state
	// update per tick, while digit components only update when their own cursor
	// changes.
	/** @type {import('./types.js').Cursor[]} */
	let cursors = $state(digits.map((digit) => createCursor(digit, animateOnMount)));

	// Reconcile added digits and physical stack changes. Existing cursors keep
	// their position so a new target can continue an in-flight roll.
	$effect(() => {
		const currentAnimateOnMount = animateOnMount;
		const currentDigits = digits;
		const previous = untrack(() => cursors);
		let changed = previous.length !== currentDigits.length;
		const next = currentDigits.map((digit, index) => {
			const cursor = previous[index];
			if (!cursor) {
				changed = true;
				return createCursor(digit, currentAnimateOnMount);
			}
			if (cursor.stackKey !== digit.stackKey) {
				changed = true;
				return createCursor(digit, true);
			}
			return cursor;
		});

		if (changed) cursors = next;
	});

	// Advance cursors toward their targets on the shared ticker. The
	// subscription is recreated whenever the targets or structure change, and
	// unsubscribes itself once every digit has landed.
	$effect(() => {
		const currentTiming = timing;
		const currentDuration = duration;
		const currentAnimateOnMount = animateOnMount;
		// Untracked so a changing callback identity can't re-run this effect
		// (and re-fire the start) — consumers may pass inline functions.
		const currentOnAnimationStart = untrack(() => onAnimationStart);

		const currentCursors = untrack(() => cursors);
		const hasPendingDigit = digits.some((digit, index) => {
			const cursor = currentCursors[index];
			return !cursor || cursor.stackKey !== digit.stackKey || cursor.current !== digit.value;
		});
		if (!hasPendingDigit) return;

		// A pending digit means a roll is about to run — notify listeners
		// (sound, etc.) that animation has started.
		if (currentOnAnimationStart) currentOnAnimationStart();

		let unsubscribe = () => {};
		unsubscribe = subscribeTick(() => {
			// Runs from the rAF loop, outside any reactive context, so reading
			// `cursors` here always yields the latest state (the React original
			// uses cursorRef.current for the same reason).
			const currentDigits = digits;
			const previous = untrack(() => cursors);
			let changed = previous.length !== currentDigits.length;
			let hasPendingAfterTick = false;

			const next = currentDigits.map((digit, index) => {
				let cursor = previous[index];
				if (!cursor) {
					cursor = createCursor(digit, currentAnimateOnMount);
					changed = true;
				} else if (cursor.stackKey !== digit.stackKey) {
					cursor = createCursor(digit, true);
					changed = true;
				}

				if (cursor.current === digit.value) {
					if (cursor.target === digit.value) return cursor;
					changed = true;
					return { ...cursor, target: digit.value };
				}

				const newCurrent =
					cursor.current >= digit.stack.length - 1 ? 0 : cursor.current + 1;
				if (newCurrent !== digit.value) hasPendingAfterTick = true;
				changed = true;
				return {
					current: newCurrent,
					previous: cursor.current,
					target: digit.value,
					stackKey: digit.stackKey,
					revision: cursor.revision + 1,
					settleAt:
						newCurrent === digit.value ? performance.now() + currentDuration : null
				};
			});

			if (changed) cursors = next;
			if (!hasPendingAfterTick) unsubscribe();
		}, currentTiming);

		return unsubscribe;
	});

	// Once the compositor animation has finished, promote the current face to
	// the static bottom layer. This prevents Safari from briefly revealing the
	// previous transition's stale underlay while preparing the next flip.
	// When the last pending settle is promoted, report the animation as done.
	$effect(() => {
		/** @type {number[]} */
		const deadlines = [];
		for (const cursor of cursors) {
			if (cursor.settleAt !== null) deadlines.push(cursor.settleAt);
		}
		if (deadlines.length === 0) return;

		const currentDigits = digits;
		// Untracked so a changing callback identity can't re-run this effect
		// — consumers may pass inline functions.
		const currentOnAnimationEnd = untrack(() => onAnimationEnd);
		const earliest = Math.min(...deadlines);
		const timer = setTimeout(
			() => {
				const previous = untrack(() => cursors);
				let changed = false;
				const next = previous.map((cursor) => {
					if (cursor.settleAt === null || cursor.settleAt > earliest + 1) return cursor;
					changed = true;
					return { ...cursor, previous: cursor.current, settleAt: null };
				});

				if (changed) cursors = next;
				// All digits are settled when each has landed and no settle
				// promotion is pending (a mid-roll digit has settleAt null but
				// current !== target, so it does not count).
				if (
					currentOnAnimationEnd &&
					currentDigits.every((digit, index) => {
						const cursor = next[index];
						return cursor && cursor.settleAt === null && cursor.current === digit.value;
					})
				) {
					currentOnAnimationEnd();
				}
			},
			Math.max(0, Math.ceil(earliest - performance.now()) + 1)
		);

		return () => clearTimeout(timer);
	});

	// Resolve each digit's render props from its cursor, falling back to a
	// fresh cursor when the physical stack changed under a stored one.
	const items = $derived.by(() =>
		digits.map((digit, index) => {
			const storedCursor = cursors[index];
			const cursor =
				storedCursor && storedCursor.stackKey === digit.stackKey
					? storedCursor
					: createCursor(digit, storedCursor ? true : animateOnMount);

			return {
				value: digit.stack[cursor.current] || '',
				prevValue: digit.stack[cursor.previous] || '',
				final: cursor.current === digit.value,
				revision: cursor.revision
			};
		})
	);
</script>

{#each items as item, index (index)}
	<FlapDigit
		value={item.value}
		prevValue={item.prevValue}
		final={item.final}
		revision={item.revision}
		{mode}
		{hinge}
		{digitWidth}
		{styles}
	/>
{/each}
