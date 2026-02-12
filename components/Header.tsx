'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <span className="text-2xl" role="img" aria-label="isaret dili">
            🤟
          </span>
          <span>
            TID <span className="text-accent">Kopru</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/cevir"
            className="text-sm font-medium text-gray-700 hover:text-accent transition-colors"
          >
            Ceviri
          </Link>
          <Link
            href="/sozluk"
            className="text-sm font-medium text-gray-700 hover:text-accent transition-colors"
          >
            Sozluk
          </Link>
          <Link
            href="/hakkinda"
            className="text-sm font-medium text-gray-700 hover:text-accent transition-colors"
          >
            Hakkinda
          </Link>
          <Link
            href="/cevir"
            className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-light transition-colors"
          >
            Hemen Cevir
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <Link
            href="/cevir"
            className="block text-gray-700 font-medium hover:text-accent"
            onClick={() => setMenuOpen(false)}
          >
            Ceviri
          </Link>
          <Link
            href="/sozluk"
            className="block text-gray-700 font-medium hover:text-accent"
            onClick={() => setMenuOpen(false)}
          >
            Sozluk
          </Link>
          <Link
            href="/hakkinda"
            className="block text-gray-700 font-medium hover:text-accent"
            onClick={() => setMenuOpen(false)}
          >
            Hakkinda
          </Link>
          <Link
            href="/cevir"
            className="block bg-accent text-white px-4 py-2 rounded-lg text-center font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Hemen Cevir
          </Link>
        </div>
      )}
    </header>
  )
}
