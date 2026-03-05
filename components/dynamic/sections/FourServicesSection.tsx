interface Service {
  icon?: string
  title?: string
  description?: string
}

interface FourServicesSectionProps {
  title?: string
  subtitle?: string
  services?: Service[]
  isDark?: boolean
}

export default function FourServicesSection({
  title,
  subtitle,
  services = [],
  isDark,
}: FourServicesSectionProps) {
  return (
    <section className={`py-20 ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {(title || subtitle) && (
            <div className="text-center mb-16">
              {title && (
                <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{subtitle}</p>
              )}
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`text-center p-6 rounded-2xl ${isDark ? 'bg-slate-700' : 'bg-gray-50'}`}
              >
                <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d={service.icon || 'M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z'} />
                  </svg>
                </div>
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {service.title}
                </h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
