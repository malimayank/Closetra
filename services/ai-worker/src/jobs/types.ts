import { z } from 'zod';

export const stylingRecommendationPayloadSchema = z.object({
  userId: z.string().uuid(),
  wardrobeId: z.string().uuid(),
  occasion: z.string().min(2),
  weather: z.object({
    condition: z.string(),
    temperatureC: z.number()
  })
});

export const clothingImageAnalysisPayloadSchema = z.object({
  userId: z.string().uuid(),
  clothingId: z.string().uuid(),
  imageUrl: z.string().url()
});

export type StylingRecommendationPayload = z.infer<typeof stylingRecommendationPayloadSchema>;
export type ClothingImageAnalysisPayload = z.infer<typeof clothingImageAnalysisPayloadSchema>;

export type WorkerJobs = {
  stylingRecommendation: StylingRecommendationPayload;
  clothingImageAnalysis: ClothingImageAnalysisPayload;
};
