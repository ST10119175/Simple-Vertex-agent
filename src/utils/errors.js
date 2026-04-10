class AppError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = options.statusCode || 500;
    this.code = options.code || 'INTERNAL_ERROR';
    this.details = options.details;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

class BadRequestError extends AppError {
  constructor(message, options = {}) {
    super(message, {
      statusCode: 400,
      code: options.code || 'BAD_REQUEST',
      details: options.details,
    });
  }
}

class NotFoundError extends AppError {
  constructor(message, options = {}) {
    super(message, {
      statusCode: 404,
      code: options.code || 'NOT_FOUND',
      details: options.details,
    });
  }
}

class ExternalServiceError extends AppError {
  constructor(message, options = {}) {
    super(message, {
      statusCode: 502,
      code: options.code || 'UPSTREAM_SERVICE_ERROR',
      details: options.details,
    });
  }
}

module.exports = {
  AppError,
  BadRequestError,
  NotFoundError,
  ExternalServiceError,
};