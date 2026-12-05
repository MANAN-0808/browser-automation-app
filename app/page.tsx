import { UserButton } from "@clerk/nextjs"

export default function Page() {
  return (
    <div className="flex min-h-svh items-start justify-start p-6">
      <UserButton
        userProfileProps={{
          appearance: {
            elements: {
              rootBox: "max-w-full",
              cardBox: "max-w-[95vw] max-h-[90svh]",
            },
          },
        }}
      />
    </div>
  )
}
