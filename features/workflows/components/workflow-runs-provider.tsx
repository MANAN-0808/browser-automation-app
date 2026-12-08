"use client"

import { useRealtimeRunsWithTag } from "@trigger.dev/react-hooks"
import { createContext, useContext, useMemo } from "react"

import type {
  RunStep,
  runWorkflowTask,
} from "@/features/workflows/tasks/run-workflow"

export type LatestRunSteps = {
  steps: RunStep[]
  isLive: boolean
}

const WorkflowRunsContext = createContext<LatestRunSteps>({
  steps: [],
  isLive: false,
})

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

  const value = useMemo<LatestRunSteps>(() => {
    if (runs.length === 0) return { steps: [], isLive: false }

    const latest = runs.reduce((best, run) =>
      new Date(run.createdAt).getTime() > new Date(best.createdAt).getTime()
        ? run
        : best
    )

    const outputSteps = latest.output?.steps
    const metadataSteps = Array.isArray(latest.metadata?.steps)
      ? (latest.metadata.steps as RunStep[])
      : undefined

    return {
      steps: outputSteps ?? metadataSteps ?? [],
      isLive: latest.isQueued || latest.isExecuting,
    }
  }, [runs])

  return (
    <WorkflowRunsContext.Provider value={value}>
      {children}
    </WorkflowRunsContext.Provider>
  )
}

export function useLatestRunSteps(): LatestRunSteps {
  return useContext(WorkflowRunsContext)
}
