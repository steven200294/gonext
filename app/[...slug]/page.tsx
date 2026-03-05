import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDynamicPage, getAllPageSlugs, getCatalog } from '@/lib/wordpress'
import DynamicPage from '@/components/dynamic/DynamicPage'

// Force dynamic rendering (WordPress API may not be available at build time)
export const dynamic = 'force-dynamic'

// ============================================================
// SEO — Métadonnées dynamiques par page WordPress
// ============================================================
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const { slug: slugSegments } = await params
  // Extraire le dernier segment comme slug WordPress
  const slug = slugSegments[slugSegments.length - 1]
  const fullPath = slugSegments.join('/')
  const page = await getDynamicPage(slug)

  if (!page) return { title: 'Page introuvable' }

  const yoast = page.yoast_head_json
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  const title = yoast?.title || page.title?.rendered || slug

  return {
    title,
    description: yoast?.description,
    openGraph: {
      title: yoast?.og_title || title,
      description: yoast?.og_description,
      images: yoast?.og_image?.[0]?.url
        ? [{ url: yoast.og_image[0].url }]
        : undefined,
    },
    alternates: {
      canonical: yoast?.canonical || `${siteUrl}/${fullPath}`,
    },
  }
}

// ============================================================
// Page dynamique WordPress — Server Component
// ============================================================
export default async function WordPressPage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug: slugSegments } = await params
  // Extraire le dernier segment comme slug WordPress
  const slug = slugSegments[slugSegments.length - 1]
  const fullPath = slugSegments.join('/')
  const [page, catalog] = await Promise.all([getDynamicPage(slug), getCatalog()])

  if (!page) notFound()

  const catalogSections = catalog?.sections ?? []

  // Injecter catalog_sections uniquement pour la page catalogue (slug === 'produits')
  const isCatalogPage = slug === 'produits' || page.template_type === 'catalog'
  if (isCatalogPage && catalogSections.length > 0 && !page.acf?.catalog_sections) {
    if (!page.acf) page.acf = {}
    ;(page.acf as Record<string, unknown>).catalog_sections = catalogSections
  }

  // JSON-LD WebPage générique
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title?.rendered,
    url: `${siteUrl}/${fullPath}`,
    description: page.yoast_head_json?.description,
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: siteUrl,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DynamicPage pageData={page} slug={slug} catalogSections={catalogSections} />
    </>
  )
}
