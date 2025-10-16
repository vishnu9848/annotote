import { Sidebar, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { VoterSidebar } from '@/components/voter-sidebar'

export default function VoterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar>
        <VoterSidebar />
      </Sidebar>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 sm:h-16 sm:px-6">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold md:text-2xl">Voter Dashboard</h1>
        </header>
        <SidebarInset>
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </div>
    </div>
  )
}
