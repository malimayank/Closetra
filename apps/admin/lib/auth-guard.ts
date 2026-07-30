export interface AdminAuthContext {
  userId: string;
  role: 'ADMIN';
  sessionId: string;
}

export interface AdminAuthGuard {
  validateSession: () => Promise<AdminAuthContext | null>;
}

export const createAdminAuthGuard = (guard: AdminAuthGuard) => guard;
