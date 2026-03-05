interface CTASectionProps {
  title?: string
  subtitle?: string
  button1Text?: string
  button1Link?: string
  button2Text?: string
  button2Link?: string
  isDark?: boolean
}

export default function CTASection({
  title,
  subtitle,
  button1Text,
  button1Link,
  button2Text,
  button2Link,
  isDark,
}: CTASectionProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {title && (
            <h2 className={`text-4xl md:text-5xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={`text-xl mb-12 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{subtitle}</p>
          )}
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
