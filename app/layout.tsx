import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { BottomNav } from '@/components/layout/BottomNav'
import { WhatsAppFAB } from '@/components/layout/WhatsAppFAB'
import { AmbientCursor } from '@/components/effects/AmbientCursor'
import { RevealInit } from '@/components/effects/RevealInit'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Joki Tugas Kilat — Mulai dari Rp5K · Chat Admin Sekarang',
  description:
    'Joki tugas online: makalah, PPT, coding, desain, jurnal, dan 15+ layanan lainnya. Mulai dari Rp5K. Booking via WhatsApp, dikerjakan kilat dengan garansi revisi.',
  keywords: [
    'joki tugas', 'jasa tugas online', 'jasa makalah', 'jasa ppt', 'jasa coding',
    'jasa desain', 'jasa skripsi', 'joki kilat', 'joki murah',
  ],
  authors: [{ name: 'Joki Tugas Kilat' }],
  openGraph: {
    title: 'Joki Tugas Kilat — Mulai dari Rp5K',
    description: 'Chat admin, deal harga, langsung kerja. 500+ klien puas. Garansi revisi.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'Joki Tugas Kilat',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joki Tugas Kilat — Mulai dari Rp5K',
    description: 'Chat admin, deal harga, langsung kerja.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0B0F19',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`dark ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        <AmbientCursor />
        <RevealInit />
        <main className="relative min-h-dvh pb-28">{children}</main>
        <BottomNav />
        <WhatsAppFAB />
      </body>
    </html>
  )
}
