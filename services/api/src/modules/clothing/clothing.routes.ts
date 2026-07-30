import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../core/middleware/validate.js';
import { prisma } from '../../infra/db/prisma.js';
import { requireAuth } from '../auth/auth.middleware.js';

export const clothingRouter = Router();

const createSchema = z.object({
  body: z.object({
    wardrobeId: z.string().uuid(),
    categoryId: z.string().uuid(),
    name: z.string().min(1).max(120),
    imageUrl: z.string().url().optional(),
    colorHex: z.string().regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/).optional(),
    tags: z.array(z.string().min(1)).default([])
  })
});

clothingRouter.post('/', requireAuth, validate(createSchema), async (req, res) => {
  const item = await prisma.clothing.create({
    data: {
      wardrobeId: req.body.wardrobeId,
      categoryId: req.body.categoryId,
      name: req.body.name,
      imageUrl: req.body.imageUrl,
      colorHex: req.body.colorHex,
      tags: {
        connectOrCreate: req.body.tags.map((tag: string) => ({
          where: { name: tag },
          create: { name: tag }
        }))
      }
    },
    include: {
      tags: true
    }
  });

  return res.status(201).json({ success: true, data: item });
});
