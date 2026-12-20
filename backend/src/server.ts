import app from './app.ts';
import { logger } from './config/logger.ts';
import './config/database.ts';

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});
