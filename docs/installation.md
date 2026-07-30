# Installation

## Requirements

- Node.js 20+
- pnpm 9+
- Docker (optional for local infra)

## Setup

1. Copy env file:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start infra:
   ```bash
   docker compose -f docker/docker-compose.yml up -d postgres redis
   ```
4. Generate Prisma client:
   ```bash
   pnpm db:generate
   ```
5. Start development:
   ```bash
   pnpm dev
   ```
