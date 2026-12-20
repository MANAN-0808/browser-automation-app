import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Bot,
  Check,
  CreditCard,
  FileText,
  Globe,
  Lock,
  Mail,
  MousePointerClick,
  Play,
  ShieldCheck,
  Users,
  Workflow,
  X,
} from "lucide-react"

import "./landing.css"
import { FaqSection } from "./_components/faq-section"
import { HeroStage } from "./_components/hero-stage"
import { LandingNav } from "./_components/landing-nav"
import {
  RelayLogo,
  RevealSection,
  SpotlightCard,
  TaglineReveal,
} from "./_components/landing-primitives"

export const metadata: Metadata = {
  title: "Relay | Cloud browser automation on a visual canvas",
  description:
    "Connect plain English browser steps on a shared canvas. Relay runs them in real cloud browsers, logs every step, and saves an HLS session replay.",
  openGraph: {
    title: "Relay | Cloud browser automation on a visual canvas",
    description:
      "Connect plain English browser steps on a shared canvas. Relay runs them in real cloud browsers, logs every step, and saves an HLS session replay.",
    type: "website",
    images: [
      {
        url: "/hero-poster.png",
        width: 1920,
        height: 1080,
        alt: "Relay collaborative cloud browser automation workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Relay | Cloud browser automation on a visual canvas",
    description:
      "Connect plain English browser steps on a shared canvas. Relay runs them in real cloud browsers, logs every step, and saves an HLS session replay.",
    images: ["/hero-poster.png"],
  },
}

const USE_CASES = [
  {
    icon: FileText,
    accent: "amber" as const,
    flow: "Open URL -> Extract",
    title: "Collect structured page data",
    body: "Open any target URL and pull titles, prices, or listings into clean JSON with plain English instructions.",
  },
  {
    icon: MousePointerClick,
    accent: "teal" as const,
    flow: "Open URL -> Observe -> Act",
    title: "Automate repetitive web steps",
    body: "Find elements, click controls, and fill forms without maintaining fragile CSS selectors when a page updates.",
  },
  {
    icon: Mail,
    accent: "ink" as const,
    flow: "Extract -> Send Email",
    title: "Send results straight to your inbox",
    body: "Reference upstream outputs with {{extract.result}} and dispatch a summary email the moment a run finishes.",
  },
]

const STEPS = [
  {
    num: "01",
    title: "Map it on the canvas",
    body: "Drop Open URL, Act, Observe, Extract, Agent, or Send Email nodes and connect them visually. Edit live with teammates via Liveblocks.",
  },
  {
    num: "02",
    title: "Run in a real cloud browser",
    body: "Trigger.dev executes your graph step by step inside an isolated Browserbase session driven by Stagehand v4.",
  },
  {
    num: "03",
    title: "Inspect logs and replays",
    body: "Follow every step from pending to running to done or failed, review JSON outputs, and play back the HLS session recording.",
  },
]

const CAN_ACCESS = [
  "Only the URLs, instructions, and email recipients you place in a workflow",
  "Your organization workflows, step logs, and extracted outputs",
  "Session replays created inside your isolated Browserbase cloud browser",
]

const CANNOT_ACCESS = [
  "Your local computer files, desktop apps, or clipboard",
  "Your personal browser cookies, history, or saved passwords",
  "Private sites behind your local network unless publicly reachable",
]

export default function LandingPage() {
  return (
    <div className="relay-landing">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:border focus:border-[var(--accent-border)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <LandingNav />

      <main id="main">
        {/* Hero */}
        <section className="dot-grid relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
          {/* Warm amber radial corner glows */}
          <div
            aria-hidden="true"
            className="ambient-glow-amber pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full"
          />
          <div
            aria-hidden="true"
            className="ambient-glow-amber pointer-events-none absolute right-[-6rem] bottom-0 h-96 w-96 rounded-full"
          />

          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
            <h1 className="heading-1 hero-heading-gradient max-w-[680px]">
              Describe the task.
              <br />
              Let Relay run the browser.
            </h1>

            <p className="body-3 mt-6 max-w-[680px] text-[var(--ink-muted)]">
              Connect plain English browser steps on a shared canvas. Relay runs
              them in real cloud browsers, logs every action, and saves a full
              session replay.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/sign-up"
                className="button-md inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-2.5 text-[var(--surface)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              >
                Start automating
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 w-full sm:mt-16">
              <HeroStage />
            </div>
          </div>
        </section>

        {/* 3 Use-case cards (SpotlightCard hover glow) */}
        <section id="use-cases" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <RevealSection className="mb-12 max-w-[680px]">
            <p className="caption-3 mb-3 font-mono uppercase text-[var(--ink-subtle)]">
              Use cases
            </p>
            <h2 className="heading-2 text-[var(--ink)]">
              Built for the web tasks your team repeats every week.
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {USE_CASES.map((item, idx) => {
              const Icon = item.icon
              const chipClasses =
                item.accent === "amber"
                  ? "border border-[var(--line-strong)] bg-[var(--accent)] text-[var(--ink)]"
                  : item.accent === "teal"
                    ? "border border-[var(--line-strong)] bg-[var(--accent)] text-[var(--ink)]"
                    : "bg-[rgba(244,244,245,0.1)] text-[var(--ink)]"

              return (
                <RevealSection key={item.title} delayMs={idx * 80}>
                  <SpotlightCard className="flex h-full flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${chipClasses}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="caption-5 rounded-md border border-[var(--line)] px-2 py-1 font-mono text-[var(--ink-subtle)]">
                        {item.flow}
                      </span>
                    </div>
                    <h3 className="title-2 text-[var(--ink)]">{item.title}</h3>
                    <p className="body-6 text-[var(--ink-muted)]">{item.body}</p>
                  </SpotlightCard>
                </RevealSection>
              )
            })}
          </div>
        </section>

        {/* Mandatory Tagline Reveal section (landing-page-design B11) */}
        <section className="border-y border-[var(--line)] bg-[var(--surface-elevated)] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <TaglineReveal
              lines={[
                "Write what you want checked.",
                "Watch a real browser do it.",
                "Keep the replay for proof.",
              ]}
              accentWord="proof"
            />
          </div>
        </section>

        {/* How it works (3 steps) */}
        <section
          id="how-it-works"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
        >
          <RevealSection className="mb-12 max-w-[680px]">
            <p className="caption-3 mb-3 font-mono uppercase text-[var(--ink-subtle)]">
              How it works
            </p>
            <h2 className="heading-2 text-[var(--ink)]">
              From blank canvas to recorded browser run in three steps.
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((step, idx) => (
              <RevealSection key={step.num} delayMs={idx * 80}>
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
                  <span className="caption-3 inline-flex w-fit rounded-lg border border-[var(--line-strong)] bg-[var(--accent)] px-2.5 py-1 font-mono text-[var(--ink)]">
                    {step.num}
                  </span>
                  <h3 className="title-2 text-[var(--ink)]">{step.title}</h3>
                  <p className="body-6 text-[var(--ink-muted)]">{step.body}</p>
                </article>
              </RevealSection>
            ))}
          </div>
        </section>

        {/* Trust and safety */}
        <section
          id="trust"
          className="border-y border-[var(--line)] bg-[var(--surface-elevated)] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <RevealSection className="mb-12 max-w-[680px]">
              <p className="caption-3 mb-3 font-mono uppercase text-[var(--ink-subtle)]">
                Trust and safety
              </p>
              <h2 className="heading-2 text-[var(--ink)]">
                Clear boundaries on what Relay accesses and where data goes.
              </h2>
            </RevealSection>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <RevealSection>
                <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <ShieldCheck
                      className="h-5 w-5 text-[var(--ink)]"
                      aria-hidden="true"
                    />
                    <h3 className="title-2 text-[var(--ink)]">
                      What Relay can access
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {CAN_ACCESS.map((item) => (
                      <li
                        key={item}
                        className="body-6 flex items-start gap-2.5 text-[var(--ink-muted)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>

              <RevealSection delayMs={80}>
                <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Lock
                      className="h-5 w-5 text-[var(--ink)]"
                      aria-hidden="true"
                    />
                    <h3 className="title-2 text-[var(--ink)]">
                      What Relay cannot access
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {CANNOT_ACCESS.map((item) => (
                      <li
                        key={item}
                        className="body-6 flex items-start gap-2.5 text-[var(--ink-muted)]"
                      >
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-subtle)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <RevealSection className="mb-12 max-w-[680px]">
            <p className="caption-3 mb-3 font-mono uppercase text-[var(--ink-subtle)]">
              Pricing
            </p>
            <h2 className="heading-2 text-[var(--ink)]">
              Simple organization plans managed through  Billing.
            </h2>
            <p className="body-3 mt-4 text-[var(--ink-muted)]">
              Live plan pricing and billing live inside your workspace settings.
              
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <RevealSection>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
                <div>
                  <span className="caption-3 font-mono uppercase text-[var(--ink-subtle)]">
                    Standard
                  </span>
                  <h3 className="heading-5 mt-2 text-[var(--ink)]">
                    Core workflow canvas
                  </h3>
                  <p className="body-6 mt-2 text-[var(--ink-muted)]">
                    Build and run connected browser steps with live logs.
                  </p>
                  <ul className="mt-6 flex flex-col gap-3">
                    {[
                      {
                        icon: Workflow,
                        text: "Open URL, Act, Observe, Extract, and Send Email nodes",
                      },
                      {
                        icon: Users,
                        text: "Real time collaborative canvas with Liveblocks",
                      },
                      {
                        icon: FileText,
                        text: "Step logs and structured outputs",
                      },
                    ].map(({ icon: Icon, text }) => (
                      <li
                        key={text}
                        className="body-6 flex items-start gap-2.5 text-[var(--ink-muted)]"
                      >
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]"
                          aria-hidden="true"
                        />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/sign-up"
                  className="button-md mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--ink)] px-4 py-2.5 text-[var(--surface)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
                >
                  Create free account
                </Link>
              </div>
            </RevealSection>

            <RevealSection delayMs={80}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[rgba(244,244,245,0.28)] bg-[#000000] p-6">
                <div>
                  <span className="caption-3 font-mono uppercase text-[var(--ink)]">
                    Pro organization
                  </span>
                  <h3 className="heading-5 mt-2 text-[var(--ink)]">
                    Autonomous Agent node
                  </h3>
                  <p className="body-6 mt-2 text-[var(--ink-muted)]">
                    Unlock the Pro gated Agent step and session replays across
                    your organization.
                  </p>
                  <ul className="mt-6 flex flex-col gap-3">
                    {[
                      {
                        icon: Check,
                        text: "Everything included in the standard workspace",
                      },
                      {
                        icon: Bot,
                        text: "Access to the autonomous Agent node",
                      },
                      {
                        icon: Play,
                        text: "HLS session replays for completed runs",
                      },
                      {
                        icon: CreditCard,
                        text: "Organization billing managed on the pricing page",
                      },
                    ].map(({ icon: Icon, text }) => (
                      <li
                        key={text}
                        className="body-6 flex items-start gap-2.5 text-[var(--ink-muted)]"
                      >
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]"
                          aria-hidden="true"
                        />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/pricing"
                  className="button-md mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--ink)] px-4 py-2.5 text-[var(--surface)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
                >
                  View organization plans
                </Link>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-t border-[var(--line)] bg-[var(--surface-elevated)] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <RevealSection className="mx-auto mb-12 max-w-[680px] text-center">
              <p className="caption-3 mb-3 font-mono uppercase text-[var(--ink-subtle)]">
                FAQ
              </p>
              <h2 className="heading-2 text-[var(--ink)]">
                Common questions about Relay.
              </h2>
            </RevealSection>

            <FaqSection />
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="relative overflow-hidden border-t border-[var(--line)] py-24">
          <div
            aria-hidden="true"
            className="ambient-glow-amber pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
          <RevealSection className="relative mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6">
            <h2 className="heading-2 hero-heading-gradient">
              Ready to hand off the busywork?
            </h2>
            <p className="body-3 mt-4 max-w-[600px] text-[var(--ink-muted)]">
              Create your workspace, drop your first Open URL and Extract nodes,
              and watch Relay run it in a real cloud browser.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/sign-up"
                className="button-md inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-2.5 text-[var(--surface)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              >
                Start automating
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="button-md inline-flex min-h-11 items-center rounded-xl border border-[var(--line-strong)] bg-[var(--surface-elevated)] px-5 py-2.5 text-[var(--ink)] transition-[border-color,background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(45,212,191,0.45)] hover:bg-[#19191c] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              >
                View plans
              </Link>
            </div>
          </RevealSection>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2">
              <RelayLogo />
              <p className="caption-5 text-[var(--ink-subtle)]">
                Collaborative cloud browser automation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#use-cases"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                Use cases
              </a>
              <a
                href="#how-it-works"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                How it works
              </a>
              <a
                href="#trust"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                Trust
              </a>
              <a
                href="#pricing"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                FAQ
              </a>
              <Link
                href="/sign-in"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                Login
              </Link>
              <Link
                href="/sign-up"
                className="caption-4 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)]"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
