'use client'

/**
 * components/dynamic/DynamicPage.tsx
 * Rendu client des pages dynamiques.
 * Data fetching → server component app/[slug]/page.tsx
 * Templates fidèles à l'original Vite.
 */

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import customLoader from '@/lib/image-loader'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/components/ui/ThemeProvider'
import type { SitePage, CatalogSection, CatalogProduct } from '@/lib/content'
import { buildPackItems, buildPeripheriques, buildConnexionMaison } from '@/lib/solutionsDataBuilder'
import SelectableCard from '@/components/dynamic/cards/SelectableCard'
import ItemDetailView from '@/components/dynamic/cards/ItemDetailView'
import HeroSectionDynamic from '@/components/dynamic/sections/HeroSectionDynamic'
import BentoGridSection from '@/components/dynamic/sections/BentoGridSection'
import TwoColumnSection from '@/components/dynamic/sections/TwoColumnSection'
import ThreeCardsSection from '@/components/dynamic/sections/ThreeCardsSection'
import FourServicesSection from '@/components/dynamic/sections/FourServicesSection'
import CTASection from '@/components/dynamic/sections/CTASection'
import SecurityCard from '@/components/dynamic/cards/SecurityCard'
import CallToAction from '@/components/dynamic/sections/CallToAction'
import ProductsRotationDynamic from '@/components/dynamic/sections/ProductsRotationDynamic'

interface DynamicPageProps {
  pageData: SitePage
  slug: string
  catalogSections?: CatalogSection[]
}

function extLoader(src: string | undefined) {
  return src && !src.startsWith('/') ? customLoader : undefined
}

// ============================================================
// Utilitaire URL
// ============================================================
function convertUrl(url: string): string {
  if (!url || url === '#') return '#'
  try {
    if (url.startsWith('/')) return url
    if (url.startsWith('http')) {
      const u = new URL(url)
      const segments = u.pathname.split('/').filter(Boolean)
      return segments.length > 1 ? `/${segments[segments.length - 1]}` : u.pathname
    }
    return `/${url.replace(/^\//, '').replace(/\/$/, '')}`
  } catch {
    return '#'
  }
}

