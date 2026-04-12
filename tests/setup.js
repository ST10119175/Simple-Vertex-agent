/**
 * Jest global setup file.
 *
 * Runs before every test file. Provides fake env vars so that
 * src/config/env.js passes validation without a real .env file.
 * The actual Vertex AI SDK is mocked in per-test files, so these
 * values are never sent to Google Cloud.
 */
process.env.PROJECT_ID    = 'test-project';
process.env.DATA_STORE_ID = 'test-data-store';
process.env.LOCATION      = 'global';
process.env.NODE_ENV      = 'test';
