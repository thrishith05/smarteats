const levels = ['error', 'warn', 'info', 'debug'];

function formatMessage(level, message, meta) {
  const payload = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...meta,
  };
  return JSON.stringify(payload);
}

function log(level, message, meta = {}) {
  if (!levels.includes(level)) {
    throw new Error(`Unknown log level: ${level}`);
  }
  console.log(formatMessage(level, message, meta));
}

module.exports = {
  error: (message, meta) => log('error', message, meta),
  warn: (message, meta) => log('warn', message, meta),
  info: (message, meta) => log('info', message, meta),
  debug: (message, meta) => log('debug', message, meta),
};

