# SplitFlap Logger

A centralized logging system for the SplitFlap application that provides configurable log levels and global enable/disable functionality.

## Features

- **Global Enable/Disable**: Turn all logging on or off with a single setting
- **Log Levels**: Support for `debug`, `info`, `warn`, and `error` levels with filtering
- **Configurable Prefix**: Customize the prefix for all log messages
- **Timestamps**: Optional timestamps for log entries
- **Clean API**: Simple and consistent logging interface

## Usage

### Basic Usage

```javascript
import { logger } from '$lib/logger.js';

// Different log levels
logger.debug('Detailed debugging information');
logger.info('General information');
logger.warn('Warning message');
logger.error('Error message');
```

### Configuration

The logger can be configured at runtime using the `logger.config` object:

```javascript
import { logger } from '$lib/logger.js';

// Enable/disable all logging
logger.config.setEnabled(false);  // Disable all logs
logger.config.setEnabled(true);   // Enable all logs

// Set minimum log level (only logs at this level or higher will be shown)
logger.config.setLevel('warn');   // Only show warnings and errors
logger.config.setLevel('debug');  // Show all logs (default)

// Customize the prefix
logger.config.setPrefix('[MyApp]');

// Enable timestamps
logger.config.setTimestamps(true);

// Get current configuration
const config = logger.config.get();
console.log(config); // { enabled: true, level: 'debug', prefix: '[SplitFlap]', timestamps: false }
```

### Log Levels

The logger supports four log levels in order of importance:

1. **debug** (0) - Detailed debugging information, typically only shown during development
2. **info** (1) - General information about application flow
3. **warn** (2) - Warning messages that indicate potential issues
4. **error** (3) - Error messages for serious problems

When you set a minimum log level, only messages at that level or higher will be displayed.

### Development vs Production

For development, you might want to see all logs:

```javascript
// Development configuration
logger.config.setEnabled(true);
logger.config.setLevel('debug');
logger.config.setTimestamps(true);
```

For production, you might want to reduce noise:

```javascript
// Production configuration
logger.config.setEnabled(true);
logger.config.setLevel('warn');  // Only warnings and errors
logger.config.setTimestamps(false);
```

Or disable logging entirely in production:

```javascript
// No logging in production
logger.config.setEnabled(false);
```

### Environment-Based Configuration

You can set up environment-based logging configuration:

```javascript
// In your main app file or a config file
import { logger } from '$lib/logger.js';

if (import.meta.env.DEV) {
    // Development settings
    logger.config.setEnabled(true);
    logger.config.setLevel('debug');
    logger.config.setTimestamps(true);
} else {
    // Production settings
    logger.config.setEnabled(false); // or setLevel('error') for errors only
}
```

## Examples

### Conditional Logging

```javascript
// This will only log if level is 'debug' or 'info'
logger.debug('Animation state changed:', animationData);

// This will always log unless logging is disabled entirely
logger.error('Failed to load audio file:', error);
```

### Structured Logging

```javascript
// Log with additional context
logger.info('User action completed', {
    userId: 123,
    action: 'text_change',
    timestamp: Date.now()
});
```

### Performance Debugging

```javascript
// Use debug level for performance measurements
const startTime = performance.now();
// ... some operation
logger.debug(`Operation completed in ${performance.now() - startTime}ms`);
```

## Migration from console.log

The entire codebase has been migrated from `console.log` statements to use this centralized logger:

- **Animation logs**: Moved to `logger.debug()` for detailed animation state tracking
- **Audio logs**: Moved to `logger.info()` for audio playback events and `logger.debug()` for detailed audio operations
- **User interactions**: Moved to `logger.info()` for user actions
- **Error conditions**: Would use `logger.error()` for actual errors

## Benefits

1. **Global Control**: Easily disable all logging for production builds
2. **Noise Reduction**: Filter out low-priority logs by setting appropriate log levels
3. **Consistency**: All logs follow the same format and can be styled consistently
4. **Performance**: Logs can be completely disabled without code changes
5. **Debugging**: Easy to enable detailed logging during development or debugging sessions

## Advanced Usage

### Custom Log Processing

Since all logging goes through the centralized system, you can easily extend it for custom log processing:

```javascript
// You could extend the logger to send logs to external services
// or format them differently for different environments
```

### Runtime Configuration

You can change logging configuration at any time during application runtime:

```javascript
// Enable debug mode temporarily
const originalLevel = logger.config.get().level;
logger.config.setLevel('debug');

// ... do some debugging

// Restore original level
logger.config.setLevel(originalLevel);
```