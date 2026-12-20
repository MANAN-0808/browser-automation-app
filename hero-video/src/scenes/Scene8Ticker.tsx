import { useCurrentFrame } from "remotion"
import { TECH_STACK_12, THEME } from "../theme"

export function Scene8Ticker() {
  const frame = useCurrentFrame()
  const total = 90
  const idx = Math.min(
    TECH_STACK_12.length - 1,
    Math.floor((frame / total) * TECH_STACK_12.length)
  )
  const progress = Math.min(100, (frame / total) * 100)
  const counter = `${String(idx + 1).padStart(2, "0")} / 12`

  return (
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        backgroundColor: THEME.black,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: THEME.fontSans,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 64,
          fontFamily: THEME.fontMono,
          fontSize: 18,
          letterSpacing: "0.1em",
          color: THEME.subtle,
        }}
      >
        THE STACK
      </div>

      <div
        style={{
          position: "absolute",
          top: 56,
          right: 64,
          fontFamily: THEME.fontMono,
          fontSize: 20,
          color: THEME.ink,
        }}
      >
        {counter}
      </div>

      <div
        style={{
          fontSize: 132,
          fontWeight: 600,
          letterSpacing: "-0.045em",
          color: THEME.ink,
        }}
      >
        {TECH_STACK_12[idx]}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: "rgba(244,244,245,0.12)",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: THEME.ink,
          }}
        />
      </div>
    </div>
  )
}
