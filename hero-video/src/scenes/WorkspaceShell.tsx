import type { ReactNode } from "react"
import { THEME } from "../theme"

export const NODE_COLORS = {
  start: "#3b82f6",
  "open-url": "#10b981",
  act: "#8b5cf6",
  extract: "#0ea5e9",
  observe: "#14b8a6",
  agent: "#6366f1",
  "send-email": "#f43f5e",
} as const

export function NodeChip({
  color,
  glyph,
  size = 28,
}: {
  color: string
  glyph: string
  size?: number
}) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 7,
        backgroundColor: color,
        color: "#ffffff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: Math.round(size * 0.52),
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {glyph}
    </span>
  )
}

export function WorkspaceShell({
  children,
  consoleContent,
  rightTab = "Toolbar",
  rightPanelContent,
  running = false,
  activeWorkflow = "rubber-bison",
}: {
  children: ReactNode
  consoleContent: ReactNode
  rightTab?: "Toolbar" | "Editor"
  rightPanelContent?: ReactNode
  running?: boolean
  activeWorkflow?: string
}) {
  return (
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        overflow: "hidden",
        backgroundColor: "#141416",
        color: THEME.ink,
        fontFamily: THEME.fontSans,
        display: "grid",
        gridTemplateColumns: "290px 1fr 330px",
      }}
    >
      {/* Left Sidebar (matches Relay workspace screenshot) */}
      <aside
        style={{
          backgroundColor: "#18181a",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "20px 18px",
        }}
      >
        <div>
          {/* Org switcher */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 7,
                  backgroundColor: "#6366f1",
                  color: "#fff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                R
              </span>
              <span style={{ fontSize: 17, fontWeight: 500 }}>test</span>
              <span style={{ fontSize: 13, color: THEME.subtle }}>⌄</span>
            </div>
            <span
              style={{
                width: 24,
                height: 20,
                borderRadius: 4,
                border: "1.5px solid rgba(255,255,255,0.4)",
                display: "inline-block",
              }}
            />
          </div>

          {/* Workflows list */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 6px 12px 6px",
              color: THEME.muted,
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            <span>Workflows</span>
            <span style={{ fontSize: 22, lineHeight: 1 }}>+</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {["rubber-bison", "glamorous-sheep"].map((name) => {
              const active = name === activeWorkflow
              return (
                <div
                  key={name}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 8,
                    backgroundColor: active
                      ? "rgba(255,255,255,0.09)"
                      : "transparent",
                    fontSize: 16,
                    fontWeight: active ? 600 : 400,
                    color: active ? THEME.ink : THEME.muted,
                  }}
                >
                  {name}
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom-left user avatar */}
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 9999,
            backgroundColor: "#0f766e",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
            fontWeight: 600,
          }}
        >
          M
        </div>
      </aside>

      {/* Center Column: Canvas + Bottom Console */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: "1fr 315px",
          padding: 12,
          gap: 10,
          backgroundColor: "#141416",
          position: "relative",
        }}
      >
        {/* Canvas */}
        <div
          style={{
            position: "relative",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.08)",
            backgroundColor: "#18181a",
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            overflow: "hidden",
          }}
        >
          {/* Top-right Liveblocks presence avatar */}
          <div
            style={{
              position: "absolute",
              top: 16,
              right: 18,
              width: 34,
              height: 34,
              borderRadius: 9999,
              backgroundColor: "#0d9488",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
              fontWeight: 600,
              boxShadow: "0 0 0 2px #18181a",
              zIndex: 10,
            }}
          >
            M
          </div>

          {/* React Flow canvas controls */}
          <div
            style={{
              position: "absolute",
              bottom: 18,
              left: 18,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#222225",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              overflow: "hidden",
              zIndex: 10,
            }}
          >
            {["+", "−", "⛶", "⚿"].map((sym, i) => (
              <div
                key={sym}
                style={{
                  width: 34,
                  height: 34,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  color: THEME.ink,
                  borderTop: i > 0 ? "1px solid rgba(255,255,255,0.08)" : "none",
                }}
              >
                {sym}
              </div>
            ))}
          </div>

          {/* React Flow attribution pill */}
          <div
            style={{
              position: "absolute",
              right: 10,
              bottom: 6,
              fontSize: 12,
              color: THEME.subtle,
              backgroundColor: "rgba(255,255,255,0.06)",
              padding: "2px 8px",
              borderRadius: 4,
            }}
          >
            React Flow
          </div>

          {children}
        </div>

        {/* Bottom Console Panel */}
        <div
          style={{
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.08)",
            backgroundColor: "#18181a",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "12px 20px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              fontSize: 16,
              fontWeight: 600,
              color: THEME.ink,
            }}
          >
            Console
          </div>
          <div style={{ flex: 1, padding: "12px 20px", overflow: "hidden" }}>
            {consoleContent}
          </div>
        </div>
      </div>

      {/* Right Sidebar: Run button + Toolbar / Editor */}
      <aside
        style={{
          backgroundColor: "#18181a",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Run header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span style={{ color: THEME.muted, fontSize: 18 }}>•••</span>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 18px",
              borderRadius: 8,
              border: `1px solid ${
                running ? THEME.teal : "rgba(255,255,255,0.16)"
              }`,
              backgroundColor: running ? "rgba(45,212,191,0.12)" : "#202024",
              color: running ? THEME.teal : THEME.ink,
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            <span>{running ? "●" : "▷"}</span>
            <span>{running ? "Running" : "Run"}</span>
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "14px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {(["Toolbar", "Editor"] as const).map((tab) => {
            const active = tab === rightTab
            return (
              <span
                key={tab}
                style={{
                  padding: "7px 14px",
                  borderRadius: 8,
                  backgroundColor: active
                    ? "rgba(255,255,255,0.08)"
                    : "transparent",
                  fontSize: 15,
                  fontWeight: active ? 600 : 400,
                  color: active ? THEME.ink : THEME.subtle,
                }}
              >
                {tab}
              </span>
            )
          })}
        </div>

        {/* Tab body */}
        <div style={{ padding: "18px 20px", flex: 1 }}>
          {rightPanelContent ?? (
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ fontSize: 17, fontWeight: 600 }}>Toolbar</div>

              <div>
                <div
                  style={{
                    fontSize: 14,
                    color: THEME.muted,
                    marginBottom: 12,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Triggers</span>
                  <span>⌃</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 6px",
                    fontSize: 16,
                    fontWeight: 500,
                  }}
                >
                  <NodeChip color={NODE_COLORS.start} glyph="✦" />
                  <span>Start</span>
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: 14,
                    color: THEME.muted,
                    marginBottom: 12,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Actions</span>
                  <span>⌃</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { name: "Open URL", color: NODE_COLORS["open-url"], g: "⊕" },
                    { name: "Act", color: NODE_COLORS.act, g: "↗" },
                    { name: "Extract", color: NODE_COLORS.extract, g: "▤" },
                    { name: "Observe", color: NODE_COLORS.observe, g: "◎" },
                    { name: "Agent", color: NODE_COLORS.agent, g: "▣" },
                    { name: "Send Email", color: NODE_COLORS["send-email"], g: "✉" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "6px 6px",
                        fontSize: 16,
                        fontWeight: 500,
                      }}
                    >
                      <NodeChip color={item.color} glyph={item.g} />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}
