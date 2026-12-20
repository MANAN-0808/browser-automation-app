# Relay — Landing Page & Hero Video Design Plan

> Visual language anchored in [DEMO_STYLE.md](./DEMO_STYLE.md): matte near-black surfaces, one warm amber accent, teal for success and collaboration states, geometric sans (`Geist`) + monospace (`Geist Mono`), locked-off code-choreographed motion, and zero clutter.

---

## 1. Skill & Reference Check

The three requested external skills were not installed locally or found in the marketplace:
- `web-design` (`xiaopu-ai/web-design`)
- `ai-design-skills` (`elayadesign/ai-design-skills`)
- `video-shotcraft` / Remotion skill

**Fallback:** Apply `DEMO_STYLE.md` directly with Relay's existing Next.js 16, Tailwind v4, `Geist` + `Geist Mono`, and shadcn/ui setup for the landing page (Phase 2), and build a deterministic 1920×1080 30 fps code animation (Remotion or React canvas/frame capture) for the hero video (Phase 3).

---

## 2. Product Truth Sheet (Derived from Repository)

- **Name:** Relay
- **One-line summary:** Build browser workflows on a visual canvas and run them in real cloud browsers.
- **Who it is for:** Product, ops, and engineering teams automating repetitive web tasks together.
- **What makes it different:** A real-time multiplayer workflow canvas (React Flow + Liveblocks) where plain-English steps (`Open URL`, `Act`, `Observe`, `Extract`, `Agent`, `Send Email`) execute in Browserbase cloud browsers via Stagehand v4 — with live step logs and HLS session replays.
- **How it runs:** Cloud (Browserbase browsers, Trigger.dev durable background tasks, Neon Postgres, Clerk auth/orgs, Resend email).
- **Main CTA:** `Start automating` → `/sign-up` (secondary: `Sign in` → `/sign-in`, `Watch demo` → opens hero video player).
- **Pricing:** Organization plans managed via Clerk Billing (`/pricing`). The `Agent` node is gated behind a Pro plan (`pro: true` in `node-registry.ts`). *Exact dollar amounts and plan names are not hardcoded in the repo — confirm before Phase 2 or show a clean Free vs. Pro placeholder.*
- **Logo:** No standalone logo file found in `public/`. Fallback: crisp minimal geometric mark (inline SVG) + `Relay` wordmark in `Geist` semibold.
- **Tech Stack (12 real dependencies from `package.json`):**
  `Next.js 16` · `React 19` · `Stagehand v4` · `Browserbase` · `Trigger.dev` · `Liveblocks` · `React Flow` · `Neon Postgres` · `Drizzle ORM` · `Clerk` · `Resend` · `Sentry`

---

## 3. Colour System (Strict 5-Colour Max)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **1. Canvas / Surface** | `--surface` | `#0e0e10` | Page background, video backdrop, solid outro frames |
| **2. Elevated Surface** | `--surface-elevated` | `#141416` | Cards, navbar backdrop, caption pills, modal surfaces (hairline borders in `#27272a`) |
| **3. Primary Text** | `--ink` | `#f4f4f5` | Headlines, body primary, active labels (`#a1a1aa` for muted secondary text) |
| **4. Brand Accent (Warm Amber)** | `--accent` | `#f59e0b` | Primary CTA button (dark `#0e0e10` text), send arrow, `Agent` cursor & status pill, active toggles, key kinetic words, subtle radial corner ambient glow |
| **5. Semantic Success / Collab (Teal)** | `--teal` | `#2dd4bf` | Success states (`Done`, `Recovered`, `Copied ✓`), collaborator cursor (`Alex`), live presence dot |

> Secondary hairlines and muted UI ink use neutral opacity tints of `--ink` (e.g. `white/10` borders, `white/60` secondary copy) to stay strictly within the 5-colour palette. Contrast ratio of `#f4f4f5` on `#0e0e10` is **17.4:1**; `#0e0e10` on `#f59e0b` is **9.5:1** (both exceed WCAG AAA for large text and AA for body).

