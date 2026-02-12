import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white/80 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Aciklama */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🤟</span>
              <span className="font-bold text-lg text-white">
                TID <span className="text-accent">Kopru</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Yapay zeka destekli Turk Isaret Dili ceviri platformu.
              Isitme engelli bireyler icin iletisim koprusu.
            </p>
          </div>

          {/* Hizli Linkler */}
          <div>
            <h3 className="font-semibold text-white mb-3">Sayfalar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/cevir" className="hover:text-accent transition-colors">
                  AI Ceviri
                </Link>
              </li>
              <li>
                <Link href="/sozluk" className="hover:text-accent transition-colors">
                  TID Sozluk
                </Link>
              </li>
              <li>
                <Link href="/hakkinda" className="hover:text-accent transition-colors">
                  Hakkinda
                </Link>
              </li>
            </ul>
          </div>

          {/* Kaynaklar */}
          <div>
            <h3 className="font-semibold text-white mb-3">Kaynaklar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://tidsozluk.aile.gov.tr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  TID Sozluk (Resmi)
                </a>
              </li>
              <li>
                <a
                  href="https://www.tief.org.tr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Isitme Engelliler Federasyonu
                </a>
              </li>
              <li>
                <a
                  href="https://tid3b.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  TID3B Projesi
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; 2026 TID Kopru. Ertan ARAZ.</p>
          <p>
            Yapay zeka ile desteklenmektedir. Isaret dili bilgisi referans
            amaclidir.
          </p>
        </div>
      </div>
    </footer>
  )
}
