import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts, rewriteContentUrls } from '@/lib/content'
import { buildBreadcrumbJsonLd } from '@/lib/breadcrumbs'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Blog Sécurité Électronique — Conseils & Actualités',
  description:
    "Conseils d'experts, guides pratiques et actualités sur la sécurité électronique : alarme intrusion, vidéosurveillance, télésurveillance, portiques antivol et protection incendie à Aix-en-Provence.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Blog Sécurité Électronique — Conseils & Actualités | GONEXT Security',
    description: "Conseils d'experts et actualités sur la sécurité électronique à Aix-en-Provence.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/blog`,
    type: 'website',
    images: [{
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/images/gonext-security-expert-protection-electronique.jpg`,
      width: 1200,
      height: 630,
      alt: 'Blog GONEXT Security - Sécurité électronique',
    }],
  },
}

function getPostImage(post: {
  _embedded?: {
    featuredMedia?: Array<{ source_url?: string; alt_text?: string }>
  }
  featured_media_url?: string
  content?: { rendered: string }
  excerpt?: { rendered: string }
}): string {
  const validate = (url: string | undefined) => {
    if (!url) return null
    if (url.startsWith('//')) return 'https:' + url
    if (!url.startsWith('http')) return 'https://' + url
    return url
  }

  const embedded = post._embedded?.featuredMedia?.[0]?.source_url
  if (embedded) return validate(embedded) || '/images/logo-gonext-security.png'

  if (post.featured_media_url) return validate(post.featured_media_url) || '/images/logo-gonext-security.png'

  const contentImg = post.content?.rendered?.match(/<img[^>]+src="([^">]+)"/)
  if (contentImg?.[1]) return validate(contentImg[1]) || '/images/logo-gonext-security.png'

  return '/images/logo-gonext-security.png'
}

export default async function BlogPage() {
  const posts = await getPosts({ perPage: 100 })

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Blog Sécurité Électronique — GONEXT Security',
    description:
      "Conseils d'experts et actualités sur la sécurité électronique : alarme, vidéosurveillance, télésurveillance, portiques antivol et protection incendie.",
    url: `${siteUrl}/blog`,
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: siteUrl,
    },
    blogPost: posts.slice(0, 10).map((p) => {
      const img = p._embedded?.featuredMedia?.[0]?.source_url || p.featured_media_url
      return {
        '@type': 'BlogPosting',
        headline: p.title.rendered.replace(/<[^>]*>/g, ''),
        url: `${siteUrl}/blog/${p.slug}`,
        datePublished: p.date,
        dateModified: p.modified || p.date,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${p.slug}` },
        image: img || `${siteUrl}/images/gonext-security-expert-protection-electronique.jpg`,
        author: { '@type': 'Organization', name: 'GONEXT Security', url: siteUrl },
      }
    }),
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Accueil', url: '/' },
    { name: 'Blog', url: '/blog' },
  ])

  return (
    <div className="min-h-screen pt-32 pb-20 relative" style={{ zIndex: 1 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="container mx-auto px-6">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Blog Sécurité Électronique
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Conseils d&apos;experts, guides pratiques et actualités sur l&apos;alarme, la vidéosurveillance, la télésurveillance et la protection de vos locaux
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg text-gray-600 dark:text-gray-400">Aucun article trouvé.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {posts.map((post) => {
              const featuredImage = getPostImage(post)

              return (
                <article
                  key={post.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Image — toujours affichée avec fallback */}
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={featuredImage}
                      alt={post.title.rendered?.replace(/<[^>]*>/g, '') || 'Article'}
                      className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-6">
                    {/* Titre */}
                    <Link href={`/blog/${post.slug}`}>
                      <h2
                        className="text-xl font-bold mb-3 text-gray-900 dark:text-white hover:text-gonext-orange transition-colors duration-300 line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                      />
                    </Link>

                    {/* Extrait HTML */}
                    <div
                      className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 text-sm"
                      dangerouslySetInnerHTML={{ __html: rewriteContentUrls(post.excerpt.rendered) }}
                    />

                    {/* Métadonnées */}
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span>
                        {new Date(post.date).toLocaleDateString('fr-FR')}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-gonext-orange hover:text-orange-600 font-medium"
                      >
                        Lire la suite →
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
