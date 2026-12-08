"use client"

import { getIncomers, useEdges, useNodes } from "@xyflow/react"
import { useMemo } from "react"

import {
  nodeRegistry,
  type NodeType,
  type StepNodeType,
} from "@/features/workflows/nodes/node-registry"

export type UpstreamConnection = {
  token: string
  label: string
  nodeType: NodeType
  nodeId: string
}

/**
 * Returns every output exposed by any node upstream of `selectedNode`,
 * traversing all incoming edges transitively and updating as edges change.
 */
export function useUpstreamConnections(
  selectedNode: StepNodeType | null | undefined
): UpstreamConnection[] {
  const nodes = useNodes<StepNodeType>()
  const edges = useEdges()

  return useMemo(() => {
    if (!selectedNode) return []

    const visited = new Set<string>([selectedNode.id])
    const queue: StepNodeType[] = [selectedNode]
    const upstream: StepNodeType[] = []

    while (queue.length > 0) {
      const current = queue.shift()!
      for (const parent of getIncomers(current, nodes, edges)) {
        if (visited.has(parent.id)) continue
        visited.add(parent.id)
        upstream.push(parent)
        queue.push(parent)
      }
    }

    return upstream.flatMap((node) => {
      const def = nodeRegistry[node.data.type]
      return def.outputs.map((output) => ({
        token: `{{ ${node.id}.${output.path} }}`,
        label: `${node.data.title} · ${output.label}`,
        nodeType: node.data.type,
        nodeId: node.id,
      }))
    })
  }, [selectedNode, nodes, edges])
}
