import Link from 'next/link'
import { Hero } from '@/components/Hero'

const features = [
  {
    icon: '🔄',
    title: 'AI Ceviri',
    desc: 'Metninizi yazin, yapay zeka aninda Turk Isaret Dili karsiligini olusturur. El formu, hareket yonu ve yuz ifadesi detaylari ile.',
    href: '/cevir',
    cta: 'Ceviri Yap',
  },
  {
    icon: '📖',
    title: 'TID Sozluk',
    desc: 'Parmak alfabesi ve temel isaret dili kelimelerini ogrenin. Gorseller ve animasyon ipuclari ile pratik yapin.',
    href: '/sozluk',
    cta: 'Sozluge Git',
  },
  {
    icon: '🤝',
    title: 'Proje Hakkinda',
    desc: 'Bu projenin amaci, Arcelik isbirligi ve isitme engelli bireyler icin yarattigi deger hakkinda bilgi edinin.',
    href: '/hakkinda',
    cta: 'Daha Fazla',
  },
]

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Ozellikler */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark mb-4">
              Neler Yapabilirsiniz?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Turk Isaret Dili ogrenme ve ceviri platformumuzun sunduklari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-surface rounded-2xl p-8 hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-primary-dark mb-3">
                  {f.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {f.desc}
                </p>
                <Link
                  href={f.href}
                  className="text-accent font-semibold text-sm hover:underline"
                >
                  {f.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nasil Calisir */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary-dark text-center mb-12">
            Nasil Calisir?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Metninizi Yazin',
                desc: 'Cevirmek istediginiz cumleyi veya soruyu Turkce olarak girin.',
              },
              {
                step: '2',
                title: 'AI Ceviri',
                desc: 'Yapay zeka metninizi Turk Isaret Dili gramerine uygun formata donusturur.',
              },
              {
                step: '3',
                title: 'Isaret Ogrenin',
                desc: 'Her isaret icin el formu, hareket yonu ve yuz ifadesi detaylarini goruntuleyin.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-primary-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-dark to-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">
            Isaret Dili ile Iletisim Kurun
          </h2>
          <p className="text-white/80 mb-8">
            Turkiye&apos;de yaklasik 3 milyon isitme engelli birey yasıyor.
            Bu platform, iletisim engellerini kaldirmak icin bir adim.
          </p>
          <Link
            href="/cevir"
            className="inline-block bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-xl text-lg font-semibold transition-colors"
          >
            Ucretsiz Deneyin
          </Link>
        </div>
      </section>
    </>
  )
}
