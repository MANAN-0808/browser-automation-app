# Contributing to Relay

Thank you for contributing! This guide covers local setup, conventions, and how to submit changes.

## Local Workflow

1. Fork or branch from `main`:
   ```bash
   git checkout -b feat/short-description
   ```
2. Install dependencies and copy `.env.example` to `.env.local`:
   ```bash
   npm install
   cp .env.example .env.local
   ```
3. Run the Next.js dev server and Trigger.dev worker if working on workflows:
   ```bash
   npm run dev
   npx trigger.dev@latest dev
   ```

## Before Opening a Pull Request

Run these checks locally and ensure they pass:

```bash
npm run typecheck
npm run lint
npm run build
```

If you modify the database schema in `lib/db/schema.ts`, generate and review the migration:

```bash
npm run db:generate
```

## Conventions

- **Database Types:** Derive row types from Drizzle schema exports (`typeof table.$inferSelect`) in `lib/db/schema.ts`.
- **Adding Workflow Nodes:** Make all three edits under `features/workflows/nodes/` (`<node>.ts`, `node-executors.ts`, and `node-registry.ts`).
- **Stagehand Usage:** Keep `act` instructions atomic, wrap sessions in `try`/`finally`, and never hardcode API keys.
- **Commits:** Use concise Conventional Commit prefixes (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).

## Pull Requests

- Keep changes focused on a single concern.
- Include screenshots or recordings for UI changes.
- Explain how you verified the change in the PR description.
