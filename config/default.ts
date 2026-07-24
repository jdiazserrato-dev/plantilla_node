export interface AppConfig {
  env: string;
  app: {
    port: number;
    name: string;
  };
  db: {
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
  };
  logging: {
    level: string;
  };
}

const defaultConfig: AppConfig = {
  env: process.env.NODE_ENV || 'local',
  app: {
    port: parseInt(process.env.PORT || '3000', 10),
    name: 'template-api-node',
  },
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_DATABASE || 'test',
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

export default defaultConfig;
