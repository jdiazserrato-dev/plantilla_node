import { DataSource } from 'typeorm';
import { HealthCheck } from '../entities/health-check.entity';
import config from '../../config';
import logger from '../utils/logger';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: config.db.host,
  port: config.db.port,
  username: config.db.username,
  password: config.db.password,
  database: config.db.database,
  synchronize: false,
  logging: config.env === 'local',
  entities: [HealthCheck],
  migrations: ['src/migrations/*.ts'],
});

export const initializeDatabase = async (): Promise<boolean> => {
  try {
    await AppDataSource.initialize();
    logger.info('Database connected successfully');
    return true;
  } catch (error) {
    logger.warn('Database not available, starting without DB', {
      error: error instanceof Error ? error.message : 'Unknown error',
    });
    return false;
  }
};
