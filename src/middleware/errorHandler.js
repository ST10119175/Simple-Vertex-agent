
const config = require('../config/env');
const { AppError, BadRequestError } = require('../utils/errors');

function normalizeError(err) {
  if (err instanceof AppError) {
    return err;
  }

  // Body parser sets this when JSON payload is malformed.
  if (err?.type === 'entity.parse.failed') {
    return new BadRequestError('Malformed JSON in request body.', {
      code: 'INVALID_JSON',
    });
  }

  const explicitStatus = Number(err?.statusCode || err?.status);
  if (Number.isInteger(explicitStatus) && explicitStatus >= 400 && explicitStatus <= 599) {
    return new AppError(err?.message || 'Request failed.', {
      statusCode: explicitStatus,
      code: err?.code || (explicitStatus >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR'),
      details: err?.details,
    });
  }

  return new AppError(err?.message || 'An internal server error occurred.');
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, _next) {
  const normalizedError = normalizeError(err);
  const statusCode = normalizedError.statusCode || 500;
  const isServerError = statusCode >= 500;
  const isProduction = config.nodeEnv === 'production';

  // Always log the full error server-side
  console.error(`[ERROR] ${req.method} ${req.originalUrl}`, {
    statusCode,
    code: normalizedError.code,
    message: normalizedError.message,
    details: normalizedError.details,
    stack: normalizedError.stack,
  });

  const response = {
    success: false,
    code: normalizedError.code,
    error:
      isProduction && isServerError
        ? 'An internal server error occurred.'
        : normalizedError.message,
  };

  if (!isServerError && normalizedError.details) {
    response.data = normalizedError.details;
  }

  return res.status(statusCode).json(response);
}

module.exports = errorHandler;
