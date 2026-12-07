"use client"

import {
  addEdge,
  Background,
  ConnectionLineType,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type NodeTypes,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { useCallback, useEffect, useRef } from "react"
import { saveWorkflowGraphAction } from "@/features/workflows/actions"
import type { WorkflowGraph } from "@/features/workflows/data"
import type { StepNodeType } from "@/features/workflows/nodes/node-registry"
import { StepNode } from "@/features/workflows/nodes/step-node"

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
  initialGraph,
}: {
  workflowId: string
  initialGraph: WorkflowGraph | null
}) {
  const [nodes, , onNodesChange] = useNodesState(
    initialGraph?.nodes ?? defaultNodes
  )
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    initialGraph?.edges ?? defaultEdges
  )
  const isDirty = useRef(false)

  const markDirty = useCallback(() => {
    isDirty.current = true
  }, [])

  const handleNodeDragStop = useCallback(() => {
    isDirty.current = false
    void saveWorkflowGraphAction(workflowId, { nodes, edges })
  }, [workflowId, nodes, edges])

  const onConnect = useCallback(
    (params: Connection) => {
      isDirty.current = true
      setEdges((eds) => addEdge(params, eds))
    },
    [setEdges]
  )

  useEffect(() => {
    if (!isDirty.current) {
      return
    }

    const timeout = setTimeout(() => {
      isDirty.current = false
      void saveWorkflowGraphAction(workflowId, { nodes, edges })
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
        onNodeDragStop={handleNodeDragStop}
        onNodesDelete={markDirty}
        onEdgesDelete={markDirty}
        fitView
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
          } as React.CSSProperties
        }
        maxZoom={1}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}
