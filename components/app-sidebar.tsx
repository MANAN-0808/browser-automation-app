
"use client"

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"
import { Plus, Workflow } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const DUMMY_WORKFLOWS = [
  { id: "1", name: "dominant-wasp", isActive: true },
  { id: "2", name: "honest-reindeer", isActive: false },
  { id: "3", name: "expected-llama", isActive: false },
  { id: "4", name: "essential-ocelot", isActive: false },
  { id: "5", name: "creepy-echidna", isActive: false },
  { id: "6", name: "eastern-silkworm", isActive: false },
  { id: "7", name: "cultural-lion", isActive: false },
  { id: "8", name: "proud-weasel", isActive: false },
  { id: "9", name: "regional-bonobo", isActive: false },
]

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
        <SidebarGroup>
          <SidebarGroupLabel>Workflows</SidebarGroupLabel>

          <SidebarGroupAction
            title="New workflow"
            aria-label="New workflow"
          >
            <Plus />
          </SidebarGroupAction>

          <SidebarGroupContent>
            <SidebarMenu className="gap-y-0.5">
              {DUMMY_WORKFLOWS.map((workflow) => (
                <SidebarMenuItem key={workflow.id}>
                  <SidebarMenuButton
                    isActive={workflow.isActive}
                    tooltip={workflow.name}
                  >
                    <Workflow />
                    <span>{workflow.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
