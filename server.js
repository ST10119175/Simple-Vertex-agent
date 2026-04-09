

const config = require('./src/config/env');
const createApp = require('./app');

const app = createApp();



const server = app.listen(config.port, () => {
  console.log(`\n🚀 Vertex AI RAG Server running on http://localhost:${config.port}`);
  console.log(`   Environment: ${config.nodeEnv}`);
  console.log(`   Health:      http://localhost:${config.port}/api/health`);
  console.log(`   Search:      POST http://localhost:${config.port}/api/search\n`);
});


function shutdown(signal) {
  console.log(`\n⏳ ${signal} received — shutting down gracefully...`);
  server.close(() => {
    console.log('✅ Server closed.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('⚠️  Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
