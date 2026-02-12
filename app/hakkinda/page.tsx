import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkinda',
  description: 'TID Kopru projesi hakkinda bilgi, vizyon ve kaynaklar.',
}

export default function HakkindaPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Baslik */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-primary-dark">
          🤝 Proje Hakkinda
        </h1>
        <p className="text-gray-500 mt-2">
          Turk Isaret Dili ile iletisim engeli olmayan bir gelecek icin.
        </p>
      </div>

      {/* Vizyon */}
      <section className="bg-gradient-to-br from-primary-dark/5 to-accent/5 rounded-2xl p-8 mb-8 border border-primary/10">
        <h2 className="text-xl font-bold text-primary-dark mb-4">Vizyon</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Turkiye&apos;de yaklasik 3 milyon isitme engelli birey yasıyor.
          Gunluk yasamin bircok alaninda iletisim engelleriyle karsilasiyorlar
          — devlet dairelerinden saglik kuruluslarina, musteri hizmetlerinden
          egitim ortamlarina kadar.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>TID Kopru</strong>, yapay zeka teknolojisini kullanarak
          Turkce metinleri Turk Isaret Dili&apos;ne (TID) ceviren bir
          platformdur. Amacimiz, isitme engelli bireyler ve onlarla iletisim
          kurmak isteyen herkes icin bir kopru olmak.
        </p>
        <p className="text-gray-700 leading-relaxed">
          2005 yilinda resmi dil olarak kabul edilen TID, benzersiz grameri ve
          zengin ifade sistemiyle basli basina bir dildir. Bu platform, TID
          ogrenmeyi kolaylastirmak ve erisebilirligi artirmak icin
          tasarlanmistir.
        </p>
      </section>

      {/* Proje Detaylari */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-primary-dark mb-3">🔄 AI Ceviri</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Claude AI modeli ile desteklenen ceviri motoru, Turkce metinleri
            TID gramerine uygun formata donusturur. Her isaret icin el formu,
            hareket yonu ve yuz ifadesi detaylari sunulur.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-primary-dark mb-3">📖 TID Sozluk</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Parmak alfabesi ve temel isaret dili kelimelerini iceren interaktif
            sozluk. Selamlar, sayilar, gunler, renkler, aile ve duygu
            kategorileriyle temel iletisimi kapsar.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-primary-dark mb-3">
            🏭 Arcelik Isbirligi
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Bu proje, Arcelik Turkiye Bayi & Servis IK Ekibi ile isbirligi
            kapsaminda gelistirilmektedir. Arcelik&apos;in isitme engelli
            calisanlari ve musterileri icin goruntulu cagri merkezi projesiyle
            entegre calismayi hedeflemektedir.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-primary-dark mb-3">
            🌍 Genisletilebilirlik
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Platform, Turk Cumhuriyetleri ve diger ulkelerin isaret dillerini
            de kapsayacak sekilde genisletilebilir. Altyapi, coklu dil ve
            isaret dili destegi icin tasarlanmistir.
          </p>
        </div>
      </section>

      {/* Ekip */}
      <section className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm mb-8">
        <h2 className="text-xl font-bold text-primary-dark mb-4">
          Proje Ekibi
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0">
            EA
          </div>
          <div>
            <h3 className="font-bold text-primary-dark">Ertan ARAZ</h3>
            <p className="text-sm text-gray-500">Proje Kurucusu</p>
            <p className="text-sm text-gray-600 mt-1">
              Yapay zeka ve erisilebilirlik teknolojileri uzerine calismalar
              yurutmekte, isitme engelli bireyler icin iletisim cozumleri
              gelistirmektedir.
            </p>
          </div>
        </div>
      </section>

      {/* Kaynaklar */}
      <section className="bg-surface rounded-2xl p-8 border border-gray-100">
        <h2 className="text-xl font-bold text-primary-dark mb-4">
          Kaynaklar & Referanslar
        </h2>
        <div className="space-y-3">
          {[
            {
              name: 'TID Sozluk (Aile Bakanligi)',
              url: 'https://tidsozluk.aile.gov.tr/',
              desc: 'Resmi Turk Isaret Dili sozlugu — 2000+ kelime, 11.000+ video',
            },
            {
              name: 'Turkiye Isitme Engelliler Federasyonu',
              url: 'https://www.tief.org.tr/',
              desc: 'Isitme engelli bireylerin haklari ve sosyal katilim',
            },
            {
              name: 'TID3B Projesi',
              url: 'https://tid3b.com/',
              desc: '3D sanal TID tercumani — Teknofest 2021 birincisi',
            },
            {
              name: 'SpreadTheSign',
              url: 'https://www.spreadthesign.com/tr.tr/',
              desc: 'Uluslararasi isaret dili sozlugu — 40+ dil, TID dahil',
            },
            {
              name: 'Istanbul Ticaret Odasi',
              url: 'https://www.ito.org.tr/',
              desc: 'Proje destekci kurulusu',
            },
          ].map((source) => (
            <a
              key={source.name}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-xl p-4 border border-gray-100 hover:border-accent hover:shadow-sm transition-all"
            >
              <div className="font-semibold text-primary text-sm">
                {source.name}
              </div>
              <div className="text-xs text-gray-500 mt-1">{source.desc}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
