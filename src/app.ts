import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morganMiddleware from './middlewares/logging.middleware';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { RegisterRoutes } from './routes';
import { setupSwagger } from './config/swagger';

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

  // Swagger docs
  setupSwagger(app);

  // Health check root
  app.get('/ping', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'pong' });
  });

  // Tsoa routes
  RegisterRoutes(app);

  // 404 handler
  app.use(notFoundHandler);

  // Error handler
  app.use(errorHandler);

  return app;
};
