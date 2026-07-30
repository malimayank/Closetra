import { Router } from 'express';
import { prisma } from '../../infra/db/prisma.js';
import { requireAuth } from '../auth/auth.middleware.js';

export const usersRouter = Router();

usersRouter.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.auth!.userId },
    include: {
      profile: true,
      settings: true
    }
  });

  return res.json({ success: true, data: user });
});