---

## 4. Typography

- **Primary UI, headlines & captions:** `Geist` (already configured via `next/font/google` in `app/layout.tsx`)
  - Hero H1: `clamp(2.5rem, 5.5vw, 4.5rem)`, weight `600`, tracking `-0.04em`, line-height `1.04`
  - Section H2: `clamp(1.75rem, 3.2vw, 2.75rem)`, weight `600`, tracking `-0.03em`, line-height `1.1`
  - Body: `16px`–`18px`, weight `400`, line-height `1.6`, max measure `60ch`
- **Code, step logs, tool calls & counters:** `Geist Mono` (already configured in `app/layout.tsx`)
  - Monospace labels: `11px`–`13px`, uppercase micro-labels tracked `+0.08em` (`THE STACK`, `HOW IT WORKS`, `01 / 12`)
  - Node logs & upstream variable references (`{{extract.result}}`)

---

## 5. Surface & Depth

- **Background texture:** Matte `#0e0e10` with a faint dot-grid pattern (matching `DEMO_STYLE.md` app scenes) behind the hero and workflow visuals.
- **Ambient glow:** Soft radial warm amber glow (`rgba(245, 158, 11, 0.08)`) in opposite corners of the hero — never loud neon or multi-color gradients.
- **Borders:** `1px solid rgba(255, 255, 255, 0.08)` hairline borders across cards, pills, and navbar.
- **No browser/window chrome:** The hero video container sits edge-to-edge inside a clean rounded frame with a subtle `1px` border — zero fake macOS traffic lights or address bars.

---

## 6. Landing Page Section Blueprint (Phase 2 — `app/landing/page.tsx`)

Single responsive, mobile-first page using semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`).

1. **Sticky Navbar**
   - Left: Minimal `Relay` mark + wordmark.
   - Center (desktop): `Use Cases`, `How it works`, `Trust`, `Pricing`, `FAQ` anchor links.
   - Right: `Sign in` text link (`/sign-in`) + warm amber `Start automating` button (`/sign-up`).
   - Frosted `#0e0e10/80` backdrop blur with bottom hairline once scrolled.

2. **Hero**
   - Subtle radial amber corner glows over a faint dot grid.
   - Compact monospace badge: `CLOUD BROWSER AUTOMATION`.
   - Outcome-focused H1: `Describe the task. Let Relay run the browser.` (`run the browser.` in warm amber).
   - Plain subtext (1–2 sentences): Connect plain-English browser steps on a shared canvas. Relay runs them in real cloud browsers, logs every action, and saves a replay.
   - Actions: Primary warm amber `Start automating` button (`/sign-up`) + secondary `Watch demo` button (opens/scrolls to full video playback).
   - Full-width 16:9 hero video stage (placeholder in Phase 2; embedded MP4 + muted loop + poster in Phase 4).

3. **3 Use-Case Cards**
   - All grounded strictly in Relay's real nodes (`open-url`, `act`, `observe`, `extract`, `agent`, `send-email`):
     1. **Collect structured page data** — Open a target URL, extract titles, prices, or listings into JSON with plain-English instructions. (`Open URL` → `Extract`)
     2. **Automate multi-step web flows** — Chain clicks, form fills, and element checks without brittle CSS selectors. (`Open URL` → `Observe` → `Act`)
     3. **Deliver results by email** — Pass extracted data straight into a follow-up email using upstream variables (`{{extract.result}}`). (`Extract` → `Send Email`)
   - Subtle hover border highlight + icon chip accent (amber/teal/neutral).

