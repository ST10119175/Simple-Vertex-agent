/**
 * Tests for POST /api/search.
 * The Discovery Engine client is mocked — no real API calls are made.
 */

const request = require('supertest');
const createApp = require('../../app');

// Mock the Discovery Engine module before importing the app
jest.mock('@google-cloud/discoveryengine', () => {
  const mockSearch = jest.fn();
  const mockPathBuilder = jest.fn().mockReturnValue('projects/test/locations/global/collections/default_collection/dataStores/test-store/servingConfigs/default_search');

  return {
    v1beta: {
      SearchServiceClient: jest.fn().mockImplementation(() => ({
        search: mockSearch,
        projectLocationCollectionDataStoreServingConfigPath: mockPathBuilder,
      })),
    },
    __mockSearch: mockSearch,
  };
});

const { __mockSearch: mockSearch } = require('@google-cloud/discoveryengine');

let app;

beforeAll(() => {
  app = createApp();
});

beforeEach(() => {
  jest.clearAllMocks();
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Build a mock API response matching the Discovery Engine format. */
function buildMockResponse(overrides = {}) {
  const defaults = {
    results: [{ id: 'doc-1', document: { name: 'test-doc' } }],
    summary: {
      summaryText: 'This is a test answer.',
      summarySkippedReasons: [],
      safetyAttributes: {
        categories: ['Toxicity'],
        scores: [0.05],
      },
      summaryWithMetadata: {
        references: [
          { title: 'Test Source', uri: 'https://example.com' },
        ],
      },
    },
  };

  const response = { ...defaults, ...overrides };
  if (overrides.summary === undefined && defaults.summary) {
    response.summary = { ...defaults.summary, ...overrides.summary };
  }

  return response;
}

/** Configure mockSearch to return a given response. */
function setMockResponse(rawResponse) {
  const results = rawResponse.results || [];
  mockSearch.mockResolvedValue([results, {}, rawResponse]);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('POST /api/search', () => {
  // --- Validation -----------------------------------------------------------

  describe('input validation', () => {
    it('should return 400 when body is empty', async () => {
      const res = await request(app)
        .post('/api/search')
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('INVALID_QUERY');
      expect(res.body.error).toContain('query');
    });

    it('should return 400 when query is missing', async () => {
      const res = await request(app)
        .post('/api/search')
        .send({ question: 'wrong field name' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('INVALID_QUERY');
    });

    it('should return 400 when query is an empty string', async () => {
      const res = await request(app)
        .post('/api/search')
        .send({ query: '   ' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('INVALID_QUERY');
    });

    it('should return 400 when query is not a string', async () => {
      const res = await request(app)
        .post('/api/search')
        .send({ query: 123 });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('INVALID_QUERY');
    });

    it('should return 400 for malformed JSON payload', async () => {
      const res = await request(app)
        .post('/api/search')
        .set('Content-Type', 'application/json')
        .send('{"query": "hello"');

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('INVALID_JSON');
    });
  });

  // --- Successful responses --------------------------------------------------

  describe('successful search', () => {
    it('should return 200 with answer, citations, and confidence', async () => {
      setMockResponse(buildMockResponse());

      const res = await request(app)
        .post('/api/search')
        .send({ query: 'what is the company about' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.answer).toBe('This is a test answer.');
      expect(res.body.data.resultCount).toBe(1);
      expect(res.body.data.citations).toHaveLength(1);
      expect(res.body.data.citations[0].uri).toBe('https://example.com');
      expect(res.body.data.confidence).toBeDefined();
      expect(res.body.data.confidence.skippedReasons).toEqual([]);
      expect(res.body.data.confidence.safetyScores).toHaveProperty('Toxicity');
    });

    it('should trim whitespace from the query', async () => {
      setMockResponse(buildMockResponse());

      await request(app)
        .post('/api/search')
        .send({ query: '  what is the company about  ' });

      expect(mockSearch).toHaveBeenCalledTimes(1);
      const callArgs = mockSearch.mock.calls[0][0];
      expect(callArgs.query).toBe('what is the company about');
    });
  });

  // --- No answer found -------------------------------------------------------

  describe('no answer found', () => {
    it('should return 404 when summary is null', async () => {
      setMockResponse(buildMockResponse({ summary: null }));

      const res = await request(app)
        .post('/api/search')
        .send({ query: 'something obscure' });

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('NO_ANSWER_FOUND');
      expect(res.body.error).toContain('No answer found');
      expect(res.body.data).toBeDefined();
    });

    it('should return 404 when summaryText is empty', async () => {
      setMockResponse({
        results: [],
        summary: { summaryText: null },
      });

      const res = await request(app)
        .post('/api/search')
        .send({ query: 'something obscure' });

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('NO_ANSWER_FOUND');
    });
  });

  // --- Error handling --------------------------------------------------------

  describe('error handling', () => {
    it('should return 502 when the API throws', async () => {
      mockSearch.mockRejectedValue(new Error('API connection failed'));

      const res = await request(app)
        .post('/api/search')
        .send({ query: 'test query' });

      expect(res.status).toBe(502);
      expect(res.body.success).toBe(false);
      expect(res.body.code).toBe('UPSTREAM_SERVICE_ERROR');
    });
  });
});
