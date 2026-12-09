"use client"

import { useRealtimeRunsWithTag } from "@trigger.dev/react-hooks"
import { createContext, useContext, useMemo } from "react"

import type {
  RunStep,
  runWorkflowTask,
} from "@/features/workflows/tasks/run-workflow"

export type WorkflowRun = {
  id: string
  status: string
  isLive: boolean
  createdAt: Date
  durationMs: number
  steps: RunStep[]
  sessionId?: string
  error?: string
}

export type LatestRunSteps = {
  steps: RunStep[]
  isLive: boolean
}

const WorkflowRunsContext = createContext<WorkflowRun[]>([])

export function WorkflowRunsProvider({
  workflowId,
  publicAccessToken,
  children,
}: {
  workflowId: string
  publicAccessToken: string
  children: React.ReactNode
}) {
  const { runs } = useRealtimeRunsWithTag<typeof runWorkflowTask>(
    `workflow:${workflowId}`,
    {
      accessToken: publicAccessToken,
      enabled: Boolean(publicAccessToken),
      skipColumns: ["payload"],
    }
  )

  const value = useMemo<WorkflowRun[]>(() => {
    return [...runs]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .map((run) => {
        const outputSteps = run.output?.steps
        const metadataSteps = Array.isArray(run.metadata?.steps)
          ? (run.metadata.steps as RunStep[])
          : undefined

        return {
          id: run.id,
          status: run.status,
          isLive: run.isQueued || run.isExecuting,
          createdAt: new Date(run.createdAt),
          durationMs: run.durationMs,
          steps: outputSteps ?? metadataSteps ?? [],
          sessionId: run.output?.sessionId,
          error: run.error?.message,
        }
      })
  }, [runs])

  return (
    <WorkflowRunsContext.Provider value={value}>
      {children}
    </WorkflowRunsContext.Provider>
  )
}

export function useWorkflowRuns(): WorkflowRun[] {
  return useContext(WorkflowRunsContext)
}

export function useLatestRunSteps(): LatestRunSteps {
  const runs = useWorkflowRuns()
  return useMemo(() => {
    const latest = runs[0]
    if (!latest) return { steps: [], isLive: false }
    return { steps: latest.steps, isLive: latest.isLive }
  }, [runs])
}
