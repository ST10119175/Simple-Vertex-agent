
require('dotenv').config();

const requiredVars = ['PROJECT_ID', 'DATA_STORE_ID'];

const missing = requiredVars.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.error(`\n❌ Missing required environment variables: ${missing.join(', ')}`);
  console.error('   Copy .env.example to .env and fill in your values.\n');
  process.exit(1);
}

const config = Object.freeze({
  projectId: process.env.PROJECT_ID,
  location: process.env.LOCATION || 'global',
  dataStoreId: process.env.DATA_STORE_ID,
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  agentPersona: process.env.AGENT_PERSONA || '',
});

module.exports = config;
