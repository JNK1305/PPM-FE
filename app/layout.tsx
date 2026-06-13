import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Playfair_Display, Inter, Noto_Sans_Devanagari } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'
import Header from '@/components/layout/Header'

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: '--font-devanagari',
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Art of Saving Mind - Therapy with Miss Pooja Sunil Ghadge',
  description: 'Premium online and offline therapy with Miss Pooja Sunil Ghadge, M.A. Clinical Psychology. Specializing in anxiety counseling, stress management, relationship counseling, and more.',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Art of Saving Mind - Therapy with Miss Pooja Sunil Ghadge',
    description: 'Premium online and offline therapy with Miss Pooja Sunil Ghadge, M.A. Clinical Psychology.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#8BA888' },
    { media: '(prefers-color-scheme: dark)', color: '#7FA57A' },
  ],
  userScalable: true,
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistMono.variable} ${playfairDisplay.variable} ${inter.variable} ${notoSansDevanagari.variable}`}>
      <body className="font-sans antialiased bg-background">
        <Header />
        {children}
        <Toaster position="bottom-right" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
