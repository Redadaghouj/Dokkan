import mongoose from 'mongoose';
import { logger } from './logger.ts';

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('MONGODB_URI is missing');
}

try {
  await mongoose.connect(uri);
  logger.info('DB is connected');
} catch (error) {
  logger.error(error);
  throw error;
}
