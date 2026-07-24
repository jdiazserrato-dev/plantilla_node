import { AppConfig } from './default';

const localConfig: Partial<AppConfig> = {
  env: 'local',
  app: {
    port: 3000,
    name: 'template-api-node-local',
  },
  db: {
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'test',
  },
  logging: {
    level: 'debug',
  },
};

export default localConfig;
