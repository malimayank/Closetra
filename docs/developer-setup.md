# Developer Setup

## Code quality standards

- ESLint flat config shared in `@veloura/config`.
- Prettier shared in `@veloura/config`.
- Commit linting via Conventional Commits.
- Husky hooks for pre-commit and commit-msg.

## Workspace scripts

- `pnpm dev`
- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`

## Local platform stack

Use `docker/docker-compose.yml` for PostgreSQL + Redis + app services.
