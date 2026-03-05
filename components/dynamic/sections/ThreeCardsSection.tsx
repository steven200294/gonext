interface Card {
  icon?: string
  title?: string
  description?: string
  features?: string[]
}

interface ThreeCardsSectionProps {
  title?: string
  cards?: Card[]
  isDark?: boolean
}

const colorClasses = [
  { bg: 'bg-blue-500/20', text: 'text-blue-500' },
  { bg: 'bg-green-500/20', text: 'text-green-500' },
  { bg: 'bg-purple-500/20', text: 'text-purple-500' },
]

export default function ThreeCardsSection({ title, cards = [], isDark }: ThreeCardsSectionProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {title && (
            <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {title}
            </h2>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, index) => {
              const colors = colorClasses[index % 3]
              return (
                <div
                  key={index}
                  className={`rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                    isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
                  }`}
                >
                  <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-6`}>
                    <svg className={`w-8 h-8 ${colors.text}`} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d={card.icon || 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'} />
                    </svg>
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {card.title}
                  </h3>
                  <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {card.description}
                  </p>
                  {card.features && card.features.length > 0 && (
                    <div className="space-y-3">
                      {card.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center text-sm">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0" />
                          <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
