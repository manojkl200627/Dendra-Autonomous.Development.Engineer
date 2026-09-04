// server.js
// Entry point for the Express backend.

const express = require('express');
const { connectDB } = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const { formatResponse, formatError } = require('./utils/helpers');

const app = express();
const PORT = process.env.PORT || 3000;

/** 1. Configure global middleware and routes */
function setupMiddleware(app) {
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json(formatResponse({ status: 'running' }, 'Random Express backend'));
  });
  app.get('/health', (req, res) => {
    res.json(formatResponse({ uptime: process.uptime() }, 'Healthy'));
  });

  app.use('/api/users', userRoutes);
  app.use('/api/products', productRoutes);

  // 404 handler
  app.use((req, res) => {
    res.status(404).json(formatError('Route not found', 404));
  });

  // Error handler
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json(formatError(err.message || 'Internal server error'));
  });

  return app;
}

/** 2. Connect to the DB and start listening */
function startServer() {
  connectDB();
  setupMiddleware(app);
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
  return app;
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer, setupMiddleware };
