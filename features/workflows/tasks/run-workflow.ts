import { logger, metadata, task } from "@trigger.dev/sdk"
import toposort from "toposort"
import { browserbase, Stagehand } from "@browserbasehq/stagehand"
import { nodeExecutors } from "../nodes/node-executors"
import type { NodeType } from "../nodes/node-registry"
import { interpolate } from "@/features/workflows/lib/interpolate"
import { getWorkflow } from "@/features/workflows/data"
import type { WorkflowGraph } from "@/lib/db/schema"

export type RunStep = {
  id: string
  type: NodeType
  title: string
  status: "pending" | "running" | "done" | "failed"
  durationMs?: number
  output?: unknown
  error?: string
}

export const runWorkflowTask = task({
  id: "run-workflow",
  run: async ({ workflowId, orgId }: { workflowId: string; orgId: string }) => {
    const workflow = await getWorkflow(orgId, workflowId)
    if (!workflow?.graph) throw new Error(`Workflow ${workflowId} has no graph`)

    const { nodes, edges } = workflow.graph as WorkflowGraph
    const byId = new Map(nodes.map((n) => [n.id, n]))

    const connected = new Set(edges.flatMap((e) => [e.source, e.target]))
    const order = toposort
      .array(
        nodes.map((n) => n.id),
        edges.map((e) => [e.source, e.target])
      )
      .filter((id) => connected.has(id))

    logger.log(`Running workflow ${workflow.name}`, { steps: order.length })

    let steps: RunStep[] = order.map((id) => {
      const node = byId.get(id)!
      return {
        id,
        type: node.data.type,
        title: node.data.title,
        status: "pending",
      }
    })
    metadata.set("steps", steps as unknown as Parameters<typeof metadata.set>[1])

    const updateStep = (id: string, patch: Partial<RunStep>) => {
      steps = steps.map((step) =>
        step.id === id ? { ...step, ...patch } : step
      )
      metadata.set("steps", steps as unknown as Parameters<typeof metadata.set>[1])
    }

    let browser: Awaited<ReturnType<typeof browserbase.launch>> | undefined
    let stagehand: Stagehand | undefined

     const getStagehand = async (): Promise<Stagehand> => {
      if (stagehand) return stagehand

      browser = await browserbase.launch({
        apiKey: process.env.BROWSERBASE_API_KEY!,
      })

      const googleApiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY

      stagehand = await Stagehand.create({
        browser,
        ...(googleApiKey
          ? {
              model: {
                modelName: "google/gemini-2.5-flash",
                apiKey: googleApiKey,
              },
            }
          : {}),
        logging: { level: "info", format: "pretty" },
      })

      return stagehand
    }

    try {
      const outputs: Record<string, unknown> = {}

      for (const id of order) {
        const node = byId.get(id)!
        logger.log(`Running step: ${node.data.title}`)

        updateStep(id, { status: "running" })
        await metadata.flush()

        const startedAt = Date.now()
        try {
          const executor = nodeExecutors[node.data.type]
          let output: unknown
          if (executor) {
            const values = Object.fromEntries(
              Object.entries(node.data.values).map(([key, value]) => [
                key,
                interpolate(value, outputs),
              ])
            )
            output = await executor({ values, getStagehand })
            outputs[id] = output
          }
          updateStep(id, {
            status: "done",
            durationMs: Date.now() - startedAt,
            ...(output !== undefined ? { output } : {}),
          })
        } catch (error) {
          updateStep(id, {
            status: "failed",
            durationMs: Date.now() - startedAt,
            error: error instanceof Error ? error.message : String(error),
          })
          await metadata.flush()
          throw error
        }
      }
      return { steps, sessionId: browser?.sessionId }
    } finally {
      try {
        await stagehand?.close()
      } finally {
        await browser?.close()
      }
    }
  },
})