import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morganMiddleware from './middlewares/logging.middleware';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import healthRouter from './controllers/health.controller';

export const createApp = (): express.Application => {
  const app = express();

  // Security
  app.use(helmet());
  app.use(cors());

  // Parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Logging
  app.use(morganMiddleware);

  // Health check root
  app.get('/ping', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'pong' });
  });

  // Routes
  app.use('/api/v1', healthRouter);

  // 404 handler
  app.use(notFoundHandler);

  // Error handler
  app.use(errorHandler);

  return app;
};
