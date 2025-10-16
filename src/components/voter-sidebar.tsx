'use client'

import Link from 'next/link'
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { useActivePath } from '@/hooks/use-active-path'
import { Home, ListCollapse, Vote, LogOut } from 'lucide-react'
import { Button } from './ui/button'

export function VoterSidebar() {
  const checkActivePath = useActivePath()

  return (
    <>
      <SidebarHeader>
        <h2 className="text-lg font-semibold">AnonVote Voter</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/voter/dashboard">
              <SidebarMenuButton
                isActive={checkActivePath('/voter/dashboard')}
                icon={<Home />}
              >
                Dashboard
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/voter/current-election">
              <SidebarMenuButton
                isActive={checkActivePath('/voter/current-election')}
                icon={<ListCollapse />}
              >
                Current Elections
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/voter/vote">
              <SidebarMenuButton
                isActive={checkActivePath('/voter/vote')}
                icon={<Vote />}
              >
                Cast Your Vote
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Link href="/">
          <Button variant="ghost">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </Link>
      </SidebarFooter>
    </>
  )
}
