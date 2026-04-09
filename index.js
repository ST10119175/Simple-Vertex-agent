const { askAgent } = require('./src/agentService');
require('dotenv').config();

async function main() {
  console.log('--- Vertex AI RAG Agent Test ---');
  
  if (!process.env.PROJECT_ID || process.env.PROJECT_ID === 'your-project-id') {
    console.warn('⚠️  Please set your PROJECT_ID in the .env file.');
    return;
  }

  if (!process.env.DATA_STORE_ID || process.env.DATA_STORE_ID === 'your-data-store-id') {
    console.warn('⚠️  Please set your DATA_STORE_ID in the .env file.');
    return;
  }

  const question = 'Hello! Explain what Vertex AI is in one sentence.';
  console.log(`Question: "${question}"`);

  try {
    const { answer, citations } = await askAgent(question);
    
    console.log('\nAnswer:');
    console.log(answer);

    if (citations.length > 0) {
      console.log('\nSources used:');
      citations.forEach((c, i) => console.log(`  ${i + 1}. ${c.uri || c.title}`));
    }
  } catch (error) {
    console.error('\n❌ Failed to get response.');
    console.error(error.message);
    console.error('\nMake sure you are authenticated with GCP by running: gcloud auth application-default login');
  }
}

main();