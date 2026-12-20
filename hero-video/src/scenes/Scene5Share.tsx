import { useCurrentFrame } from "remotion"
import {
  CaptionPill,
  DotGridBg,
  StylizedCursor,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from "../components"
import { THEME } from "../theme"

export function Scene5Share() {
  const frame = useCurrentFrame()
  const modalP = easeOutCubic(frame / 12)
  const toggleOn = frame >= 24
  const copied = frame >= 44

  return (
    <DotGridBg>
      {/* Dimmed background backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.68)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 680,
            padding: 40,
            borderRadius: 26,
            backgroundColor: THEME.surface,
            border: `1px solid ${THEME.lineStrong}`,
            boxShadow: "0 40px 120px rgba(0,0,0,0.8)",
            opacity: modalP,
            transform: `translate3d(0, ${(1 - modalP) * 20}px, 0)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>
            Share &quot;Pricing check&quot;
          </div>
          <div
            style={{
              fontSize: 17,
              color: THEME.muted,
              marginBottom: 30,
            }}
          >
            Send a read only run link or export the extracted output.
          </div>

          {/* Toggle row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 22px",
              borderRadius: 16,
              backgroundColor: THEME.black,
              border: `1px solid ${THEME.line}`,
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 19, fontWeight: 500 }}>Public link</span>
            <div
              style={{
                width: 62,
                height: 34,
                borderRadius: 9999,
                padding: 4,
                backgroundColor: toggleOn ? THEME.teal : "rgba(244,244,245,0.16)",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 9999,
                  backgroundColor: toggleOn ? THEME.black : THEME.ink,
                  transform: `translate3d(${toggleOn ? 28 : 0}px, 0, 0)`,
                }}
              />
            </div>
          </div>

          {/* Copy link row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "16px 18px",
                borderRadius: 14,
                backgroundColor: THEME.black,
                border: `1px solid ${THEME.line}`,
                fontFamily: THEME.fontMono,
                fontSize: 16,
                color: THEME.muted,
              }}
            >
              relay.app/runs/q7DQxLu9
            </div>
            <div
              style={{
                padding: "16px 26px",
                borderRadius: 14,
                backgroundColor: copied ? THEME.teal : THEME.black,
                border: `1px solid ${copied ? THEME.teal : THEME.lineStrong}`,
                color: copied ? THEME.black : THEME.ink,
                fontFamily: THEME.fontMono,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              {copied ? "Copied ✓" : "Copy"}
            </div>
          </div>

          <div
            style={{
              width: "100%",
              padding: "18px 24px",
              borderRadius: 14,
              backgroundColor: THEME.ink,
              color: THEME.black,
              textAlign: "center",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            ↓ Export CSV
          </div>
        </div>
      </div>

      <StylizedCursor
        x={lerp(1140, 1180, easeInOutCubic((frame - 16) / 30))}
        y={lerp(470, 562, easeInOutCubic((frame - 16) / 30))}
        variant="drag"
      />

      <CaptionPill
        number={5}
        text="Share a run link. Export to CSV."
        progress={frame / 10}
      />
    </DotGridBg>
  )
}
