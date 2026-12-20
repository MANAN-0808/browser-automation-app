import type { CSSProperties, ReactNode } from "react"
import { THEME } from "./theme"

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3)
export const easeInOutCubic = (t: number) => {
  const x = clamp01(t)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

export function DotGridBg({
  children,
  glow = false,
  style,
}: {
  children: ReactNode
  glow?: boolean
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        overflow: "hidden",
        backgroundColor: THEME.bg,
        backgroundImage:
          "radial-gradient(rgba(244,244,245,0.08) 1.25px, transparent 1.25px)",
        backgroundSize: "28px 28px",
        fontFamily: THEME.fontSans,
        color: THEME.ink,
        ...style,
      }}
    >
      {glow && (
        <>
          <div
            style={{
              position: "absolute",
              top: -180,
              left: -180,
              width: 720,
              height: 720,
              borderRadius: "9999px",
              background:
                "radial-gradient(circle, rgba(244,244,245,0.08) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -180,
              bottom: -180,
              width: 720,
              height: 720,
              borderRadius: "9999px",
              background:
                "radial-gradient(circle, rgba(45,212,191,0.07) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </>
      )}
      {children}
    </div>
  )
}

export function CaptionPill({
  number,
  text,
  progress = 1,
}: {
  number: number
  text: string
  progress?: number
}) {
  const opacity = easeOutCubic(progress)
  const translateY = lerp(16, 0, opacity)
  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: "50%",
        transform: `translate(-50%, ${translateY}px)`,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "12px 26px 12px 14px",
        borderRadius: 9999,
        backgroundColor: "rgba(20, 20, 22, 0.94)",
        border: `1px solid ${THEME.lineStrong}`,
        boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: 9999,
          backgroundColor: THEME.ink,
          color: THEME.black,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: THEME.fontMono,
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        {number}
      </span>
      <span
        style={{
          fontSize: 23,
          fontWeight: 500,
          letterSpacing: "-0.015em",
          color: THEME.ink,
        }}
      >
        {text}
      </span>
    </div>
  )
}

export function StylizedCursor({
  x,
  y,
  label,
  variant = "agent",
  opacity = 1,
}: {
  x: number
  y: number
  label?: string
  variant?: "agent" | "collab" | "drag"
  opacity?: number
}) {
  const isTeal = variant === "collab" || variant === "drag"
  const fill = isTeal ? THEME.teal : THEME.black
  const stroke = isTeal ? THEME.bg : THEME.ink
  const pillBg = isTeal ? THEME.teal : THEME.black
  const pillColor = isTeal ? THEME.black : THEME.ink
  const pillBorder = isTeal ? "none" : `1px solid ${THEME.lineStrong}`

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate3d(${x}px, ${y}px, 0)`,
        opacity,
        pointerEvents: "none",
        display: "flex",
        alignItems: "flex-start",
        gap: 6,
        zIndex: 50,
      }}
    >
      <svg width="26" height="26" viewBox="0 0 18 18" fill="none">
        <path
          d="M2 2L15 7.2L8.9 9.2L7 15.2L2 2Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
      {label && (
        <div
          style={{
            marginTop: 18,
            padding: "6px 14px",
            borderRadius: 9999,
            backgroundColor: pillBg,
            color: pillColor,
            border: pillBorder,
            fontFamily: THEME.fontMono,
            fontSize: 15,
            fontWeight: 600,
            whiteSpace: "nowrap",
            boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
          }}
        >
          {label}
        </div>
      )}
    </div>
  )
}
