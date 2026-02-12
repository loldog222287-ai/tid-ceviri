interface SignCardProps {
  kelime: string
  el: string
  hareket: string
  yuz: string
  compact?: boolean
}

export function SignCard({ kelime, el, hareket, yuz, compact }: SignCardProps) {
  if (compact) {
    return (
      <div className="sign-card-hover bg-white border-2 border-gray-100 rounded-xl p-3 hover:border-accent transition-colors">
        <div className="font-bold text-primary text-sm mb-1">{kelime}</div>
        <div className="text-xs text-gray-600 space-y-0.5">
          <p>
            <span className="font-medium text-gray-800">El:</span> {el}
          </p>
          <p>
            <span className="font-medium text-gray-800">Hareket:</span>{' '}
            {hareket}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="sign-card-hover bg-white border-2 border-gray-100 rounded-2xl p-5 hover:border-accent hover:shadow-md transition-all">
      {/* Kelime */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">🤟</span>
        <span className="font-bold text-primary text-lg">{kelime}</span>
      </div>

      {/* Detaylar */}
      <div className="space-y-2 text-sm">
        <div className="flex gap-2">
          <span className="shrink-0 w-6 h-6 bg-blue-50 text-blue-600 rounded-md flex items-center justify-center text-xs font-bold">
            ✋
          </span>
          <div>
            <span className="font-medium text-gray-800">El Formu: </span>
            <span className="text-gray-600">{el}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <span className="shrink-0 w-6 h-6 bg-green-50 text-green-600 rounded-md flex items-center justify-center text-xs font-bold">
            ➡️
          </span>
          <div>
            <span className="font-medium text-gray-800">Hareket: </span>
            <span className="text-gray-600">{hareket}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <span className="shrink-0 w-6 h-6 bg-yellow-50 text-yellow-600 rounded-md flex items-center justify-center text-xs font-bold">
            😊
          </span>
          <div>
            <span className="font-medium text-gray-800">Yuz Ifadesi: </span>
            <span className="text-gray-600">{yuz}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
