import { Router } from 'express';
import { validate } from '../../core/middleware/validate.js';
import { issueCsrfToken } from '../../core/security/csrf.js';
import { authController } from './auth.controller.js';
import { loginSchema, registerSchema } from './auth.schema.js';

export const authRouter = Router();

authRouter.get('/csrf-token', issueCsrfToken);
authRouter.post('/register', validate(registerSchema), authController.register);
authRouter.post('/login', validate(loginSchema), authController.login);
authRouter.post('/refresh', authController.refresh);
authRouter.post('/logout', authController.logout);
