# Veloura

**Your AI-Powered Digital Wardrobe & Personal Stylist**

Veloura is a production-grade Turborepo foundation for a scalable AI fashion platform.

## Workspaces

- `apps/web` – consumer web app (Next.js 15)
- `apps/admin` – admin console (Next.js 15)
- `services/api` – Express API service
- `services/ai-worker` – Redis-backed AI worker
- `packages/ui` – shared design system
- `packages/config` – shared tooling configuration
- `packages/types` – shared domain and API contracts
- `packages/utils` – shared runtime utilities
- `prisma` – database schema, migrations, seed tooling

## Quickstart

```bash
pnpm install
pnpm db:generate
pnpm dev
```

See full guides in `docs/`.
