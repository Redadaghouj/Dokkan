import express from 'express';
import { pinoHttp } from 'pino-http';
import { logger } from './config/logger.ts';
import healthRouter from './routes/health.routes.ts';
import categoryRouter from './routes/category.routes.ts';

const app = express();

app.use(express.json());
app.use(pinoHttp({ logger }));
app.use('/health', healthRouter);
app.use('/api/v1/categories', categoryRouter);

export default app;
