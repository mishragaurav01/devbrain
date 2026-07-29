import mongoose from 'mongoose';
import { env } from '@/config/env';
import { logger } from '@/lib/logger';

interface ConnectionStatus {
  isConnected: number;
}

const connection: ConnectionStatus = {
  isConnected: 0,
};

export const connectDatabase = async (): Promise<void> => {
  if (connection.isConnected) {
    logger.info('Using existing database connection');
    return;
  }

  try {
    const db = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Safe wait time for initial connection
      socketTimeoutMS: 45000,
    });

    connection.isConnected = db.connections[0].readyState;
    logger.info('Database connected successfully');

    // Handle connection events for safe reconnection and monitoring
    mongoose.connection.on('error', (err) => {
      logger.error('Database connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('Database disconnected. Attempting to reconnect...');
      connection.isConnected = 0;
    });
  } catch (error) {
    logger.error('Error connecting to database:', error);
    throw error;
  }
};
