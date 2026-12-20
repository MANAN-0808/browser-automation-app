import { useCurrentFrame } from "remotion"
import {
  CaptionPill,
  DotGridBg,
  StylizedCursor,
  easeInOutCubic,
  lerp,
} from "../components"
import { THEME } from "../theme"

const COLUMNS = ["Queued", "Running", "Done"]

export function Scene6Board() {
  const frame = useCurrentFrame()
  const dragP = easeInOutCubic((frame - 16) / 52)
  const cardX = lerp(706, 1280, dragP)
  const cardY = lerp(346, 346, dragP) - Math.sin(dragP * Math.PI) * 26
  const cardTilt = Math.sin(dragP * Math.PI) * 3.5

  return (
    <DotGridBg>
      <div
        style={{
          position: "absolute",
          inset: "86px 100px 140px 100px",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 32, fontWeight: 600 }}>Runs board</span>
          <span
            style={{
              padding: "12px 22px",
              borderRadius: 12,
              backgroundColor: THEME.black,
              border: `1px solid ${THEME.lineStrong}`,
              fontSize: 17,
              fontWeight: 600,
            }}
          >
            + New workflow
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 28,
            flex: 1,
          }}
        >
          {COLUMNS.map((col, colIdx) => (
            <div
              key={col}
              style={{
                borderRadius: 22,
                backgroundColor: THEME.surface,
                border: `1px solid ${THEME.line}`,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: THEME.fontMono,
                  fontSize: 15,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: colIdx === 2 ? THEME.teal : THEME.subtle,
                  marginBottom: 8,
                }}
              >
                {col}
              </div>

              {colIdx === 0 && (
                <div
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    backgroundColor: THEME.black,
                    border: `1px solid ${THEME.line}`,
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 600 }}>
                    Competitor changelog
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: THEME.fontMono,
                      fontSize: 14,
                      color: THEME.subtle,
                    }}
                  >
                    3 steps · waiting
                  </div>
                </div>
              )}

              {colIdx === 1 && (
                <div
                  style={{
                    height: 112,
                    borderRadius: 16,
                    border: `1.5px dashed ${THEME.lineStrong}`,
                  }}
                />
              )}

              {colIdx === 2 && (
                <div
                  style={{
                    height: 112,
                    borderRadius: 16,
                    border: `1.5px dashed ${
                      dragP > 0.3 && dragP < 0.95 ? THEME.teal : THEME.line
                    }`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Moving dragged card */}
      <div
        style={{
          position: "absolute",
          left: cardX,
          top: cardY,
          width: 492,
          padding: 22,
          borderRadius: 16,
          backgroundColor: THEME.black,
          border: `1.5px solid ${dragP >= 0.95 ? THEME.teal : THEME.ink}`,
          transform: `rotate(${cardTilt}deg)`,
          boxShadow: "0 30px 70px rgba(0,0,0,0.7)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 600 }}>Pricing check</span>
          <span
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 14,
              color: dragP >= 0.95 ? THEME.teal : THEME.muted,
            }}
          >
            {dragP >= 0.95 ? "done ✓" : "running"}
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: THEME.fontMono,
            fontSize: 15,
            color: THEME.muted,
          }}
        >
          4 steps · Browserbase replay ready
        </div>
      </div>

      <StylizedCursor
        x={cardX + 340}
        y={cardY + 56}
        label="Alex"
        variant="drag"
      />

      <CaptionPill
        number={5}
        text="Every run on one board, queued to done."
        progress={frame / 10}
      />
    </DotGridBg>
  )
}
