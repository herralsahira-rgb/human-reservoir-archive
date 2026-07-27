import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ArchiveWorld } from '@/components/archive-world'
import { Navbar } from '@/components/navbar'
import { ScanlineOverlay } from '@/components/scanline-overlay'

const archiveMono = JetBrains_Mono({
  variable: '--font-mono-archive',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Human Reservoir — Archive Core System',
  description: 'Cinematic dystopian archive and garment registry.',
  generator: 'v0.app',
  metadataBase: new URL('https://human-reservoir.vercel.app'),
  openGraph: {
    title: 'Human Reservoir — Archive Core System',
    description: 'Cinematic dystopian archive and garment registry.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Human Reservoir' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Human Reservoir — Archive Core System',
    description: 'Cinematic dystopian archive and garment registry.',
    images: ['/og.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${archiveMono.variable} bg-background`}>
      <body className="font-mono antialiased">
        <ArchiveWorld />
        <div className="scanlines scanbeam noise relative z-10 min-h-screen">
          <ScanlineOverlay />
          <Navbar />
          <main className="relative z-10">{children}</main>
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
