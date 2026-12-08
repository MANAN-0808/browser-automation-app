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
import type { WorkflowGraph } from "@/lib/db/schema"
import { liveblocks } from "@/lib/liveblocks"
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

export async function runWorkflowAction({
  id,
  graph,
}: {
  id: string
  graph: WorkflowGraph
}) {
  const { orgId } = await auth()

  if (!orgId) {
    throw new Error("No active organization")
  }

  await saveWorkflowGraph({ orgId, id, graph })

  return tasks.trigger<typeof helloWorldTask>("hello-world", {
    workflowId: id,
  })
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
