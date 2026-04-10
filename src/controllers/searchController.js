

const searchService = require('../services/searchService');
const { BadRequestError, NotFoundError } = require('../utils/errors');

/**
 * POST /api/search
 * Body: { "query": "your question here" }
 */
async function handleSearch(req, res) {
  const { query } = req.body;

  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    throw new BadRequestError('A non-empty "query" string is required in the request body.', {
      code: 'INVALID_QUERY',
    });
  }

  const result = await searchService.search(query.trim());

  if (!result.answer) {
    throw new NotFoundError('No answer found for the given query.', {
      code: 'NO_ANSWER_FOUND',
      details: {
        resultCount: result.resultCount,
        confidence: result.confidence,
      },
    });
  }

  return res.json({
    success: true,
    data: {
      answer: result.answer,
      citations: result.citations,
      resultCount: result.resultCount,
      confidence: result.confidence,
    },
  });
}

module.exports = { handleSearch };
