"use client"

import { useState } from "react"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { InspectorPanel } from "@/features/workflows/components/inspector-panel"
import {
  LogsPanel,
  type SelectedStep,
} from "@/features/workflows/components/logs-panel"
import { useWorkflowRuns } from "@/features/workflows/components/workflow-runs-provider"

export function ConsolePanel() {
  const [selected, setSelected] = useState<SelectedStep | null>(null)
  const runs = useWorkflowRuns()

  const selectedRun = selected
    ? runs.find((run) => run.id === selected.runId)
    : undefined
  const selectedStep =
    selected && selectedRun
      ? selectedRun.steps.find((step) => step.id === selected.stepId)
      : undefined

  return (
    <div className="flex size-full flex-col bg-background">
      <div className="flex items-center border-b border-border bg-card px-3 py-1.5 text-xs font-semibold">
        Console
      </div>
      <ResizablePanelGroup orientation="horizontal" className="min-h-0 flex-1">
        <ResizablePanel minSize="25%">
          <div className="size-full overflow-y-auto">
            <LogsPanel selected={selected} onSelect={setSelected} />
          </div>
        </ResizablePanel>

        {selectedStep && (
          <>
            <ResizableHandle />
            <ResizablePanel defaultSize="45%" minSize="25%">
              <InspectorPanel step={selectedStep} />
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
    </div>
  )
}
