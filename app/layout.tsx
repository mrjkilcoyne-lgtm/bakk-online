import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/ui/Navbar'

export const metadata: Metadata = {
  title: 'BACK Online | No One Moves Alone',
  description:
    'Social infrastructure for CANZUK movers. Guides, community, and buddy matching for citizens relocating between the UK, Canada, Australia, and New Zealand.',
  openGraph: {
    title: 'BACK Online | No One Moves Alone',
    description:
      'Social infrastructure for CANZUK movers. Guides, community, and buddy matching for citizens relocating between the UK, Canada, Australia, and New Zealand.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="navy-gradient">
          <Navbar />
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
