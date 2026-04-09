const { v1beta } = require('@google-cloud/discoveryengine');
require('dotenv').config();

const client = new v1beta.SearchServiceClient();

async function askAgent(question) {
    const { PROJECT_ID, LOCATION, DATA_STORE_ID } = process.env;

    const servingConfig = client.projectLocationCollectionDataStoreServingConfigPath(
        PROJECT_ID,
        LOCATION || 'global',
        'default_collection',
        DATA_STORE_ID,
        'default_search'
    );

    console.log("\n\n=== REQUEST DEBUG ===\n\n ");
    console.log("Serving Config:", servingConfig);

    const request = {
        servingConfig,
        query: question,
        pageSize: 10,
        contentSearchSpec: {
            summarySpec: {
                summaryResultCount: 5,
                includeCitations: true,
                ignoreAdversarialQuery: true,
                ignoreNonSummarySeekingQuery: true,
            },
            snippetSpec: {
                returnSnippet: true
            }
        },
    };

    // With autoPaginate: false, client.search returns [results, request, rawResponse]
    // The rawResponse (3rd value) contains the summary — it's only available when autoPaginate is off
    const [results, rawRequest, rawResponse] = await client.search(request, { autoPaginate: false });

    console.log("=== API DEBUG OUTPUT ===");

    // rawResponse is the actual API response with summary, totalSize etc.
    if (rawResponse) {
        console.log("rawResponse keys:", Object.keys(rawResponse));
        console.log("totalSize:", rawResponse.totalSize);
        console.log("Has summary:", !!rawResponse.summary);
        if (rawResponse.summary) {
            console.log("Summary:", JSON.stringify(rawResponse.summary, null, 2));
        }
        if (rawResponse.results?.length > 0) {
            console.log("First result:", JSON.stringify(rawResponse.results[0], null, 2).substring(0, 500));
        }
    } else {
        console.log("rawResponse is undefined — trying pager instead...");
    }

    // Results is now a plain array
    console.log("Results count:", results?.length || 0);
    if (results?.length > 0) {
        console.log("First result keys:", Object.keys(results[0]));
        console.log("First result snippet:", JSON.stringify(results[0], null, 2).substring(0, 500));
    }
    console.log("========================");

    // Try getting summary from rawResponse (3rd return value)
    const summary = rawResponse?.summary;
    const answer = summary?.summaryText ?? "No answer found.";
    const citations = summary?.summaryWithMetadata?.references ?? [];

    return { answer, citations };
}

module.exports = { askAgent };