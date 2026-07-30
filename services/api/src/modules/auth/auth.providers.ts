export type OAuthProvider = 'google' | 'github';

export interface OAuthAdapter {
  getAuthorizationUrl: (provider: OAuthProvider, redirectUri: string, state: string) => string;
  exchangeCodeForIdentity: (
    provider: OAuthProvider,
    code: string,
    redirectUri: string
  ) => Promise<{ providerUserId: string; email: string; displayName: string }>;
}

export interface EmailVerificationAdapter {
  sendVerification: (input: { email: string; token: string }) => Promise<void>;
}

export interface PasswordResetAdapter {
  sendPasswordReset: (input: { email: string; token: string }) => Promise<void>;
}
