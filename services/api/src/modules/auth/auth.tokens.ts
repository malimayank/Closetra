import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export interface AccessTokenClaims {
  sub: string;
  sessionId: string;
  role: 'USER' | 'ADMIN';
}

export interface RefreshTokenClaims {
  sub: string;
  tokenId: string;
}

export const signAccessToken = (claims: AccessTokenClaims) =>
  jwt.sign(claims, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_TTL });

export const signRefreshToken = (claims: RefreshTokenClaims) =>
  jwt.sign(claims, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_TTL });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenClaims;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshTokenClaims;
