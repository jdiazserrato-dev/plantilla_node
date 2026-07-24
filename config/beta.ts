import { AppConfig } from './default';

const betaConfig: Partial<AppConfig> = {
  env: 'beta',
  app: {
    port: 3000,
    name: 'template-api-node-beta',
  },
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_DATABASE || 'test_beta',
  },
  logging: {
    level: 'info',
  },
};

export default betaConfig;
