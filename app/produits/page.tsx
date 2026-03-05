import type { Metadata } from 'next'
import { getCatalog } from '@/lib/wordpress'
import ProductsClient from './ProductsClient'

// Force dynamic rendering (WordPress API may not be available at build time)
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Catalogue produits — Alarme, Vidéosurveillance, Contrôle d\'accès',
  description:
    'Découvrez notre catalogue complet : systèmes d\'alarme NFA2P, caméras de vidéosurveillance, portiques antivols, brouillard anti-intrusion et contrôle d\'accès.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/produits`,
  },
  openGraph: {
    title: 'Catalogue produits GONEXT Security',
    description: 'Systèmes d\'alarme, vidéosurveillance, portiques antivols et contrôle d\'accès.',
  },
}

export default async function ProduitsPage() {
  const catalog = await getCatalog()
  const sections = catalog?.sections ?? []

  // JSON-LD Product catalog
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catalogue GONEXT Security',
    description: 'Systèmes de sécurité électronique',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/produits`,
    numberOfItems: sections.reduce(
      (acc, s) =>
        acc + (s.products?.length ?? 0) + (s.sub_sections?.reduce((a, ss) => a + (ss.products?.length ?? 0), 0) ?? 0),
      0
    ),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductsClient sections={sections} updatedAt={catalog?.updated_at} />
    </>
  )
}
