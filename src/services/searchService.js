

const { v1beta } = require('@google-cloud/discoveryengine');
const config = require('../config/env');
const { BadRequestError, ExternalServiceError } = require('../utils/errors');

const client = new v1beta.SearchServiceClient();

/**
 * System prompt that shapes how the LLM responds.
 * Uses AGENT_PERSONA from .env to personalize for any business.
 */
function buildPreamble() {
  const persona = config.agentPersona;

  return `You are a professional assistant${persona ? ` for ${persona}` : ''}.

Your role:
- Answer questions about the company's services, capabilities, projects, and general information.
- Be friendly, professional, and helpful at all times.
- Provide clear, well-structured responses using the information available from the indexed documents.

Guidelines:
- Only use information found in the provided search results. Do not make up or assume facts.
- When listing services or details, use bullet points for clarity.
- If a question falls outside the scope of the available information, politely let the user know and suggest they contact the company directly.
- Keep responses concise but thorough — aim for helpful, actionable answers.
- Always maintain a warm, professional tone.`;
}

/**
 * Build the fully-qualified serving config path for the data store.
 * @returns {string} The serving config resource path.
 */
function getServingConfig() {
  return client.projectLocationCollectionDataStoreServingConfigPath(
    config.projectId,
    config.location,
    'default_collection',
    config.dataStoreId,
    'default_search'
  );
}

/**
 * Query the Vertex AI data store and return an AI-generated answer with citations.
 *
 * @param {string} query - The user's natural language question.
 * @param {object} [options] - Optional search parameters.
 * @param {number} [options.resultCount=5] - Number of chunks to use for summary generation.
 * @param {number} [options.pageSize=10] - Number of raw results to return.
 * @returns {Promise<{ answer: string, citations: Array, resultCount: number }>}
 */
async function search(query, options = {}) {
  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    throw new BadRequestError('Query must be a non-empty string.', {
      code: 'INVALID_QUERY',
    });
  }

  const { resultCount = 5, pageSize = 10 } = options;

  const request = {
    servingConfig: getServingConfig(),
    query,
    pageSize,
    contentSearchSpec: {
      summarySpec: {
        summaryResultCount: resultCount,
        includeCitations: true,
        ignoreAdversarialQuery: true,
        ignoreNonSummarySeekingQuery: true,
        modelPromptSpec: {
          preamble: buildPreamble(),
        },
      },
      snippetSpec: {
        returnSnippet: true,
      },
    },
  };

  // autoPaginate must be false to access the raw response (which contains the summary)
  let results;
  let rawResponse;

  try {
    // autoPaginate must be false to access the raw response (which contains the summary)
    [results, , rawResponse] = await client.search(request, {
      autoPaginate: false,
    });
  } catch (error) {
    throw new ExternalServiceError('Failed to retrieve search results from Discovery Engine.', {
      details: {
        reason: error.message,
      },
    });
  }

  const summary = rawResponse?.summary;

  // Build safety confidence scores into a readable map
  const safetyAttributes = summary?.safetyAttributes ?? {};
  const safetyScores = {};
  if (safetyAttributes.categories?.length) {
    safetyAttributes.categories.forEach((category, i) => {
      safetyScores[category] = safetyAttributes.scores?.[i] ?? null;
    });
  }

  return {
    answer: summary?.summaryText ?? null,
    citations: summary?.summaryWithMetadata?.references ?? [],
    resultCount: results?.length ?? 0,
    confidence: {
      /** Reasons the summary was skipped (empty array = summary was generated successfully). */
      skippedReasons: summary?.summarySkippedReasons ?? [],
      /** Safety category scores — higher means more confidence in that safety flag. */
      safetyScores,
    },
  };
}

module.exports = { search };
