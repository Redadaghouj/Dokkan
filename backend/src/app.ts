import express from 'express';
import { pinoHttp } from 'pino-http';
import { logger } from './config/logger.ts';

const app = express();

app.use(pinoHttp({ logger }));

export default app;