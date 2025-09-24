/**
 * Centralized logging module for the SplitFlap application
 * Provides configurable log levels and global enable/disable functionality
 */

/** @typedef {'debug' | 'info' | 'warn' | 'error'} LogLevel */

/**
 * Log level hierarchy (higher numbers = more important)
 * @type {Record<LogLevel, number>}
 */
const LOG_LEVELS = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3
};

/**
 * Configuration for the logger
 */
class LoggerConfig {
    /** @type {boolean} Whether logging is globally enabled */
    #enabled = true;

    /** @type {LogLevel} Current minimum log level */
    #level = 'debug';

    /** @type {string} Prefix for all log messages */
    #prefix = '[SplitFlap]';

    /** @type {boolean} Whether to include timestamps */
    #timestamps = false;

    /**
     * Enable or disable logging globally
     * @param {boolean} enabled - Whether to enable logging
     */
    setEnabled(enabled) {
        this.#enabled = enabled;
    }

    /**
     * Get the current enabled state
     * @returns {boolean}
     */
    isEnabled() {
        return this.#enabled;
    }

    /**
     * Set the minimum log level
     * @param {LogLevel} level - The minimum log level
     */
    setLevel(level) {
        if (level in LOG_LEVELS) {
            this.#level = level;
        } else {
            console.warn(`Invalid log level: ${level}. Valid levels are: ${Object.keys(LOG_LEVELS).join(', ')}`);
        }
    }

    /**
     * Get the current log level
     * @returns {LogLevel}
     */
    getLevel() {
        return this.#level;
    }

    /**
     * Set the log message prefix
     * @param {string} prefix - The prefix to use for log messages
     */
    setPrefix(prefix) {
        this.#prefix = prefix;
    }

    /**
     * Get the current prefix
     * @returns {string}
     */
    getPrefix() {
        return this.#prefix;
    }

    /**
     * Enable or disable timestamps in log messages
     * @param {boolean} enabled - Whether to include timestamps
     */
    setTimestamps(enabled) {
        this.#timestamps = enabled;
    }

    /**
     * Get whether timestamps are enabled
     * @returns {boolean}
     */
    hasTimestamps() {
        return this.#timestamps;
    }

    /**
     * Check if a log level should be output
     * @param {LogLevel} level - The log level to check
     * @returns {boolean}
     */
    shouldLog(level) {
        return this.#enabled && LOG_LEVELS[level] >= LOG_LEVELS[this.#level];
    }
}

// Global configuration instance
const config = new LoggerConfig();

/**
 * Format a log message with optional prefix and timestamp
 * @param {string} message - The log message
 * @param {LogLevel} level - The log level
 * @returns {string} Formatted message
 */
function formatMessage(message, level) {
    let formatted = '';

    if (config.hasTimestamps()) {
        formatted += `[${new Date().toISOString()}] `;
    }

    formatted += `${config.getPrefix()} `;
    formatted += `[${level.toUpperCase()}] `;
    formatted += message;

    return formatted;
}

/**
 * Core logging function
 * @param {LogLevel} level - The log level
 * @param {...any} args - Arguments to log
 */
function log(level, ...args) {
    if (!config.shouldLog(level)) return;

    // Get the appropriate console method
    const consoleMethod = console[level] || console.log;

    // Format the first argument if it's a string
    if (typeof args[0] === 'string') {
        const formattedMessage = formatMessage(args[0], level);
        consoleMethod(formattedMessage, ...args.slice(1));
    } else {
        const prefix = formatMessage('', level);
        consoleMethod(prefix, ...args);
    }
}

/**
 * Logger object with different log level methods
 */
export const logger = {
    /**
     * Log debug messages (lowest priority)
     * @param {...any} args - Arguments to log
     */
    debug: (...args) => log('debug', ...args),

    /**
     * Log info messages
     * @param {...any} args - Arguments to log
     */
    info: (...args) => log('info', ...args),

    /**
     * Log warning messages
     * @param {...any} args - Arguments to log
     */
    warn: (...args) => log('warn', ...args),

    /**
     * Log error messages (highest priority)
     * @param {...any} args - Arguments to log
     */
    error: (...args) => log('error', ...args),

    /**
     * Configuration methods
     */
    config: {
        /**
         * Enable or disable logging globally
         * @param {boolean} enabled - Whether to enable logging
         */
        setEnabled: (enabled) => config.setEnabled(enabled),

        /**
         * Set the minimum log level
         * @param {LogLevel} level - The minimum log level
         */
        setLevel: (level) => config.setLevel(level),

        /**
         * Set the log message prefix
         * @param {string} prefix - The prefix to use
         */
        setPrefix: (prefix) => config.setPrefix(prefix),

        /**
         * Enable or disable timestamps
         * @param {boolean} enabled - Whether to include timestamps
         */
        setTimestamps: (enabled) => config.setTimestamps(enabled),

        /**
         * Get current configuration
         * @returns {{enabled: boolean, level: LogLevel, prefix: string, timestamps: boolean}}
         */
        get: () => ({
            enabled: config.isEnabled(),
            level: config.getLevel(),
            prefix: config.getPrefix(),
            timestamps: config.hasTimestamps()
        })
    }
};

// For development, you can configure the logger like this:
// logger.config.setEnabled(true);           // Enable/disable all logging
// logger.config.setLevel('warn');           // Only show warnings and errors
// logger.config.setTimestamps(true);        // Add timestamps to logs
// logger.config.setPrefix('[MyApp]');       // Change the prefix

// Export default configuration for easy access
export default logger;