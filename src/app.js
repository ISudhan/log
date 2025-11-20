const express = require('express');
const dotenv = require('dotenv');
const logRoutes = require('./routes/logRoutes');
const logger = require('./utils/logger');

dotenv.config();

const app = express();

app.use(express.json({ limit: '2mb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api', logRoutes);

// Error handler
app.use((err, req, res, next) => {
  logger.error({ err }, 'Unhandled error');
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  res.status(status).json({ error: message });
});

module.exports = app;


