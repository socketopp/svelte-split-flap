/**
 * Animation patterns for SplitFlapGrid component
 * Each pattern returns an array of {row, col, delay} objects for the entire grid
 */

/**
 * @typedef {Object} GridPosition
 * @property {number} row - Row index (0-based)
 * @property {number} col - Column index (0-based)
 * @property {number} delay - Delay in milliseconds before this position starts animating
 */

/**
 * @typedef {Object} TextPlacement
 * @property {string} text - The text to display
 * @property {number} row - Starting row position
 * @property {number} col - Starting column position
 * @property {number} [delay] - Base delay for this text (added to pattern delay)
 */

/**
 * Left-to-right typewriter animation across the entire grid
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between characters in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function typewriter(rows, cols, charDelay = 100) {
    const delayMap = new Map();
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const key = `${row}-${col}`;
            delayMap.set(key, (row * cols + col) * charDelay);
        }
    }
    return delayMap;
}

/**
 * Top-to-bottom cascade animation - each row starts together, one after another
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between rows in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function cascade(rows, cols, charDelay = 200) {
    const delayMap = new Map();
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const key = `${row}-${col}`;
            // All columns in the same row start at the same time
            delayMap.set(key, row * charDelay);
        }
    }
    return delayMap;
}

/**
 * True spiral animation starting from top-left going clockwise
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between characters in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function spiral(rows, cols, charDelay = 50) {
    const delayMap = new Map();
    const visited = Array(rows).fill(null).map(() => Array(cols).fill(false));

    let top = 0, bottom = rows - 1, left = 0, right = cols - 1;
    let delay = 0;

    while (top <= bottom && left <= right) {
        // Top row (left to right)
        for (let col = left; col <= right; col++) {
            if (top < rows) {
                delayMap.set(`${top}-${col}`, delay * charDelay);
                visited[top][col] = true;
                delay++;
            }
        }
        top++;

        // Right column (top to bottom)
        for (let row = top; row <= bottom; row++) {
            if (right < cols) {
                delayMap.set(`${row}-${right}`, delay * charDelay);
                visited[row][right] = true;
                delay++;
            }
        }
        right--;

        // Bottom row (right to left)
        if (top <= bottom) {
            for (let col = right; col >= left; col--) {
                if (bottom < rows) {
                    delayMap.set(`${bottom}-${col}`, delay * charDelay);
                    visited[bottom][col] = true;
                    delay++;
                }
            }
            bottom--;
        }

        // Left column (bottom to top)
        if (left <= right) {
            for (let row = bottom; row >= top; row--) {
                if (left < cols) {
                    delayMap.set(`${row}-${left}`, delay * charDelay);
                    visited[row][left] = true;
                    delay++;
                }
            }
            left++;
        }
    }

    return delayMap;
}

/**
 * Hatch pattern - alternating rows go left-to-right and right-to-left
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between characters in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function hatch(rows, cols, charDelay = 80) {
    const delayMap = new Map();
    let totalDelay = 0;

    for (let row = 0; row < rows; row++) {
        if (row % 2 === 0) {
            // Even rows: left to right
            for (let col = 0; col < cols; col++) {
                const key = `${row}-${col}`;
                delayMap.set(key, totalDelay * charDelay);
                totalDelay++;
            }
        } else {
            // Odd rows: right to left
            for (let col = cols - 1; col >= 0; col--) {
                const key = `${row}-${col}`;
                delayMap.set(key, totalDelay * charDelay);
                totalDelay++;
            }
        }
    }
    return delayMap;
}

/**
 * Matrix rain effect - columns cascade down at different times
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between drops in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function matrix(rows, cols, charDelay = 120) {
    const delayMap = new Map();

    for (let col = 0; col < cols; col++) {
        // Each column starts at a different time
        const columnStartDelay = col * charDelay * 0.3;

        for (let row = 0; row < rows; row++) {
            const key = `${row}-${col}`;
            // Characters in each column cascade down
            const cascadeDelay = row * charDelay * 0.8;
            delayMap.set(key, columnStartDelay + cascadeDelay);
        }
    }
    return delayMap;
}

/**
 * Right-to-left animation row by row
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between characters in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function rightToLeft(rows, cols, charDelay = 100) {
    const delayMap = new Map();
    let delay = 0;

    for (let row = 0; row < rows; row++) {
        for (let col = cols - 1; col >= 0; col--) {
            const key = `${row}-${col}`;
            delayMap.set(key, delay * charDelay);
            delay++;
        }
    }
    return delayMap;
}

/**
 * Dissolve animation - completely random order
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between characters in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function dissolve(rows, cols, charDelay = 60) {
    const delayMap = new Map();
    const positions = [];

    // Create array of all positions
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            positions.push({ row, col });
        }
    }

    // Shuffle positions randomly
    for (let i = positions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    // Assign delays in shuffled order
    positions.forEach((pos, index) => {
        const key = `${pos.row}-${pos.col}`;
        delayMap.set(key, index * charDelay);
    });

    return delayMap;
}

/**
 * Middle-out expansion animation
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between rings in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function middleOut(rows, cols, charDelay = 100) {
    const delayMap = new Map();
    const centerRow = Math.floor(rows / 2);
    const centerCol = Math.floor(cols / 2);

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const key = `${row}-${col}`;
            // Use Manhattan distance from center
            const distance = Math.abs(row - centerRow) + Math.abs(col - centerCol);
            delayMap.set(key, distance * charDelay);
        }
    }
    return delayMap;
}

/**
 * Random order animation across the entire grid
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between characters in ms
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function random(rows, cols, charDelay = 100) {
    const delayMap = new Map();
    const totalCells = rows * cols;
    const delays = Array.from({ length: totalCells }, (_, i) => i * charDelay);

    // Fisher-Yates shuffle
    for (let i = delays.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [delays[i], delays[j]] = [delays[j], delays[i]];
    }

    let index = 0;
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const key = `${row}-${col}`;
            delayMap.set(key, delays[index++]);
        }
    }
    return delayMap;
}

/**
 * Simultaneous animation (all at once) across the entire grid
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Base delay (ignored for simultaneous)
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function simultaneous(rows, cols, charDelay = 0) {
    const delayMap = new Map();
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const key = `${row}-${col}`;
            delayMap.set(key, 0);
        }
    }
    return delayMap;
}

/**
 * Block animation (animate in rectangular groups) across the entire grid
 * @param {number} rows - Total number of rows
 * @param {number} cols - Total number of columns
 * @param {number} charDelay - Delay between blocks in ms
 * @param {number} blockSize - Size of each block
 * @returns {Map<string, number>} Map of "row-col" -> delay
 */
export function blocks(rows, cols, charDelay = 200, blockSize = 3) {
    const delayMap = new Map();
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const key = `${row}-${col}`;
            const blockRow = Math.floor(row / blockSize);
            const blockCol = Math.floor(col / blockSize);
            const blockIndex = blockRow * Math.ceil(cols / blockSize) + blockCol;
            delayMap.set(key, blockIndex * charDelay);
        }
    }
    return delayMap;
}

/**
 * Get animation pattern function by name
 * @param {string} patternName - Name of the animation pattern
 * @returns {Function} Animation pattern function
 */
export function getAnimationPattern(patternName) {
    /** @type {Record<string, Function>} */
    const patterns = {
        typewriter,
        cascade,
        spiral,
        hatch,
        matrix,
        'right-to-left': rightToLeft,
        dissolve,
        'middle-out': middleOut,
        random,
        simultaneous,
        blocks
    };

    return patterns[patternName] || typewriter;
}

/**
 * 
    cascade: Rows flip one after another from top to bottom
    spiral: Flips in a clockwise spiral pattern
    hatch: Alternating rows flip in opposite directions
    matrix: Columns cascade down at different times
    right-to-left: Each row fills from right to left
    dissolve: Random order across the grid
    middle-out: Expands from the center outward
 */