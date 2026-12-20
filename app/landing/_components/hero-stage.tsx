"use client"

import { useEffect, useRef } from "react"

export function HeroStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay may be blocked by browser policy
          })
        } else {
          video.pause()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      id="demo"
      className="hero-video-frame relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--line-strong)] border-t-[rgba(244,244,245,0.22)] bg-[var(--surface-elevated)] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)] transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(244,244,245,0.3)] hover:shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
    >
      {/* Subtle top hairline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Minimal app window chrome */}
      <div className="mb-2 flex items-center justify-between px-3 pt-1">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-3 py-0.5 font-mono text-[11px] text-[var(--ink-subtle)]">
          relay / workflow
        </div>
        <div className="w-10" aria-hidden="true" />
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
        <video
          ref={videoRef}
          src="/hero.mp4"
          poster="/hero-poster.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Relay product demo showing a browser automation workflow running live"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
