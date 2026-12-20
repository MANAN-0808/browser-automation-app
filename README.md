# Relay

Collaborative cloud browser automation on a visual canvas. Build workflows with plain-English browser steps, execute them in isolated cloud browsers, inspect step-by-step logs and structured JSON outputs, and play back full HLS session replays.

---

## Features

- **Visual Workflow Canvas** — Drag, connect, and configure browser automation steps using React Flow (`@xyflow/react`).
- **Real-Time Collaboration** — Edit workflows live with teammates in your organization via Liveblocks rooms and presence.
- **Cloud Browser Execution** — Run workflows asynchronously through Trigger.dev v4 inside isolated Browserbase sessions powered by Stagehand v4.
- **Variable Interpolation** — Reference upstream node outputs in downstream steps using `{{nodeId.path}}` syntax (for example, `{{extract.result}}`).
- **Step Logs & Session Replays** — Track each step from `pending` to `running` to `done` or `failed`, inspect structured JSON output, and watch HLS session recordings (Pro plan).
- **Organizations & Billing** — Multi-tenant authentication, org switching, and Pro plan gating via Clerk.
- **Observability** — Error tracking, tracing, and structured logging with Sentry across Next.js, API routes, and Trigger.dev tasks.

---

## Workflow Nodes

Every node is defined in [`features/workflows/nodes/node-registry.ts`](features/workflows/nodes/node-registry.ts) and executed in [`features/workflows/tasks/run-workflow.ts`](features/workflows/tasks/run-workflow.ts).

| Node | Kind | Description | Key Outputs |
| --- | --- | --- | --- |
| **Start** | Trigger | Entry point for a workflow (exactly one required). | — |
| **Open URL** | Action | Navigates the cloud browser to a target URL. | `url`, `title` |
| **Act** | Action | Executes an atomic natural-language browser action via Stagehand. | `success`, `message`, `url` |
| **Observe** | Action | Finds matching elements/actions on the current page. | `matches`, `matches[0].selector`, `matches[0].description` |
| **Extract** | Action | Extracts structured data from the page using plain-English instructions. | `result` |
| **Agent** *(Pro)* | Action | Runs multi-step autonomous instructions (gated behind Clerk `pro` plan). | `success`, `message`, `completed` |
| **Send Email** | Action | Sends a summary email via Resend using interpolated upstream values. | `id` |

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `16.4.6` (App Router, Turbopack), React `19.3.1`, TypeScript `5` |
| UI & Canvas | Tailwind CSS v4, shadcn/ui, Radix UI, Base UI, React Flow (`@xyflow/react`) |
| Realtime | Liveblocks (`@liveblocks/node`, `@liveblocks/react`, `@liveblocks/react-flow`, `@liveblocks/react-ui`) |
| Auth & Billing | Clerk (`@clerk/nextjs` v7) |
| Database | Neon Postgres (`@neondatabase/serverless`) + Drizzle ORM |
| Background Jobs | Trigger.dev v4 (`@trigger.dev/sdk`, `@trigger.dev/react-hooks`) |
| Browser Automation | Browserbase SDK (`@browserbasehq/sdk`) + Stagehand v4 (`@browserbasehq/stagehand`) |
| Email | Resend |
| Observability | Sentry (`@sentry/nextjs`, `@sentry/node`) |

---

## Prerequisites

- **Node.js** 20+ and **npm**
- Accounts & API keys for:
  - [Neon](https://neon.tech) (Postgres database)
  - [Clerk](https://clerk.com) (authentication, organizations, and optional Billing `pro` plan)
  - [Liveblocks](https://liveblocks.io) (realtime collaboration)
  - [Browserbase](https://browserbase.com) (cloud browser execution & replays)
  - [Google AI Studio](https://aistudio.google.com) (Gemini API key for Stagehand AI primitives)
  - [Trigger.dev](https://trigger.dev) (durable background workflow execution)
  - [Resend](https://resend.com) (optional, required for the **Send Email** node)
  - [Sentry](https://sentry.io) (optional, error monitoring & tracing)

---

## Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/MANAN-0808/browser-automation-app.git
cd browser-automation-app
npm install
```

### 2. Configure environment variables

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env.local
```

See [`.env.example`](.env.example) for the complete list of variables.

### 3. Push the database schema

```bash
npm run db:push
```

Or generate and run migrations with Drizzle:

```bash
npm run db:generate
npm run db:migrate
```

### 4. Run the app locally

Start the Next.js development server:

```bash
npm run dev
```

In a separate terminal, start the Trigger.dev dev worker so workflows execute locally:

```bash
npx trigger.dev@latest dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Build the production Next.js bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run format` | Format `.ts` and `.tsx` files with Prettier |
| `npm run db:generate` | Generate Drizzle SQL migrations |
| `npm run db:migrate` | Apply Drizzle SQL migrations |
| `npm run db:push` | Push schema directly to Neon Postgres |
| `npm run db:studio` | Open Drizzle Studio to inspect the database |

---

## Project Structure

```text
app/
  (auth)/                 # Sign-in, sign-up, and organization picker
  (dashboard)/            # Authenticated workspace, workflow editor, and pricing page
  api/
    liveblocks/           # Liveblocks auth & user resolution routes
    replays/[sessionId]/  # Server-side HLS session replay proxy (Browserbase)
  landing/                # Public marketing landing page (served at / when signed out)
components/
  app-sidebar.tsx         # Workspace sidebar navigation
  ui/                     # Reusable shadcn/ui primitives
features/
  workflows/
    actions.ts            # Next.js Server Actions (CRUD, trigger, cancel)
    data.ts               # Drizzle database queries
    components/           # Canvas, inspector, logs, console, and replay UI
    lib/                  # Graph validation, interpolation, slug generation
    nodes/                # Node registry, executors, and step node UI
    tasks/                # Trigger.dev durable workflow runner
lib/
  db/                     # Neon client & Drizzle schema
  liveblocks.ts           # Liveblocks Node SDK instance
  resend.ts               # Resend email client
hero-video/               # Standalone Remotion subproject (excluded from root tsconfig)
drizzle/                  # Generated SQL migrations
```

---

## Adding a Workflow Node

Per repository conventions, adding a new node takes three edits under `features/workflows/nodes/`:

1. Create the implementation file (for example, `my-node.ts`) with the executor logic.
2. Register the executor in `node-executors.ts`.
3. Add its manifest entry (kind, label, icon, accent, `fields`, and `outputs`) in `node-registry.ts`.

---

## Deployment

- **App Hosting:** Deploy the Next.js app to Railway (or Vercel) with all environment variables from `.env.example` set in the target environment.
- **Background Tasks:** Deploy Trigger.dev tasks separately (`npx trigger.dev@latest deploy`) so `run-workflow` runs in production.
- **TypeScript Note:** `hero-video/` is a standalone Remotion subproject with its own `package.json` and is excluded from the root `tsconfig.json`.
- **Production Email:** `features/workflows/nodes/send-email.ts` currently uses `onboarding@resend.dev` (Resend's sandbox sender). Update it to a verified domain before sending emails to external recipients.

---

## Documentation

- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Environment Variables Example](.env.example)
- [Design Notes](DESIGN.md)
