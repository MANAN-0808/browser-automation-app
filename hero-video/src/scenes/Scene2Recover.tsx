import { useCurrentFrame } from "remotion"
import {
  CaptionPill,
  StylizedCursor,
  easeInOutCubic,
  lerp,
} from "../components"
import { THEME } from "../theme"
import { NODE_COLORS, NodeChip, WorkspaceShell } from "./WorkspaceShell"

export function Scene2Recover() {
  const frame = useCurrentFrame()
  const recovered = frame >= 30

  return (
    <div style={{ position: "relative", width: 1920, height: 1080 }}>
      <WorkspaceShell
        running={!recovered}
        consoleContent={
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: THEME.fontMono,
                fontSize: 15,
              }}
            >
              <span>
                6:55:56 PM{" "}
                <span
                  style={{
                    marginLeft: 12,
                    color: recovered ? THEME.teal : THEME.danger,
                  }}
                >
                  {recovered ? "recovered" : "step failed"}
                </span>
              </span>
              <span style={{ color: THEME.muted }}>2m 15.3s</span>
            </div>

            <div
              style={{
                padding: "14px 16px",
                borderRadius: 10,
                backgroundColor: "#202024",
                border: `1px solid ${recovered ? THEME.teal : THEME.danger}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: THEME.fontMono,
                fontSize: 15,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <NodeChip color={NODE_COLORS.agent} glyph="▣" size={24} />
                <span>Agent</span>
              </div>
              <span style={{ color: recovered ? THEME.teal : THEME.danger }}>
                {recovered ? "Recovered ✓" : "Timeout waiting for selector"}
              </span>
            </div>
          </div>
        }
      >
        {/* Focused Agent card showing failure -> recovered */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 440,
            padding: 26,
            borderRadius: 16,
            backgroundColor: "#202024",
            border: `2px dashed ${recovered ? THEME.teal : THEME.danger}`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: -16,
              right: 22,
              padding: "5px 14px",
              borderRadius: 9999,
              fontFamily: THEME.fontMono,
              fontSize: 14,
              fontWeight: 600,
              backgroundColor: recovered ? THEME.teal : THEME.danger,
              color: THEME.black,
            }}
          >
            {recovered ? "Recovered ✓" : "Timeout"}
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <NodeChip color={NODE_COLORS.agent} glyph="▣" size={34} />
            <span style={{ fontSize: 22, fontWeight: 600 }}>Agent</span>
          </div>
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 15,
              color: recovered ? THEME.teal : THEME.danger,
            }}
          >
            {recovered
              ? "Retry succeeded · continuing to Send Email"
              : "Configurator delayed · retrying step..."}
          </div>
        </div>

        <StylizedCursor
          x={lerp(720, 880, easeInOutCubic(frame / 45))}
          y={lerp(420, 380, easeInOutCubic(frame / 45))}
          label={recovered ? "Agent: recovered" : "Agent: retrying..."}
          variant={recovered ? "collab" : "agent"}
        />
      </WorkspaceShell>

      <CaptionPill
        number={2}
        text="When a step fails, it notices and recovers."
        progress={frame / 10}
      />
    </div>
  )
}
