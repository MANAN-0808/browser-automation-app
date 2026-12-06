"use client"

import { Plus, Workflow } from "lucide-react"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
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

export function WorkflowNav() {
  const { state } = useSidebar()

  if (state === "collapsed") {
    return (
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Popover>
                <PopoverTrigger asChild>
                  <SidebarMenuButton tooltip="Workflows" aria-label="Workflows">
                    <Workflow />
                  </SidebarMenuButton>
                </PopoverTrigger>
                <PopoverContent side="right" align="start">
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Plus />
                        <span>New workflow</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarSeparator className="mt-1 mb-2" />
                    {DUMMY_WORKFLOWS.map((workflow) => (
                      <SidebarMenuItem key={workflow.id}>
                        <SidebarMenuButton isActive={workflow.isActive}>
                          <span>{workflow.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </PopoverContent>
              </Popover>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    )
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Workflows</SidebarGroupLabel>

      <SidebarGroupAction title="New workflow" aria-label="New workflow">
        <Plus />
      </SidebarGroupAction>

      <SidebarGroupContent className="mt-2">
        <SidebarMenu className="gap-y-0.5">
          {DUMMY_WORKFLOWS.map((workflow) => (
            <SidebarMenuItem key={workflow.id}>
              <SidebarMenuButton isActive={workflow.isActive}>
                <span>{workflow.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
