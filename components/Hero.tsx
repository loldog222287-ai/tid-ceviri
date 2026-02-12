import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary-light to-primary text-white">
      {/* Dekoratif arka plan */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-8xl">🤟</div>
        <div className="absolute top-40 right-20 text-6xl">👋</div>
        <div className="absolute bottom-20 left-1/3 text-7xl">🤲</div>
        <div className="absolute bottom-10 right-10 text-5xl">✋</div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-block bg-accent/20 text-accent-light px-3 py-1 rounded-full text-sm font-medium mb-6">
            AI Destekli Ceviri
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Turk Isaret Dili ile{' '}
            <span className="text-accent">Iletisim Koprusu</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
            Yapay zeka destekli platformumuzla metinlerinizi Turk Isaret
            Dili&apos;ne (TID) cevirin. Isitme engelli bireylerle iletisim
            kurmanin en kolay yolu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/cevir"
              className="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-xl text-lg font-semibold transition-colors text-center"
            >
              Hemen Cevir
            </Link>
            <Link
              href="/sozluk"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl text-lg font-semibold transition-colors text-center border border-white/20"
            >
              Sozluge Goz At
            </Link>
          </div>
        </div>

        {/* Istatistikler */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { value: '~3M', label: 'Isitme Engelli Birey' },
            { value: '2005', label: 'TID Resmi Dil Yili' },
            { value: '2000+', label: 'TID Sozluk Kelimesi' },
            { value: 'AI', label: 'Yapay Zeka Destekli' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-accent">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-white/60 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
