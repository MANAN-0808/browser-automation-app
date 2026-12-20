"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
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
        setScrolled(window.scrollY > 24)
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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-6 rounded-2xl border px-4 py-2 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled
              ? "border-[var(--line-strong)] bg-[#141416]/85 shadow-lg shadow-black/40 backdrop-blur-md"
              : "border-[var(--line)] bg-[#0e0e10]/70 backdrop-blur-md"
          )}
        >
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
          >
            <RelayLogo />
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "title-4 relative rounded-md py-1 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]",
                    isActive ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px rounded-full bg-[var(--ink)] transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </a>
              )
            })}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/sign-in"
              className="button-sm rounded-lg px-3 py-2 text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              Login
            </Link>
            <Link
              href="/sign-up"
              className="button-sm inline-flex items-center gap-1 rounded-lg bg-[var(--ink)] px-3 py-2 text-[var(--surface)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              Get started
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--ink)] transition-colors duration-300 hover:border-[var(--line-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] md:hidden"
          >
            <span
              className={cn(
                "absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen ? "rotate-45" : "-translate-y-1.5"
              )}
            />
            <span
              className={cn(
                "absolute h-0.5 w-4 rounded-full bg-current transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen ? "opacity-0" : "opacity-100"
              )}
            />
            <span
              className={cn(
                "absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen ? "-rotate-45" : "translate-y-1.5"
              )}
            />
          </button>
        </nav>
      </header>

      {/* Full-height mobile menu panel */}
      <div
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-[#0e0e10]/95 px-6 pt-24 pb-10 backdrop-blur-xl transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                transitionDelay: menuOpen ? `${Math.min(idx * 60, 360)}ms` : "0ms",
              }}
              className={cn(
                "heading-5 border-b border-[var(--line)] pb-4 text-[var(--ink)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <Link
            href="/sign-in"
            onClick={() => setMenuOpen(false)}
            className="button-md flex min-h-11 items-center justify-center rounded-xl border border-[var(--line-strong)] px-3 py-2 text-[var(--ink)] transition-colors duration-300 hover:bg-[#141416] active:scale-[0.98]"
          >
            Login
          </Link>
          <Link
            href="/sign-up"
            onClick={() => setMenuOpen(false)}
            className="button-md flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[var(--ink)] px-3 py-2 text-[var(--surface)] transition-[background-color,transform] duration-300 hover:bg-white active:scale-[0.98]"
          >
            Get started
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  )
}
