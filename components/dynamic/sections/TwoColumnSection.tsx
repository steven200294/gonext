import Image from 'next/image'
import customLoader from '@/lib/image-loader'

interface LeftContent {
  paragraphs?: string[]
  highlight?: { title?: string; subtitle?: string }
}

interface TwoColumnSectionProps {
  title?: string
  subtitle?: string
  leftContent?: LeftContent
  rightImage?: { url?: string; alt?: string } | string
  rightImageBadge?: string
  isDark?: boolean
  reverse?: boolean
}

function getImageUrl(img: TwoColumnSectionProps['rightImage']): string | undefined {
  if (!img) return undefined
  if (typeof img === 'string') return img
  return img.url
}

export default function TwoColumnSection({
  title,
  subtitle,
  leftContent,
  rightImage,
  rightImageBadge,
  isDark,
  reverse = false,
}: TwoColumnSectionProps) {
  const imgUrl = getImageUrl(rightImage)

  const LeftColumn = () => (
    <div className="space-y-6">
      {leftContent?.paragraphs?.map((para, index) => (
        <p key={index} className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          {para}
        </p>
      ))}

      {leftContent?.highlight && (
        <div className="flex items-center space-x-4 pt-4">
          <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {leftContent.highlight.title}
            </h4>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
              {leftContent.highlight.subtitle}
            </p>
          </div>
        </div>
      )}
    </div>
  )

  const RightColumn = () => (
    <div className="relative">
      {imgUrl ? (
        <Image src={imgUrl} alt={title || ''} width={800} height={600} className="w-full rounded-3xl shadow-2xl" loader={imgUrl.startsWith('/') ? undefined : customLoader} />
      ) : (
        <div className="w-full h-96 bg-gray-200 rounded-3xl shadow-2xl flex items-center justify-center">
          <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image</span>
        </div>
      )}
      {rightImageBadge && (
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-500 rounded-3xl flex items-center justify-center shadow-xl">
          <span className="text-white font-bold text-2xl">{rightImageBadge}</span>
        </div>
      )}
    </div>
  )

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

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {reverse ? (
              <>
                <RightColumn />
                <LeftColumn />
              </>
            ) : (
              <>
                <LeftColumn />
                <RightColumn />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
