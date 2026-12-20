import { useCurrentFrame } from "remotion"
import { CaptionPill, easeOutCubic } from "../components"
import { THEME } from "../theme"
import { WorkspaceShell } from "./WorkspaceShell"

const OUTPUT_LINES = [
  { key: "model", val: '"BMW i4 eDrive40"' },
  { key: "exterior", val: '"Mineral White Metallic"' },
  { key: "wheels", val: '"19 inch Aerodynamic"' },
  { key: "email", val: '"Sent to ops@company.com"' },
]

export function Scene4Output() {
  const frame = useCurrentFrame()
  const enter = easeOutCubic(frame / 14)

  return (
    <div style={{ position: "relative", width: 1920, height: 1080 }}>
      <WorkspaceShell
        consoleContent={
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 16,
                color: THEME.teal,
                fontWeight: 500,
              }}
            >
              <span>▶</span>
              <span>Replay (HLS · Browserbase)</span>
            </div>
            <div
              style={{
                height: 6,
                borderRadius: 9999,
                backgroundColor: "rgba(255,255,255,0.1)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, (frame / 100) * 100)}%`,
                  height: "100%",
                  backgroundColor: THEME.teal,
                }}
              />
            </div>
          </div>
        }
      >
        <div
          style={{
            position: "absolute",
            inset: 34,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            opacity: enter,
          }}
        >
          {/* Left Replay video frame */}
          <div
            style={{
              borderRadius: 14,
              backgroundColor: "#141416",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: THEME.fontMono,
                fontSize: 14,
                color: THEME.muted,
              }}
            >
              <span>Session replay</span>
              <span style={{ color: THEME.teal }}>● 2m 31.8s</span>
            </div>

            <div
              style={{
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.08)",
                backgroundColor: "#1c1c20",
                height: 360,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: "55%",
                  height: 18,
                  borderRadius: 6,
                  backgroundColor: "rgba(255,255,255,0.14)",
                }}
              />
              <div
                style={{
                  width: "70%",
                  height: 170,
                  borderRadius: 10,
                  border: `1.5px solid ${THEME.teal}`,
                  backgroundColor: "#141416",
                }}
              />
            </div>
          </div>

          {/* Right extracted JSON output */}
          <div
            style={{
              borderRadius: 14,
              backgroundColor: "#141416",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: THEME.fontMono,
                fontSize: 14,
                color: THEME.muted,
                marginBottom: 4,
              }}
            >
              Extracted output
            </div>
            {OUTPUT_LINES.map((item, idx) => {
              const rp = easeOutCubic((frame - 16 - idx * 14) / 12)
              return (
                <div
                  key={item.key}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    backgroundColor: "#202024",
                    border: "1px solid rgba(255,255,255,0.08)",
                    fontFamily: THEME.fontMono,
                    fontSize: 15,
                    display: "flex",
                    justifyContent: "space-between",
                    opacity: rp,
                    transform: `translate3d(0, ${(1 - rp) * 10}px, 0)`,
                  }}
                >
                  <span style={{ color: THEME.muted }}>{item.key}</span>
                  <span style={{ color: THEME.teal }}>{item.val}</span>
                </div>
              )
            })}
          </div>
        </div>
      </WorkspaceShell>

      <CaptionPill
        number={4}
        text="Session replay in. Clean structured data out."
        progress={frame / 12}
      />
    </div>
  )
}
