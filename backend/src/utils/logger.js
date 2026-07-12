/**
 * utils/logger.js — Simple console logger
 * Provides timestamped log levels: info, warn, error.
 */

const LOG_LEVELS = {
  info: '\x1b[36m[INFO]\x1b[0m ',   // Cyan
  warn: '\x1b[33m[WARN]\x1b[0m ',   // Yellow
  error: '\x1b[31m[ERROR]\x1b[0m ', // Red
};

function timestamp() {
  return new Date().toISOString();
}

const logger = {
  info: (msg) => console.log(`${timestamp()} ${LOG_LEVELS.info}${msg}`),
  warn: (msg) => console.warn(`${timestamp()} ${LOG_LEVELS.warn}${msg}`),
  error: (msg) => console.error(`${timestamp()} ${LOG_LEVELS.error}${msg}`),
};

module.exports = logger;
