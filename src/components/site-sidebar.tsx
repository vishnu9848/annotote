'use client'

import Link from 'next/link'
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { ShieldCheck, Home, LayoutDashboard, Fingerprint, User, LogIn, Vote } from 'lucide-react'
import { useActivePath } from '@/hooks/use-active-path'

const navItems = [
  { href: '/', label: 'Login', icon: LogIn },
  { href: '/elections', label: 'Elections', icon: Vote },
  { href: '/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
  { href: '/voter-dashboard', label: 'Voter Dashboard', icon: User },
  { href: '/verify', label: 'Verify Vote', icon: Fingerprint },
]

export function SiteSidebar({ isMobile = false }: { isMobile?: boolean }) {
  const checkActivePath = useActivePath()

  const sidebarContent = (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2.5">
          <ShieldCheck className="h-7 w-7 text-primary" />
          <span className="text-lg font-bold tracking-tight text-foreground">
            AnonVote
          </span>
        </Link>
      </SidebarHeader>

      <SidebarMenu className="flex-1 p-4">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={checkActivePath(item.href)}
              className="justify-start"
            >
              <Link href={item.href}>
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>

      <SidebarFooter className="p-4">
        <div className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AnonVote
        </div>
      </SidebarFooter>
    </>
  )

  if (isMobile) {
    return <div className="flex h-full flex-col">{sidebarContent}</div>
  }

  return <Sidebar>{sidebarContent}</Sidebar>
}
