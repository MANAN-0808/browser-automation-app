"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const FAQ_ITEMS = [
  {
    q: "Does Relay run on my computer or in the cloud?",
    a: "Relay runs workflows in isolated cloud browsers powered by Browserbase and Stagehand v4. Your laptop does not need to stay open while a run finishes.",
  },
  {
    q: "Do I need to write CSS selectors or Playwright code?",
    a: "No. Each step takes plain English instructions such as clicking a button, finding a link, or extracting fields into JSON. You connect steps visually on the canvas.",
  },
  {
    q: "Can my team edit workflows together?",
    a: "Yes. Workflow canvases sync in real time with Liveblocks under your organization workspace, so teammates can edit nodes together without overwriting changes.",
  },
  {
    q: "What happens when a step fails during a run?",
    a: "Each step reports its live state in the logs panel, moving from pending to running and then done or failed. When a step errors, Relay records the exact error message so you can adjust the instruction and run again.",
  },
  {
    q: "How can I see what the browser actually did?",
    a: "Every run stores structured step outputs alongside an HLS session replay retrieved server side from Browserbase, so you can review the exact browser session.",
  },
  {
    q: "What is included in the Pro plan?",
    a: "Core steps including Open URL, Act, Observe, Extract, and Send Email are available on the standard workspace. Upgrading your organization plan unlocks the autonomous Agent node and HLS session replays for completed runs.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--line-strong)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-11 w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              <span className="title-3 text-[var(--ink)]">{item.q}</span>
              <Plus
                aria-hidden="true"
                className={cn(
                  "h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen ? "rotate-45 text-[var(--ink)]" : "rotate-0"
                )}
              />
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="body-6 px-6 pb-5 text-[var(--ink-muted)]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
