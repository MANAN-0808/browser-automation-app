"use client"

import { Lock, Video } from "lucide-react"
import prettyMs from "pretty-ms"

import { Spinner } from "@/components/ui/spinner"
import { NodeIcon } from "@/features/workflows/components/node-icon"
import { useWorkflowRuns } from "@/features/workflows/components/workflow-runs-provider"
import { useProPlan } from "@/features/workflows/hooks/use-pro-plan"
import { cn } from "@/lib/utils"

export type ConsoleSelection =
  | { kind: "step"; runId: string; stepId: string }
  | { kind: "replay"; runId: string }

export function LogsPanel({
  selected,
  onSelect,
}: {
  selected: ConsoleSelection | null
  onSelect: (selection: ConsoleSelection | null) => void
}) {
  const runs = useWorkflowRuns()
  const { isPro, upgrade } = useProPlan()

  if (runs.length === 0) {
    return (
      <div className="flex size-full items-center justify-center p-4 text-xs text-muted-foreground">
        No runs yet
      </div>
    )
  }

  return (
    <div className="flex flex-col divide-y divide-border overflow-y-auto">
      {runs.map((run) => {
        const isReplaySelected =
          selected?.kind === "replay" && selected.runId === run.id

        return (
          <div key={run.id} className="flex flex-col py-1.5">
            <div className="flex items-center justify-between gap-2 px-3 py-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                {run.isLive && <Spinner className="size-3" />}
                <span className="font-medium text-foreground">
                  {run.createdAt.toLocaleTimeString()}
                </span>
                <span className="lowercase">{run.status}</span>
              </div>
              {run.durationMs > 0 && <span>{prettyMs(run.durationMs)}</span>}
            </div>

            {run.error && run.steps.length === 0 && (
              <p className="px-3 py-1 text-xs text-destructive">{run.error}</p>
            )}

            <div className="flex flex-col">
              {run.steps.map((step) => {
                const isRunning = run.isLive && step.status === "running"
                const isFailed = step.status === "failed"
                const isInactive =
                  step.status === "pending" ||
                  (!run.isLive && step.status === "running")
                const isSelected =
                  selected?.kind === "step" &&
                  selected.runId === run.id &&
                  selected.stepId === step.id

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() =>
                      onSelect(
                        isSelected
                          ? null
                          : { kind: "step", runId: run.id, stepId: step.id }
                      )
                    }
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 text-left text-xs transition-colors hover:bg-accent/50",
                      isFailed && "text-destructive",
                      isInactive && "opacity-50",
                      isSelected && "bg-accent text-accent-foreground"
                    )}
                  >
                    <NodeIcon
                      type={step.type}
                      running={isRunning}
                      className="size-5 rounded [&_svg]:size-3"
                    />
                    <span className="truncate font-medium">{step.title}</span>
                    {step.durationMs !== undefined && (
                      <span className="ml-auto shrink-0 text-muted-foreground">
                        {prettyMs(step.durationMs)}
                      </span>
                    )}
                  </button>
                )
              })}

              {!run.isLive && run.sessionId && (
                <button
                  type="button"
                  onClick={() =>
                    !isPro
                      ? upgrade()
                      : onSelect(
                          isReplaySelected
                            ? null
                            : { kind: "replay", runId: run.id }
                        )
                  }
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 text-left text-xs transition-colors hover:bg-accent/50",
                    !isPro && "text-muted-foreground",
                    isReplaySelected && isPro && "bg-accent text-accent-foreground"
                  )}
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground">
                    <Video className="size-3" />
                  </span>
                  <span className="truncate font-medium">Replay</span>
                  {!isPro && (
                    <span className="ml-auto flex items-center gap-1 text-muted-foreground">
                      <Lock className="size-3" />
                      <span>Upgrade</span>
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
