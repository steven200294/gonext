'use client'

/**
 * ProductsRotationDynamic.tsx
 * Affiche des produits du catalogue filtrés automatiquement selon le contenu de la page.
 * Migré depuis ProductsRotationDynamic.jsx (Vite → Next.js).
 */

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import customLoader from '@/lib/image-loader'
import type { CatalogSection, CatalogProduct } from '@/lib/content'
import { useTheme } from '@/components/ui/ThemeProvider'

// ─── Mots-clés par catégorie ──────────────────────────────────────────────────

const PRODUCT_KEYWORDS: Record<string, string[]> = {
  videosurveillance: [
    'vidéo', 'video', 'surveillance', 'caméra', 'camera', 'enregistrement',
    'vision nocturne', 'monitoring', 'cctv', 'ip camera', 'dvr', 'nvr',
  ],
  alarme: [
    'alarme', 'détection', 'intrusion', 'sirène', 'sirene', 'capteur',
    'détecteur', 'detecteur', 'mouvement', 'périmétrique',
  ],
  controle_acces: [
    'contrôle', 'controle', 'accès', 'acces', 'badge', 'biométrie',
    'lecteur', 'porte', 'rfid', 'empreinte',
  ],
  brouillard: [
    'brouillard', 'générateur', 'generateur', 'fog', 'anti-intrusion',
    'opacification', 'dissuasion',
  ],
  portique: [
    'portique', 'antivol', 'anti-vol', 'eas', 'étiquette', 'etiquette',
    'commerce', 'retail',
  ],
}

function detectCategory(text: string): string | null {
  const lower = text.toLowerCase()
  let bestMatch: string | null = null
  let bestScore = 0

  for (const [cat, keywords] of Object.entries(PRODUCT_KEYWORDS)) {
    const score = keywords.filter((kw) => lower.includes(kw)).length
    if (score > bestScore) {
      bestScore = score
      bestMatch = cat
    }
  }
  return bestScore > 0 ? bestMatch : null
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProductsRotationDynamicProps {
  /** Sections du catalogue passées depuis le Server Component parent */
  sections: CatalogSection[]
  /** Texte de la page pour auto-détecter la catégorie */
  pageText?: string
  title?: string
  description?: string
}

// ─── Composant ────────────────────────────────────────────────────────────────

export default function ProductsRotationDynamic({
  sections,
  pageText = '',
  title,
  description,
}: ProductsRotationDynamicProps) {
  const { isDark } = useTheme()
  const [activeIdx, setActiveIdx] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null)

  // Filtrer les produits selon la catégorie détectée
  const products = useMemo(() => {
    if (!sections.length) return []

    const category = detectCategory(pageText)
    let list: CatalogProduct[] = []

    for (const section of sections) {
      const sectionText = section.section_title.toLowerCase()
      const matches =
        !category ||
        Object.entries(PRODUCT_KEYWORDS).some(
          ([cat, kws]) => cat === category && kws.some((kw) => sectionText.includes(kw))
        )

      if (matches || !category) {
        list = list.concat(section.products ?? [])
        for (const sub of section.sub_sections ?? []) {
          list = list.concat(sub.products ?? [])
        }
      }
    }

    // Fallback : tous les produits si rien trouvé
    if (!list.length) {
      for (const section of sections) {
        list = list.concat(section.products ?? [])
        for (const sub of section.sub_sections ?? []) {
          list = list.concat(sub.products ?? [])
        }
      }
    }

    return list.slice(0, 5)
  }, [sections, pageText])

  // Rotation automatique
  useEffect(() => {
    if (!products.length) return
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % products.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [products.length])

  if (!products.length) return null

  const active = products[activeIdx]

  return (
    <div className={`rounded-2xl p-6 md:p-8 ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-100'} shadow-sm`}>
      {title && (
        <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      )}
      {description && (
        <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Sélecteur */}
        <div className="space-y-2" role="tablist">
          {products.map((p, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              role="tab"
              aria-selected={activeIdx === i}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeIdx === i
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                  : isDark
                  ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span dangerouslySetInnerHTML={{ __html: p.title || p.product_title || '' }} />
            </button>
          ))}
        </div>

        {/* Détail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={`rounded-xl p-6 ${isDark ? 'bg-slate-700' : 'bg-gray-50'}`}
            role="tabpanel"
          >
            {(active.image?.url || active.product_image?.url) && (
              <div className="relative h-44 mb-4 rounded-lg overflow-hidden bg-white">
                <Image
                  src={active.image?.url || active.product_image?.url || ''}
                  alt={active.image?.alt || active.product_image?.alt || active.title || active.product_title || ''}
                  fill
                  className="object-contain p-3"
                  sizes="(max-width: 768px) 100vw, 400px"
                  loader={(active.image?.url || active.product_image?.url || '').startsWith('/') ? undefined : customLoader}
                />
              </div>
            )}

            <h4
              className={`font-bold text-sm mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}
              dangerouslySetInnerHTML={{ __html: active.title || active.product_title || '' }}
            />

            {active.reference && (
              <p className={`text-xs mb-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                Réf. {active.reference}
              </p>
            )}
            {active.price && (
              <p className="text-orange-500 font-bold text-sm mb-3">{active.price}</p>
            )}

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setSelectedProduct(active)}
                className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
              >
                Voir les détails →
              </button>
              <Link
                href="/devis"
                className="ml-auto text-xs bg-orange-500 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Demander un devis
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal produit */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`max-w-lg w-full rounded-2xl p-6 max-h-[90vh] overflow-y-auto shadow-2xl ${
                isDark ? 'bg-gray-800' : 'bg-white'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h2
                  className={`text-lg font-bold pr-4 ${isDark ? 'text-white' : 'text-gray-900'}`}
                  dangerouslySetInnerHTML={{ __html: selectedProduct.title || selectedProduct.product_title || '' }}
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-2xl leading-none text-gray-400 hover:text-gray-700 transition-colors"
                  aria-label="Fermer"
                >
                  ×
                </button>
              </div>

              {(selectedProduct.image?.url || selectedProduct.product_image?.url) && (
                <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-gray-50">
                  <Image
                    src={selectedProduct.image?.url || selectedProduct.product_image?.url || ''}
                    alt={selectedProduct.image?.alt || selectedProduct.product_image?.alt || selectedProduct.title || selectedProduct.product_title || ''}
                    fill
                    className="object-contain p-3"
                    loader={(selectedProduct.image?.url || selectedProduct.product_image?.url || '').startsWith('/') ? undefined : customLoader}
                  />
                </div>
              )}

              {selectedProduct.price && (
                <p className="text-orange-500 font-bold text-lg mb-3">{selectedProduct.price}</p>
              )}
              {(selectedProduct.content || selectedProduct.modal_content) && (
                <div
                  className={`prose prose-sm max-w-none ${isDark ? 'prose-invert' : 'prose-gray'}`}
                  dangerouslySetInnerHTML={{ __html: selectedProduct.content || selectedProduct.modal_content || '' }}
                />
              )}

              <div className="mt-6 flex gap-3">
                <Link
                  href="/devis"
                  className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-orange-600 transition-colors text-sm"
                >
                  Demander un devis
                </Link>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className={`px-4 py-2.5 rounded-xl font-semibold text-sm border transition-colors ${
                    isDark
                      ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
