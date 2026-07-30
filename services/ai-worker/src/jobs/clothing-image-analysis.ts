import type { Job } from 'bullmq';
import { clothingImageAnalysisPayloadSchema } from './types.js';

export const handleClothingImageAnalysisJob = async (job: Job) => {
  const payload = clothingImageAnalysisPayloadSchema.parse(job.data);

  return {
    clothingId: payload.clothingId,
    analyzedAt: new Date().toISOString(),
    labels: ['garment', 'color', 'texture']
  };
};
