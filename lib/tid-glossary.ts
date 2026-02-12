export interface SignEntry {
  kelime: string
  kategori: string
  el: string
  hareket: string
  yuz: string
}

export const TID_GLOSSARY: SignEntry[] = [
  // Selamlar
  { kelime: 'MERHABA', kategori: 'selamlar', el: 'Sag el acik, parmaklar birlesik, alna dokundur', hareket: 'Alindan one dogru acilir', yuz: 'Gulumseme' },
  { kelime: 'GUNAYDIN', kategori: 'selamlar', el: 'Iki el acik, avuclar yukariya bakar', hareket: 'Asagidan yukariya kaldirilir', yuz: 'Gulumseme' },
  { kelime: 'IYI AKSAMLAR', kategori: 'selamlar', el: 'Sag el acik, avuc asagi bakar', hareket: 'Yukaridan asagiya indirilir', yuz: 'Gulumseme' },
  { kelime: 'NASILSIN', kategori: 'selamlar', el: 'Iki el yumruk, basparmaklar yukari', hareket: 'One dogru iki kez itilir', yuz: 'Kaslar kalkik (soru)' },
  { kelime: 'TESEKKURLER', kategori: 'selamlar', el: 'Sag el acik, parmaklar birlesik', hareket: 'Agizdan one dogru ac', yuz: 'Gulumseme' },
  { kelime: 'HOSCA KAL', kategori: 'selamlar', el: 'Sag el acik, avuc one bakar', hareket: 'Saga sola sallanir', yuz: 'Gulumseme' },
  { kelime: 'EVET', kategori: 'selamlar', el: 'Yumruk, basparmak yukari', hareket: 'Asagi yukari sallanir (bas sallama)', yuz: 'Normal' },
  { kelime: 'HAYIR', kategori: 'selamlar', el: 'Isaret ve orta parmak acik', hareket: 'Saga sola sallanir', yuz: 'Bas iki yana sallanir' },

  // Sayilar
  { kelime: '1', kategori: 'sayilar', el: 'Isaret parmagi yukari', hareket: 'Sabit', yuz: 'Normal' },
  { kelime: '2', kategori: 'sayilar', el: 'Isaret ve orta parmak yukari', hareket: 'Sabit', yuz: 'Normal' },
  { kelime: '3', kategori: 'sayilar', el: 'Isaret, orta ve yuzuk parmak yukari', hareket: 'Sabit', yuz: 'Normal' },
  { kelime: '4', kategori: 'sayilar', el: 'Dort parmak acik, basparmak kapali', hareket: 'Sabit', yuz: 'Normal' },
  { kelime: '5', kategori: 'sayilar', el: 'Bes parmak acik', hareket: 'Sabit', yuz: 'Normal' },
  { kelime: '10', kategori: 'sayilar', el: 'Iki el, bes parmak acik', hareket: 'Sabit', yuz: 'Normal' },

  // Gunler
  { kelime: 'PAZARTESI', kategori: 'gunler', el: 'Sag yumruk, isaret parmagi ileri', hareket: 'One dogru bir kez itilir', yuz: 'Normal' },
  { kelime: 'SALI', kategori: 'gunler', el: 'Sag el, isaret ve orta parmak ileri', hareket: 'One dogru bir kez itilir', yuz: 'Normal' },
  { kelime: 'CARSAMBA', kategori: 'gunler', el: 'Sag el, uc parmak ileri', hareket: 'One dogru bir kez itilir', yuz: 'Normal' },
  { kelime: 'PERSEMBE', kategori: 'gunler', el: 'Sag el, dort parmak ileri', hareket: 'One dogru bir kez itilir', yuz: 'Normal' },
  { kelime: 'CUMA', kategori: 'gunler', el: 'Sag el, bes parmak acik', hareket: 'One dogru bir kez itilir', yuz: 'Normal' },

  // Aile
  { kelime: 'ANNE', kategori: 'aile', el: 'Sag el acik, basparmak yanaga degir', hareket: 'Yanakta hafif daire', yuz: 'Sicak ifade' },
  { kelime: 'BABA', kategori: 'aile', el: 'Sag yumruk, basparmak alna degir', hareket: 'Alindan yukari cekilir', yuz: 'Normal' },
  { kelime: 'KARDES', kategori: 'aile', el: 'Iki isaret parmagi yan yana', hareket: 'Birlikte asagi indirilir', yuz: 'Normal' },
  { kelime: 'COCUK', kategori: 'aile', el: 'Sag el acik, avuc asagi bakar', hareket: 'Bel hizasinda asagi itilir', yuz: 'Normal' },

  // Duygular
  { kelime: 'MUTLU', kategori: 'duygular', el: 'Iki el acik, gogus onunde', hareket: 'Yukariya dogru daire cizer', yuz: 'Genis gulumseme' },
  { kelime: 'UZGUN', kategori: 'duygular', el: 'Iki el acik, yuz onunde', hareket: 'Asagiya dogru iner', yuz: 'Dudaklar asagi, kaslar catik' },
  { kelime: 'KORKMU', kategori: 'duygular', el: 'Iki el acik, gogus onunde', hareket: 'Hizla geriye cekilir', yuz: 'Gozler buyuk, agiz acik' },
  { kelime: 'KIZGIN', kategori: 'duygular', el: 'Iki yumruk, gogus onunde', hareket: 'Asagi dogru sert inis', yuz: 'Kaslar catik, dudaklar sikili' },

  // Soru Kelimeleri
  { kelime: 'NE', kategori: 'sorular', el: 'Sag el acik, avuc yukari', hareket: 'Saga sola sallanir', yuz: 'Kaslar kalkik' },
  { kelime: 'KIM', kategori: 'sorular', el: 'Isaret parmagi ileri isaret eder', hareket: 'Kucuk daireler cizer', yuz: 'Kaslar kalkik' },
  { kelime: 'NEREDE', kategori: 'sorular', el: 'Isaret parmagi asagi isaret eder', hareket: 'Saga sola sallanir', yuz: 'Kaslar kalkik' },
  { kelime: 'NE ZAMAN', kategori: 'sorular', el: 'Sag el bilege dokunur (saat)', hareket: 'Bilekte bir kez dokunma', yuz: 'Kaslar kalkik' },
  { kelime: 'NEDEN', kategori: 'sorular', el: 'Isaret parmagi saka dogru isaret', hareket: 'Sakaktan one dogru cekilir', yuz: 'Kaslar kalkik' },
  { kelime: 'NASIL', kategori: 'sorular', el: 'Iki el acik, avuclar yukari', hareket: 'Iki yana acilir', yuz: 'Kaslar kalkik' },

  // Renkler
  { kelime: 'KIRMIZI', kategori: 'renkler', el: 'Isaret parmagi dudaga degir', hareket: 'Dudaktan asagi cekilir', yuz: 'Normal' },
  { kelime: 'MAVI', kategori: 'renkler', el: 'Sag el acik, parmaklar birlesik', hareket: 'Gokyuzu yonunde sallanir', yuz: 'Normal' },
  { kelime: 'YESIL', kategori: 'renkler', el: 'Sag el Y harfi (basparmak+serce)', hareket: 'One dogru sallanir', yuz: 'Normal' },
  { kelime: 'SIYAH', kategori: 'renkler', el: 'Isaret parmagi kasa degir', hareket: 'Kas boyunca cekilir', yuz: 'Normal' },
  { kelime: 'BEYAZ', kategori: 'renkler', el: 'Sag el acik, gogse degir', hareket: 'Gogusten one dogru cekilir', yuz: 'Normal' },
]

export function getSignsByCategory(kategori: string): SignEntry[] {
  return TID_GLOSSARY.filter((s) => s.kategori === kategori)
}

export function searchSigns(query: string): SignEntry[] {
  const q = query.toUpperCase().trim()
  if (!q) return []
  return TID_GLOSSARY.filter(
    (s) =>
      s.kelime.includes(q) ||
      s.el.toUpperCase().includes(q) ||
      s.kategori.toUpperCase().includes(q)
  )
}
