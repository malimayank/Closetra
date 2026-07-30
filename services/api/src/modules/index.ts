import { Router } from 'express';
import { authRouter } from './auth/auth.routes.js';
import { clothingRouter } from './clothing/clothing.routes.js';
import { notificationsRouter } from './notifications/notifications.routes.js';
import { outfitsRouter } from './outfits/outfits.routes.js';
import { settingsRouter } from './settings/settings.routes.js';
import { usersRouter } from './users/users.routes.js';
import { wardrobesRouter } from './wardrobes/wardrobes.routes.js';

export const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/users', usersRouter);
apiRouter.use('/wardrobes', wardrobesRouter);
apiRouter.use('/clothing', clothingRouter);
apiRouter.use('/outfits', outfitsRouter);
apiRouter.use('/notifications', notificationsRouter);
apiRouter.use('/settings', settingsRouter);
