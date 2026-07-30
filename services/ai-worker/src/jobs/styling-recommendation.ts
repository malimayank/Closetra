import type { Job } from 'bullmq';
import { stylingRecommendationPayloadSchema } from './types.js';

export const handleStylingRecommendationJob = async (job: Job) => {
  const payload = stylingRecommendationPayloadSchema.parse(job.data);

  return {
    userId: payload.userId,
    wardrobeId: payload.wardrobeId,
    generatedAt: new Date().toISOString(),
    recommendationSummary: `Generated style plan for ${payload.occasion}`
  };
};
