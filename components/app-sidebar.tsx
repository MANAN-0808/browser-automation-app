import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { WorkflowNav } from "@/features/workflows/components/workflow-nav"

export function AppSidebar() {
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center justify-between gap-2 px-1 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <OrganizationSwitcher
              hidePersonal
              appearance={{
                elements: {
                  rootBox: "max-w-full",
                  organizationSwitcherTrigger: "max-w-full",
                },
              }}
            />
          </div>

          <SidebarTrigger />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <WorkflowNav />
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center px-1 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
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
      </SidebarFooter>
    </Sidebar>
  )
}
