import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../core/middleware/validate.js';
import { prisma } from '../../infra/db/prisma.js';
import { requireAuth } from '../auth/auth.middleware.js';

export const settingsRouter = Router();

const updateSchema = z.object({
  body: z.object({
    theme: z.enum(['light', 'dark', 'system']).optional(),
    timezone: z.string().min(2).max(100).optional(),
    locale: z.string().min(2).max(10).optional()
  })
});

settingsRouter.patch('/', requireAuth, validate(updateSchema), async (req, res) => {
  const settings = await prisma.settings.upsert({
    where: { userId: req.auth!.userId },
    create: {
      userId: req.auth!.userId,
      ...req.body
    },
    update: req.body
  });

  return res.json({ success: true, data: settings });
});
