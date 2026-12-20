import { useCurrentFrame } from "remotion"
import { DotGridBg, easeOutCubic } from "../components"
import { THEME } from "../theme"

const PROMPT_TEXT =
  "Open the BMW configurator, select the model, and email the summary."

export function Scene0Hook() {
  const frame = useCurrentFrame()
  const enter = easeOutCubic(frame / 18)
  const chars = Math.floor(
    Math.min(PROMPT_TEXT.length, Math.max(0, (frame - 10) * 0.92))
  )
  const typed = PROMPT_TEXT.slice(0, chars)
  const caretOn = frame % 18 < 10 || chars < PROMPT_TEXT.length
  const sendReady = frame >= 88

  return (
    <DotGridBg
      glow
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 1180,
          padding: "28px 30px 28px 40px",
          borderRadius: 9999,
          backgroundColor: THEME.surface,
          border: `1.5px solid ${sendReady ? THEME.ink : THEME.lineStrong}`,
          boxShadow: sendReady
            ? "0 30px 100px rgba(0,0,0,0.75), 0 0 0 6px rgba(244,244,245,0.06)"
            : "0 30px 90px rgba(0,0,0,0.65)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          opacity: enter,
          transform: `translate3d(0, ${(1 - enter) * 20}px, 0)`,
        }}
      >
        <div
          style={{
            fontSize: 31,
            lineHeight: 1.3,
            fontWeight: 400,
            letterSpacing: "-0.02em",
            color: chars === 0 ? THEME.subtle : THEME.ink,
            minHeight: 42,
            flex: 1,
          }}
        >
          {chars === 0 ? (
            "Ask Relay to automate a browser workflow..."
          ) : (
            <>
              {typed}
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: 30,
                  marginLeft: 4,
                  verticalAlign: "-5px",
                  backgroundColor: THEME.ink,
                  opacity: caretOn ? 1 : 0,
                }}
              />
            </>
          )}
        </div>

        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 9999,
            backgroundColor: sendReady ? THEME.ink : THEME.black,
            border: `1px solid ${sendReady ? THEME.ink : THEME.lineStrong}`,
            color: sendReady ? THEME.black : THEME.subtle,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 600,
            flexShrink: 0,
          }}
        >
          ↑
        </div>
      </div>
    </DotGridBg>
  )
}
