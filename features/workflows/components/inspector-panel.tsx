"use client"

import { Video } from "lucide-react"
import prettyMs from "pretty-ms"

import { NodeIcon } from "@/features/workflows/components/node-icon"
import { SessionReplay } from "@/features/workflows/components/session-replay"
import type { RunStep } from "@/features/workflows/tasks/run-workflow"

export function InspectorPanel({
  step,
  sessionId,
}: {
  step?: RunStep
  sessionId?: string
}) {
  if (sessionId) {
    return (
      <div className="flex size-full flex-col">
        <div className="flex items-center gap-2 border-b border-border px-3 py-1.5 text-xs">
          <span className="flex size-4 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground">
            <Video className="size-2.5" />
          </span>
          <span className="truncate font-medium">Replay</span>
        </div>
        <div className="min-h-0 flex-1">
          <SessionReplay sessionId={sessionId} />
        </div>
      </div>
    )
  }

  if (!step) return null

  return (
    <div className="flex size-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-1.5 text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <NodeIcon
            type={step.type}
            className="size-4 rounded [&_svg]:size-2.5"
          />
          <span className="truncate font-medium">{step.title}</span>
        </div>
        {step.durationMs !== undefined && (
          <span className="shrink-0 text-muted-foreground">
            {prettyMs(step.durationMs)}
          </span>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 text-xs">
        {step.error ? (
          <pre className="whitespace-pre-wrap text-destructive">
            {step.error}
          </pre>
        ) : step.output !== undefined ? (
          <pre className="whitespace-pre-wrap font-mono text-foreground">
            {JSON.stringify(step.output, null, 2)}
          </pre>
        ) : (
          <p className="text-muted-foreground">No output</p>
        )}
      </div>
    </div>
  )
}
