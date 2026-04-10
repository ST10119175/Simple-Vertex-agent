/**
 * Tests for the Health endpoint and 404 catch-all.
 */

const request = require('supertest');
const createApp = require('../../app');

let app;

beforeAll(() => {
  app = createApp();
});

describe('GET /api/health', () => {
  it('should return 200 with healthy status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('healthy');
    expect(typeof res.body.data.uptime).toBe('number');
  });
});

describe('404 catch-all', () => {
  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/api/nonexistent');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.code).toBe('NOT_FOUND');
    expect(res.body.error).toBe('Endpoint not found.');
  });

  it('should return 404 for root path', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(404);
  });
});
