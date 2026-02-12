'use client'

import { useState } from 'react'
import { AlphabetGrid } from '@/components/AlphabetGrid'
import { SignCard } from '@/components/SignCard'
import { TID_GLOSSARY, getSignsByCategory, searchSigns } from '@/lib/tid-glossary'
import { SIGN_CATEGORIES } from '@/lib/constants'

export default function SozlukPage() {
  const [activeCategory, setActiveCategory] = useState('selamlar')
  const [searchQuery, setSearchQuery] = useState('')

  const displaySigns = searchQuery
    ? searchSigns(searchQuery)
    : getSignsByCategory(activeCategory)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Baslik */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary-dark">📖 TID Sozluk</h1>
        <p className="text-gray-500 mt-2">
          Turk Isaret Dili parmak alfabesi ve temel isaretler. Toplam{' '}
          <span className="font-semibold text-accent">
            {TID_GLOSSARY.length}
          </span>{' '}
          isaret.
        </p>
      </div>

      {/* Parmak Alfabesi */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-primary-dark mb-4">
          🔤 Parmak Alfabesi
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          TID cift elli parmak alfabesi kullanir. 29 Turkce harf. Bir harfe
          tiklayin.
        </p>
        <AlphabetGrid />
      </section>

      {/* Arama */}
      <section className="mb-8">
        <div className="relative max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Isaret ara... (orn: MERHABA, ANNE)"
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
          <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
        </div>
      </section>

      {/* Kategori Tablar */}
      {!searchQuery && (
        <div className="flex flex-wrap gap-2 mb-6">
          {SIGN_CATEGORIES.filter((c) => c.id !== 'alfabe').map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-accent text-white'
                  : 'bg-surface text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Isaret Kartlari Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displaySigns.map((sign, i) => (
          <SignCard
            key={`${sign.kelime}-${i}`}
            kelime={sign.kelime}
            el={sign.el}
            hareket={sign.hareket}
            yuz={sign.yuz}
          />
        ))}
      </div>

      {displaySigns.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-4xl mb-2">🔍</div>
          <p>Sonuc bulunamadi. Farkli bir kelime deneyin.</p>
        </div>
      )}

      {/* Kaynak Notu */}
      <div className="mt-12 bg-surface rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold text-primary-dark mb-2">
          📌 Onemli Not
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Bu sozlukteki isaret aciklamalari referans amaclidir. Turk Isaret
          Dili&apos;nin tam ve dogru ogrenilmesi icin egitimli TID
          egitmenlerinden ders alinmasi onerilir. Resmi kaynak:{' '}
          <a
            href="https://tidsozluk.aile.gov.tr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline font-medium"
          >
            TID Sozluk (Aile Bakanligi)
          </a>
        </p>
      </div>
    </div>
  )
}
