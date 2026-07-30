import type { CookieOptions } from 'express';

const isProd = process.env.NODE_ENV === 'production';

export const accessCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'lax',
  path: '/',
  maxAge: 15 * 60 * 1000
};

export const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'strict',
  path: '/api/auth/refresh',
  maxAge: 30 * 24 * 60 * 60 * 1000
};
