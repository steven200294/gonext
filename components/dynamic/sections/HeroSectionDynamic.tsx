'use client'

interface HeroSectionDynamicProps {
  badge?: string
  badgeIcon?: 'default' | 'telesurveillance' | 'security'
  title?: string
  titleHighlight?: string
  description?: string
  button1Text?: string
  button1Link?: string
  button2Text?: string
  button2Link?: string
  isDark?: boolean
}

const iconPaths: Record<string, string> = {
  default: 'M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zM14 6a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h8zM6 8a2 2 0 000 4h8a2 2 0 000-4H6z',
  telesurveillance: 'M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z',
  security: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
}

export default function HeroSectionDynamic({
  badge,
  badgeIcon = 'default',
  title,
  titleHighlight,
  description,
  button1Text,
  button1Link,
  button2Text,
  button2Link,
  isDark,
}: HeroSectionDynamicProps) {
  const iconPath = iconPaths[badgeIcon] || iconPaths.default

  return (
    <section
      className={`relative pt-16 pb-32 overflow-hidden ${
        isDark
          ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
          : 'bg-gradient-to-br from-orange-50 via-white to-orange-50'
      }`}
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {badge && (
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-8">
              <svg className="w-5 h-5 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d={iconPath} />
              </svg>
              <span className="text-orange-500 font-medium">{badge}</span>
            </div>
          )}

          <h1
            className={`text-5xl md:text-6xl lg:text-7xl font-black mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {title}
            {titleHighlight && (
              <span className="text-orange-500 block">{titleHighlight}</span>
            )}
          </h1>

          <p
            className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            {description}
          </p>

          {(button1Text || button2Text) && (
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              {button1Text && (
                <a
                  href={button1Link || '#'}
                  className="group relative px-8 py-4 bg-orange-500 text-white font-bold text-lg rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 inline-block text-center"
                >
                  {button1Text}
                </a>
              )}
              {button2Text && (
                <a
                  href={button2Link || '#'}
                  className="px-8 py-4 font-bold text-lg rounded-xl border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 inline-block text-center"
                >
                  {button2Text}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
