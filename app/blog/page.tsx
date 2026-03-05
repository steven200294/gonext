import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getPosts } from '@/lib/wordpress'

// Force dynamic rendering (WordPress API may not be available at build time)
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog — Actualités sécurité électronique',
  description:
    "Conseils, actualités et guides sur la sécurité électronique : alarme, vidéosurveillance, contrôle d'accès.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/blog`,
  },
}

function getPostImage(post: {
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url?: string; alt_text?: string }>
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

  const embedded = post._embedded?.['wp:featuredmedia']?.[0]?.source_url
  if (embedded) return validate(embedded) || '/logo.png'

  if (post.featured_media_url) return validate(post.featured_media_url) || '/logo.png'

  const contentImg = post.content?.rendered?.match(/<img[^>]+src="([^">]+)"/)
  if (contentImg?.[1]) return validate(contentImg[1]) || '/logo.png'

  return '/logo.png'
}

export default async function BlogPage() {
  const posts = await getPosts({ perPage: 12 })

  return (
    <div className="min-h-screen pt-32 pb-20 relative" style={{ zIndex: 1 }}>
      <div className="container mx-auto px-6">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Nos actualités
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Découvrez nos derniers articles et conseils en sécurité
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
                    <Image
                      src={featuredImage}
                      alt={post.title.rendered || 'Article'}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      onError={undefined}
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
                      dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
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
