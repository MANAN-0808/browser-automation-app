import { useCurrentFrame } from "remotion"
import { easeOutCubic, lerp } from "../components"
import { THEME } from "../theme"

export function Scene7Headline() {
  const frame = useCurrentFrame()
  const p1 = easeOutCubic(frame / 18)
  const p2 = easeOutCubic((frame - 8) / 18)

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: THEME.black,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: THEME.fontSans,
      }}
    >
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            fontSize: 108,
            lineHeight: 1.05,
            fontWeight: 600,
            letterSpacing: "-0.045em",
            color: THEME.ink,
            transform: `translate3d(0, ${lerp(110, 0, p1)}px, 0)`,
            opacity: p1,
          }}
        >
          And the <span style={{ color: THEME.teal }}>whole stack</span>
        </div>
      </div>
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            fontSize: 108,
            lineHeight: 1.05,
            fontWeight: 600,
            letterSpacing: "-0.045em",
            color: THEME.ink,
            transform: `translate3d(0, ${lerp(110, 0, p2)}px, 0)`,
            opacity: p2,
          }}
        >
          behind it.
        </div>
      </div>
    </div>
  )
}
