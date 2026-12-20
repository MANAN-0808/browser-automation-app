"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { RelayLogo } from "./landing-primitives"

const NAV_LINKS = [
  { href: "#use-cases", label: "Use cases" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#trust", label: "Trust" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
]

export function LandingNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      )
      window.scrollTo({ top: 0 })
    }
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1))
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`)
        } else if (elements[0] && elements[0].getBoundingClientRect().top > window.innerHeight * 0.45) {
          setActiveSection(null)
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return
    e.preventDefault()
    const target = document.getElementById(href.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
    setMenuOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled || menuOpen
            ? "border-[var(--line)] bg-[#0e0e10]/75 backdrop-blur-lg"
            : "border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
        >
          {/* Left: Brand */}
          <div className="flex flex-1 items-center">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="rounded-full px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
            >
              <RelayLogo />
            </Link>
          </div>

          {/* Center: Segmented capsule */}
          <div
            className={cn(
              "hidden items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex",
              scrolled
                ? "border-[var(--line-strong)] bg-[#141416]/90 shadow-[0_8px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(244,244,245,0.08)]"
                : "border-[var(--line-strong)] bg-[#141416]/75 shadow-[0_6px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(244,244,245,0.06)]"
            )}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "title-4 rounded-full px-3.5 py-1.5 whitespace-nowrap transition-[color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]",
                    isActive
                      ? "bg-[#f4f4f5]/[0.11] text-[var(--ink)] shadow-[inset_0_1px_0_rgba(244,244,245,0.14)]"
                      : "text-[var(--ink-muted)] hover:bg-white/[0.04] hover:text-[var(--ink)]"
                  )}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          {/* Right: Actions */}
          <div className="hidden flex-1 items-center justify-end gap-2 md:flex">
            <Link
              href="/sign-in"
              className="button-sm rounded-full px-3.5 py-1.5 text-[var(--ink-muted)] transition-[color,background-color] duration-200 hover:bg-white/[0.05] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              Log in
            </Link>
            <Link
              href="/sign-up"
              className="group button-sm inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-1.5 text-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.4)] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              Get started
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[#141416]/80 text-[var(--ink)] backdrop-blur-md transition-colors duration-200 hover:bg-[#1c1c1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] md:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-4 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen ? "rotate-45" : "-translate-y-1.5"
              )}
            />
            <span
              className={cn(
                "absolute h-px w-4 bg-current transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen ? "opacity-0" : "opacity-100"
              )}
            />
            <span
              className={cn(
                "absolute h-px w-4 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen ? "-rotate-45" : "translate-y-1.5"
              )}
            />
          </button>
        </nav>
      </header>

      {/* Full-height mobile menu panel */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-[#0e0e10]/95 px-5 pt-6 pb-8 backdrop-blur-xl transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? "true" : undefined}
                style={{
                  transitionDelay: menuOpen ? `${Math.min(idx * 45, 225)}ms` : "0ms",
                }}
                className={cn(
                  "title-2 flex items-center justify-between border-b border-[var(--line)] py-4 transition-[opacity,transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive ? "text-[var(--ink)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]",
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                )}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--teal)]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex flex-col gap-3">
          <Link
            href="/sign-in"
            onClick={() => setMenuOpen(false)}
            className="button-md flex min-h-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[#141416]/70 px-4 py-2.5 text-[var(--ink)] transition-colors duration-200 hover:bg-white/[0.06] active:scale-[0.98]"
          >
            Log in
          </Link>
          <Link
            href="/sign-up"
            onClick={() => setMenuOpen(false)}
            className="button-md flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2.5 text-[var(--surface)] transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.98]"
          >
            Get started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  )
}