// ============================================================
// ProductCard (migré depuis Cards/ProductCard.jsx)
// ============================================================
function ProductCard({
  product,
  isDark,
  onViewDetails,
}: {
  product: CatalogProduct
  isDark: boolean
  onViewDetails: (p: CatalogProduct) => void
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl overflow-hidden border shadow-sm hover:shadow-lg transition-shadow cursor-pointer ${
        isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'
      }`}
      onClick={() => onViewDetails(product)}
    >
      {(product.image?.url || product.product_image?.url) && (
        <div className="relative h-48 w-full">
          <Image
            src={product.image?.url || product.product_image?.url || ''}
            alt={product.image?.alt || product.product_image?.alt || product.title || product.product_title || ""}
            fill
            className="object-contain p-4"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loader={extLoader(product.image?.url || product.product_image?.url)}
          />
        </div>
      )}
      <div className="p-5">
        <h3
          className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}
          dangerouslySetInnerHTML={{ __html: product.title || product.product_title || "" }}
        />
        {product.reference && (
          <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Réf. {product.reference}
          </p>
        )}
        {product.price && (
          <p className="text-orange-500 font-bold mb-3">{product.price}</p>
        )}
        <button
          className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
          aria-label={`Voir les détails de ${product.title || product.product_title || ""}`}
        >
          Voir les détails →
        </button>
      </div>
    </motion.div>
  )
}

// ============================================================
// Modal produit
// ============================================================
function ProductModal({
  product,
  isDark,
  onClose,
}: {
  product: CatalogProduct
  isDark: boolean
  onClose: () => void
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.title || product.product_title || ""}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={`max-w-2xl w-full rounded-2xl p-8 max-h-[90vh] overflow-y-auto shadow-2xl ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <h2
            className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
            dangerouslySetInnerHTML={{ __html: product.title || product.product_title || "" }}
          />
          <button
            onClick={onClose}
            className={`text-3xl leading-none ml-4 transition-colors ${
              isDark ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-900'
            }`}
            aria-label="Fermer"
          >
            ×
          </button>
        </div>

        {(product.image?.url || product.product_image?.url) && (
          <div className="relative h-64 w-full mb-6 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={product.image?.url || product.product_image?.url || ''}
              alt={product.image?.alt || product.product_image?.alt || product.title || product.product_title || ""}
              fill
              className="object-contain p-4"
              loader={extLoader(product.image?.url || product.product_image?.url)}
            />
          </div>
        )}

        {product.reference && (
          <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Réf. {product.reference}
          </p>
        )}
        {product.price && (
          <p className="text-orange-500 font-bold text-xl mb-4">{product.price}</p>
        )}

        {(product.content || product.modal_content) && (
          <div
            className={`prose max-w-none ${isDark ? 'prose-invert' : 'prose-gray'}`}
            dangerouslySetInnerHTML={{ __html: product.content || product.modal_content || '' }}
          />
        )}

        <div className="mt-8">
          <Link
            href="/devis"
            className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors"
          >
            Demander un devis pour ce produit
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ============================================================
// Template Catalogue (fidèle à CatalogTemplate.jsx)
// ============================================================
function CatalogTemplate({ pageData, isDark }: { pageData: SitePage; isDark: boolean }) {
  const [activeTabsBySections, setActiveTabsBySections] = useState<Record<number, number>>({})
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null)

  const catalogSections = pageData.acf?.catalog_sections as CatalogSection[] | undefined

  return (
    <div className="container mx-auto px-6 py-20 pt-32">
      <h1
        className={`text-4xl md:text-6xl font-bold text-center mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}
        dangerouslySetInnerHTML={{ __html: pageData.title?.rendered || '' }}
      />

      {pageData.content?.rendered && (
        <div
          className={`prose prose-lg max-w-none mb-16 ${isDark ? 'prose-invert' : ''}`}
          dangerouslySetInnerHTML={{ __html: pageData.content.rendered }}
        />
      )}

      {catalogSections && catalogSections.length > 0 ? (
        catalogSections.map((section, index) => (
          <div
            key={index}
            className={`mb-16 rounded-2xl p-8 shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}
          >
            <h2 className={`text-3xl font-bold mb-8 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {section.section_link ? (
                <Link
                  href={convertUrl(section.section_link)}
                  className="hover:text-orange-500 transition-colors"
                  dangerouslySetInnerHTML={{ __html: section.section_title }}
                />
              ) : (
                <span dangerouslySetInnerHTML={{ __html: section.section_title }} />
              )}
            </h2>

            {/* Produits niveau 1 */}
            {section.products && section.products.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {section.products.map((product, i) => (
                  <ProductCard key={i} product={product} isDark={isDark} onViewDetails={setSelectedProduct} />
                ))}
              </div>
            )}

            {/* Sous-sections avec onglets */}
            {section.sub_sections && section.sub_sections.length > 0 && (
              <div className="mt-12">
                <div
                  className={`flex flex-wrap gap-2 border-b-2 mb-8 ${
                    isDark ? 'border-gray-600' : 'border-gray-200'
                  }`}
                  role="tablist"
                >
                  {section.sub_sections.map((subSection, subIndex) => {
                    const isActive = (activeTabsBySections[index] ?? 0) === subIndex
                    return (
                      <motion.button
                        key={subIndex}
                        onClick={() =>
                          setActiveTabsBySections({ ...activeTabsBySections, [index]: subIndex })
                        }
                        className={`px-6 py-3 font-semibold rounded-t-lg transition-all duration-300 ${
                          isActive
                            ? 'bg-orange-500 text-white shadow-lg'
                            : isDark
                            ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        role="tab"
                        aria-selected={isActive}
                      >
                        <span
                          dangerouslySetInnerHTML={{
                            __html: subSection.sub_section_title || `Sous-section ${subIndex + 1}`,
                          }}
                        />
                        <span className="ml-2 text-xs opacity-70">
                          ({subSection.products?.length || 0})
                        </span>
                      </motion.button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {section.sub_sections.map((subSection, subIndex) => {
                    const isActive = (activeTabsBySections[index] ?? 0) === subIndex
                    if (!isActive) return null
                    return (
                      <motion.div
                        key={subIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        role="tabpanel"
                      >
                        {subSection.products && subSection.products.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {subSection.products.map((product, pi) => (
                              <ProductCard
                                key={pi}
                                product={product}
                                isDark={isDark}
                                onViewDetails={setSelectedProduct}
                              />
                            ))}
                          </div>
                        ) : (
                          <p className={`text-center py-12 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            Aucun produit dans cette sous-section
                          </p>
                        )}
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        ))
      ) : (
        <p className={`text-center py-20 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          Aucun produit disponible.
        </p>
      )}

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} isDark={isDark} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

// ============================================================
// Styles CSS pour le scroll horizontal mobile (comme Vite)
const scrollStyles = `
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
`

// ============================================================
// Template Default (fidèle à DynamicPage.jsx Vite original)
// ============================================================
function DefaultTemplate({
  pageData,
  isDark,
  slug,
  catalogSections = [],
}: {
  pageData: SitePage
  isDark: boolean
  slug: string
  catalogSections?: CatalogSection[]
}) {
  const acf = (pageData.acf || {}) as Record<string, any>

  // Texte de la page pour détecter la catégorie de produits
  const pageText = [
    pageData.title?.rendered || '',
    acf['1menu1_hero_title_main'] || '',
    acf['1menu1_hero_description'] || '',
    acf['1menu1_bento_main_title'] || '',
    pageData.content?.rendered || '',
  ].join(' ')

  // Helper pour extraire l'URL d'une image ACF (objet ou string)
  function getImageUrl(imageData: unknown): string | null {
    if (!imageData) return null
    if (typeof imageData === 'string') return imageData
    if (typeof imageData === 'object') {
      const obj = imageData as Record<string, any>
      return obj.url || obj.src || obj.sizes?.full || null
    }
    return null
  }

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Accueil', href: '/', current: false },
    { label: pageData.title?.rendered || slug, href: '#', current: true },
  ]

  return (
    <div className={`min-h-screen overflow-x-hidden ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
      <style dangerouslySetInnerHTML={{ __html: scrollStyles }} />
      {/* Hero Section */}
      <section className={`relative py-32 overflow-hidden ${isDark ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-orange-50 via-white to-orange-50'}`}>
        {acf['1menu1_hero_bg_image'] ? (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${acf['1menu1_hero_bg_image']})` }}
          />
        ) : null}
        {acf['1menu1_hero_bg_image'] && (
          <div className="absolute inset-0 bg-black/50"></div>
        )}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gonext-orange/10 border border-gonext-orange/20 mb-8">
              <svg className="w-5 h-5 text-gonext-orange mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zM14 6a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h8zM6 8a2 2 0 000 4h8a2 2 0 000-4H6z" />
              </svg>
              <span
                className="text-gonext-orange font-medium"
                dangerouslySetInnerHTML={{ __html: acf['1menu1_hero_badge'] || 'Innovation Sécurité' }}
              />
            </div>
            <h1
              className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-white"
              dangerouslySetInnerHTML={{ __html: (acf['1menu1_hero_title_main'] || pageData.title?.rendered || '') + (acf['1menu1_hero_title_color'] ? `<span class="text-gonext-orange block">${acf['1menu1_hero_title_color']}</span>` : '') }}
            />
            <p
              className="text-base md:text-lg mb-12 max-w-3xl mx-auto leading-relaxed text-white"
              dangerouslySetInnerHTML={{ __html: acf['1menu1_hero_description'] || 'Solutions de sécurité innovantes et personnalisées' }}
            />
            {/* Boutons cachés (fidèle au Vite original) */}
            <div className="hidden">
              <button className="group relative px-8 py-4 bg-gonext-orange text-white font-bold text-lg rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <span className="relative z-10" dangerouslySetInnerHTML={{ __html: acf['1menu1_hero_btn1_text'] || 'Demander un devis' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button
                className="px-8 py-4 font-bold text-lg rounded-xl border-2 border-gonext-orange text-gonext-orange hover:bg-gonext-orange hover:text-white transition-all duration-300"
                dangerouslySetInnerHTML={{ __html: acf['1menu1_hero_btn2_text'] || 'En savoir plus' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb Navigation */}
      <section className={`py-4 ${isDark ? 'bg-slate-800/50' : 'bg-white/80'} border-b ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="container mx-auto px-6">
          {/* Desktop */}
          <nav className="hidden md:flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              {breadcrumbItems.map((item, index) => (
                <li key={index} className="inline-flex items-center">
                  {index > 0 && (
                    <svg className={`w-4 h-4 mx-2 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                  {item.current ? (
                    <span className="flex items-center text-sm font-medium text-gonext-orange">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span dangerouslySetInnerHTML={{ __html: item.label }} />
                    </span>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center text-sm font-medium transition-colors duration-200 rounded-lg px-3 py-2 ${isDark ? 'text-gray-300 hover:text-white hover:bg-slate-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
                    >
                      {index === 0 && (
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                      )}
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {/* Mobile - scroll horizontal */}
          <nav className="md:hidden" aria-label="Breadcrumb Mobile">
            <div className="overflow-x-auto scrollbar-hide">
              <ol className="flex items-center space-x-2 pb-2 min-w-max">
                {breadcrumbItems.map((item, index) => (
                  <li key={index} className="flex items-center flex-shrink-0">
                    {index > 0 && (
                      <svg className={`w-3 h-3 mx-1 flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                    {item.current ? (
                      <span className={`flex items-center text-xs font-bold px-3 py-2 rounded-full ${isDark ? 'bg-gonext-orange/20 text-gonext-orange border border-gonext-orange' : 'bg-gonext-orange/10 text-gonext-orange border border-gonext-orange'}`}>
                        <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span dangerouslySetInnerHTML={{ __html: item.label }} />
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        className={`flex items-center text-xs font-medium px-3 py-2 rounded-full transition-colors duration-200 ${isDark ? 'bg-slate-700 text-gray-300 hover:text-white hover:bg-slate-600' : 'bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200'}`}
                      >
                        {index === 0 && (
                          <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                          </svg>
                        )}
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          {/* Indicateur de position */}
          <div className="mt-2 flex items-center justify-between text-xs">
            <div className={`px-2 py-1 rounded-full ${isDark ? 'bg-gonext-orange/20 text-gonext-orange' : 'bg-gonext-orange/10 text-gonext-orange'}`}>
              <svg className="w-3 h-3 inline mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="hidden sm:inline">Vous êtes ici</span>
              <span className="sm:hidden">Position</span>
            </div>
            <div className="md:hidden flex items-center space-x-1">
              <div className={`w-1 h-1 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
              <div className="w-1 h-1 rounded-full bg-gonext-orange"></div>
              <div className={`w-1 h-1 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="py-20 overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8 max-w-7xl mx-auto">
            {/* Large Card - Left */}
            <motion.div
              className={`lg:col-span-2 rounded-3xl p-4 sm:p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl min-h-[600px] lg:min-h-[700px]`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gonext-orange/20 rounded-2xl flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-gonext-orange animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 13a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L8 11.586l5.293-5.293a1 1 0 011.414 1.414l-6 6A1 1 0 018 13z" />
                    </svg>
                  </div>
                  <div>
                    <h3
                      className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
                      dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_main_title'] || 'Solution Principale' }}
                    />
                    <p
                      className={isDark ? 'text-gray-400' : 'text-gray-600'}
                      dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_main_sub'] || 'Technologie avancée' }}
                    />
                  </div>
                </div>
                <p
                  className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                  dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_main_desc'] || 'Description détaillée de notre solution principale avec ses avantages et caractéristiques uniques.' }}
                />
                <div className="mt-auto">
                  {acf['1menu1_bento_main_image'] ? (
                    <img
                      src={acf['1menu1_bento_main_image']}
                      alt={acf['1menu1_bento_main_title'] || ''}
                      className="w-full h-64 lg:h-80 object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="w-full h-64 lg:h-80 bg-gray-300 rounded-2xl flex items-center justify-center">
                      <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image non disponible</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Two Cards */}
            <div className="space-y-8">
              {/* Card 1 */}
              <motion.div
                className={`rounded-3xl p-6 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{
                  boxShadow: isDark
                    ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)'
                    : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-12 h-12 bg-gonext-orange/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gonext-orange animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4
                  className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}
                  dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_card1_title'] || 'Avantage 1' }}
                />
                <p
                  className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                  dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_card1_desc'] || 'Description du premier avantage' }}
                />
              </motion.div>

              {/* Card 2 */}
              <motion.div
                className={`rounded-3xl p-6 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{
                  boxShadow: isDark
                    ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)'
                    : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-12 h-12 bg-gonext-orange/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gonext-orange hover:animate-spin" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h4
                  className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}
                  dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_card2_title'] || 'Avantage 2' }}
                />
                <p
                  className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                  dangerouslySetInnerHTML={{ __html: acf['1menu1_bento_card2_desc'] || 'Description du second avantage' }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA téléphone (fidèle à CallToAction.jsx) */}
      <CallToAction isDark={isDark} />

      {/* Fonctionnement Section */}
      <section className={`py-20 ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2
                className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
                dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_section_title'] || 'Comment ça fonctionne ?' }}
              />
              <p
                className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_section_sub'] || 'Processus simple et efficace en 4 étapes' }}
              />
            </div>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="space-y-6">
                  {/* Étape 1 - animate-pulse */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gonext-orange rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse">
                      <span className="text-white font-bold text-lg">1</span>
                    </div>
                    <div>
                      <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step1_title'] || 'Étape 1' }} />
                      <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step1_desc'] || 'Description de la première étape' }} />
                    </div>
                  </div>
                  {/* Étape 2 - animate-bounce */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gonext-orange rounded-2xl flex items-center justify-center flex-shrink-0 animate-bounce">
                      <span className="text-white font-bold text-lg">2</span>
                    </div>
                    <div>
                      <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step2_title'] || 'Étape 2' }} />
                      <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step2_desc'] || 'Description de la deuxième étape' }} />
                    </div>
                  </div>
                  {/* Étape 3 - hover:animate-spin */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gonext-orange rounded-2xl flex items-center justify-center flex-shrink-0 hover:animate-spin">
                      <span className="text-white font-bold text-lg">3</span>
                    </div>
                    <div>
                      <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step3_title'] || 'Étape 3' }} />
                      <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step3_desc'] || 'Description de la troisième étape' }} />
                    </div>
                  </div>
                  {/* Étape 4 - hover:animate-pulse */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gonext-orange rounded-2xl flex items-center justify-center flex-shrink-0 hover:animate-pulse">
                      <span className="text-white font-bold text-lg">4</span>
                    </div>
                    <div>
                      <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step4_title'] || 'Étape 4' }} />
                      <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_fonc_step4_desc'] || 'Description de la quatrième étape' }} />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="relative">
                  {acf['1menu1_fonc_section_image'] ? (
                    <img
                      src={acf['1menu1_fonc_section_image']}
                      alt={acf['1menu1_fonc_section_title'] || 'Fonctionnement'}
                      className="w-full h-80 object-cover rounded-3xl shadow-2xl"
                    />
                  ) : (
                    <div className="w-full h-80 bg-gray-300 rounded-3xl shadow-2xl flex items-center justify-center">
                      <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image non disponible</span>
                    </div>
                  )}
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gonext-orange rounded-3xl flex items-center justify-center shadow-xl">
                    <svg className="w-12 h-12 text-white animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 13a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L8 11.586l5.293-5.293a1 1 0 011.414 1.414l-6 6A1 1 0 018 13z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <h2
              className={`text-4xl md:text-5xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}
              dangerouslySetInnerHTML={{ __html: acf['1menu1_av_section_title'] || 'Nos Avantages' }}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Avantage 1 - green */}
              <motion.div
                className={`rounded-3xl p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{ boxShadow: isDark ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)' : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)' }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-green-500 hover:animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zM14 6a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h8z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av1_title'] || 'Avantage 1' }} />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av1_desc'] || 'Description du premier avantage' }} />
              </motion.div>

              {/* Avantage 2 - red */}
              <motion.div
                className={`rounded-3xl p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{ boxShadow: isDark ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)' : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)' }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-red-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5zM10 18a3 3 0 100-6 3 3 0 000 6z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av2_title'] || 'Avantage 2' }} />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av2_desc'] || 'Description du deuxième avantage' }} />
              </motion.div>

              {/* Avantage 3 - yellow */}
              <motion.div
                className={`rounded-3xl p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{ boxShadow: isDark ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)' : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)' }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-16 h-16 bg-yellow-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-yellow-500 hover:animate-spin" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av3_title'] || 'Avantage 3' }} />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av3_desc'] || 'Description du troisième avantage' }} />
              </motion.div>

              {/* Avantage 4 - purple */}
              <motion.div
                className={`rounded-3xl p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{ boxShadow: isDark ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)' : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)' }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-purple-500 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av4_title'] || 'Avantage 4' }} />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av4_desc'] || 'Description du quatrième avantage' }} />
              </motion.div>

              {/* Avantage 5 - indigo */}
              <motion.div
                className={`rounded-3xl p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-xl`}
                whileHover={{ boxShadow: isDark ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)' : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)' }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
              >
                <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-indigo-500 hover:animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av5_title'] || 'Avantage 5' }} />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_av5_desc'] || 'Description du cinquième avantage' }} />
              </motion.div>

              {/* 6ème bloc - SecurityCard animée */}
              <SecurityCard isDark={isDark} />
            </div>
          </div>
        </div>
      </section>

      {/* ProductsRotationDynamic */}
      {catalogSections.length > 0 && (
        <ProductsRotationDynamic
          sections={catalogSections}
          pageText={pageText}
          title={acf['1menu1_sup1_title'] as string | undefined}
          description={acf['1menu1_sup1_desc'] as string | undefined}
        />
      )}

      {/* CallToAction téléphone */}
      <CallToAction isDark={isDark} />

      {/* Section supplémentaire 1 - Choix */}
      <section className={`py-20 overflow-x-hidden ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="container mx-auto px-4 sm:px-6 max-w-full">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2
                className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
                dangerouslySetInnerHTML={{ __html: acf['1menu1_choix_section_title'] || 'Pourquoi nous choisir ?' }}
              />
              <p
                className={`text-lg sm:text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                dangerouslySetInnerHTML={{ __html: acf['1menu1_choix_section_sub'] || 'Notre expertise à votre service' }}
              />
            </div>
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16">
              {/* Card CG1 - orange icon */}
              <motion.div
                className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 ${isDark ? 'bg-slate-900 border border-slate-700' : 'bg-gray-50 border border-gray-200'} shadow-xl min-h-[350px] sm:min-h-[450px] lg:min-h-[600px] w-full max-w-full overflow-hidden`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gonext-orange/20 rounded-2xl flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-gonext-orange hover:animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_cg1_title'] || 'Expertise' }} />
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_cg1_sub'] || 'Professionnelle' }} />
                  </div>
                </div>
                <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_cg1_desc'] || 'Description de notre expertise et de notre savoir-faire dans le domaine de la sécurité.' }} />
                <div className="mt-auto">
                  {(() => {
                    const imgUrl = getImageUrl(acf['1menu1_cg1_image'])
                    return imgUrl ? (
                      <Image src={imgUrl} alt={acf['1menu1_cg1_title'] || 'Expertise'} width={600} height={288} className="w-full h-64 lg:h-72 object-cover rounded-2xl" loader={extLoader(imgUrl)} />
                    ) : (
                      <div className="w-full h-64 lg:h-72 bg-gray-300 rounded-2xl flex items-center justify-center">
                        <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image non disponible</span>
                      </div>
                    )
                  })()}
                </div>
              </motion.div>

              {/* Card CG2 - green icon */}
              <motion.div
                className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 ${isDark ? 'bg-slate-900 border border-slate-700' : 'bg-gray-50 border border-gray-200'} shadow-xl min-h-[350px] sm:min-h-[450px] lg:min-h-[600px] w-full max-w-full overflow-hidden`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-green-500 hover:animate-spin" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_cg2_title'] || 'Qualité' }} />
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_cg2_sub'] || 'Garantie' }} />
                  </div>
                </div>
                <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_cg2_desc'] || "Description de notre engagement qualité et de nos certifications." }} />
                <div className="mt-auto">
                  {(() => {
                    const imgUrl = getImageUrl(acf['1menu1_cg2_image'])
                    return imgUrl ? (
                      <Image src={imgUrl} alt={acf['1menu1_cg2_title'] || 'Qualité'} width={600} height={288} className="w-full h-64 lg:h-72 object-cover rounded-2xl" loader={extLoader(imgUrl)} />
                    ) : (
                      <div className="w-full h-64 lg:h-72 bg-gray-300 rounded-2xl flex items-center justify-center">
                        <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image non disponible</span>
                      </div>
                    )
                  })()}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section supplémentaire 2 - Intégration */}
      <section className="py-20 overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6 max-w-full">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2
                className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
                dangerouslySetInnerHTML={{ __html: acf['1menu1_inte_title'] || 'Intégration' }}
              />
              <p
                className={`text-lg sm:text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                dangerouslySetInnerHTML={{ __html: acf['1menu1_inte_sub'] || 'Solutions sur mesure' }}
              />
            </div>
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
              <div>
                <div className="space-y-6">
                  <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_inte_para1'] || "Premier paragraphe décrivant notre approche d'intégration." }} />
                  <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_inte_para2'] || 'Second paragraphe détaillant nos méthodes et processus.' }} />
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {(Array.isArray(acf['1menu1_inte_labels']) && acf['1menu1_inte_labels'].length > 0
                      ? acf['1menu1_inte_labels']
                      : ['Innovation', 'Sécurité', 'Fiabilité', 'Support']
                    ).map((label: string, index: number) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gonext-orange rounded-xl flex items-center justify-center">
                          <svg className="w-5 h-5 text-white animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                            <path d={index === 0 ? 'M10 12a2 2 0 100-4 2 2 0 000 4z' : 'M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z'} />
                          </svg>
                        </div>
                        <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: label }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <div className="relative">
                  <motion.div
                    className={`rounded-3xl p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-2xl min-h-[500px] lg:min-h-[600px] flex flex-col`}
                    whileHover={{
                      boxShadow: isDark
                        ? '0 20px 40px -12px rgba(242, 132, 0, 0.7), 0 0 40px rgba(242, 132, 0, 0.5), 0 0 60px rgba(242, 132, 0, 0.3), inset 0 0 1px rgba(242, 132, 0, 0.4)'
                        : '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 25px rgba(242, 132, 0, 0.25), 0 0 40px rgba(242, 132, 0, 0.15)',
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' as const }}
                  >
                    <div className="flex-1">
                      {acf['1menu1_inte_card_image'] ? (
                        <Image src={acf['1menu1_inte_card_image']} alt={acf['1menu1_inte_card_title'] || ''} width={600} height={320} className="w-full h-64 lg:h-80 object-cover rounded-2xl mb-6" loader={extLoader(acf['1menu1_inte_card_image'])} />
                      ) : (
                        <div className="w-full h-64 lg:h-80 bg-gray-300 rounded-2xl mb-6 flex items-center justify-center">
                          <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>Image non disponible</span>
                        </div>
                      )}
                    </div>
                    <div className="text-center mt-auto">
                      <h4 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: acf['1menu1_inte_card_title'] || 'Innovation' }} />
                      <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: acf['1menu1_inte_card_desc'] || 'Technologies de pointe pour votre sécurité' }} />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA final avec stats */}
      <section className={`py-20 ${isDark ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-orange-50 via-white to-orange-50'}`}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
              dangerouslySetInnerHTML={{
                __html: (acf['1menu1_cta1_part1'] || 'Prêt à sécuriser') +
                  (acf['1menu1_cta1_part2_color']
                    ? `<span class="text-gonext-orange block">${acf['1menu1_cta1_part2_color']}</span>`
                    : '<span class="text-gonext-orange block">votre entreprise ?</span>'),
              }}
            />
            <p
              className={`text-xl mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
              dangerouslySetInnerHTML={{ __html: acf['1menu1_cta1_desc_main'] || 'Contactez-nous pour un audit gratuit et un devis personnalisé' }}
            />
            <p
              className={`text-lg mb-12 ${isDark ? 'text-gray-400' : 'text-gray-700'}`}
              dangerouslySetInnerHTML={{ __html: acf['1menu1_cta1_desc_sec'] || 'Nos experts sont à votre disposition pour vous conseiller' }}
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {([
                { val: '1menu1_cta1_stat1_value', lbl: '1menu1_cta1_stat1_label', def_val: '500+', def_lbl: 'Clients satisfaits' },
                { val: '1menu1_cta1_stat2_value', lbl: '1menu1_cta1_stat2_label', def_val: '15+', def_lbl: "Années d'expérience" },
                { val: '1menu1_cta1_stat3_value', lbl: '1menu1_cta1_stat3_label', def_val: '24/7', def_lbl: 'Support technique' },
                { val: '1menu1_cta1_stat4_value', lbl: '1menu1_cta1_stat4_label', def_val: '99%', def_lbl: 'Taux de satisfaction' },
              ] as { val: string; lbl: string; def_val: string; def_lbl: string }[]).map((s, i) => (
                <div key={i} className="text-center">
                  <div
                    className="text-3xl font-bold text-gonext-orange mb-2"
                    dangerouslySetInnerHTML={{ __html: (acf[s.val] as string) || s.def_val }}
                  />
                  <div
                    className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                    dangerouslySetInnerHTML={{ __html: (acf[s.lbl] as string) || s.def_lbl }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contenu HTML natif */}
      {pageData.content?.rendered && (
        <section className="py-12">
          <div className="container mx-auto px-6">
            <div
              className={`prose prose-lg max-w-none ${isDark ? 'prose-invert' : 'prose-gray'}`}
              dangerouslySetInnerHTML={{ __html: pageData.content.rendered }}
            />
          </div>
        </section>
      )}
    </div>
  )
}

// ============================================================
// Template HeroSection (fidèle à HeroSectionTemplate.jsx)
// ============================================================
function HeroSectionTemplate({ pageData, isDark }: { pageData: SitePage; isDark: boolean }) {
  const acf = (pageData.acf || {}) as Record<string, any>

  const parseCategories = (text: string): string[] => {
    if (!text) return []
    return text.split(/[,•]/).map((c: string) => c.trim()).filter((c: string) => c.length > 0)
  }
  const categories = parseCategories(acf.hero_categories || '')

  return (
    <div className="min-h-screen">
      {/* Hero avec image */}
      <section className={`relative py-20 pt-32 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              {acf.hero_title && (
                <h1
                  className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                  dangerouslySetInnerHTML={{ __html: acf.hero_title }}
                />
              )}
              {acf.hero_subtitle && (
                <p
                  className={`text-lg md:text-xl mb-8 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                  dangerouslySetInnerHTML={{ __html: acf.hero_subtitle }}
                />
              )}
              <div className="flex flex-wrap gap-4 mb-8">
                {acf.hero_primary_button_text && acf.hero_primary_button_link && (
                  <motion.a
                    href={acf.hero_primary_button_link}
                    className="inline-block px-8 py-4 bg-orange-500 text-white font-bold text-lg rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    dangerouslySetInnerHTML={{ __html: acf.hero_primary_button_text }}
                  />
                )}
                {acf.hero_secondary_button_text && acf.hero_secondary_button_link && (
                  <motion.a
                    href={acf.hero_secondary_button_link}
                    className={`inline-block px-8 py-4 border-2 font-bold text-lg rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 ${
                      isDark
                        ? 'border-white text-white hover:bg-white hover:text-gray-900'
                        : 'border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    dangerouslySetInnerHTML={{ __html: acf.hero_secondary_button_text }}
                  />
                )}
              </div>
              {categories.length > 0 && (
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {categories.map((cat, i) => (
                    <span key={i}>
                      {i > 0 && <span className="mx-2">•</span>}
                      <span dangerouslySetInnerHTML={{ __html: cat }} />
                    </span>
                  ))}
                </p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              {acf.hero_image?.url ? (
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={acf.hero_image.url}
                    alt={acf.hero_image.alt || acf.hero_title || 'Hero'}
                    width={acf.hero_image.width || 800}
                    height={acf.hero_image.height || 600}
                    className="w-full h-auto object-cover"
                    loader={extLoader(acf.hero_image.url)}
                  />
                </div>
              ) : (
                <div className={`flex items-center justify-center h-96 rounded-2xl ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                  <span className={isDark ? 'text-gray-600' : 'text-gray-400'}>Image non disponible</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {pageData.content?.rendered && (
        <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="container mx-auto px-4 lg:px-6">
            <div
              className={`prose prose-lg max-w-none ${isDark ? 'prose-invert' : ''}`}
              dangerouslySetInnerHTML={{ __html: pageData.content.rendered }}
            />
          </div>
        </section>
      )}
    </div>
  )
}

// ============================================================
// Template Système Alarme (fidèle à SystemeAlarmeTemplate.jsx)
// ============================================================
function SystemeAlarmeTemplate({ pageData, isDark }: { pageData: SitePage; isDark: boolean }) {
  const acf = (pageData.acf || {}) as Record<string, any>

  const getImgUrl = (field: any): string | undefined => {
    if (!field) return undefined
    if (typeof field === 'string') return field
    return field.url
  }
  const getImgAlt = (field: any, fallback: string): string => {
    if (!field) return fallback
    if (typeof field === 'string') return fallback
    return field.alt || fallback
  }

  const BentoSection = ({
    bg = '',
    title,
    children,
  }: {
    bg?: string
    title?: string
    children: React.ReactNode
  }) => (
    <section className={`py-20 ${bg || (isDark ? 'bg-slate-900' : 'bg-gray-50')}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {title && (
            <div className="text-center mb-16">
              <h2
                className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  )

  const Card = ({ className = '', children }: { className?: string; children: React.ReactNode }) => (
    <div
      className={`rounded-3xl p-8 shadow-xl ${
        isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
      } ${className}`}
    >
      {children}
    </div>
  )

  const CardAlt = ({ className = '', children }: { className?: string; children: React.ReactNode }) => (
    <div
      className={`rounded-3xl p-8 shadow-xl ${
        isDark ? 'bg-slate-900 border border-slate-700' : 'bg-gray-50 border border-gray-200'
      } ${className}`}
    >
      {children}
    </div>
  )

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Hero */}
      <section
        className={`relative py-32 overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
            : 'bg-gradient-to-br from-orange-50 via-white to-orange-50'
        }`}
      >
        {acf.hero_background_image && (
          <div className="absolute inset-0">
            <Image
              src={getImgUrl(acf.hero_background_image) || ''}
              alt={getImgAlt(acf.hero_background_image, 'Background')}
              fill
              className="object-cover"
              loader={extLoader(getImgUrl(acf.hero_background_image))}
            />
            <div className={`absolute inset-0 ${isDark ? 'bg-slate-900/80' : 'bg-white/80'}`} />
          </div>
        )}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-8">
              <svg className="w-5 h-5 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span
                className="text-orange-500 font-medium"
                dangerouslySetInnerHTML={{ __html: acf.hero_badge || "Système d'Alarme Professionnel" }}
              />
            </div>
            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              <span dangerouslySetInnerHTML={{ __html: acf.hero_title || "Système d'alarme" }} />
              <span
                className="text-orange-500 block"
                dangerouslySetInnerHTML={{ __html: acf.hero_title_highlight || "professionnels à Aix-en-Provence !" }}
              />
            </h1>
            <p
              className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
              dangerouslySetInnerHTML={{
                __html: acf.hero_description || "Pour dormir l'esprit tranquille, vous souhaitez être certain que votre commerce et vos locaux professionnels sont protégés contre les intrusions.",
              }}
            />
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              {acf.hero_button1_link && (
                <a
                  href={acf.hero_button1_link}
                  className="group relative px-8 py-4 bg-orange-500 text-white font-bold text-lg rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 inline-block text-center"
                  dangerouslySetInnerHTML={{ __html: acf.hero_button1_text || "Je souhaite un système d'alarme" }}
                />
              )}
              {acf.hero_button2_link && (
                <a
                  href={acf.hero_button2_link}
                  className="px-8 py-4 font-bold text-lg rounded-xl border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 inline-block text-center"
                  dangerouslySetInnerHTML={{ __html: acf.hero_button2_text || "Je contacte un expert" }}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bento 1 — Protection */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <Card className="lg:col-span-2">
              <div className="flex flex-col h-full">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5zM10 18a3 3 0 100-6 3 3 0 000 6z" />
                    </svg>
                  </div>
                  <div>
                    <h3
                      className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
                      dangerouslySetInnerHTML={{ __html: acf.bento1_main_title || 'Protection Efficace' }}
                    />
                    <p
                      className={isDark ? 'text-gray-400' : 'text-gray-600'}
                      dangerouslySetInnerHTML={{ __html: acf.bento1_main_subtitle || 'Dissuasion et prévention' }}
                    />
                  </div>
                </div>
                <p
                  className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                  dangerouslySetInnerHTML={{ __html: acf.bento1_main_description || "Ils dissuaderont efficacement toute tentative de cambriolage." }}
                />
                {acf.bento1_main_image && (
                  <div className="mt-auto relative h-48 rounded-2xl overflow-hidden">
                    <Image
                      src={getImgUrl(acf.bento1_main_image) || ''}
                      alt={getImgAlt(acf.bento1_main_image, "Système d'alarme")}
                      fill
                      className="object-cover"
                      loader={extLoader(getImgUrl(acf.bento1_main_image))}
                    />
                  </div>
                )}
              </div>
            </Card>
            <div className="space-y-8">
              <Card>
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4
                  className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}
                  dangerouslySetInnerHTML={{ __html: acf.bento1_card1_title || 'Nos experts répondent' }}
                />
                <p
                  className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                  dangerouslySetInnerHTML={{ __html: acf.bento1_card1_description || 'Nos experts répondent à toutes vos questions.' }}
                />
              </Card>
              <Card>
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <h4
                  className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}
                  dangerouslySetInnerHTML={{ __html: acf.bento1_card2_title || 'Service Complet' }}
                />
                <p
                  className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                  dangerouslySetInnerHTML={{ __html: acf.bento1_card2_description || 'Installation, maintenance et télésurveillance.' }}
                />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <BentoSection
        bg={isDark ? 'bg-slate-800' : 'bg-white'}
        title={acf.expertise_title || "Gonext Security : Votre spécialiste des systèmes d'alarme à Aix-en-Provence"}
      >
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <CardAlt className="lg:col-span-2">
            <div className="space-y-6">
              <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf.expertise_paragraph1 || '' }} />
              <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: acf.expertise_paragraph2 || '' }} />
            </div>
          </CardAlt>
          <CardAlt className="lg:col-span-2 flex items-center justify-center">
            {acf.expertise_image && (
              <div className="relative w-full h-64 rounded-2xl overflow-hidden">
                <Image src={getImgUrl(acf.expertise_image) || ''} alt={getImgAlt(acf.expertise_image, "Gonext Security")} fill className="object-cover" loader={extLoader(getImgUrl(acf.expertise_image))} />
              </div>
            )}
          </CardAlt>
        </div>
      </BentoSection>

      <CTASection
        title="Prêt à sécuriser votre espace ?"
        subtitle="Contactez-nous pour un audit gratuit et un devis personnalisé."
        button1Text="Demander un devis"
        button1Link="/devis"
        isDark={isDark}
      />

      {/* Sections répétitives: professional, centrale, detection_ext, detection_perim, detection_int, detection_vol, installation, trust */}
      {([
        {
          title: acf.professional_title || 'Protection Efficace',
          subtitle: acf.professional_subtitle,
          p1: acf.professional_paragraph1,
          p2: acf.professional_paragraph2,
          img: acf.professional_image,
          highlight: acf.professional_highlight_title,
          highlightDesc: acf.professional_highlight_description,
          badge: '24/7',
          badgeTitle: acf.professional_badge_title || 'Fonctionnement Continu',
          badgeSub: acf.professional_badge_subtitle,
          bg: '',
        },
        {
          title: acf.centrale_title || "Centrale d'alarme",
          p1: acf.centrale_paragraph1,
          p2: acf.centrale_paragraph2,
          img: acf.centrale_image,
          bg: isDark ? 'bg-slate-800' : 'bg-white',
        },
        {
          title: acf.detection_ext_title || "Détectez les intrusions avant qu'elles ne se produisent !",
          p1: acf.detection_ext_paragraph1,
          p2: acf.detection_ext_paragraph2,
          img: acf.detection_ext_image,
          ctaText: acf.detection_ext_cta_text,
          ctaLink: acf.detection_ext_cta_link,
          ctaBtn: acf.detection_ext_cta_button,
          bg: '',
        },
        {
          title: acf.detection_perim_title || 'Renforcez la sécurité de votre périmètre extérieur !',
          p1: acf.detection_perim_paragraph1,
          p2: acf.detection_perim_paragraph2,
          p3: acf.detection_perim_paragraph3,
          img: acf.detection_perim_image,
          imgLeft: true,
          bg: isDark ? 'bg-slate-800' : 'bg-white',
        },
        {
          title: acf.detection_int_title || "Optimisez la sécurité de votre intérieur !",
          p1: acf.detection_int_paragraph1,
          p2: acf.detection_int_paragraph2,
          p3: acf.detection_int_paragraph3,
          img: acf.detection_int_image,
          imgLeft: true,
          ctaText: acf.detection_int_cta_text,
          ctaLink: acf.detection_int_cta_link,
          ctaBtn: acf.detection_int_cta_button,
          bg: '',
        },
        {
          title: acf.detection_vol_title || 'Maximisez la sécurité de vos locaux !',
          p1: acf.detection_vol_paragraph1,
          p2: acf.detection_vol_paragraph2,
          img: acf.detection_vol_image,
          bg: isDark ? 'bg-slate-800' : 'bg-white',
        },
        {
          title: acf.installation_title || 'Installation et Maintenance Professionnelle',
          subtitle: acf.installation_subtitle,
          p1: acf.installation_paragraph1,
          p2: acf.installation_paragraph2,
          img: acf.installation_image,
          imgLeft: true,
          badgeTitle: acf.installation_badge_title || 'Service Premium',
          badgeSub: acf.installation_badge_subtitle,
          bg: '',
        },
        {
          title: acf.trust_title || 'Faites confiance à Gonext Security !',
          p1: acf.trust_paragraph1,
          p2: acf.trust_paragraph2,
          img: acf.trust_image,
          ctaText: acf.trust_cta_text,
          ctaLink: acf.trust_cta_link,
          ctaBtn: acf.trust_cta_button,
          bg: '',
        },
      ] as any[]).map((s, i) => (
        <section key={i} className={`py-20 ${s.bg || (isDark ? 'bg-slate-900' : 'bg-gray-50')}`}>
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              {(s.title || s.subtitle) && (
                <div className="text-center mb-16">
                  {s.title && (
                    <h2
                      className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
                      dangerouslySetInnerHTML={{ __html: s.title }}
                    />
                  )}
                  {s.subtitle && (
                    <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: s.subtitle }} />
                  )}
                </div>
              )}
              <div className={`grid grid-cols-1 ${s.img ? 'lg:grid-cols-3' : 'lg:grid-cols-1'} gap-8`}>
                {/* Image (left if imgLeft) */}
                {s.imgLeft && s.img && (
                  <div className={`rounded-3xl p-8 shadow-xl flex items-center justify-center ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'}`}>
                    <div className="relative w-full h-80 rounded-2xl overflow-hidden">
                      <Image src={getImgUrl(s.img) || ''} alt={getImgAlt(s.img, s.title || '')} fill className="object-cover" loader={extLoader(getImgUrl(s.img))} />
                    </div>
                  </div>
                )}
                {/* Text */}
                <div className={`rounded-3xl p-8 shadow-xl ${s.img ? 'lg:col-span-2' : ''} ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'}`}>
                  <div className="space-y-6">
                    {s.p1 && <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: s.p1 }} />}
                    {s.highlight && (
                      <div className="border-l-4 border-orange-500 pl-6">
                        <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: s.highlight }} />
                        {s.highlightDesc && <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: s.highlightDesc }} />}
                      </div>
                    )}
                    {s.p2 && <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: s.p2 }} />}
                    {s.p3 && <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: s.p3 }} />}
                    {(s.badge || s.badgeTitle) && (
                      <div className="flex items-center space-x-4 pt-4">
                        <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                          {s.badge ? (
                            <span className="text-white font-bold text-2xl">{s.badge}</span>
                          ) : (
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <div>
                          {s.badgeTitle && <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} dangerouslySetInnerHTML={{ __html: s.badgeTitle }} />}
                          {s.badgeSub && <p className={isDark ? 'text-gray-400' : 'text-gray-600'} dangerouslySetInnerHTML={{ __html: s.badgeSub }} />}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {/* Image (right if not imgLeft) */}
                {!s.imgLeft && s.img && (
                  <div className={`rounded-3xl p-8 shadow-xl flex items-center justify-center ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'}`}>
                    <div className="relative w-full h-64 lg:h-80 rounded-2xl overflow-hidden">
                      <Image src={getImgUrl(s.img) || ''} alt={getImgAlt(s.img, s.title || '')} fill className="object-cover" loader={extLoader(getImgUrl(s.img))} />
                    </div>
                  </div>
                )}
              </div>
              {(s.ctaText || s.ctaLink) && (
                <div className="text-center mt-12">
                  {s.ctaText && (
                    <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: s.ctaText }} />
                  )}
                  {s.ctaLink && (
                    <a href={s.ctaLink} className="group relative px-8 py-4 bg-orange-500 text-white font-bold text-lg rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 inline-block text-center">
                      <span className="relative z-10" dangerouslySetInnerHTML={{ __html: s.ctaBtn || 'Nous contacter' }} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

// ============================================================
// Template Solutions (fidèle à SolutionsTemplate.jsx)
// ============================================================
function SolutionsTemplate({ pageData, isDark }: { pageData: SitePage; isDark: boolean }) {
  const acf = (pageData.acf || {}) as Record<string, any>
  const [selectedPackItem, setSelectedPackItem] = useState(0)
  const [selectedPeripherique, setSelectedPeripherique] = useState(0)
  const [selectedConnexion, setSelectedConnexion] = useState(0)

  const packItems = buildPackItems(acf)
  const peripheriques = buildPeripheriques(acf)
  const connexionMaison = buildConnexionMaison(acf)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20 pt-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                {acf.hero_titre ? (
                  <>
                    {acf.hero_titre.split(' pour votre protection')[0]} <br />
                    <span className="text-orange-500">pour votre protection</span>
                  </>
                ) : (
                  <>
                    <span dangerouslySetInnerHTML={{ __html: pageData.title?.rendered || 'Nos Solutions' }} />{' '}
                    <br />
                    <span className="text-orange-500">pour votre protection</span>
                  </>
                )}
              </h1>
              <p
                className="text-gray-600 mb-6 text-lg"
                dangerouslySetInnerHTML={{
                  __html: acf.hero_sous_titre || "Nous installons le système de sécurité sans fil le plus primé en Europe",
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl h-96 flex items-center justify-center overflow-hidden"
            >
              {acf.hero_image?.url ? (
                <div className="relative w-full h-96">
                  <Image
                    src={acf.hero_image.url}
                    alt={acf.hero_image.alt || 'Matériel de sécurité'}
                    fill
                    className="object-cover rounded-2xl"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    loader={extLoader(acf.hero_image.url)}
                  />
                </div>
              ) : (
                <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center">
                  <span className="text-gray-400">Image Hero</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              <span dangerouslySetInnerHTML={{ __html: acf.section_titre || "Des solutions efficaces et professionnelles pour surveiller votre" }} />
              <br />
              <span
                className="text-orange-500"
                dangerouslySetInnerHTML={{ __html: acf.section_titre_couleur || "logement ou vos locaux professionnels" }}
              />
            </h2>
          </motion.div>

          {/* Packs */}
          <div className="mb-20">
            <motion.h3
              className="text-2xl font-bold text-orange-500 mb-8 uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              dangerouslySetInnerHTML={{ __html: acf.pack_section_titre || "Le contenu de vos packs" }}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-7 gap-6 mb-12">
              {packItems.map((item, index) => (
                <SelectableCard
                  key={index}
                  item={item}
                  index={index}
                  isSelected={selectedPackItem === index}
                  onClick={setSelectedPackItem}
                />
              ))}
            </div>
            {packItems[selectedPackItem] && (
              <ItemDetailView item={packItems[selectedPackItem]} itemKey={`pack-${selectedPackItem}`} />
            )}
          </div>

          {/* Périphériques */}
          <div className="mb-20">
            <motion.h3
              className="text-2xl font-bold text-orange-500 mb-8 uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              dangerouslySetInnerHTML={{ __html: acf.peripheriques_section_titre || "En option les périphériques extérieurs" }}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {peripheriques.map((item, index) => (
                <SelectableCard
                  key={index}
                  item={item}
                  index={index}
                  isSelected={selectedPeripherique === index}
                  onClick={setSelectedPeripherique}
                />
              ))}
            </div>
            {peripheriques[selectedPeripherique] && (
              <ItemDetailView item={peripheriques[selectedPeripherique]} itemKey={`peripherique-${selectedPeripherique}`} />
            )}
          </div>

          {/* CTA */}
          <CTASection
            title="Prêt à sécuriser votre espace ?"
            subtitle="Contactez-nous pour un audit gratuit et un devis personnalisé."
            button1Text="Demander un devis"
            button1Link="/devis"
            isDark={isDark}
          />

          {/* Connexion Maison */}
          <div className="mb-20">
            <motion.h3
              className="text-2xl font-bold text-orange-500 mb-8 uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              dangerouslySetInnerHTML={{ __html: acf.connexion_section_titre || "Connecter votre maison" }}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6 mb-12">
              {connexionMaison.map((item, index) => (
                <SelectableCard
                  key={index}
                  item={item}
                  index={index}
                  isSelected={selectedConnexion === index}
                  onClick={setSelectedConnexion}
                />
              ))}
            </div>
            {connexionMaison[selectedConnexion] && (
              <ItemDetailView item={connexionMaison[selectedConnexion]} itemKey={`connexion-${selectedConnexion}`} />
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

// ============================================================
// Template Télésurveillance (fidèle à TelesurveillanceTemplate.jsx)
// ============================================================
function TelesurveillanceTemplate({ pageData, isDark }: { pageData: SitePage; isDark: boolean }) {
  const acf = (pageData.acf || {}) as Record<string, any>

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
      <HeroSectionDynamic
        badge={acf.hero_badge || 'Service Télésurveillance'}
        badgeIcon={acf.hero_badge_icon || 'telesurveillance'}
        title={acf.hero_title || 'Télésurveillance'}
        titleHighlight={acf.hero_title_highlight || 'Professionnelle'}
        description={acf.hero_description || 'GONEXT Security est agrée à la CNAPS et vous propose un service de Télésurveillance professionnelle et certifiée Apsad'}
        button1Text={acf.hero_button1_text || 'Je souhaite un service de télésurveillance'}
        button1Link={acf.hero_button1_link}
        button2Text={acf.hero_button2_text || 'Je contacte un expert'}
        button2Link={acf.hero_button2_link}
        isDark={isDark}
      />

      <BentoGridSection
        mainCard={{
          icon: acf.bento_main_icon || 'M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z',
          title: acf.bento_main_title || 'Protection Continue',
          subtitle: acf.bento_main_subtitle || '24h/24 et 7j/7',
          description: acf.bento_main_description || "Votre tranquillité d'esprit est notre priorité. Avec notre service de télésurveillance hautement qualifié...",
          image: acf.bento_main_image,
        }}
        card1={{
          icon: acf.bento_card1_icon || 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
          title: acf.bento_card1_title || 'Certification APSAD',
          description: acf.bento_card1_desc || 'Centres certifiés APSAD P3 et P5 pour une sécurité maximale.',
        }}
        card2={{
          icon: acf.bento_card2_icon || 'M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z',
          title: acf.bento_card2_title || 'Intervention Rapide',
          description: acf.bento_card2_desc || "Contact direct avec les forces de l'ordre pour une intervention efficace.",
        }}
        isDark={isDark}
      />

      <TwoColumnSection
        title={acf.certification_title || 'Certification et qualité de service'}
        subtitle={acf.certification_subtitle || 'Chez Gonext Security, nous sommes fiers d\'être agréés par la CNAPS'}
        leftContent={{
          paragraphs: [
            acf.certification_para1 || "Chez Gonext Security, nous sommes fiers d'être agréés par la CNAPS, ce qui atteste de notre expertise et de notre conformité aux normes de sécurité les plus élevées.",
            acf.certification_para2 || 'Les centres de télésurveillance que nous proposons sont tous certifiés APSAD P3 et P5, répondant ainsi aux normes de sécurité les plus strictes.',
            acf.certification_para3 || 'Même pendant les périodes de confinement, nos centres sont restés opérationnels et ont géré avec succès plusieurs centaines de déclenchements.',
          ],
          highlight: {
            title: acf.certification_highlight_title || 'Nos experts répondent à toutes vos questions',
            subtitle: acf.certification_highlight_sub || 'Du début à la fin de votre projet',
          },
        }}
        rightImage={acf.certification_image}
        rightImageBadge={acf.certification_badge || 'APSAD'}
        isDark={isDark}
      />

      <CTASection
        title={acf.cta_title || 'Prêt à renforcer votre sécurité ?'}
        subtitle={acf.cta_subtitle || 'Devis en ligne - Renseignez vos besoins et nous vous proposerons la solution la plus adaptée pour vous !'}
        button1Text={acf.cta_button1_text || 'Nous contacter'}
        button1Link={acf.cta_button1_link || '/contact'}
        button2Text={acf.cta_button2_text || 'Devis en ligne'}
        button2Link={acf.cta_button2_link || '/devis'}
        isDark={isDark}
      />

      <ThreeCardsSection
        title={acf.tech_section_title || 'Technologies Avancées'}
        cards={[
          {
            icon: acf.tech_card1_icon || 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
            title: acf.tech_card1_title || 'Intelligence Artificielle',
            description: acf.tech_card1_desc || "Certains de nos partenaires disposent même de centres de télésurveillance spécialisés dans l'intelligence artificielle.",
            features: [
              acf.tech_card1_feature1 || "Analyse d'images intelligentes",
              acf.tech_card1_feature2 || 'Détection automatique',
              acf.tech_card1_feature3 || 'Technologies de pointe',
            ],
          },
          {
            icon: acf.tech_card2_icon || 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
            title: acf.tech_card2_title || 'Protection des Données',
            description: acf.tech_card2_desc || 'Nos serveurs, situés en France, assurent une protection totale de vos données.',
            features: [
              acf.tech_card2_feature1 || 'Serveurs en France',
              acf.tech_card2_feature2 || 'Protection totale des données',
              acf.tech_card2_feature3 || 'Respect de la vie privée',
            ],
          },
          {
            icon: acf.tech_card3_icon || 'M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z',
            title: acf.tech_card3_title || 'Surveillance Continue',
            description: acf.tech_card3_desc || 'La télésurveillance offre une protection continue, 24h/24 et 7j/7.',
            features: [
              acf.tech_card3_feature1 || 'Protection 24h/24 et 7j/7',
              acf.tech_card3_feature2 || "Tranquillité d'esprit",
              acf.tech_card3_feature3 || 'Intervention rapide',
            ],
          },
        ]}
        isDark={isDark}
      />

      <FourServicesSection
        title={acf.services_title || 'Services complémentaires'}
        subtitle={acf.services_subtitle || 'En plus de la surveillance à distance, nous proposons une gamme de services complémentaires'}
        services={[
          {
            icon: acf.service1_icon || 'M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z',
            title: acf.service1_title || 'Surveillance des caméras',
            description: acf.service1_desc || 'Monitoring continu de vos caméras de sécurité',
          },
          {
            icon: acf.service2_icon || 'M4 8V6a6 6 0 1112 0v2h1a2 2 0 012 2v8a2 2 0 01-2 2H3a2 2 0 01-2-2v-8a2 2 0 012-2h1z',
            title: acf.service2_title || 'Gestion des alertes',
            description: acf.service2_desc || 'Traitement des alarmes et événements en temps réel',
          },
          {
            icon: acf.service3_icon || 'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z',
            title: acf.service3_title || 'Assistance personnalisée',
            description: acf.service3_desc || 'Support technique à votre disposition',
          },
          {
            icon: acf.service4_icon || 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
            title: acf.service4_title || 'Support technique',
            description: acf.service4_desc || 'Assistance complète pour vos systèmes',
          },
        ]}
        isDark={isDark}
      />
    </div>
  )
}

// ============================================================
// Template contenu pré-rendu (pages sans données ACF)
// ============================================================
function PreRenderedTemplate({ pageData, isDark }: { pageData: SitePage; isDark: boolean }) {
  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {pageData.content?.rendered && (
        <div
          dangerouslySetInnerHTML={{ __html: pageData.content.rendered }}
        />
      )}
    </div>
  )
}

// ============================================================
// Composant principal — sélection du template
// ============================================================
export default function DynamicPage({ pageData, slug, catalogSections = [] }: DynamicPageProps) {
  const { isDark } = useTheme()
  const templateType = pageData.template_type
  const acf = (pageData.acf || {}) as Record<string, unknown>
  const hasAcfData = acf && Object.keys(acf).some(k => k !== 'catalog_sections')

  if (templateType === 'catalog' || acf.catalog_sections) {
    return <CatalogTemplate pageData={pageData} isDark={isDark} />
  }

  if (!hasAcfData && pageData.content?.rendered) {
    return <PreRenderedTemplate pageData={pageData} isDark={isDark} />
  }

  if (templateType === 'solutions') {
    return <SolutionsTemplate pageData={pageData} isDark={isDark} />
  }

  if (templateType === 'telesurveillance') {
    return <TelesurveillanceTemplate pageData={pageData} isDark={isDark} />
  }

  if (templateType === 'systeme-alarme' || templateType === 'alarme' || templateType === 'page-dynamiqueTROIS') {
    return <SystemeAlarmeTemplate pageData={pageData} isDark={isDark} />
  }

  if (templateType === 'hero-section') {
    return <HeroSectionTemplate pageData={pageData} isDark={isDark} />
  }

  // Fallback title-based detection (same as original DynamicPageRefactored)
  const titleText = (pageData.title?.rendered || '') + (typeof pageData.title === 'string' ? pageData.title : '')
  if (titleText.toLowerCase().includes('solution')) {
    return <SolutionsTemplate pageData={pageData} isDark={isDark} />
  }

  return <DefaultTemplate pageData={pageData} isDark={isDark} slug={slug} catalogSections={catalogSections} />
}
