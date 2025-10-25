import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import { SidebarProvider } from '@/components/ui/sidebar'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'AnonVote - Secure Voting on the Blockchain',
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
          <main className="flex h-full flex-1 flex-col">{children}</main>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  )
}
