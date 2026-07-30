import { Worker } from 'bullmq';
import pino from 'pino';
import { env } from '../config/env.js';
import { handleClothingImageAnalysisJob } from '../jobs/clothing-image-analysis.js';
import { redisConnection } from '../queue/connection.js';

const logger = pino({ name: 'analysis-worker' });

export const analysisWorker = new Worker('clothing-image-analysis', handleClothingImageAnalysisJob, {
  connection: redisConnection,
  concurrency: env.WORKER_CONCURRENCY
});

analysisWorker.on('completed', (job) => logger.info({ jobId: job.id }, 'Analysis job completed'));
analysisWorker.on('failed', (job, error) => logger.error({ jobId: job?.id, err: error }, 'Analysis job failed'));
