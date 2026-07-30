import { Worker } from 'bullmq';
import pino from 'pino';
import { env } from '../config/env.js';
import { handleStylingRecommendationJob } from '../jobs/styling-recommendation.js';
import { redisConnection } from '../queue/connection.js';

const logger = pino({ name: 'styling-worker' });

export const stylingWorker = new Worker('styling-recommendations', handleStylingRecommendationJob, {
  connection: redisConnection,
  concurrency: env.WORKER_CONCURRENCY
});

stylingWorker.on('completed', (job) => logger.info({ jobId: job.id }, 'Styling job completed'));
stylingWorker.on('failed', (job, error) => logger.error({ jobId: job?.id, err: error }, 'Styling job failed'));
