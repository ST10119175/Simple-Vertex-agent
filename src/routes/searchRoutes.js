

const { Router } = require('express');
const { handleSearch } = require('../controllers/searchController');

const router = Router();

/**
 * POST /api/search
 * Accepts a JSON body with a "query" field and returns an AI-generated answer.
 *
 * @example
 * curl -X POST http://localhost:3000/api/search \
 *   -H "Content-Type: application/json" \
 *   -d '{"query": "what is this Buisines about"}'
 */
router.post('/search', handleSearch);

module.exports = router;
