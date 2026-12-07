import { auth } from "@clerk/nextjs/server"
import { notFound } from "next/navigation"

import { WorkflowShell } from "@/features/workflows/components/workflow-shell"
import { getWorkflow, type WorkflowGraph } from "@/features/workflows/data"

export default async function WorkflowPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { orgId } = await auth()

  if (!orgId) {
    notFound()
  }

  const workflow = await getWorkflow(orgId, id)

  if (!workflow) {
    notFound()
  }

  return (
    <WorkflowShell
      workflowId={workflow.id}
      initialGraph={workflow.graph as WorkflowGraph | null}
    />
  )
}