4. **How It Works (3 Steps)**
   - Horizontal 3-column grid on desktop, stacked on mobile, with monospace step indices (`01`, `02`, `03`):
     - `01` **Map it on the canvas** — Drop `Open URL`, `Act`, `Observe`, `Extract`, `Agent`, or `Send Email` nodes and connect them visually. Edit live with teammates via Liveblocks.
     - `02` **Run in a real cloud browser** — Relay executes your graph top-to-bottom in a Browserbase session powered by Stagehand v4 and Trigger.dev background tasks.
     - `03` **Inspect logs and replays** — Watch each step transition from `pending` → `running` → `done` or `failed`, inspect structured JSON outputs, and play back the HLS session recording.

5. **Trust & Safety**
   - Clear two-column comparison table/cards — honest, zero invented certifications:
     - **What Relay can access:** Only the URLs, instructions, and email recipients you explicitly configure in a workflow; your organization's workflows and run metadata.
     - **What Relay cannot access:** Your local desktop, local browser cookies, or saved passwords on your machine. Sessions run isolated in Browserbase cloud browsers.
   - **Where data goes (transparent stack list):**
     - Auth & org billing → Clerk
     - Workflow graphs → Neon Postgres & Liveblocks
     - Browser execution & replays → Browserbase + Stagehand v4
     - Background task logs → Trigger.dev
     - Outbound email step → Resend
     - Error monitoring → Sentry

6. **Pricing**
   - Mirrors the repo's real Clerk organization billing structure (`/pricing`):
     - **Free / Starter:** Core workflow nodes (`Start`, `Open URL`, `Act`, `Observe`, `Extract`, `Send Email`), visual canvas, and run logs. CTA → `/sign-up`.
     - **Pro:** Everything in Free plus the autonomous multi-step `Agent` node (`pro: true`). Highlighted with a subtle amber border. CTA → `/pricing`.
   - *Placeholder note: Exact monthly prices, seat limits, and run quotas are intentionally omitted until you confirm them (no invented numbers).*

7. **FAQ**
   - Clean accessible accordion (6 concise plain-language questions):
     - Does Relay run on my computer or in the cloud?
     - Do I need to write selectors or Playwright code?
     - Can my team edit workflows together?
     - What happens when a step fails?
     - How do I see what the browser actually did?
     - What is included in the Pro plan?

8. **Final Call to Action**
   - Centered dark block with subtle warm amber radial glow behind it.
   - Headline: `Ready to hand off the busywork?`
   - Primary button: `Start automating` (`/sign-up`). Secondary link: `View plans` (`/pricing`).

9. **Footer**
   - Minimal single-row / two-row layout: `Relay` mark, short descriptor, section links, `Sign in` / `Sign up`, and a plain copyright line.

---

## 7. Animation & Motion Rules

### Landing Page (Phase 2)
- **Scroll-reveal:** Subtle `opacity: 0 → 1` and `translateY(16px → 0)` using CSS transitions + `IntersectionObserver`, easing `cubic-bezier(0.22, 1, 0.36, 1)`, duration `500ms`. Fires once per section.
- **Hover effects:** Crisp `200ms` border-color shift toward `rgba(245, 158, 11, 0.35)` and gentle `translateY(-2px)` lift on cards; subtle background brightness shift on buttons.
- **Glow accents:** Slow, low-opacity radial ambient pulse on hero corner glows (`opacity: 0.45 → 0.7`).
- **Reduced motion:** Full `@media (prefers-reduced-motion: reduce)` override disables reveals, pulses, and transitions (everything renders immediately at full opacity).

### Hero Video (Phase 3 — Code Animation, Matching `DEMO_STYLE.md`)
- **Format:** `1920×1080`, `30 fps`, **silent** (visual-first), **~32 s** total, **full-bleed** edge-to-edge dark UI with faint dot grid.
- **Camera:** Locked-off 1:1 viewport. No zooms, 3D tilts, or whip pans. Motion comes from sliding panels, reflowing layouts, and ease-out / spring settling.
- **Cursors (3 stylized roles, smooth interpolated paths, zero jitter):**
  1. **Agent cursor (amber `#f59e0b`):** Attached pill label updating live (`Agent: opening url...`, `Agent: acting...`, `Agent: extracting...`, `Agent: retrying...`).
  2. **Collaborator cursor (teal `#2dd4bf`):** `Alex` drifting in during canvas editing to convey Liveblocks multiplayer.
  3. **User / drag cursor (teal/blue):** Interacts with controls/cards.
