import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { errorHandler } from './core/middleware/error-handler.js';
import { sanitizeInput } from './core/security/sanitize.js';
import { csrfProtection } from './core/security/csrf.js';
import { logger } from './core/logger/logger.js';
import { prisma } from './infra/db/prisma.js';
import { redis } from './infra/redis/client.js';
import { apiRouter } from './modules/index.js';

export const createApp = () => {
  const app = express();
  const allowlist = env.CORS_ALLOWLIST.split(',').map((entry) => entry.trim());

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowlist.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Not allowed by CORS'));
      },
      credentials: true
    })
  );
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));
  app.use(cookieParser());
  app.use(pinoHttp({ logger }));
  app.use(sanitizeInput);
  app.use(csrfProtection);

  app.get('/health', (_req, res) => {
    res.json({ success: true, data: { status: 'ok', service: 'veloura-api' } });
  });

  app.get('/ready', async (_req, res, next) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      await redis.ping();
      res.json({ success: true, data: { status: 'ready' } });
    } catch (error) {
      next(error);
    }
  });

  app.use('/api', apiRouter);

  app.use(errorHandler);

  return app;
};
