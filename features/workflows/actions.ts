"use server"

import { auth } from "@clerk/nextjs/server"
import {runs,tasks } from "@trigger.dev/sdk"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import {
  createWorkflow,
  deleteWorkflow,
  saveWorkflowGraph,
} from "@/features/workflows/data"
import { validateGraph } from "@/features/workflows/lib/validate-graph"
import type { WorkflowGraph } from "@/lib/db/schema"
import { liveblocks } from "@/lib/liveblocks"
import type {runWorkflowTask} from "@/features/workflows/tasks/run-workflow";

export async function createWorkflowAction(name: string) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  const workflow = await createWorkflow(orgId, name)

  revalidatePath("/", "layout")
  redirect(`/workflows/${workflow.id}`)
}

export async function runWorkflowAction({
  id,
  graph,
}: {
  id: string
  graph: WorkflowGraph
}) {
  const { orgId, has } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  const hasAgentNode = graph.nodes.some((node) => node.data.type === "agent")
  if (hasAgentNode && !has({ plan: "pro" })) {
    throw new Error("Upgrade to Pro to run workflows with an Agent node.")
  }

  const problems = validateGraph(graph)
  if (problems.length > 0) {
    throw new Error(problems.join(" "))
  }

  await saveWorkflowGraph({ orgId, id, graph })

  return tasks.trigger<typeof runWorkflowTask>("run-workflow", {
    workflowId: id,orgId
  },{tags:[`workflow:${id}`]})
}

export async function cancelWorkflowRunAction(runId:string){
  const {orgId} = await auth()
  if(!orgId) throw new Error("No active organization")
    await runs.cancel(runId)
}

export async function saveWorkflowGraphAction(
  workflowId: string,
  graph: WorkflowGraph
) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  await saveWorkflowGraph({ orgId, id: workflowId, graph })
  revalidatePath(`/workflows/${workflowId}`)
}

export async function deleteWorkflowAction(id: string) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  await deleteWorkflow(orgId, id)
  await liveblocks.deleteRoom(id).catch(() => {})

  revalidatePath("/", "layout")
  redirect("/")
}
