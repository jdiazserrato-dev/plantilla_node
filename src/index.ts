import 'reflect-metadata';
import { createApp } from './app';
import { initializeDatabase } from './config/database';
import logger from './utils/logger';
import config from '../config';

const startServer = async (): Promise<void> => {
  const app = createApp();

  // Initialize database (graceful degradation if fails)
  await initializeDatabase();

  app.listen(config.app.port, () => {
    logger.info(`Server running on port ${config.app.port}`);
    logger.info(`Environment: ${config.env}`);
    logger.info(`API docs: http://localhost:${config.app.port}/api-docs`);
  });
};

startServer().catch((error) => {
  logger.error('Failed to start server', { error });
  process.exit(1);
});
