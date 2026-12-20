import { useCurrentFrame } from "remotion"
import { easeOutCubic, lerp } from "../components"
import { THEME } from "../theme"

export function Scene9EndCard() {
  const frame = useCurrentFrame()
  const p = easeOutCubic(frame / 16)

  return (
    <div
      style={{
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
          fontSize: 118,
          fontWeight: 600,
          letterSpacing: "-0.045em",
          clipPath: `inset(0 ${lerp(100, 0, p)}% 0 0)`,
        }}
      >
        <span style={{ color: THEME.ink }}>Automate the </span>
        <span style={{ color: THEME.teal }}>web.</span>
      </div>
    </div>
  )
}
