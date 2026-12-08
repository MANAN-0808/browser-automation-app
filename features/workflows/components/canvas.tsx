"use client"

import { useLiveblocksFlow, Cursors } from "@liveblocks/react-flow"
import {
  Background,
  ConnectionLineType,
  Controls,
  ReactFlow,
  type Edge,
  type NodeTypes,
  Panel,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import "@liveblocks/react-ui/styles.css"
import "@liveblocks/react-flow/styles.css"
import { useTheme } from "next-themes"
import { useCallback, useEffect, useRef } from "react"
import { AvatarStack } from "@liveblocks/react-ui";
import { saveWorkflowGraphAction } from "@/features/workflows/actions"
import type { StepNodeType } from "@/features/workflows/nodes/node-registry"
import { StepNode } from "@/features/workflows/nodes/step-node"
import type { WorkflowGraph } from "@/lib/db/schema"


const nodeTypes: NodeTypes = { step: StepNode }

const defaultNodes: StepNodeType[] = [
  {
    id: "start",
    type: "step",
    position: { x: 0, y: 0 },
    data: { type: "start", kind: "trigger", title: "Start", values: {} },
  },
]

const defaultEdges: Edge[] = []

export function Canvas({
  workflowId,
  initialGraph = null,
}: {
  workflowId: string
  initialGraph?: WorkflowGraph | null
}) {
  const { resolvedTheme } = useTheme()
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDelete,
  } = useLiveblocksFlow({
    suspense: true,
    nodes: {
      initial: initialGraph?.nodes ?? defaultNodes,
    },
    edges: {
      initial: initialGraph?.edges ?? defaultEdges,
    },
  })
  const isDirty = useRef(false)

  const markDirty = useCallback(() => {
    isDirty.current = true
  }, [])

  const handleNodeDragStop = useCallback(() => {
    isDirty.current = false
    void saveWorkflowGraphAction(workflowId, {
      nodes: nodes as StepNodeType[],
      edges,
    })
  }, [workflowId, nodes, edges])

  useEffect(() => {
    if (!isDirty.current) {
      return
    }

    const timeout = setTimeout(() => {
      isDirty.current = false
      void saveWorkflowGraphAction(workflowId, {
        nodes: nodes as StepNodeType[],
        edges,
      })
    }, 300)

    return () => clearTimeout(timeout)
  }, [workflowId, nodes, edges])

  return (
    <div className="size-full">
      <ReactFlow
        nodeTypes={nodeTypes}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDelete={onDelete}
        onNodeDragStop={handleNodeDragStop}
        onNodesDelete={markDirty}
        onEdgesDelete={markDirty}
        fitView
        colorMode={resolvedTheme === "dark" ? "dark" : "light"}
        connectionLineType={ConnectionLineType.SmoothStep}
        connectionLineStyle={{ stroke: "var(--border)" }}
        defaultEdgeOptions={{
          type: "smoothstep",
          style: { stroke: "var(--border)" },
        }}
        style={
          {
            "--xy-background-color": "var(--background)",
            "--xy-edge-stroke-width": 2,
            "--xy-connectionline-stroke-width": 2,
            "--xy-controls-button-background-color": "var(--card)",
            "--xy-controls-button-background-color-hover": "var(--accent)",
            "--xy-controls-button-color": "var(--foreground)",
            "--xy-controls-button-border-color": "var(--border)",
          } as React.CSSProperties
        }
        maxZoom={1}
      >
        <Background />
        <Controls />
        <Cursors />
        <Panel position="top-right">
          <AvatarStack />
        </Panel>
      </ReactFlow>
    </div>
  )
}
