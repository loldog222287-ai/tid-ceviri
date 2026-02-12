export const SITE_NAME = 'TID Kopru'
export const SITE_DESCRIPTION =
  'Yapay zeka destekli Turk Isaret Dili ceviri platformu'

export const NAVIGATION = [
  { label: 'Ceviri', href: '/cevir' },
  { label: 'Sozluk', href: '/sozluk' },
  { label: 'Hakkinda', href: '/hakkinda' },
] as const

export const SIGN_CATEGORIES = [
  { id: 'alfabe', label: 'Parmak Alfabesi', icon: '🔤' },
  { id: 'selamlar', label: 'Selamlar', icon: '👋' },
  { id: 'sayilar', label: 'Sayilar', icon: '🔢' },
  { id: 'gunler', label: 'Gunler', icon: '📅' },
  { id: 'renkler', label: 'Renkler', icon: '🎨' },
  { id: 'aile', label: 'Aile', icon: '👨‍👩‍👧‍👦' },
  { id: 'duygular', label: 'Duygular', icon: '😊' },
  { id: 'sorular', label: 'Soru Kelimeleri', icon: '❓' },
] as const
