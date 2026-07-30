import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { HttpError } from '../../core/errors/http-error.js';
import { prisma } from '../../infra/db/prisma.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from './auth.tokens.js';

const hashPassword = (password: string) => bcrypt.hash(password, 12);

export const authService = {
  async register(input: { email: string; password: string; displayName: string }) {
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) {
      throw new HttpError(409, 'EMAIL_EXISTS', 'Email already registered');
    }

    const user = await prisma.user.create({
      data: {
        email: input.email,
        passwordHash: await hashPassword(input.password),
        profile: {
          create: {
            displayName: input.displayName
          }
        },
        settings: {
          create: {}
        }
      },
      include: { profile: true }
    });

    return user;
  },

  async login(input: { email: string; password: string }) {
    const user = await prisma.user.findUnique({ where: { email: input.email } });

    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Invalid credentials');
    }

    const session = await prisma.session.create({
      data: {
        userId: user.id,
        userAgent: 'web',
        ipAddress: 'unknown',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    const tokenId = randomUUID();
    const refreshToken = signRefreshToken({ sub: user.id, tokenId });

    await prisma.refreshToken.create({
      data: {
        id: tokenId,
        userId: user.id,
        sessionId: session.id,
        tokenHash: await bcrypt.hash(refreshToken, 12),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    const accessToken = signAccessToken({ sub: user.id, role: user.role, sessionId: session.id });

    return { accessToken, refreshToken, user };
  },

  async refresh(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const record = await prisma.refreshToken.findUnique({
      where: { id: payload.tokenId },
      include: { user: true }
    });

    if (!record || !(await bcrypt.compare(refreshToken, record.tokenHash)) || record.revokedAt) {
      throw new HttpError(401, 'INVALID_REFRESH_TOKEN', 'Refresh token is invalid');
    }

    if (record.expiresAt < new Date()) {
      throw new HttpError(401, 'REFRESH_TOKEN_EXPIRED', 'Refresh token is expired');
    }

    const newAccessToken = signAccessToken({
      sub: record.userId,
      role: record.user.role,
      sessionId: record.sessionId
    });

    return { accessToken: newAccessToken, userId: record.userId };
  },

  async logout(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    await prisma.refreshToken.updateMany({
      where: { id: payload.tokenId },
      data: { revokedAt: new Date() }
    });
  }
};
