/**
 * Express Application Factory.
 * Creates and configures the Express app separately from the server listener.
 * This separation allows tests to import the app without starting a live server.
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const searchRoutes = require('./src/routes/searchRoutes');
const errorHandler = require('./src/middleware/errorHandler');
const { NotFoundError } = require('./src/utils/errors');

function createApp() {
  const app = express();



  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // Only log requests when not running tests
  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('dev'));
  }



  /** Health check — useful for load balancers and uptime monitors. */
  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      data: {
        status: 'healthy',
        uptime: Math.floor(process.uptime()),
        environment: process.env.NODE_ENV || 'development',
      },
    });
  });

  /** Vertex AI search endpoints. */
  app.use('/api', searchRoutes);

  /** Catch-all for undefined routes. */
  app.use((_req, _res, next) => {
    next(new NotFoundError('Endpoint not found.'));
  });


  app.use(errorHandler);

  return app;
}

module.exports = createApp;
