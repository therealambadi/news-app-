import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { Providers } from './providers'
import { initializeServerTasks } from '@/lib/server-init'

// Initialize server tasks in development
if (process.env.NODE_ENV === 'development') {
  initializeServerTasks()
}

export const metadata: Metadata = {
  title: 'PulseWire - AI-Powered Tech News',
  description: 'Hyper-personalized, real-time, AI-summarized tech and startup news for founders, investors, and tech professionals.',
  generator: 'PulseWire',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