- **Interaction language:** No click ripples. Show state changes through amber focus borders, toggle flips, button label flips (`Copy` → `Copied ✓`), and status badge flips (`failed` → `done`).
- **Captions:** Bottom-center floating dark pill (`#141416/90`, hairline border, circular numbered badge `1`–`6`, single crisp sentence in `Geist`). Vertical cross-fade between beats.

### Scene Map (Phase 3 Preview — Confirm Before Building)

| # | Duration | Caption Pill | Relay Adaptation | Reality Check |
| --- | --- | --- | --- | --- |
| **0** | ~4.0 s | *(none)* | Glowing prompt bar types: `"Open the pricing page, extract all plan details, and email the summary."` | Prompt-style hook (no logo, no title card) |
| **1** | ~6.0 s | `1` — *Map the steps. Relay runs them in a real browser.* | Workflow canvas (`Open URL` → `Extract` → `Send Email`) + live monospace step logs + `Agent:` status pill + `Alex` teal cursor | **Native** (React Flow, Liveblocks, Stagehand, Trigger.dev) |
| **2** | ~2.0 s | `2` — *When a step fails, you see it immediately.* | Step flags with amber `failed` badge, logs show reason, then recovers / flips to teal `done` | **Adapt/Confirm** — Relay shows step errors live; auto-recovery is not yet implemented as a standalone loop |
| **3** | ~4.0 s | `3` — *Edit instructions in plain words. Re-run anytime.* | Inspector panel updates `Extract` instruction & upstream `{{extract.result}}` variable in place | **Native** (Inspector + variable interpolation) |
| **4** | ~4.0 s | `4` — *Browser session in. Structured data out.* | Split view: HLS session replay preview on left, clean JSON output in logs panel on right | **Native** (Browserbase replay + Logs panel) |
| **5** | ~2.5 s | `5` — *Send the output straight where it belongs.* | `Send Email` step dispatches summary, `Copy` output flips to teal `Copied ✓` | **Adapted** — Relay uses `Send Email` (Resend) instead of a public CSV share modal; confirm if you want a CSV placeholder instead |
| **6** | ~3.3 s | `6` — *Every step tracked, pending to done.* | Clean run timeline / status board shifting steps `pending` → `running` → `done` | **Adapted** — Relay tracks run steps in a live panel rather than a Kanban board; confirm label preference |
| **7** | ~2.0 s | *(none)* | Kinetic clip-mask headline: `And the whole stack` / `behind it.` (`whole stack` in `#f59e0b`) | Style beat |
| **8** | ~3.0 s | *(none)* | Rapid stack ticker (`01 / 12` → `12 / 12`): real Relay stack from `package.json`, bottom thin progress bar | **Native** (12 real deps) |
| **9** | ~1.2 s | *(none)* | Left-to-right reveal end card: `Automate the` + `web.` (`web.` in `#f59e0b`) | Loops cleanly |

---

## 8. Items to Confirm Before Phase 2 / Phase 3

1. **Product details & pricing:** Are the inferred name (**Relay**), CTA target (`/sign-up`), and Free vs. Pro (Clerk Billing) split right? Any exact prices you want displayed, or keep clean placeholder labels?
2. **Hero video Scenes 2, 5, and 6:** Should we keep them strictly aligned to Relay's real features (as drafted above), or would you prefer the CSV export modal / Kanban board placeholders from the prompt?
3. **Landing page route:** Should we build the page at `app/landing/page.tsx` (the existing empty folder in the repo)?
