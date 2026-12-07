import { notFound } from "next/navigation"

export default async function WorkflowPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="flex flex-1 flex-col p-6">
      <p className="text-sm text-muted-foreground"> {id}</p>
    </div>
  )
}
