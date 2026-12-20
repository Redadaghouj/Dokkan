import pino from 'pino';

const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = pino({
  level: isDevelopment ? 'debug' : 'info',
  redact: [
    'req.headers.authorization',
    'req.headers.cookie',
    'res.headers["set-cookie"]',
  ],
  ...(isDevelopment && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorizer: true,
      },
    },
  }),
});
