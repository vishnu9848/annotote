import { Sidebar, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { SiteSidebar } from '@/components/site-sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar>
        <SiteSidebar />
      </Sidebar>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 sm:h-16 sm:px-6">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold md:text-2xl">Admin Dashboard</h1>
        </header>
        <SidebarInset>
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </div>
    </div>
  )
}
