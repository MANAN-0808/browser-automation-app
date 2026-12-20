import { useCurrentFrame } from "remotion"
import {
  CaptionPill,
  StylizedCursor,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from "../components"
import { THEME } from "../theme"
import { NODE_COLORS, NodeChip, WorkspaceShell } from "./WorkspaceShell"

const ADDED_TEXT = " and export the full price breakdown."

export function Scene3Edit() {
  const frame = useCurrentFrame()
  const chars = Math.floor(
    Math.min(ADDED_TEXT.length, Math.max(0, (frame - 22) * 0.9))
  )
  const saved = frame >= 76

  return (
    <div style={{ position: "relative", width: 1920, height: 1080 }}>
      <WorkspaceShell
        rightTab="Editor"
        rightPanelContent={
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <NodeChip color={NODE_COLORS.agent} glyph="▣" size={26} />
              <span style={{ fontSize: 17, fontWeight: 600 }}>Agent</span>
            </div>

            <div>
              <div
                style={{
                  fontSize: 14,
                  color: THEME.muted,
                  marginBottom: 8,
                }}
              >
                Instruction
              </div>
              <div
                style={{
                  padding: 14,
                  borderRadius: 10,
                  backgroundColor: "#141416",
                  border: `1.5px solid ${
                    saved ? THEME.teal : "rgba(255,255,255,0.22)"
                  }`,
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: THEME.ink,
                }}
              >
                Open the BMW configurator, select a model
                <span style={{ color: THEME.teal }}>
                  {ADDED_TEXT.slice(0, chars)}
                </span>
              </div>
            </div>

            <div
              style={{
                padding: 12,
                borderRadius: 8,
                backgroundColor: "#141416",
                border: "1px solid rgba(255,255,255,0.08)",
                fontFamily: THEME.fontMono,
                fontSize: 13,
                color: saved ? THEME.teal : THEME.muted,
              }}
            >
              {saved ? "Synced live via Liveblocks ✓" : "Editing node..."}
            </div>
          </div>
        }
        consoleContent={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: THEME.fontMono,
              fontSize: 15,
              color: THEME.muted,
            }}
          >
            <span>Upstream output reference</span>
            <span style={{ color: THEME.teal }}>{"{{ agent.message }}"}</span>
          </div>
        }
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 520,
            borderRadius: 14,
            backgroundColor: "#202024",
            border: `1.5px solid ${saved ? THEME.teal : THEME.ink}`,
            overflow: "hidden",
            opacity: easeOutCubic(frame / 14),
          }}
        >
          <div
            style={{
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <NodeChip color={NODE_COLORS.agent} glyph="▣" size={32} />
            <span style={{ fontSize: 20, fontWeight: 600 }}>Agent</span>
          </div>
          <div style={{ padding: "18px 20px", fontSize: 17, lineHeight: 1.5 }}>
            Open the BMW configurator, select a model
            <span style={{ color: THEME.teal }}>
              {ADDED_TEXT.slice(0, chars)}
            </span>
          </div>
        </div>

        <StylizedCursor
          x={lerp(660, 1460, easeInOutCubic(frame / 72))}
          y={lerp(420, 320, easeInOutCubic(frame / 72))}
          label={saved ? "Saved live" : "Editing instruction"}
          variant="collab"
        />
      </WorkspaceShell>

      <CaptionPill
        number={3}
        text="Edit instructions in the Editor tab. Syncs live."
        progress={frame / 12}
      />
    </div>
  )
}
