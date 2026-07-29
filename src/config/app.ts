import { env } from './env';

export const appConfig = {
  env: env.NODE_ENV,
  port: parseInt(env.PORT, 10) || 3000,
  isProduction: env.NODE_ENV === 'production',
  isDevelopment: env.NODE_ENV === 'development',
  isTest: env.NODE_ENV === 'test',
};
