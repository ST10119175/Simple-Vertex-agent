const { v1beta } = require('@google-cloud/discoveryengine');
require('dotenv').config();

const client = new v1beta.SearchServiceClient();

async function askAgent(question) {
    const { PROJECT_ID, LOCATION, DATA_STORE_ID } = process.env;

    // Build the path to your data store's serving config
    const servingConfig = client.projectLocationCollectionDataStoreServingConfigPath(
        PROJECT_ID,
        LOCATION || 'global',
        'default_collection',
        DATA_STORE_ID,
        'default_config'
    );

    const request = {
        servingConfig,
        query: question,
        contentSearchSpec: {
            summarySpec: {
                summaryResultCount: 5,   // how many chunks to use
                includeCitations: true,  // return source references
            },
        },
    };

    const [response] = await client.search(request);

    // The generated answer lives here
    const answer = response.summary?.summaryText ?? "No answer found.";

    // Citations are optional but useful for references
    const citations = response.summary?.summaryWithMetadata?.references ?? [];

    return { answer, citations };
}

module.exports = { askAgent };