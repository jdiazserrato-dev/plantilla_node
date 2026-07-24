import dotenv from 'dotenv';
import defaultConfig, { AppConfig } from './default';
import localConfig from './local';
import betaConfig from './beta';
import prodConfig from './prod';

dotenv.config();

const env = process.env.NODE_ENV || 'local';

const envConfigs: Record<string, Partial<AppConfig>> = {
  local: localConfig,
  beta: betaConfig,
  production: prodConfig,
};

const config: AppConfig = {
  ...defaultConfig,
  ...envConfigs[env],
  app: {
    ...defaultConfig.app,
    ...(envConfigs[env]?.app || {}),
  },
  db: {
    ...defaultConfig.db,
    ...(envConfigs[env]?.db || {}),
  },
  logging: {
    ...defaultConfig.logging,
    ...(envConfigs[env]?.logging || {}),
  },
};

export default config;
