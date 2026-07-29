import mongoose from 'mongoose';
import { databaseConfig } from '@/config';
import { logger } from '@/lib/logger';

declare global {
  var mongooseConnection: { isConnected: number } | undefined;
}

let connection = global.mongooseConnection;

if (!connection) {
  connection = global.mongooseConnection = { isConnected: 0 };
}

export const connectDatabase = async (): Promise<void> => {
  if (connection.isConnected) {
    logger.info('Using existing database connection');
    return;
  }

  try {
    const db = await mongoose.connect(databaseConfig.uri, databaseConfig.options);

    connection.isConnected = db.connections[0].readyState;
    logger.info('Database connected successfully');

    mongoose.connection.on('error', (err) => {
      logger.error('Database connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('Database disconnected. Attempting to reconnect...');
      if (connection) {
        connection.isConnected = 0;
      }
    });
  } catch (error) {
    logger.error('Error connecting to database:', error);
    throw error;
  }
};
