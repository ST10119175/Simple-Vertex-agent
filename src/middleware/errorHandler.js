
const config = require('../config/env');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;

  // Always log the full error server-side
  console.error(`[ERROR] ${req.method} ${req.originalUrl}`, {
    message: err.message,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
  });

  res.status(statusCode).json({
    success: false,
    error:
      config.nodeEnv === 'production'
        ? 'An internal server error occurred.'
        : err.message,
  });
}

module.exports = errorHandler;
