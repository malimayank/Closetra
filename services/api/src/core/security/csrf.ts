import { randomBytes, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

const CSRF_COOKIE_NAME = '__Host-veloura-csrf';

const readToken = (value: unknown) => (typeof value === 'string' ? value : '');

export const issueCsrfToken = (_req: Request, res: Response) => {
  const token = randomBytes(32).toString('hex');

  res.cookie(CSRF_COOKIE_NAME, token, {
    httpOnly: false,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/'
  });

  return res.json({ success: true, data: { csrfToken: token } });
};

export const csrfProtection = (req: Request, _res: Response, next: NextFunction) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  const cookieToken = readToken(req.cookies?.[CSRF_COOKIE_NAME]);
  const headerToken = readToken(req.header('x-csrf-token'));

  if (!cookieToken || !headerToken) {
    return next(new Error('Missing CSRF token'));
  }

  const cookieBuffer = Buffer.from(cookieToken);
  const headerBuffer = Buffer.from(headerToken);

  if (cookieBuffer.length !== headerBuffer.length || !timingSafeEqual(cookieBuffer, headerBuffer)) {
    return next(new Error('Invalid CSRF token'));
  }

  return next();
};
