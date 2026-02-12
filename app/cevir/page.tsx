import { ChatPanel } from '@/components/ChatPanel'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Ceviri',
  description:
    'Metninizi Turk Isaret Dili karsiligina cevirin. Yapay zeka destekli anlik ceviri.',
}

export default function CevirPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Baslik */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary-dark">
          🔄 TID Ceviri
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Cumlenizi yazin, yapay zeka Turk Isaret Dili karsiligini olusturur.
        </p>
      </div>

      {/* Chat Alani */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 200px)', minHeight: '500px' }}>
        <ChatPanel />
      </div>

      {/* Bilgi */}
      <div className="mt-4 text-xs text-gray-400 text-center">
        <p>
          Isaret dili bilgileri AI tarafindan uretilmektedir ve referans
          amaclidir. Kesin bilgi icin{' '}
          <a
            href="https://tidsozluk.aile.gov.tr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Resmi TID Sozlugu
          </a>
          &apos;nu kontrol edin.
        </p>
      </div>
    </div>
  )
}
