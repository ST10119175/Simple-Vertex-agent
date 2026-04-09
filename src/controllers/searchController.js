

const searchService = require('../services/searchService');

/**
 * POST /api/search
 * Body: { "query": "your question here" }
 */
async function handleSearch(req, res, next) {
  try {
    const { query } = req.body;

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'A non-empty "query" string is required in the request body.',
      });
    }

    const result = await searchService.search(query.trim());

    if (!result.answer) {
      return res.status(404).json({
        success: false,
        error: 'No answer found for the given query.',
        data: {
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
  } catch (error) {
    next(error);
  }
}

module.exports = { handleSearch };
