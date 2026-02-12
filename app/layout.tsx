import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'TID Kopru - Turk Isaret Dili AI Ceviri',
    template: '%s | TID Kopru',
  },
  description:
    'Yapay zeka destekli Turk Isaret Dili ceviri platformu. Metin girin, isaret dili karsiligini ogrenin.',
  keywords: [
    'Turk Isaret Dili',
    'TID',
    'isaret dili ceviri',
    'isitme engelli',
    'yapay zeka',
    'AI',
    'Arcelik',
  ],
  authors: [{ name: 'Ertan ARAZ' }],
  openGraph: {
    title: 'TID Kopru - Turk Isaret Dili AI Ceviri',
    description:
      'Yapay zeka destekli Turk Isaret Dili ceviri platformu.',
    type: 'website',
    locale: 'tr_TR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
