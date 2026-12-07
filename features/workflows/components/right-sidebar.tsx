"use client"

import { useRealtimeRun } from "@trigger.dev/react-hooks"
import { PlayIcon } from "lucide-react"
import { useState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { runWorkflowAction } from "@/features/workflows/actions"
import type { helloWorldTask } from "@/trigger/example"

export function RightSidebar({ workflowId }: { workflowId: string }) {
  const [isPending, startTransition] = useTransition()
  const [runHandle, setRunHandle] = useState<{
    id: string
    publicAccessToken: string
  } | null>(null)

  const { run, error } = useRealtimeRun<typeof helloWorldTask>(runHandle?.id, {
    accessToken: runHandle?.publicAccessToken,
    enabled: !!runHandle,
    skipColumns: ["payload"],
  })

  const isRunning = isPending || (!!runHandle && !run?.finishedAt && !error)

  function handleRun() {
    setRunHandle(null)
    startTransition(async () => {
      const handle = await runWorkflowAction(workflowId)
      setRunHandle({
        id: handle.id,
        publicAccessToken: handle.publicAccessToken,
      })
    })
  }

  return (
    <div className="flex size-full flex-col gap-4 p-4">
      <Button onClick={handleRun} disabled={isRunning}>
        {isRunning ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <PlayIcon data-icon="inline-start" />
        )}
        {isRunning ? "Running" : "Run"}
      </Button>

      {error && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
          {error.message}
        </div>
      )}

      {!error && runHandle && !run && (
        <div className="flex items-center gap-2 rounded-md border p-3 text-xs text-muted-foreground">
          <Spinner />
          <span>Connecting to run...</span>
        </div>
      )}

      {run && (
        <div className="flex flex-col gap-1.5 rounded-md border p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Status</span>
            <span className="font-medium">{run.status}</span>
          </div>
          {run.output && (
            <div className="mt-1 border-t pt-2">
              <span className="text-muted-foreground">Output: </span>
              <span>{run.output.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
