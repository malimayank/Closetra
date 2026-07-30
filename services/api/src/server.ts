import { createServer } from 'node:http';
import { env } from './config/env.js';
import { createApp } from './app.js';
import { logger } from './core/logger/logger.js';
import { redis } from './infra/redis/client.js';
import { createSocketServer } from './infra/socket/io.js';

const bootstrap = async () => {
  await redis.connect();

  const app = createApp();
  const server = createServer(app);

  const io = createSocketServer(server);
  io.on('connection', (socket) => {
    logger.debug({ socketId: socket.id }, 'Socket connected');
  });

  server.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, 'Veloura API listening');
  });
};

bootstrap().catch((error) => {
  logger.error({ err: error }, 'Failed to bootstrap API');
  process.exit(1);
});
