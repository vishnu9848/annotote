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
import { Home, Users, Settings, Vote, FileText, BarChart2, LogOut } from 'lucide-react'
import { Button } from './ui/button'

export function SiteSidebar() {
  const checkActivePath = useActivePath()

  return (
    <>
      <SidebarHeader>
        <h2 className="text-lg font-semibold">AnonVote Admin</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/admin/dashboard" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={checkActivePath('/admin/dashboard')}
                icon={<Home />}
              >
                Dashboard
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/admin/conduct-election" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={checkActivePath('/admin/conduct-election')}
                icon={<Vote />}
              >
                Conduct an Election
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/admin/candidate-details" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={checkActivePath('/admin/candidate-details')}
                icon={<Users />}
              >
                Candidate Details
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/admin/voting-results" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={checkActivePath('/admin/voting-results')}
                icon={<BarChart2 />}
              >
                Voting Results
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Link href="/" legacyBehavior passHref>
          <Button variant="ghost">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </Link>
      </SidebarFooter>
    </>
  )
}
