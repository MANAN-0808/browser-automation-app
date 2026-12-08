import { logger, metadata, task } from "@trigger.dev/sdk"
import toposort from "toposort"
import { browserbase, Stagehand } from "@browserbasehq/stagehand"
import { nodeExecutors } from "../nodes/node-executors"
import { interpolate } from "@/features/workflows/lib/interpolate"
import { getWorkflow } from "@/features/workflows/data"
import type { WorkflowGraph } from "@/lib/db/schema"

export type RunStep = {
  id: string
  status: "pending" | "running" | "done" | "failed"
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

    let steps: RunStep[] = order.map((id) => ({ id, status: "pending" }))
    metadata.set("steps", steps)

    const setStepStatus = (id: string, status: RunStep["status"]) => {
      steps = steps.map((step) => (step.id === id ? { ...step, status } : step))
      metadata.set("steps", steps)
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

        setStepStatus(id, "running")
        await metadata.flush()

        try {
          const executor = nodeExecutors[node.data.type]
          if (executor) {
            const values = Object.fromEntries(
              Object.entries(node.data.values).map(([key, value]) => [
                key,
                interpolate(value, outputs),
              ])
            )
            outputs[id] = await executor({ values, getStagehand })
          }
          setStepStatus(id, "done")
        } catch (error) {
          setStepStatus(id, "failed")
          await metadata.flush()
          throw error
        }
      }
      return { steps }
    } finally {
      await stagehand?.close()
      await browser?.close()
    }
  },
})