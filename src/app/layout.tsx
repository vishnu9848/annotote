import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import { SidebarProvider } from '@/components/ui/sidebar'
import { SiteSidebar } from '@/components/site-sidebar'
import { SiteHeader } from '@/components/site-header'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'AnonVote - Secure Blockchain Voting',
  description:
    'A decentralized voting platform for secure and anonymous elections using blockchain technology.',
  icons: [{ rel: 'icon', url: '/icon.svg' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="h-full bg-background font-body antialiased">
        <SidebarProvider>
          <div className="relative flex min-h-screen w-full">
            <SiteSidebar />
            <div className="flex flex-1 flex-col">
              <SiteHeader />
              <main className="flex-1 px-4 py-6 md:px-8 md:py-10">
                {children}
              </main>
            </div>
          </div>
          <Toaster />
        </SidebarProvider>
      </body>
    </html>
  )
}
