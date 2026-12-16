import * as React from "react"

export function AuthBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#171717] p-4 sm:p-6">
      {/* Ambient cobalt radial lighting & depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="auth-motion absolute -top-[22%] left-1/2 h-[640px] w-[860px] -translate-x-1/2 rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.015) 45%, transparent 72%)",
            animation: "auth-pulse-soft 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -right-[12%] -bottom-[24%] h-[540px] w-[620px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 50%, transparent 75%)",
          }}
        />
        <div
          className="absolute -bottom-[20%] -left-[10%] h-[460px] w-[520px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.03) 0%, transparent 70%)",
          }}
        />

        {/* Technical grid with radial mask */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.032)_1px,transparent_1px)] bg-[size:48px_48px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 45%, black 25%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 45%, black 25%, transparent 85%)",
          }}
        />

        {/* Fine secondary sub-grid on outer edges */}
        <div
          className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 50%, transparent 25%, black 70%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 50%, transparent 25%, black 70%, transparent 100%)",
          }}
        />

        {/* Abstract browser automation & workflow SVG */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id="auth-line-cobalt"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
              <stop offset="50%" stopColor="rgba(255, 255, 255, 0.14)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
            <linearGradient
              id="auth-line-muted"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.02)" />
              <stop offset="50%" stopColor="rgba(255, 255, 255, 0.08)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
            </linearGradient>
          </defs>

          {/* Connecting workflow curves */}
          <path
            d="M 110 250 C 260 250, 260 360, 410 360"
            stroke="url(#auth-line-cobalt)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <path
            d="M 290 480 C 370 480, 390 610, 490 610"
            stroke="url(#auth-line-muted)"
            strokeWidth="1"
          />
          <path
            d="M 1030 290 C 1140 290, 1140 410, 1270 410"
            stroke="url(#auth-line-cobalt)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <path
            d="M 960 600 C 1070 600, 1080 510, 1190 510"
            stroke="url(#auth-line-muted)"
            strokeWidth="1"
          />

          {/* Left browser window wireframe */}
          <g
            className="auth-motion"
            style={{ animation: "auth-float 12s ease-in-out infinite" }}
          >
            <rect
              x="76"
              y="150"
              width="244"
              height="168"
              rx="10"
              fill="rgba(255, 255, 255, 0.015)"
              stroke="rgba(255, 255, 255, 0.07)"
              strokeWidth="1"
            />
            <line
              x1="76"
              y1="178"
              x2="320"
              y2="178"
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="1"
            />
            {/* Window traffic dots */}
            <circle cx="94" cy="164" r="2.5" fill="rgba(255, 255, 255, 0.14)" />
            <circle cx="104" cy="164" r="2.5" fill="rgba(255, 255, 255, 0.10)" />
            <circle cx="114" cy="164" r="2.5" fill="rgba(255, 255, 255, 0.08)" />
            {/* Address bar */}
            <rect
              x="128"
              y="158"
              width="124"
              height="12"
              rx="4"
              fill="rgba(255, 255, 255, 0.035)"
            />
            {/* Abstract DOM blocks */}
            <rect
              x="94"
              y="196"
              width="96"
              height="10"
              rx="3"
              fill="rgba(255, 255, 255, 0.08)"
            />
            <rect
              x="94"
              y="216"
              width="208"
              height="38"
              rx="6"
              fill="rgba(255, 255, 255, 0.02)"
              stroke="rgba(255, 255, 255, 0.05)"
            />
            <rect
              x="94"
              y="266"
              width="136"
              height="8"
              rx="3"
              fill="rgba(255, 255, 255, 0.04)"
            />
            <rect
              x="94"
              y="282"
              width="92"
              height="8"
              rx="3"
              fill="rgba(255, 255, 255, 0.03)"
            />
          </g>

          {/* Left-lower workflow node */}
          <g>
            <rect
              x="160"
              y="446"
              width="164"
              height="68"
              rx="8"
              fill="rgba(255, 255, 255, 0.015)"
              stroke="rgba(255, 255, 255, 0.07)"
            />
            <circle
              cx="180"
              cy="468"
              r="4"
              fill="rgba(255, 255, 255, 0.22)"
            />
            <rect
              x="194"
              y="464"
              width="82"
              height="8"
              rx="3"
              fill="rgba(255, 255, 255, 0.08)"
            />
            <rect
              x="180"
              y="486"
              width="120"
              height="7"
              rx="3"
              fill="rgba(255, 255, 255, 0.035)"
            />
            {/* Port connector */}
            <circle
              cx="324"
              cy="480"
              r="3.5"
              fill="#1b1b1b"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.25"
            />
          </g>

          {/* Right-upper workflow node */}
          <g
            className="auth-motion"
            style={{ animation: "auth-float 14s ease-in-out 1.5s infinite" }}
          >
            <rect
              x="1104"
              y="204"
              width="176"
              height="72"
              rx="8"
              fill="rgba(255, 255, 255, 0.015)"
              stroke="rgba(255, 255, 255, 0.12)"
            />
            <circle
              cx="1124"
              cy="226"
              r="4"
              fill="rgba(255, 255, 255, 0.28)"
            />
            <rect
              x="1138"
              y="222"
              width="94"
              height="8"
              rx="3"
              fill="rgba(255, 255, 255, 0.09)"
            />
            <rect
              x="1124"
              y="246"
              width="132"
              height="7"
              rx="3"
              fill="rgba(255, 255, 255, 0.04)"
            />
            <circle
              cx="1104"
              cy="240"
              r="3.5"
              fill="#1b1b1b"
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth="1.25"
            />
          </g>

          {/* Right-lower browser window wireframe */}
          <g>
            <rect
              x="1132"
              y="474"
              width="236"
              height="164"
              rx="10"
              fill="rgba(255, 255, 255, 0.015)"
              stroke="rgba(255, 255, 255, 0.07)"
            />
            <line
              x1="1132"
              y1="502"
              x2="1368"
              y2="502"
              stroke="rgba(255, 255, 255, 0.06)"
            />
            <circle cx="1150" cy="488" r="2.5" fill="rgba(255, 255, 255, 0.14)" />
            <circle cx="1160" cy="488" r="2.5" fill="rgba(255, 255, 255, 0.10)" />
            <circle cx="1170" cy="488" r="2.5" fill="rgba(255, 255, 255, 0.08)" />
            <rect
              x="1184"
              y="482"
              width="116"
              height="12"
              rx="4"
              fill="rgba(255, 255, 255, 0.035)"
            />
            <rect
              x="1150"
              y="522"
              width="198"
              height="44"
              rx="6"
              fill="rgba(255, 255, 255, 0.025)"
              stroke="rgba(255, 255, 255, 0.08)"
            />
            <rect
              x="1150"
              y="580"
              width="148"
              height="8"
              rx="3"
              fill="rgba(255, 255, 255, 0.05)"
            />
            <rect
              x="1150"
              y="598"
              width="104"
              height="8"
              rx="3"
              fill="rgba(255, 255, 255, 0.035)"
            />
          </g>

          {/* Subtle intersection nodes */}
          <circle cx="410" cy="360" r="3" fill="rgba(255, 255, 255, 0.2)" />
          <circle cx="490" cy="610" r="2.5" fill="rgba(255, 255, 255, 0.16)" />
          <circle cx="1030" cy="290" r="3" fill="rgba(255, 255, 255, 0.2)" />
          <circle cx="960" cy="600" r="2.5" fill="rgba(255, 255, 255, 0.16)" />
        </svg>

        {/* Soft edge vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.42) 100%)",
          }}
        />
      </div>

      {/* Centered Clerk authentication card */}
      <div className="relative z-10 my-auto flex w-full max-w-full justify-center">
        {children}
      </div>
    </div>
  )
}
