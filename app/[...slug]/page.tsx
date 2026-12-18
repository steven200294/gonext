import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDynamicPage, getAllPageSlugs, getCatalog } from '@/lib/content'
import DynamicPage from '@/components/dynamic/DynamicPage'
import { buildBreadcrumbJsonLd } from '@/lib/breadcrumbs'

export const revalidate = 3600

// ============================================================
// SEO — Métadonnées dynamiques par page
// ============================================================
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const { slug: slugSegments } = await params
  const slug = slugSegments[slugSegments.length - 1]
  const fullPath = slugSegments.join('/')
  const page = await getDynamicPage(slug)

  if (!page) return { title: 'Page introuvable' }

  const pageSeo = page.seo
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  const title = pageSeo?.title || page.title?.rendered || slug

  return {
    title,
    description: pageSeo?.description,
    openGraph: {
      title: pageSeo?.og_title || title,
      description: pageSeo?.og_description,
      url: `${siteUrl}/${fullPath}`,
      type: 'website',
      images: pageSeo?.og_image?.[0]?.url
        ? [{ url: pageSeo.og_image[0].url }]
        : [{
            url: `${siteUrl}/images/gonext-security-expert-protection-electronique.jpg`,
            width: 1200,
            height: 630,
            alt: String(title),
          }],
    },
    alternates: {
      canonical: pageSeo?.canonical || `${siteUrl}/${fullPath}`,
    },
  }
}

// ============================================================
// Page dynamique — Server Component
// ============================================================
export default async function DynamicPageRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug: slugSegments } = await params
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
    description: page.seo?.description,
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: siteUrl,
    },
  }

  const pageTitle = (page.title?.rendered || slug).replace(/<[^>]*>/g, '')
  const breadcrumbItems = [{ name: 'Accueil', url: '/' }]
  if (slugSegments.length > 1) {
    for (let i = 0; i < slugSegments.length - 1; i++) {
      breadcrumbItems.push({
        name: slugSegments[i].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        url: '/' + slugSegments.slice(0, i + 1).join('/'),
      })
    }
  }
  breadcrumbItems.push({ name: pageTitle, url: `/${fullPath}` })
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DynamicPage pageData={page} slug={slug} catalogSections={catalogSections} />
    </>
  )
}
