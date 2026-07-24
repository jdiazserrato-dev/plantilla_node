import { AppConfig } from './default';

const prodConfig: Partial<AppConfig> = {
  env: 'production',
  app: {
    port: parseInt(process.env.PORT || '3000', 10),
    name: 'template-api-node',
  },
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'test_prod',
  },
  logging: {
    level: 'warn',
  },
};

export default prodConfig;
