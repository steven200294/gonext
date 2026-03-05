'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

interface SecteursData {
  tagline?: string
  titre?: string
  secteur1_title?: string
  secteur1_text?: string
  secteur2_title?: string
  secteur2_text?: string
  secteur3_title?: string
  secteur3_text?: string
  secteur4_title?: string
  secteur4_text?: string
  secteur5_title?: string
  secteur5_text?: string
  secteur6_title?: string
  secteur6_text?: string
  box_1_liens?: string
  box_2_liens?: string
  box_3_liens?: string
  box_4_liens?: string
  box_5_liens?: string
  box_6_liens?: string
  cta_label?: string
  cta_url?: string
}

interface SolutionsGridProps {
  secteursData?: SecteursData | null
}

const convertWordPressUrlToNext = (url?: string): string | null => {
  if (!url || url === '#' || url === '') return null
  if (url.startsWith('/') && !url.includes('http')) return url
  try {
    const urlObj = new URL(url)
    const pathname = urlObj.pathname
    const slug = pathname.replace(/^\/+|\/+$/g, '')
    return slug ? `/${slug}` : null
  } catch {
    const cleanSlug = url.replace(/^\/+|\/+$/g, '')
    return cleanSlug ? `/${cleanSlug}` : null
  }
}

export default function SolutionsGrid({ secteursData }: SolutionsGridProps) {
  const [selectedSector, setSelectedSector] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => {
      if (sectionRef.current && !isVisible) {
        const rect = sectionRef.current.getBoundingClientRect()
        const windowHeight = window.innerHeight
        if (rect.top <= windowHeight * 0.5 && rect.bottom >= 0) {
          setIsVisible(true)
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isVisible])

  const sectors = [
    {
      icon: 'bx-buildings',
      title: secteursData?.secteur1_title || 'Sécurité des entreprises & bureaux',
      description: secteursData?.secteur1_text || 'Protection complète pour vos espaces professionnels',
      link: convertWordPressUrlToNext(secteursData?.box_1_liens),
    },
    {
      icon: 'bx-package',
      title: secteursData?.secteur2_title || 'Sécurité des entrepôts',
      description: secteursData?.secteur2_text || 'Surveillance renforcée pour vos stocks et marchandises',
      link: convertWordPressUrlToNext(secteursData?.box_2_liens),
    },
    {
      icon: 'bx-store',
      title: secteursData?.secteur3_title || 'Sécurité des commerces',
      description: secteursData?.secteur3_text || 'Solutions adaptées à votre point de vente',
      link: convertWordPressUrlToNext(secteursData?.box_3_liens),
    },
    {
      icon: 'bx-plus-medical',
      title: secteursData?.secteur4_title || 'Sécurité des pharmacies',
      description: secteursData?.secteur4_text || 'Protection spécialisée pour les produits sensibles',
      link: convertWordPressUrlToNext(secteursData?.box_4_liens),
    },
    {
      icon: 'bx-home-circle',
      title: secteursData?.secteur5_title || 'Sécurité des tabacs',
      description: secteursData?.secteur5_text || 'Surveillance dédiée aux bureaux de tabac',
      link: convertWordPressUrlToNext(secteursData?.box_5_liens),
    },
    {
      icon: 'bx-home',
      title: secteursData?.secteur6_title || 'Particuliers',
      description: secteursData?.secteur6_text || 'Sécurité personnalisée pour votre domicile',
      link: convertWordPressUrlToNext(secteursData?.box_6_liens),
    },
  ]

  return (
    <section ref={sectionRef} className="py-8 md:py-20">
      <div className="text-center mb-16">
        <p
          className="text-sm font-semibold text-gonext-orange uppercase tracking-wider mb-2"
          dangerouslySetInnerHTML={{
            __html: secteursData?.tagline || 'NOS SOLUTIONS DE SÉCURITÉ POUR LES PROFESSIONNELS',
          }}
        />
        <h2
          className="text-4xl font-bold text-gray-900"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="200"
          dangerouslySetInnerHTML={{
            __html:
              secteursData?.titre ||
              "Notre savoir-faire s'adapte à <span class=\"text-gonext-orange\">chaque métier</span>",
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 px-4">
        {sectors.map((sector, index) => {
          const boxElement = (
            <div
              key={index}
              onClick={() => setSelectedSector(index)}
              className={`cursor-pointer p-8 rounded-xl text-center transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:rotate-1 group active:scale-95
                ${isVisible ? 'animate-flipInX' : 'opacity-0 translate-y-10'}
                ${selectedSector === index ? 'bg-gonext-orange text-white shadow-lg animate-pulse-slow' : 'bg-white text-gray-900 shadow hover:shadow-lg'}
              `}
              style={{ animationDelay: isVisible ? `${index * 150}ms` : '0ms', animationFillMode: 'both' }}
            >
              <div
                className={`mb-6 transition-colors duration-300 ${selectedSector === index ? 'text-white' : 'text-gonext-orange'}`}
              >
                <i className={`bx ${sector.icon} text-4xl`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3" dangerouslySetInnerHTML={{ __html: sector.title }} />
              <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: sector.description }} />
            </div>
          )

          return sector.link ? (
            <Link key={index} href={sector.link} className="block">
              {boxElement}
            </Link>
          ) : (
            boxElement
          )
        })}
      </div>

      <div className="text-center mt-16">
        <a
          href={secteursData?.cta_url || '/solutions'}
          className="bg-gonext-orange hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 inline-block"
          dangerouslySetInnerHTML={{ __html: secteursData?.cta_label || 'Découvrir nos solutions' }}
        />
      </div>
    </section>
  )
}
