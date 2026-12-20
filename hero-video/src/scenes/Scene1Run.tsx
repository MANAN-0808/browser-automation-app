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

const CONSOLE_ROWS = [
  { name: "Start", color: NODE_COLORS.start, glyph: "✦", time: "0ms", at: 20 },
  {
    name: "Open URL",
    color: NODE_COLORS["open-url"],
    glyph: "⊕",
    time: "11.3s",
    at: 52,
  },
  {
    name: "Agent",
    color: NODE_COLORS.agent,
    glyph: "▣",
    time: "2m 15.3s",
    at: 92,
  },
  {
    name: "Send Email",
    color: NODE_COLORS["send-email"],
    glyph: "✉",
    time: "588ms",
    at: 130,
  },
]

export function Scene1Run() {
  const frame = useCurrentFrame()

  const pStart = easeOutCubic((frame - 4) / 14)
  const pOpen = easeOutCubic((frame - 22) / 14)
  const pAgent = easeOutCubic((frame - 56) / 14)
  const pEmail = easeOutCubic((frame - 96) / 14)
  const done = frame >= 145

  const agentX =
    frame < 55
      ? lerp(620, 740, easeInOutCubic(frame / 55))
      : frame < 110
        ? lerp(740, 780, easeInOutCubic((frame - 55) / 55))
        : lerp(780, 1180, easeInOutCubic((frame - 110) / 55))

  const agentY =
    frame < 55
      ? lerp(190, 290, easeInOutCubic(frame / 55))
      : frame < 110
        ? lerp(290, 500, easeInOutCubic((frame - 55) / 55))
        : lerp(500, 340, easeInOutCubic((frame - 110) / 55))

  const agentLabel =
    frame < 40
      ? "Agent: opening BMW url..."
      : frame < 95
        ? "Agent: configuring model..."
        : frame < 138
          ? "Agent: sending email..."
          : "Agent: completed"

  const alexOpacity = easeOutCubic((frame - 48) / 18)
  const alexX = lerp(1160, 960, easeInOutCubic((frame - 48) / 90))
  const alexY = lerp(560, 440, easeInOutCubic((frame - 48) / 90))

  return (
    <div style={{ position: "relative", width: 1920, height: 1080 }}>
      <WorkspaceShell
        running={!done}
        rightTab="Toolbar"
        consoleContent={
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: THEME.fontMono,
                fontSize: 15,
                color: THEME.muted,
                marginBottom: 4,
              }}
            >
              <span>
                6:55:56 PM{" "}
                <span
                  style={{
                    marginLeft: 12,
                    color: done ? THEME.teal : THEME.ink,
                  }}
                >
                  {done ? "completed" : "running..."}
                </span>
              </span>
              <span>{done ? "2m 31.8s" : "running"}</span>
            </div>

            {CONSOLE_ROWS.map((row) => {
              const rp = easeOutCubic((frame - row.at) / 12)
              return (
                <div
                  key={row.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: rp,
                    transform: `translate3d(0, ${(1 - rp) * 10}px, 0)`,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <NodeChip color={row.color} glyph={row.glyph} size={24} />
                    <span style={{ fontSize: 16, fontWeight: 500 }}>
                      {row.name}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: THEME.fontMono,
                      fontSize: 15,
                      color: THEME.muted,
                    }}
                  >
                    {row.time}
                  </span>
                </div>
              )
            })}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: easeOutCubic((frame - 144) / 12),
                color: THEME.muted,
                fontSize: 16,
              }}
            >
              <span
                style={{
                  width: 24,
                  textAlign: "center",
                  fontSize: 15,
                }}
              >
                ▶
              </span>
              <span>Replay</span>
            </div>
          </div>
        }
      >
        {/* Orthogonal connector edges matching screenshot */}
        <svg
          width="1276"
          height="740"
          viewBox="0 0 1276 740"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {/* Start -> Open URL */}
          <path
            d="M 548 168 L 576 168 L 576 238 L 284 238 L 284 294 L 308 294"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            opacity={pOpen}
          />
          {/* Open URL -> Agent */}
          <path
            d="M 656 294 L 688 294 L 688 418 L 274 418 L 274 522 L 308 522"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            opacity={pAgent}
          />
          {/* Agent -> Send Email */}
          <path
            d="M 656 522 L 732 522 L 732 342 L 792 342"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            opacity={pEmail}
          />
        </svg>

        {/* Node 1: Start */}
        <div
          style={{
            position: "absolute",
            left: 308,
            top: 130,
            width: 240,
            padding: "18px 20px",
            borderRadius: 12,
            backgroundColor: "#202024",
            border: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: pStart,
          }}
        >
          <NodeChip color={NODE_COLORS.start} glyph="✦" size={32} />
          <span style={{ fontSize: 18, fontWeight: 600 }}>Start</span>
        </div>

        {/* Node 2: Open URL */}
        <div
          style={{
            position: "absolute",
            left: 308,
            top: 246,
            width: 348,
            borderRadius: 12,
            backgroundColor: "#202024",
            border: `1.5px solid ${
              frame >= 30 && frame < 68
                ? THEME.ink
                : "rgba(255,255,255,0.12)"
            }`,
            overflow: "hidden",
            opacity: pOpen,
          }}
        >
          <div
            style={{
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <NodeChip color={NODE_COLORS["open-url"]} glyph="⊕" size={30} />
            <span style={{ fontSize: 18, fontWeight: 600 }}>Open URL</span>
          </div>
          <div
            style={{
              padding: "12px 18px",
              fontSize: 14,
              display: "flex",
              gap: 14,
            }}
          >
            <span style={{ color: THEME.subtle }}>URL</span>
            <span
              style={{
                fontFamily: THEME.fontMono,
                color: THEME.ink,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              https://www.bmw.in/en/configurator...
            </span>
          </div>
        </div>

        {/* Node 3: Agent */}
        <div
          style={{
            position: "absolute",
            left: 308,
            top: 470,
            width: 348,
            borderRadius: 12,
            backgroundColor: "#202024",
            border: `1.5px solid ${
              frame >= 68 && frame < 120
                ? THEME.ink
                : "rgba(255,255,255,0.12)"
            }`,
            overflow: "hidden",
            opacity: pAgent,
          }}
        >
          <div
            style={{
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <NodeChip color={NODE_COLORS.agent} glyph="▣" size={30} />
            <span style={{ fontSize: 18, fontWeight: 600 }}>Agent</span>
          </div>
          <div
            style={{
              padding: "12px 18px",
              fontSize: 14,
              display: "flex",
              gap: 14,
            }}
          >
            <span style={{ color: THEME.subtle }}>Instruction</span>
            <span
              style={{
                color: THEME.ink,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Open the BMW configurator, select a...
            </span>
          </div>
        </div>

        {/* Node 4: Send Email (safe placeholder email) */}
        <div
          style={{
            position: "absolute",
            left: 792,
            top: 266,
            width: 368,
            borderRadius: 12,
            backgroundColor: "#202024",
            border: `1.5px solid ${
              frame >= 120 ? THEME.teal : "rgba(255,255,255,0.12)"
            }`,
            overflow: "hidden",
            opacity: pEmail,
          }}
        >
          <div
            style={{
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <NodeChip color={NODE_COLORS["send-email"]} glyph="✉" size={30} />
            <span style={{ fontSize: 18, fontWeight: 600 }}>Send Email</span>
          </div>
          <div
            style={{
              padding: "12px 18px",
              fontSize: 14,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: THEME.subtle }}>To</span>
              <span style={{ fontFamily: THEME.fontMono }}>ops@company.com</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: THEME.subtle }}>Subject</span>
              <span>BMW Configuration</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: THEME.subtle }}>Body</span>
              <span style={{ fontFamily: THEME.fontMono, color: THEME.muted }}>
                {"{{ agent.message }}"}
              </span>
            </div>
          </div>
        </div>

        <StylizedCursor
          x={agentX}
          y={agentY}
          label={agentLabel}
          variant={done ? "collab" : "agent"}
        />
        <StylizedCursor
          x={alexX}
          y={alexY}
          label="Alex"
          variant="collab"
          opacity={alexOpacity}
        />
      </WorkspaceShell>

      <CaptionPill
        number={1}
        text="Build visually. Relay runs every step in a real browser."
        progress={frame / 14}
      />
    </div>
  )
}
