'use client'

/**
 * app/produits/ProductsClient.tsx
 * Design fidèle à ProductsPage.jsx (Vite) — filtres, tabs, modal magazine
 */

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/components/ui/ThemeProvider'
import type { CatalogSection, CatalogProduct } from '@/lib/wordpress'

interface ProductsClientProps {
  sections: CatalogSection[]
  updatedAt?: string
}

// ─── Modal produit (style magazine, 2 colonnes) ──────────────────────────────

function ProductModal({
  product,
  isDark,
  onClose,
}: {
  product: CatalogProduct
  isDark: boolean
  onClose: () => void
}) {
  const title = product.title || product.product_title || ''
  const imageUrl = product.image?.url || product.product_image?.url
  const imageAlt = product.image?.alt || product.product_image?.alt || title

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 backdrop-blur-sm bg-black/40" />

      <motion.div
        className={`relative max-w-7xl w-full max-h-[95vh] overflow-y-auto rounded-2xl shadow-2xl ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header sticky */}
        <div
          className={`sticky top-0 p-6 border-b rounded-t-2xl z-10 ${
            isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <h3
                className={`text-2xl font-bold font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}
                dangerouslySetInnerHTML={{ __html: title }}
              />
              {product.subtitle && (
                <p className={`text-lg font-poppins mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {product.subtitle}
                </p>
              )}
            </div>
            <motion.button
              onClick={onClose}
              className={`p-3 rounded-full transition-colors ml-4 flex-shrink-0 ${
                isDark
                  ? 'hover:bg-gray-700 text-gray-400 hover:text-white'
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Fermer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Corps modal 2 colonnes */}
        <div className="grid lg:grid-cols-5 md:grid-cols-3 min-h-[75vh]">
          {/* Image */}
          <div className="lg:col-span-2 md:col-span-1 relative bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center min-h-[300px]">
            {imageUrl ? (
              <motion.img
                src={imageUrl}
                alt={imageAlt}
                className="max-w-full max-h-full object-contain p-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              />
            ) : (
              <div className="text-center p-8 opacity-40">
                <div className="text-9xl mb-6">📸</div>
                <p className="text-xl font-poppins text-gray-500">Image non disponible</p>
              </div>
            )}
            {product.price && (
              <motion.div
                className="absolute bottom-4 left-4 bg-gonext-orange text-white px-4 py-2 rounded-full font-bold text-lg shadow-xl font-poppins"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                {product.price}
              </motion.div>
            )}
            {product.sku && (
              <motion.div
                className="absolute top-4 right-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-medium font-poppins"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {product.sku}
              </motion.div>
            )}
            {product.reference && (
              <motion.div
                className="absolute top-4 right-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-medium font-poppins"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Réf. {product.reference}
              </motion.div>
            )}
          </div>

          {/* Contenu */}
          <div
            className={`lg:col-span-3 md:col-span-2 p-8 flex flex-col justify-between ${
              isDark ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <div className="space-y-6">
              {product.subtitle && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <span className="inline-block px-4 py-2 bg-gonext-orange text-white text-sm font-medium rounded-lg font-poppins">
                    {product.subtitle}
                  </span>
                </motion.div>
              )}

              {product.excerpt && (
                <motion.p
                  className={`text-lg leading-relaxed font-poppins ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {product.excerpt}
                </motion.p>
              )}

              {(product.content || product.modal_content) ? (
                <motion.div
                  className={`prose prose-lg max-w-none font-poppins leading-relaxed ${
                    isDark ? 'prose-invert' : ''
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  dangerouslySetInnerHTML={{ __html: product.content || product.modal_content || '' }}
                />
              ) : (
                <motion.div
                  className={`text-center py-8 border-2 border-dashed rounded-lg ${
                    isDark ? 'border-gray-600 text-gray-400' : 'border-gray-300 text-gray-500'
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="font-poppins">Description à venir...</p>
                </motion.div>
              )}
            </div>

            <motion.div
              className={`pt-6 border-t space-y-4 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/devis"
                  className="flex-1 bg-gonext-orange text-white py-3 px-6 rounded-lg font-bold text-center hover:bg-orange-600 transition-colors font-poppins flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16l9.586-9.586a2 2 0 000-2.828L7 4z" />
                  </svg>
                  Demander un devis
                </a>
                <a
                  href="/contact"
                  className={`flex-1 border-2 border-gonext-orange text-gonext-orange py-3 px-6 rounded-lg font-bold text-center hover:bg-gonext-orange hover:text-white transition-all font-poppins flex items-center justify-center gap-2`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Nous contacter
                </a>
              </div>
              <div className={`text-sm text-center font-poppins space-y-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                <p>✓ Devis gratuit sous 24h</p>
                <p>✓ Installation par nos techniciens</p>
                <p>✓ Garantie constructeur</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── ProductCard (grille compacte) ──────────────────────────────────────────

function ProductCard({
  product,
  isDark,
  onClick,
}: {
  product: CatalogProduct
  isDark: boolean
  onClick: () => void
}) {
  const title = product.title || product.product_title || ''
  const imageUrl = product.image?.url || product.product_image?.url
  const imageAlt = product.image?.alt || product.product_image?.alt || title

  return (
    <motion.div
      className={`rounded-xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer ${
        isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'
      } border`}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-32 object-contain bg-gray-100"
            loading="lazy"
          />
        ) : (
          <div className={`h-32 flex items-center justify-center text-2xl ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
            📦
          </div>
        )}
        {(product.sku || product.reference) && (
          <div className="absolute top-1 right-1 bg-gonext-orange text-white px-1 py-0.5 rounded text-xs font-bold font-poppins">
            {product.sku || product.reference}
          </div>
        )}
      </div>
      <div className="p-3">
        <h3
          className={`text-sm font-bold mb-1 font-poppins line-clamp-2 ${isDark ? 'text-white' : 'text-gray-900'}`}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        {product.subtitle && (
          <p className={`text-xs mb-2 font-poppins line-clamp-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {product.subtitle}
          </p>
        )}
        <div className="flex justify-between items-center mt-2">
          {product.price ? (
            <span className="text-gonext-orange font-bold text-sm font-poppins">{product.price}</span>
          ) : (
            <div />
          )}
          <motion.button
            className="bg-gonext-orange text-white px-2 py-1 rounded text-xs font-bold hover:bg-orange-600 transition-colors font-poppins"
            whileTap={{ scale: 0.95 }}
          >
            Voir
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Composant principal ─────────────────────────────────────────────────────

export default function ProductsClient({ sections, updatedAt }: ProductsClientProps) {
  const { isDark } = useTheme()
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null)
  const [selectedSections, setSelectedSections] = useState<string[]>([])
  const [selectedSubSections, setSelectedSubSections] = useState<string[]>([])
  const [activeTabsBySections, setActiveTabsBySections] = useState<Record<number, number>>({})
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const filteredSections = useMemo(() => {
    if (!sections.length) return []
    let result = [...sections]

    if (selectedSections.length > 0) {
      result = result.filter((s) => selectedSections.includes(s.section_title))
    }

    if (selectedSubSections.length > 0) {
      result = result
        .map((section) => ({
          ...section,
          products: [],
          sub_sections: (section.sub_sections || []).filter((ss) =>
            selectedSubSections.includes(ss.sub_section_title)
          ),
        }))
        .filter((s) => s.sub_sections.length > 0)
    }

    return result
  }, [sections, selectedSections, selectedSubSections])

  const totalProducts = useMemo(
    () =>
      filteredSections.reduce(
        (acc, s) =>
          acc +
          (s.products?.length ?? 0) +
          (s.sub_sections?.reduce((a, ss) => a + ss.products.length, 0) ?? 0),
        0
      ),
    [filteredSections]
  )

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  }

  return (
    <div className={`min-h-screen pt-[200px] ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <motion.div
        className={`pt-16 pb-16 border-b-2 ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className={`text-4xl md:text-6xl font-bold mb-4 font-poppins ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Nos <span className="text-gonext-orange">Produits</span>
          </motion.h1>
          <motion.p
            className={`text-xl font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Découvrez notre gamme complète de solutions de sécurité
          </motion.p>
          {updatedAt && (
            <motion.p
              className={`text-sm mt-4 font-poppins ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Dernière mise à jour : {new Date(updatedAt).toLocaleDateString('fr-FR')}
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Contenu */}
      <div className="w-full px-4 py-12">
        {/* Filtres collapsibles */}
        <motion.div
          className={`w-full rounded-2xl mb-6 shadow-lg border overflow-hidden ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.button
            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
            className={`w-full p-6 flex items-center justify-between transition-colors ${
              isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
            }`}
            whileHover={{ scale: 1.002 }}
            whileTap={{ scale: 0.998 }}
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <svg
                  className={`w-6 h-6 transition-transform duration-300 text-gonext-orange ${isFiltersOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                <h3 className={`text-xl font-bold font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Filtres
                </h3>
              </div>
              {!isFiltersOpen && (
                <span
                  className={`px-3 py-1 rounded-full text-sm font-poppins ${
                    selectedSections.length + selectedSubSections.length > 0
                      ? 'bg-gonext-orange/20 text-gonext-orange'
                      : isDark
                      ? 'bg-gray-700 text-gray-400'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {selectedSections.length + selectedSubSections.length > 0
                    ? `${selectedSections.length + selectedSubSections.length} filtre(s) actif(s)`
                    : 'Aucun filtre actif'}
                </span>
              )}
            </div>
            <div className={`text-sm font-bold font-poppins ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {totalProducts} produit(s)
            </div>
          </motion.button>

          <AnimatePresence>
            {isFiltersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className={`px-6 pb-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="pt-6 space-y-6">
                    {/* Sections principales */}
                    <div>
                      <h4 className={`text-sm font-semibold mb-3 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Catégories Principales
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {sections.map((section, i) => {
                          const isSelected = selectedSections.includes(section.section_title)
                          return (
                            <motion.button
                              key={i}
                              onClick={() =>
                                setSelectedSections((prev) =>
                                  isSelected
                                    ? prev.filter((s) => s !== section.section_title)
                                    : [...prev, section.section_title]
                                )
                              }
                              className={`px-4 py-2 rounded-full text-sm font-poppins font-medium transition-all ${
                                isSelected
                                  ? 'bg-gonext-orange text-white shadow-lg'
                                  : isDark
                                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              {section.section_title}
                              <span className={`ml-1.5 text-xs ${isSelected ? 'text-white/80' : isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                ({(section.products?.length ?? 0)})
                              </span>
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Sous-sections */}
                    {sections.map((section, i) => {
                      if (!section.sub_sections?.length) return null
                      return (
                        <div key={i}>
                          <h4 className={`text-sm font-semibold mb-3 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {section.section_title} — Sous-Catégories
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {section.sub_sections.map((ss, j) => {
                              const isSelected = selectedSubSections.includes(ss.sub_section_title)
                              return (
                                <motion.button
                                  key={j}
                                  onClick={() =>
                                    setSelectedSubSections((prev) =>
                                      isSelected
                                        ? prev.filter((s) => s !== ss.sub_section_title)
                                        : [...prev, ss.sub_section_title]
                                    )
                                  }
                                  className={`px-3 py-1.5 rounded-full text-xs font-poppins font-medium transition-all border-2 ${
                                    isSelected
                                      ? 'bg-gonext-orange border-gonext-orange text-white shadow-md'
                                      : isDark
                                      ? 'bg-gray-800/50 border-gray-600 text-gray-300 hover:border-gonext-orange/50'
                                      : 'bg-white border-gray-300 text-gray-700 hover:border-gonext-orange/50'
                                  }`}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  {ss.sub_section_title}
                                  <span className={`ml-1 text-xs ${isSelected ? 'text-white/70' : isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                    ({ss.products?.length ?? 0})
                                  </span>
                                </motion.button>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}

                    <motion.button
                      onClick={() => { setSelectedSections([]); setSelectedSubSections([]) }}
                      className={`px-4 py-2 rounded-lg font-poppins text-sm font-medium transition-colors ${
                        isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Réinitialiser
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Catalogue */}
        <div className="w-full">
          {filteredSections.length === 0 ? (
            <motion.div className="text-center py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="text-6xl mb-4">📦</div>
              <h2 className={`text-2xl font-bold mb-2 font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Catalogue en cours de construction
              </h2>
              <p className={`text-lg font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Nos produits seront bientôt disponibles ici.
              </p>
            </motion.div>
          ) : (
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
              {filteredSections.map((section, sectionIndex) => (
                <motion.section
                  key={sectionIndex}
                  variants={itemVariants}
                  className={`rounded-2xl p-8 shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}
                >
                  <div className="text-center mb-12">
                    <h2 className={`text-3xl md:text-4xl font-bold mb-4 font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {section.section_link ? (
                        <a href={section.section_link} className="hover:text-gonext-orange transition-colors">
                          {section.section_title}
                        </a>
                      ) : (
                        section.section_title
                      )}
                    </h2>
                  </div>

                  {/* Produits niveau 1 */}
                  {section.products && section.products.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 mb-8">
                      {section.products.map((product, i) => (
                        <ProductCard key={i} product={product} isDark={isDark} onClick={() => setSelectedProduct(product)} />
                      ))}
                    </div>
                  )}

                  {/* Sous-sections avec onglets */}
                  {section.sub_sections && section.sub_sections.length > 0 && (
                    <div className="mt-12">
                      <div className={`flex flex-wrap gap-2 border-b-2 mb-8 ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
                        {section.sub_sections.map((subSection, subIndex) => {
                          const isActive = (activeTabsBySections[sectionIndex] ?? 0) === subIndex
                          return (
                            <motion.button
                              key={subIndex}
                              onClick={() =>
                                setActiveTabsBySections({ ...activeTabsBySections, [sectionIndex]: subIndex })
                              }
                              className={`px-6 py-3 font-semibold font-poppins rounded-t-lg transition-all duration-300 ${
                                isActive
                                  ? 'bg-gonext-orange text-white shadow-lg -mb-0.5'
                                  : isDark
                                  ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              {subSection.sub_section_title || `Sous-section ${subIndex + 1}`}
                              <span className="ml-2 text-xs opacity-75">({subSection.products?.length ?? 0})</span>
                            </motion.button>
                          )
                        })}
                      </div>

                      <AnimatePresence mode="wait">
                        {section.sub_sections.map((subSection, subIndex) => {
                          const isActive = (activeTabsBySections[sectionIndex] ?? 0) === subIndex
                          if (!isActive) return null
                          return (
                            <motion.div
                              key={subIndex}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.3 }}
                            >
                              {subSection.products?.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                                  {subSection.products.map((product, i) => (
                                    <ProductCard
                                      key={i}
                                      product={product}
                                      isDark={isDark}
                                      onClick={() => setSelectedProduct(product)}
                                    />
                                  ))}
                                </div>
                              ) : (
                                <p className={`text-center py-12 font-poppins ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                  Aucun produit dans cette sous-section
                                </p>
                              )}
                            </motion.div>
                          )
                        })}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.section>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} isDark={isDark} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
