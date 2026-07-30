# Architecture

Veloura uses a Turborepo monorepo with separated concerns:

- Frontend apps (`apps/web`, `apps/admin`) for user and operations interfaces.
- Backend services (`services/api`, `services/ai-worker`) for HTTP and async processing.
- Shared packages for contracts, config, design system, and utilities.
- Prisma workspace for schema and data workflows.

## Security model

- Authentication: JWT access + refresh tokens with httpOnly cookies.
- CSRF: double-submit token for state-changing cookie-auth requests.
- Input defense: zod validation + recursive XSS sanitization middleware.
- Transport hardening: `helmet`, strict CORS allowlist, body-size limits, and rate limiting.
- Persistence controls: Prisma ORM parameterized queries and indexed schema.

## Observability

- Pino structured logging in API and worker.
- Sentry/PostHog env toggles prepared through `.env` and integration points in apps.

## Scaling notes

- Redis-backed worker queues support horizontal scaling for AI jobs.
- API modules are feature-scoped for parallel team ownership.
- Prisma schema includes indexes for high-read workloads (notifications, sessions, wardrobes).
