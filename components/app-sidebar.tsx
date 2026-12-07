import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"
import { auth } from "@clerk/nextjs/server"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { createWorkflowAction } from "@/features/workflows/actions"
import { WorkflowNav } from "@/features/workflows/components/workflow-nav"
import { listWorkflows } from "@/features/workflows/data"

export async function AppSidebar() {
  const { orgId } = await auth()
  const workflows = orgId ? await listWorkflows(orgId) : []
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center justify-between gap-2 px-1 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <OrganizationSwitcher
             afterCreateOrganizationUrl="/"
             afterSelectOrganizationUrl="/"
             afterLeaveOrganizationUrl="/"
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
        <WorkflowNav
          workflows={workflows}
          createWorkflowAction={createWorkflowAction}
        />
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
