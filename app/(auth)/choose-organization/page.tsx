import { TaskChooseOrganization } from "@clerk/nextjs"
import { Suspense } from "react"

export default function ChooseOrganizationPage() {
  return (
    <div className="flex min-h-svh w-full justify-center overflow-x-hidden p-4 sm:p-6">
      <div className="my-auto flex w-full max-w-full justify-center">
        <Suspense>
          <TaskChooseOrganization
            redirectUrlComplete="/"
            appearance={{
              elements: {
                rootBox: "max-w-full",
                cardBox: "max-w-full",
              },
            }}
          />
        </Suspense>
      </div>
    </div>
  )
}
