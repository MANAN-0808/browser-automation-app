import { PricingTable } from "@clerk/nextjs"

export default function PricingPage() {
  return (
    <div className="flex flex-1 flex-col items-center overflow-y-auto p-6">
      <div className="flex w-full max-w-4xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">Plans &amp; Billing</h1>
          <p className="text-sm text-muted-foreground">
            Choose a plan for your organization.
          </p>
        </div>
        <PricingTable for="organization" />
      </div>
    </div>
  )
}
