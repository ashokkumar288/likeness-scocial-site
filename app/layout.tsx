import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'Likeness Social | NIL Commerce Platform',
  description: 'Operate exclusive athlete deals with our turnkey NIL platform. Empower college athletes.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-deep-navy text-white antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  )
}

