import mongoose from 'mongoose';
import { logger } from './logger.ts';
import { readFileSync } from 'node:fs';

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('MONGODB_URI is missing');
}

const username = process.env.MONGO_APP_USERNAME;

if (!username) throw new Error('MONGO_APP_USERNAME is missing');

const passwordFile = process.env.MONGO_APP_PASSWORD_FILE;

if (!passwordFile) throw new Error('MONGO_APP_PASSWORD_FILE is missing');

const password = readFileSync(passwordFile, 'utf8');

const connectDatabase = async () => {
  try {
    await mongoose.connect(uri, {
      user: username,
      pass: password,
    });
    logger.info('Database is connected');
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

export default connectDatabase;