<script>
	import FlapStack from './FlapStack.svelte';
	import { cn } from './cn.js';
	import { SplitFlapSound } from './modernAudio.js';
	import { createAnimationContext, createAnimationProgress } from './animationContext.svelte.js';
	import { getAnimationPattern } from './animationPatterns.js';
	import { logger } from '$lib/logger.js';

	/**
	 * Component props - destructured from $props()
	 */
	let {
		/** @type {number} Number of rows in the grid */
		rows = 5,
		/** @type {number} Number of columns in the grid */
		cols = 10,
		/** @type {Array<{text: string, row: number, col: number, delay?: number, chars?: string[], static?: boolean}>} Array of text placements */
		texts = [],
		/** @type {string} Animation pattern for the entire board */
		animation = 'typewriter',
		/** @type {string} Default character for empty cells */
		defaultChar = ' ',
		/** @type {string[]} Default character set for all flaps */
		chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '.split(''),
		/** @type {number} Timing in milliseconds between character transitions during animation */
		timing = 60,
		/** @type {number} Duration in milliseconds for the final flip animation */
		duration = 300,
		/** @type {string} CSS easing function for animations */
		easing = 'ease-in-out',
		/** @type {'small'|'medium'|'large'|'xlarge'} Size variant that controls font size */
		size = 'medium',
		/** @type {number} Base delay between character animations in ms */
		charDelay = 100,
		/** @type {string} URL of the sound file to play */
		soundUrl = 'default'
	} = $props();

	/** @type {string[][]} 2D array representing the current grid state */
	let grid = $state([]);
	/** @type {string[][]} 2D array representing the previous grid state for animation */
	let previousGrid = $state([]);
	/** @type {Map<string, {index: number, stack: string[]}>} Cache for character stacks */
	let charStackCache = new Map();
	/** @type {boolean} Flag to track if audio is currently playing */
	let isAudioPlaying = $state(false);
	/** @type {string} Serialized version of texts for change detection */
	let previousTextsState = $state('');
	/** @type {Map<string, number>} Current animation delay map */
	let animationDelayMap = $state(new Map());
	/** @type {Map<string, number>} Current target values for each cell */
	let cellTargets = $state(new Map());
	/** @type {Set<string>} Set of cell keys that are static and should not be animated */
	let staticCells = $state(new Set());

	// Create animation context for this grid instance
	const animationContext = createAnimationContext();

	// Create unique audio instance for this SplitFlapGrid component
	const audio = new SplitFlapSound(soundUrl === 'default' ? undefined : soundUrl);

	// Generate a unique pan position for this instance
	const instancePan = (Math.random() - 0.5) * 0.6;

	// Get reactive animation progress stores
	const { isAnimating, allComplete } = createAnimationProgress(animationContext);

	// React to animation state changes for audio control
	$effect(() => {
		const animating = $isAnimating;
		logger.debug('🎵 Grid animation state changed:', { animating, isAudioPlaying });

		if (animating && !isAudioPlaying) {
			logger.info(`🚀 Starting grid audio (pan: ${instancePan.toFixed(2)})`);
			isAudioPlaying = true;
			audio.play({
				pan: instancePan,
				fade: { type: 'in', duration: 0.1 }
			});
		}
	});

	$effect(() => {
		const complete = $allComplete;
		logger.debug('🏁 Grid completion state changed:', { complete, isAudioPlaying });

		if (complete && isAudioPlaying) {
			logger.info('🔇 Stopping grid audio - all flaps completed');
			audio.fadeOut(0.3);
			isAudioPlaying = false;
		}
	});

	/**
	 * Initialize the grid with default characters
	 * @returns {string[][]} 2D array of characters
	 */
	function initializeGrid() {
		/** @type {string[][]} */
		const newGrid = [];
		for (let row = 0; row < rows; row++) {
			newGrid[row] = [];
			for (let col = 0; col < cols; col++) {
				newGrid[row][col] = defaultChar;
			}
		}
		return newGrid;
	}

	/**
	 * Place text on the grid and prepare for board-wide animation
	 * @param {Array<{text: string, row: number, col: number, delay?: number, static?: boolean}>} textPlacements - Array of text placement objects
	 */
	function placeTexts(textPlacements) {
		const newGrid = initializeGrid();
		const newStaticCells = new Set();

		// Preserve existing static cells first
		for (const cellKey of staticCells) {
			const [rowStr, colStr] = cellKey.split('-');
			const row = parseInt(rowStr);
			const col = parseInt(colStr);
			if (row >= 0 && row < rows && col >= 0 && col < cols && grid[row] && grid[row][col]) {
				newGrid[row][col] = grid[row][col];
				newStaticCells.add(cellKey);
			}
		}

		// Place all texts on the grid
		for (const placement of textPlacements) {
			const { text, row, col, static: isStatic = false } = placement;
			const processedText = text.toUpperCase();
			logger.debug(
				`Placing text "${processedText}" at row ${row}, col ${col} (static: ${isStatic})`
			);

			// Place characters on grid
			for (let i = 0; i < processedText.length; i++) {
				const char = processedText[i];
				const targetRow = row;
				const targetCol = col + i;

				// Ensure position is within grid bounds
				if (targetRow >= 0 && targetRow < rows && targetCol >= 0 && targetCol < cols) {
					const cellKey = `${targetRow}-${targetCol}`;
					newGrid[targetRow][targetCol] = char;

					if (isStatic) {
						newStaticCells.add(cellKey);
					}

					logger.debug(
						`Placed character "${char}" at [${targetRow}, ${targetCol}] (static: ${isStatic})`
					);
				} else {
					logger.warn(
						`Character "${char}" at [${targetRow}, ${targetCol}] is out of bounds (grid is ${rows}x${cols})`
					);
				}
			}
		}

		// Generate board-wide animation pattern
		const patternFn = getAnimationPattern(animation);
		const delayMap = patternFn(rows, cols, charDelay);

		// Store previous grid for animation reference
		previousGrid = grid.length > 0 ? [...grid.map((row) => [...row])] : initializeGrid();

		// Clear animation context for fresh start
		animationContext.clearAllFlaps();

		// Apply animation delays globally
		animationDelayMap = delayMap;

		// Initialize cell targets with default character indices first
		const newCellTargets = new Map();
		const { index: defaultIndex } = getCharStack(defaultChar);
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				const key = `${row}-${col}`;
				newCellTargets.set(key, defaultIndex);
			}
		}

		// Set initial targets (all default characters)
		cellTargets = newCellTargets;

		// Update static cells state
		staticCells = newStaticCells;

		// Schedule animations for ALL cells according to the animation pattern (excluding static cells)
		const animationSchedule = [];
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				const newChar = newGrid[row][col];
				const key = `${row}-${col}`;

				// Skip animation for static cells
				if (staticCells.has(key)) {
					logger.debug(`Skipping animation for static cell: ${key}`);
					continue;
				}

				const delay = delayMap.get(key) || 0;
				const { index } = getCharStack(newChar);

				// Schedule all non-static cells
				animationSchedule.push({
					row,
					col,
					delay,
					targetIndex: index,
					key,
					char: newChar
				});
			}
		}

		// Sort animation schedule by delay
		animationSchedule.sort((a, b) => a.delay - b.delay);

		// Schedule animations with delays
		animationSchedule.forEach((item) => {
			setTimeout(() => {
				logger.debug(
					'Triggering animation for cell:',
					item.key,
					'to char:',
					item.char,
					'at delay:',
					item.delay
				);
				// Update the target for this specific cell by creating a completely new Map
				const updatedTargets = new Map(cellTargets);
				updatedTargets.set(item.key, item.targetIndex);
				cellTargets = updatedTargets;
			}, item.delay);
		});

		return newGrid;
	}

	/**
	 * Get the character stack for a specific character, with caching
	 * @param {string} char - The character to find
	 * @param {string[]} [customChars] - Custom character set for this specific flap
	 * @returns {{index: number, stack: string[]}}
	 */
	function getCharStack(char, customChars = chars) {
		const cacheKey = `${char}-${customChars.join('')}`;

		if (charStackCache.has(cacheKey)) {
			const cached = charStackCache.get(cacheKey);
			if (cached) return cached;
		}

		const index = customChars.findIndex((item) => item === char);
		const result =
			index !== -1
				? { index, stack: customChars }
				: { index: customChars.length, stack: [...customChars, char] };

		charStackCache.set(cacheKey, result);
		return result;
	}

	/**
	 * Reactive effect to handle text placement changes
	 * Only triggers when texts or animation actually change to prevent infinite loops
	 */
	$effect(() => {
		// Create a stable string representation for comparison
		const currentTextsState = JSON.stringify({ texts, animation });

		// Only update if texts or animation have actually changed
		if (currentTextsState !== previousTextsState) {
			previousTextsState = currentTextsState;

			if (texts.length > 0) {
				grid = placeTexts(texts);
			} else {
				// Initialize empty grid
				previousGrid = grid.length > 0 ? [...grid.map((row) => [...row])] : [];
				grid = initializeGrid();
				// Reset animation delay map and cell targets
				animationDelayMap = new Map();
				const newCellTargets = new Map();
				const { index: defaultIndex } = getCharStack(defaultChar);
				for (let row = 0; row < rows; row++) {
					for (let col = 0; col < cols; col++) {
						const key = `${row}-${col}`;
						newCellTargets.set(key, defaultIndex);
					}
				}
				cellTargets = newCellTargets;
			}
		}
	});

	/**
	 * Reactive effect to clear cache when character set changes
	 */
	$effect(() => {
		charStackCache.clear();
	});
