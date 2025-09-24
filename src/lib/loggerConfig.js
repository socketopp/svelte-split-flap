/**
 * Logger configuration setup for the SplitFlap application
 * Import this file to automatically configure logging based on environment
 */

import { logger } from './logger.js';

/**
 * Initialize logger configuration based on environment
 * Call this once in your main app file to set up logging
 * 
 * @param {Object} [options] - Configuration options
 * @param {boolean} [options.forceEnabled] - Force logging enabled regardless of environment
 * @param {'debug'|'info'|'warn'|'error'} [options.level] - Override log level
 * @param {boolean} [options.timestamps] - Enable/disable timestamps
 * @param {string} [options.prefix] - Custom prefix for log messages
 */
export function initializeLogger(options = {}) {
    const {
        forceEnabled,
        level,
        timestamps,
        prefix = '[SplitFlap]'
    } = options;

    // Set prefix
    logger.config.setPrefix(prefix);

    // Configure based on environment
    if (import.meta.env.DEV) {
        // Development environment
        logger.config.setEnabled(forceEnabled ?? true);
        logger.config.setLevel(level ?? 'debug');
        logger.config.setTimestamps(timestamps ?? true);

        logger.info('Logger initialized for development environment');
    } else {
        // Production environment
        logger.config.setEnabled(forceEnabled ?? false);
        logger.config.setLevel(level ?? 'error');
        logger.config.setTimestamps(timestamps ?? false);

        // Only log the initialization if logging is enabled
        if (logger.config.get().enabled) {
            logger.info('Logger initialized for production environment');
        }
    }
}

/**
 * Development-specific logger configuration
 * Enables all logging with timestamps for debugging
 */
export function enableDevelopmentLogging() {
    logger.config.setEnabled(true);
    logger.config.setLevel('debug');
    logger.config.setTimestamps(true);
    logger.info('Development logging enabled - showing all log levels');
}

/**
 * Production-specific logger configuration
 * Disables most logging except errors
 */
export function enableProductionLogging() {
    logger.config.setEnabled(true);
    logger.config.setLevel('error');
    logger.config.setTimestamps(false);
}

/**
 * Disable all logging
 */
export function disableAllLogging() {
    logger.config.setEnabled(false);
}

/**
 * Enable verbose debugging (all logs with timestamps)
 * Useful for troubleshooting specific issues
 */
export function enableVerboseDebugging() {
    logger.config.setEnabled(true);
    logger.config.setLevel('debug');
    logger.config.setTimestamps(true);
    logger.info('Verbose debugging enabled - showing all logs with timestamps');
}

// Auto-initialize if not explicitly configured
// This ensures the logger is set up with sensible defaults
if (typeof window !== 'undefined') {
    // Browser environment - auto-initialize
    initializeLogger();
}