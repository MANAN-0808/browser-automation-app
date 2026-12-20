"use client"

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"
import { cn } from "@/lib/utils"

export function RelayLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="6"
          fill="#141416"
          stroke="rgba(244,244,245,0.16)"
          strokeWidth="1.25"
        />
        <circle cx="8" cy="12" r="2.25" fill="#000000" stroke="#f4f4f5" strokeWidth="1.25" />
        <circle cx="16" cy="8.5" r="2" fill="#f4f4f5" />
        <circle cx="16" cy="15.5" r="2" fill="#a1a1aa" />
        <path
          d="M10.25 11.2L14 9.3M10.25 12.8L14 14.7"
          stroke="rgba(244,244,245,0.5)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <span className="title-3 font-semibold tracking-tight text-[var(--ink)]">
        Relay
      </span>
    </span>
  )
}

export function RevealSection({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn("relay-reveal", className)}
    >
      {children}
    </div>
  )
}

export function SpotlightCard({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    if (rafRef.current !== null) return

    const clientX = e.clientX
    const clientY = e.clientY

    rafRef.current = window.requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${clientX - rect.left}px`)
      card.style.setProperty("--my", `${clientY - rect.top}px`)
      rafRef.current = null
    })
  }

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn(
        "spotlight-card rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[rgba(244,244,245,0.28)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Mandatory Tagline Reveal Section (landing-page-design B11).
 * Transitions each word individually from muted opacity (~28%) to full ink
 * in reading order using IntersectionObserver (no unthrottled scroll listener).
 */
export function TaglineReveal({
  lines,
  accentWord,
}: {
  lines: string[]
  accentWord?: string
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const allWords = lines.flatMap((line, lineIdx) =>
    line.split(" ").map((word, wordIdx) => ({
      word,
      lineIdx,
      isLastInLine: wordIdx === line.split(" ").length - 1,
    }))
  )

  const [revealedCount, setRevealedCount] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    let timer: ReturnType<typeof setInterval> | null = null

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          let current = 0
          timer = setInterval(() => {
            current += 1
            setRevealedCount(current)
            if (current >= allWords.length && timer) {
              clearInterval(timer)
            }
          }, 95)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [allWords.length])

  return (
    <div ref={containerRef} className="max-w-[680px]">
      <h2 className="heading-2 text-left">
        {lines.map((line, lineIdx) => {
          const lineStartIndex = lines
            .slice(0, lineIdx)
            .reduce((acc, prev) => acc + prev.split(" ").length, 0)

          return (
            <span key={lineIdx} className="block">
              {line.split(" ").map((word, wordIdx) => {
                const globalIndex = lineStartIndex + wordIdx
                const isActive = globalIndex < revealedCount
                const isAccent =
                  accentWord &&
                  word.replace(/[.,!?]/g, "").toLowerCase() ===
                    accentWord.toLowerCase()

                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className={cn(
                      "tagline-word inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isAccent ? "text-white" : "text-[var(--ink)]",
                      isActive ? "opacity-100" : "opacity-[0.28]"
                    )}
                    style={{
                      marginRight: "0.28em",
                    }}
                  >
                    {word}
                  </span>
                )
              })}
            </span>
          )
        })}
      </h2>
    </div>
  )
}
