import pino from 'pino';
import { QueueEvents } from 'bullmq';
import { redisConnection } from './queue/connection.js';
import './workers/analysis-worker.js';
import './workers/styling-worker.js';

const logger = pino({ name: 'veloura-ai-worker' });

const stylingEvents = new QueueEvents('styling-recommendations', { connection: redisConnection });
const analysisEvents = new QueueEvents('clothing-image-analysis', { connection: redisConnection });

stylingEvents.on('failed', ({ jobId, failedReason }) => {
  logger.error({ jobId, failedReason }, 'Styling queue event failure');
});

analysisEvents.on('failed', ({ jobId, failedReason }) => {
  logger.error({ jobId, failedReason }, 'Analysis queue event failure');
});

logger.info('Veloura AI worker started');
