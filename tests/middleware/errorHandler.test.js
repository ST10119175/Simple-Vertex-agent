/**
 * Tests for the error handler middleware.
 */

const request = require('supertest');
const express = require('express');
const errorHandler = require('../../src/middleware/errorHandler');

/** Create a minimal app that throws a specific error for testing. */
function createTestApp(error) {
  const app = express();

  app.get('/test-error', (_req, _res, next) => {
    next(error);
  });

  app.use(errorHandler);
  return app;
}

describe('errorHandler middleware', () => {
  it('should return 500 by default', async () => {
    const app = createTestApp(new Error('Something broke'));

    const res = await request(app).get('/test-error');

    expect(res.status).toBe(500);
    expect(res.body.success).toBe(false);
    expect(res.body.code).toBe('INTERNAL_ERROR');
    expect(res.body.error).toBe('Something broke');
  });

  it('should use the error statusCode if provided', async () => {
    const error = new Error('Not found');
    error.statusCode = 404;
    error.code = 'NOT_FOUND';
    const app = createTestApp(error);

    const res = await request(app).get('/test-error');

    expect(res.status).toBe(404);
    expect(res.body.code).toBe('NOT_FOUND');
    expect(res.body.error).toBe('Not found');
  });

  it('should hide error details in production', async () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    // Re-require to pick up new NODE_ENV
    jest.resetModules();
    const freshErrorHandler = require('../../src/middleware/errorHandler');

    const app = express();
    app.get('/test-error', (_req, _res, next) => {
      next(new Error('secret internal details'));
    });
    app.use(freshErrorHandler);

    const res = await request(app).get('/test-error');

    expect(res.status).toBe(500);
    expect(res.body.code).toBe('INTERNAL_ERROR');
    expect(res.body.error).toBe('An internal server error occurred.');
    expect(res.body.error).not.toContain('secret');

    process.env.NODE_ENV = originalEnv;
  });
});
