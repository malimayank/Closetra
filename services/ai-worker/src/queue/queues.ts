import { Queue } from 'bullmq';
import { redisConnection } from './connection.js';
import type { WorkerJobs } from '../jobs/types.js';

export const stylingQueue = new Queue<WorkerJobs['stylingRecommendation']>('styling-recommendations', {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 5,
    backoff: {
      type: 'exponential',
      delay: 2000
    },
    removeOnComplete: 1000,
    removeOnFail: 1000
  }
});

export const analysisQueue = new Queue<WorkerJobs['clothingImageAnalysis']>('clothing-image-analysis', {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 5,
    backoff: {
      type: 'exponential',
      delay: 2000
    },
    removeOnComplete: 1000,
    removeOnFail: 1000
  }
});
