'use client'

import { useState } from 'react'

// TID parmak alfabesi — 29 harf (Turkce alfabe)
const ALPHABET = [
  { letter: 'A', desc: 'Yumruk, basparmak yana' },
  { letter: 'B', desc: 'Dort parmak yukari, basparmak avuca' },
  { letter: 'C', desc: 'El C sekli, parmaklar kavislir' },
  { letter: 'C', desc: 'El C sekli, isaret parmagi one' },
  { letter: 'D', desc: 'Isaret parmagi yukari, diger parmaklar basparmaga' },
  { letter: 'E', desc: 'Parmaklar kapali, basparmak altinda' },
  { letter: 'F', desc: 'Basparmak ve isaret parmagi halka, digerleri acik' },
  { letter: 'G', desc: 'Isaret parmagi yana isaret, basparmak yukari' },
  { letter: 'G', desc: 'Isaret parmagi one, basparmak yukari, duz el' },
  { letter: 'H', desc: 'Isaret ve orta parmak yana, digerleri kapali' },
  { letter: 'I', desc: 'Serce parmak yukari, digerleri kapali' },
  { letter: 'I', desc: 'Serce parmak yukari, el one bakar' },
  { letter: 'J', desc: 'Serce yukari, el donme hareketi' },
  { letter: 'K', desc: 'Isaret ve orta parmak acik, basparmak arada' },
  { letter: 'L', desc: 'Basparmak ve isaret parmagi L sekli' },
  { letter: 'M', desc: 'Uc parmak basparmak uzerinde, avuc asagi' },
  { letter: 'N', desc: 'Iki parmak basparmak uzerinde, avuc asagi' },
  { letter: 'O', desc: 'Parmaklar O halka sekli' },
  { letter: 'O', desc: 'Parmaklar O halka, basparmak isaret birlesir' },
  { letter: 'P', desc: 'K harfi asagi cevrilmis' },
  { letter: 'R', desc: 'Isaret ve orta parmak carpraz' },
  { letter: 'S', desc: 'Yumruk, basparmak parmaklarin onunde' },
  { letter: 'S', desc: 'Yumruk, serce one uzanir' },
  { letter: 'T', desc: 'Yumruk, basparmak isaret ve orta parmak arasinda' },
  { letter: 'U', desc: 'Isaret ve orta parmak birlesik yukari' },
  { letter: 'U', desc: 'Isaret ve orta parmak birlesik, basparmak kenarda' },
  { letter: 'V', desc: 'Isaret ve orta parmak acik (V sekli)' },
  { letter: 'Y', desc: 'Basparmak ve serce parmak acik (call me)' },
  { letter: 'Z', desc: 'Isaret parmagi havada Z cizer' },
]

export function AlphabetGrid() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div>
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10 gap-3">
        {ALPHABET.map((item, i) => (
          <button
            key={`${item.letter}-${i}`}
            onClick={() => setSelected(selected === i ? null : i)}
            className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-all text-center ${
              selected === i
                ? 'bg-accent text-white shadow-lg scale-105'
                : 'bg-white border-2 border-gray-100 hover:border-accent hover:shadow-md text-primary'
            }`}
          >
            <span className="text-2xl font-bold">{item.letter}</span>
          </button>
        ))}
      </div>

      {/* Secili harf detayi */}
      {selected !== null && (
        <div className="mt-4 bg-accent/5 border border-accent/20 rounded-xl p-4 animate-fade-in-up">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-bold text-accent">
              {ALPHABET[selected].letter}
            </span>
            <div>
              <p className="font-semibold text-primary text-sm">
                &quot;{ALPHABET[selected].letter}&quot; Harfi
              </p>
              <p className="text-sm text-gray-600">{ALPHABET[selected].desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
