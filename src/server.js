const http = require('http');
const dotenv = require('dotenv');
const app = require('./app');
const connectDB = require('./config/database');
const logger = require('./utils/logger');

dotenv.config();

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDB();
    const server = http.createServer(app);

    server.listen(PORT, () => {
      logger.info(`Log masking service listening on port ${PORT}`);
    });
  } catch (error) {
    logger.error({ err: error }, 'Server failed to start');
    process.exit(1);
  }
};

startServer();


