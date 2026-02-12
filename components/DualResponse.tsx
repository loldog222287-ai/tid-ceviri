'use client'

import { useMemo } from 'react'
import { SignCard } from './SignCard'

interface TIDSign {
  kelime: string
  el: string
  hareket: string
  yuz: string
}

interface TIDResponse {
  cevap: string
  tid: {
    basit: string
    isaretler: TIDSign[]
  }
}

function parseResponse(content: string): TIDResponse | null {
  try {
    // JSON blogu bul
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return null
    const parsed = JSON.parse(jsonMatch[0])
    if (parsed.cevap && parsed.tid) return parsed as TIDResponse
    return null
  } catch {
    return null
  }
}

export function DualResponse({ content }: { content: string }) {
  const parsed = useMemo(() => parseResponse(content), [content])

  // Parse edilemezse ham metin goster
  if (!parsed) {
    return (
      <div className="bg-surface px-4 py-3 rounded-2xl rounded-bl-md">
        <p className="text-sm text-gray-700 whitespace-pre-wrap">{content}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Sol Panel: Normal Cevap */}
      <div className="bg-surface rounded-2xl p-5 border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-semibold text-primary bg-primary/5 px-2 py-1 rounded-md">
            💬 Turkce Cevap
          </span>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed">{parsed.cevap}</p>
      </div>

      {/* Sag Panel: TID Ceviri */}
      <div className="bg-gradient-to-br from-primary-dark/5 to-accent/5 rounded-2xl p-5 border border-primary/10">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-semibold text-accent bg-accent/5 px-2 py-1 rounded-md">
            🤟 TID Karsiligi
          </span>
        </div>

        {/* Basitlestirilmis Cumle */}
        <div className="bg-white rounded-xl p-3 mb-4 border border-gray-100">
          <p className="text-xs text-gray-500 mb-1">TID Grameri:</p>
          <p className="font-bold text-primary tracking-wide">
            {parsed.tid.basit}
          </p>
        </div>

        {/* Isaret Kartlari */}
        <div className="space-y-2">
          {parsed.tid.isaretler.map((sign, i) => (
            <SignCard
              key={`${sign.kelime}-${i}`}
              kelime={sign.kelime}
              el={sign.el}
              hareket={sign.hareket}
              yuz={sign.yuz}
              compact
            />
          ))}
        </div>
      </div>
    </div>
  )
}
