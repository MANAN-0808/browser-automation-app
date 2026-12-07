"use server"

import { auth } from "@clerk/nextjs/server"
import { tasks } from "@trigger.dev/sdk"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import {
  createWorkflow,
  updateWorkflowGraph,
  type WorkflowGraph,
} from "@/features/workflows/data"
import type { helloWorldTask } from "@/trigger/example"

export async function createWorkflowAction(name: string) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  const workflow = await createWorkflow(orgId, name)

  revalidatePath("/", "layout")
  redirect(`/workflows/${workflow.id}`)
}

export async function runWorkflowAction(workflowId: string) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  return tasks.trigger<typeof helloWorldTask>("hello-world", {
    workflowId,
  })
}

export async function saveWorkflowGraphAction(
  workflowId: string,
  graph: WorkflowGraph
) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  const workflow = await updateWorkflowGraph(orgId, workflowId, graph)
  revalidatePath(`/workflows/${workflowId}`)
  return workflow
}
