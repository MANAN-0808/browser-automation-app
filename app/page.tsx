import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col items-start justify-start gap-4 p-6">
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
      <OrganizationSwitcher hidePersonal />
    </div>
  )
}
