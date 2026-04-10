

const config = require('./src/config/env');
const createApp = require('./app');

const app = createApp();
let isShuttingDown = false;



const server = app.listen(config.port, () => {
  console.log(`\n🚀 Vertex AI RAG Server running on http://localhost:${config.port}`);
  console.log(`   Environment: ${config.nodeEnv}`);
  console.log(`   Health:      http://localhost:${config.port}/api/health`);
  console.log(`   Search:      POST http://localhost:${config.port}/api/search\n`);
});

server.on('error', (error) => {
  console.error('❌ Server failed to start or encountered a listener error.', error);
  process.exit(1);
});


function shutdown(signal, exitCode = 0) {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  console.log(`\n⏳ ${signal} received — shutting down gracefully...`);
  server.close(() => {
    console.log('✅ Server closed.');
    process.exit(exitCode);
  });

  setTimeout(() => {
    console.error('⚠️  Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled promise rejection.', reason);
  shutdown('UNHANDLED_REJECTION', 1);
});
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught exception.', error);
  shutdown('UNCAUGHT_EXCEPTION', 1);
});
