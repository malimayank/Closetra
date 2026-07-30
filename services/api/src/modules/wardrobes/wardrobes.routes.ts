import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../core/middleware/validate.js';
import { prisma } from '../../infra/db/prisma.js';
import { requireAuth } from '../auth/auth.middleware.js';

export const wardrobesRouter = Router();

const createSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(80),
    description: z.string().max(300).optional()
  })
});

wardrobesRouter.get('/', requireAuth, async (req, res) => {
  const wardrobes = await prisma.wardrobe.findMany({ where: { ownerId: req.auth!.userId } });
  return res.json({ success: true, data: wardrobes });
});

wardrobesRouter.post('/', requireAuth, validate(createSchema), async (req, res) => {
  const wardrobe = await prisma.wardrobe.create({
    data: {
      ownerId: req.auth!.userId,
      name: req.body.name,
      description: req.body.description
    }
  });

  return res.status(201).json({ success: true, data: wardrobe });
});
