/**
 * Animation context for SplitFlap components using Svelte 5 runes and context API
 * Each SplitFlap instance gets its own isolated animation state
 */

import { setContext, getContext } from 'svelte';
import { writable, derived } from 'svelte/store';
import { logger } from '$lib/logger.js';

/**
 * @typedef {Object} FlapState
 * @property {boolean} isAnimating - Whether this flap is currently animating
 * @property {boolean} isComplete - Whether this flap has reached its target
 * @property {number} position - Current position index (0-based)
 * @property {number} target - Target position index (0-based)
 */

/**
 * @typedef {Object} AnimationContext
 * @property {import('svelte/store').Writable<Map<string, FlapState>>} states - Store containing map of flap ID to state
 * @property {(flapId: string, position: number, target: number) => void} startFlap - Start a flap animation
 * @property {(flapId: string) => void} completeFlap - Mark a flap as complete
 * @property {() => void} clearAllFlaps - Clear all flap states
 * @property {(flapId: string) => boolean} isFlapAnimating - Check if a flap is currently animating
 * @property {import('svelte/store').Readable<{total: number, completed: number, animating: number}>} stats - Derived store with animation statistics
 * @property {import('svelte/store').Readable<boolean>} isAnimating - Derived store indicating if any animations are running
 * @property {import('svelte/store').Readable<boolean>} allComplete - Derived store indicating if all animations are complete
 * @property {string} instanceId - Unique instance identifier
 */

const CONTEXT_KEY = 'splitflap-animation';

/**
 * Create and set animation context for a SplitFlap instance
 * Call this in the parent SplitFlap component
 * @returns {AnimationContext} The animation context
 */
export function createAnimationContext() {
    /** @type {string} Unique instance ID */
    const instanceId = `splitflap-${Math.random().toString(36).substr(2, 9)}`;

    /** @type {import('svelte/store').Writable<Map<string, FlapState>>} */
    const states = writable(new Map());

    /**
     * Register a new flap animation
     * @param {string} flapId - Unique identifier for this flap
     * @param {number} position - Current position index (0-based)
     * @param {number} target - Target position index (0-based)
     */
    function startFlap(flapId, position, target) {
        states.update(currentStates => {
            const existing = currentStates.get(flapId);

            // Don't overwrite if already animating
            if (existing && existing.isAnimating) {
                logger.debug(`Flap ${flapId} is already animating, skipping`);
                return currentStates;
            }

            logger.debug('🎬 start flapping', flapId);
            const newStates = new Map(currentStates);
            newStates.set(flapId, {
                isAnimating: true,
                isComplete: false,
                position,
                target
            });
            return newStates;
        });
    }

    /**
     * Mark a flap animation as complete
     * @param {string} flapId - Unique identifier for this flap
     */
    function completeFlap(flapId) {
        states.update(currentStates => {
            const current = currentStates.get(flapId);
            if (current && !current.isComplete) {
                logger.debug('✅ complete flapping', flapId);
                const newStates = new Map(currentStates);
                newStates.set(flapId, {
                    ...current,
                    isAnimating: false,
                    isComplete: true,
                    position: current.target
                });
                return newStates;
            }
            return currentStates;
        });
    }

    /**
     * Clear all flap states (when starting new animation sequence)
     */
    function clearAllFlaps() {
        logger.debug('🗑️ clearing all flaps');
        states.set(new Map());
    }

    /**
     * Check if a flap is currently animating
     * @param {string} flapId - Unique identifier for this flap
     * @returns {boolean} True if the flap is currently animating
     */
    function isFlapAnimating(flapId) {
        let result = false;
        states.subscribe(currentStates => {
            const state = currentStates.get(flapId);
            result = state ? state.isAnimating : false;
        })();
        return result;
    }

    // Derived stores for reactive animation state
    /** @type {import('svelte/store').Readable<{total: number, completed: number, animating: number}>} */
    const stats = derived(states, $states => {
        let completed = 0;
        let animating = 0;

        for (const state of $states.values()) {
            if (state.isComplete) completed++;
            if (state.isAnimating) animating++;
        }

        return {
            total: $states.size,
            completed,
            animating
        };
    });

    /** @type {import('svelte/store').Readable<boolean>} */
    const isAnimating = derived(stats, $stats => $stats.animating > 0);

    /** @type {import('svelte/store').Readable<boolean>} */
    const allComplete = derived(stats, $stats =>
        $stats.total > 0 && $stats.animating === 0 && $stats.completed === $stats.total
    );

    /** @type {AnimationContext} */
    const context = {
        states,
        startFlap,
        completeFlap,
        clearAllFlaps,
        isFlapAnimating,
        stats,
        isAnimating,
        allComplete,
        instanceId
    };

    setContext(CONTEXT_KEY, context);
    return context;
}

/**
 * Get animation context from parent SplitFlap component
 * Call this in child FlapStack components
 * @returns {AnimationContext} The animation context
 * @throws {Error} If no context is found
 */
export function getAnimationContext() {
    const context = getContext(CONTEXT_KEY);
    if (!context) {
        throw new Error('Animation context not found. Make sure to call createAnimationContext() in parent SplitFlap component.');
    }
    return context;
}

/**
 * Create animation progress stores for a SplitFlap instance
 * Returns reactive stores that can be subscribed to in components
 * @param {AnimationContext} context - Animation context
 * @returns {{stats: import('svelte/store').Readable<{total: number, completed: number, animating: number}>, isAnimating: import('svelte/store').Readable<boolean>, allComplete: import('svelte/store').Readable<boolean>}}
 */
export function createAnimationProgress(context) {
    return {
        stats: context.stats,
        isAnimating: context.isAnimating,
        allComplete: context.allComplete
    };
}