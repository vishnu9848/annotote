import { SidebarTrigger } from '@/components/ui/sidebar'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet'
import { SiteSidebar } from './site-sidebar'
import { PanelLeft } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 w-full items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-8">
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <SiteSidebar isMobile />
          </SheetContent>
        </Sheet>
      </div>
      <div className="flex items-center gap-4">
        {/* Placeholder for future header items like user menu