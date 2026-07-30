import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../../core/errors/http-error.js';
import { verifyAccessToken } from './auth.tokens.js';

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        sessionId: string;
        role: 'USER' | 'ADMIN';
      };
    }
  }
}

export const requireAuth = (req: Request, _res: Response, next: NextFunction) => {
  const header = req.header('authorization');
  const accessToken = header?.startsWith('Bearer ') ? header.slice(7) : req.cookies?.veloura_at;

  if (!accessToken) {
    return next(new HttpError(401, 'UNAUTHORIZED', 'Authentication required'));
  }

  try {
    const claims = verifyAccessToken(accessToken);
    req.auth = {
      userId: claims.sub,
      sessionId: claims.sessionId,
      role: claims.role
    };
    return next();
  } catch {
    return next(new HttpError(401, 'UNAUTHORIZED', 'Invalid access token'));
  }
};