</script>

<div
	class={cn('perspective-1000 inline-block')}
	style={`font-size: ${size === 'small' ? '16px' : size === 'medium' ? '24px' : size === 'large' ? '36px' : size === 'xlarge' ? '48px' : '24px'}`}
	aria-label={`Split flap grid ${rows}x${cols} with ${animation} animation`}
>
	{#each Array(rows) as _, rowIndex}
		<div class="flex flex-row items-center justify-start gap-0.5">
			{#each Array(cols) as _, colIndex}
				{@const cellKey = `${rowIndex}-${colIndex}`}
				{@const targetIndex = cellTargets.get(cellKey) || 0}
				{@const finalChar = grid[rowIndex]?.[colIndex] || defaultChar}
				{@const { stack } = getCharStack(finalChar)}
				{@const flapId = `flap-${rowIndex}-${colIndex}`}
				<!-- {finalChar !== defaultChar ? 'bg-blue-100' : ''} -->
				<div class="inline-block" title="Row: {rowIndex}, Col: {colIndex}, Char: '{finalChar}'">
					<FlapStack
						{stack}
						value={targetIndex}
						mode="alpha"
						{timing}
						{duration}
						{easing}
						{flapId}
					/>
				</div>
			{/each}
		</div>
	{/each}
</div>
