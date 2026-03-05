'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useTheme } from '@/components/ui/ThemeProvider'

interface ProductImage {
  url?: string
  alt?: string
}

interface Product {
  title: string
  subtitle?: string
  excerpt?: string
  content?: string
  price?: string
  sku?: string
  image?: ProductImage
  sectionTitle?: string
}

interface CatalogSection {
  section_title: string
  products: Product[]
}

interface ProductsRotationProps {
  sections?: CatalogSection[]
}

export default function ProductsRotation({ sections }: ProductsRotationProps) {
  const { isDark } = useTheme()
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const pickRandomProducts = useCallback((sects: CatalogSection[]) => {
    const allProducts: Product[] = sects.flatMap((section) =>
      section.products.map((p) => ({ ...p, sectionTitle: section.section_title }))
    )
    const shuffled = [...allProducts].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 4)
  }, [])

  useEffect(() => {
    if (!sections || sections.length === 0) return
    setDisplayedProducts(pickRandomProducts(sections))
  }, [sections, pickRandomProducts])

  if (!sections || sections.length === 0) {
    return null
  }

  const openModal = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = ''
    setTimeout(() => setSelectedProduct(null), 300)
  }

  return (
    <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-3xl lg:text-4xl font-bold mb-3 font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Notre <span className="text-gonext-orange">catalogue</span>
          </h2>
          <p className={`text-base max-w-3xl mx-auto leading-relaxed font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Découvrez notre sélection de produits de sécurité professionnels
          </p>
        </motion.div>

        {/* Products grid — 4 random products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {displayedProducts.map((product, index) => (
            <motion.div
              key={`${product.title}-${index}`}
              className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => openModal(product)}
            >
              {/* Image */}
              <div className={`h-56 overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                {product.image?.url ? (
                  <img
                    src={product.image.url}
                    alt={product.image.alt || product.title}
                    className="w-3/4 h-3/4 object-contain mx-auto my-auto group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className={`w-16 h-16 ${isDark ? 'text-gray-500' : 'text-gray-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-3">
                {product.sectionTitle && (
                  <span className="inline-block px-2 py-1 rounded-full text-xs font-semibold mb-2 bg-gonext-orange/10 text-gonext-orange">
                    {product.sectionTitle}
                  </span>
                )}
                <h3 className={`font-bold font-poppins mb-2 line-clamp-2 group-hover:text-gonext-orange transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {product.title}
                </h3>
                {product.subtitle && (
                  <p className={`text-sm mb-2 font-poppins ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{product.subtitle}</p>
                )}
                {product.excerpt && (
                  <p className={`text-sm line-clamp-2 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {product.excerpt.replace(/<[^>]*>/g, '').trim()}
                  </p>
                )}
                {product.price && (
                  <p className="mt-3 font-bold text-gonext-orange font-poppins">{product.price}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* See all products button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/produits"
            className="inline-flex items-center gap-2 bg-gonext-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gonext-orange/90 transition-all duration-300 transform hover:scale-105 shadow-lg font-poppins"
          >
            Voir tous nos produits
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && selectedProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            />

            {/* Modal panel — magazine layout 5 columns */}
            <motion.div
              className={`fixed inset-0 z-50 flex items-center justify-center p-4`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className={`relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl ${isDark ? 'bg-gray-900' : 'bg-white'}`}
                initial={{ scale: 0.9, y: 40 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 40 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={closeModal}
                  className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}
                  aria-label="Fermer"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Magazine layout: 5-column grid (image 2 cols + content 3 cols) */}
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  {/* Image column (2/5) */}
                  <div className={`lg:col-span-2 ${isDark ? 'bg-gray-800' : 'bg-gray-100'} rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none overflow-hidden`}>
                    {selectedProduct.image?.url ? (
                      <img
                        src={selectedProduct.image.url}
                        alt={selectedProduct.image.alt || selectedProduct.title}
                        className="w-full h-full object-cover min-h-[280px]"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[280px] flex items-center justify-center">
                        <svg className={`w-24 h-24 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Content column (3/5) */}
                  <div className="lg:col-span-3 p-8 lg:p-10">
                    {selectedProduct.sectionTitle && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 bg-gonext-orange/10 text-gonext-orange font-poppins">
                        {selectedProduct.sectionTitle}
                      </span>
                    )}

                    <h2 className={`text-2xl lg:text-3xl font-bold mb-3 font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {selectedProduct.title}
                    </h2>

                    {selectedProduct.subtitle && (
                      <p className={`text-lg mb-4 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        {selectedProduct.subtitle}
                      </p>
                    )}

                    {selectedProduct.sku && (
                      <p className={`text-sm mb-4 font-poppins ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        Référence : <span className="font-semibold">{selectedProduct.sku}</span>
                      </p>
                    )}

                    {selectedProduct.price && (
                      <p className="text-2xl font-bold text-gonext-orange mb-6 font-poppins">{selectedProduct.price}</p>
                    )}

                    {(selectedProduct.excerpt || selectedProduct.content) && (
                      <div
                        className={`prose prose-sm max-w-none mb-8 font-poppins ${isDark ? 'prose-invert text-gray-300' : 'text-gray-700'}`}
                        dangerouslySetInnerHTML={{
                          __html: selectedProduct.content || selectedProduct.excerpt || '',
                        }}
                      />
                    )}

                    {/* CTA buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <motion.a
                        href="/devis"
                        className="flex-1 text-center bg-gonext-orange text-white px-6 py-3 rounded-xl font-semibold hover:bg-gonext-orange/90 transition-all duration-300 shadow-lg font-poppins"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Demander un devis
                      </motion.a>
                      <motion.a
                        href="/contact"
                        className={`flex-1 text-center px-6 py-3 rounded-xl font-semibold border-2 transition-all duration-300 font-poppins ${isDark ? 'border-gray-600 text-white hover:border-gonext-orange hover:text-gonext-orange' : 'border-gray-300 text-gray-900 hover:border-gonext-orange hover:text-gonext-orange'}`}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Nous contacter
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
