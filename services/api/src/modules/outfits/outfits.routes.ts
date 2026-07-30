import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../core/middleware/validate.js';
import { prisma } from '../../infra/db/prisma.js';
import { requireAuth } from '../auth/auth.middleware.js';

export const outfitsRouter = Router();

const createSchema = z.object({
  body: z.object({
    wardrobeId: z.string().uuid(),
    name: z.string().min(1).max(120),
    notes: z.string().max(600).optional(),
    clothingIds: z.array(z.string().uuid()).min(1)
  })
});

outfitsRouter.post('/', requireAuth, validate(createSchema), async (req, res) => {
  const outfit = await prisma.outfit.create({
    data: {
      wardrobeId: req.body.wardrobeId,
      name: req.body.name,
      notes: req.body.notes,
      clothingItems: {
        connect: req.body.clothingIds.map((id: string) => ({ id }))
      }
    },
    include: {
      clothingItems: true
    }
  });

  return res.status(201).json({ success: true, data: outfit });
});
