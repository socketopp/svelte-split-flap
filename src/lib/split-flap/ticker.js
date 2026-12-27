/**
 * A ticker subscription.
 * @typedef {object} Subscriber
 * @property {() => void} callback Invoked once per due tick
 * @property {number} interval Minimum milliseconds between invocations
 * @property {number} next Timestamp (`performance.now()`) of the next due tick
 */

// Shared rAF-driven clock so all digits tick in the same frame.
// Svelte 5 already batches state updates per flush, so the React original's
// unstable_batchedUpdates wrapper is not needed here.
/** @type {Set<Subscriber>} */
const subscribers = new Set();
/** @type {number | null} */
let rafId = null;
/** @type {ReturnType<typeof setTimeout> | null} */
let timerId = null;

// rAF stops in hidden tabs; fall back to a coarse timer so displays
// still reach their target value while backgrounded
const HIDDEN_TICK = 250;

const schedule = () => {
	if (subscribers.size === 0 || rafId !== null || timerId !== null) return;

	if (typeof document !== 'undefined' && document.hidden) {
		timerId = setTimeout(() => {
			timerId = null;
			loop(performance.now());
		}, HIDDEN_TICK);
	} else {
		rafId = requestAnimationFrame(loop);
	}
};

/**
 * @param {number} now Current timestamp from the rAF loop or fallback timer
 */
const loop = (now) => {
	rafId = null;

	for (const sub of subscribers) {
		if (now >= sub.next) {
			sub.next = now + sub.interval;
			sub.callback();
		}
	}

	schedule();
};

/**
 * Subscribe to the shared clock. The callback fires at most once per
 * `interval` milliseconds, in the same frame for every subscriber.
 * @param {() => void} callback
 * @param {number} interval
 * @returns {() => void} Unsubscribe function; the clock stops when the last
 *   subscriber leaves
 */
export const subscribeTick = (callback, interval) => {
	/** @type {Subscriber} */
	const sub = { callback, interval, next: performance.now() + interval };
	subscribers.add(sub);
	schedule();

	return () => {
		subscribers.delete(sub);
		if (subscribers.size === 0) {
			if (rafId !== null) {
				cancelAnimationFrame(rafId);
				rafId = null;
			}
			if (timerId !== null) {
				clearTimeout(timerId);
				timerId = null;
			}
		}
	};
};
