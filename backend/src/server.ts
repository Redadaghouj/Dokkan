import app from './app.ts';
import { logger } from './config/logger.ts';
import connectDatabase from './config/database.ts';

const PORT = process.env.PORT ?? 3000;

await connectDatabase();

app.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});
