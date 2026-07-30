import { z } from 'zod';
import { strongPasswordSchema } from '@veloura/utils';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: strongPasswordSchema,
    displayName: z.string().min(2).max(60)
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1)
  })
});
