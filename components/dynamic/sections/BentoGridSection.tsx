interface BentoCard {
  icon?: string
  title?: string
  subtitle?: string
  description?: string
  image?: { url?: string; alt?: string } | string
}

interface BentoGridSectionProps {
  mainCard?: BentoCard
  card1?: { icon?: string; title?: string; description?: string }
  card2?: { icon?: string; title?: string; description?: string }
  isDark?: boolean
}

function getImageUrl(image: BentoCard['image']): string | undefined {
  if (!image) return undefined
  if (typeof image === 'string') return image
  return image.url
}

export default function BentoGridSection({ mainCard, card1, card2, isDark }: BentoGridSectionProps) {
  const imgUrl = getImageUrl(mainCard?.image)

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Large Card - Left */}
          <div
            className={`lg:col-span-2 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 ${
              isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
            }`}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d={mainCard?.icon || 'M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z'} />
                  </svg>
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {mainCard?.title || 'Titre principal'}
                  </h3>
                  <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                    {mainCard?.subtitle || ''}
                  </p>
                </div>
              </div>
              <p className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {mainCard?.description || ''}
              </p>
              <div className="mt-auto">
                {imgUrl ? (
                  <img
                    src={imgUrl}
                    alt={mainCard?.title || ''}
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 rounded-2xl flex items-center justify-center">
                    <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {card1 && (
              <div
                className={`rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 ${
                  isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
                }`}
              >
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d={card1.icon || 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'} />
                  </svg>
                </div>
                <h4 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{card1.title}</h4>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{card1.description}</p>
              </div>
            )}

            {card2 && (
              <div
                className={`rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 ${
                  isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
                }`}
              >
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d={card2.icon || 'M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z'} />
                  </svg>
                </div>
                <h4 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{card2.title}</h4>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{card2.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
