import express from 'express';
import { pinoHttp } from 'pino-http';
import { logger } from './config/logger.ts';
import healthRouter from './routes/health.routes.ts';

const app = express();

app.use(pinoHttp({ logger }));
app.use('/health', healthRouter);

export default app;
