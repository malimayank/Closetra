import type { Request, Response } from 'express';
import { accessCookieOptions, refreshCookieOptions } from '../../core/security/cookies.js';
import { authService } from './auth.service.js';

export const authController = {
  async register(req: Request, res: Response) {
    const user = await authService.register(req.body);
    return res.status(201).json({ success: true, data: { user } });
  },

  async login(req: Request, res: Response) {
    const { accessToken, refreshToken, user } = await authService.login(req.body);

    res.cookie('veloura_at', accessToken, accessCookieOptions);
    res.cookie('veloura_rt', refreshToken, refreshCookieOptions);

    return res.json({ success: true, data: { user } });
  },

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies?.veloura_rt;
    const data = await authService.refresh(refreshToken);

    res.cookie('veloura_at', data.accessToken, accessCookieOptions);
    return res.json({ success: true, data: { userId: data.userId } });
  },

  async logout(req: Request, res: Response) {
    const refreshToken = req.cookies?.veloura_rt;
    if (refreshToken) {
      await authService.logout(refreshToken);
    }

    res.clearCookie('veloura_at', accessCookieOptions);
    res.clearCookie('veloura_rt', refreshCookieOptions);
    return res.status(204).send();
  }
};
