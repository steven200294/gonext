import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getPostBySlug, getAllPostSlugs } from '@/lib/wordpress'

// Force dynamic rendering (WordPress API may not be available at build time)
export const dynamic = 'force-dynamic'

// ============================================================
// SEO — Métadonnées dynamiques par article
// ============================================================
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) return { title: 'Article introuvable' }

  const yoast = post.yoast_head_json
  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'

  return {
    title: yoast?.title || post.title.rendered,
    description:
      yoast?.description ||
      post.excerpt.rendered.replace(/<[^>]*>/g, '').trim().slice(0, 160),
    openGraph: {
      title: yoast?.og_title || post.title.rendered,
      description: yoast?.og_description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.modified,
      images:
        yoast?.og_image?.[0]?.url
          ? [{ url: yoast.og_image[0].url }]
          : featuredImage
          ? [{ url: featuredImage }]
          : undefined,
    },
    alternates: {
      canonical: `${siteUrl}/blog/${slug}`,
    },
  }
}

// ============================================================
// Helpers — Parsing du contenu en sections (SSR-compatible)
// ============================================================

interface ContentSection {
  title: string
  content: string
  level: number
}

function getHeroImage(post: {
  _embedded?: { 'wp:featuredmedia'?: { source_url?: string }[] }
  content?: { rendered?: string }
}): string | null {
  const featured = post._embedded?.['wp:featuredmedia']?.[0]?.source_url
  if (featured) return featured

  const match = post.content?.rendered?.match(/<img[^>]+src="([^">]+)"/)
  return match?.[1] ?? null
}

function getCleanContent(
  html: string,
  heroImage: string | null,
  hasFeaturedMedia: boolean
): string {
  if (!html || !heroImage) return html || ''
  if (!hasFeaturedMedia) {
    return html.replace(/<img[^>]+src="([^">]+)"[^>]*>/, (match, src) =>
      src === heroImage ? '' : match
    )
  }
  return html
}

function organizeContentIntoSections(html: string): ContentSection[] {
  if (!html) return []

  const headingRegex = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi
  const sections: ContentSection[] = []
  let lastIndex = 0
  let currentSection: ContentSection = { title: '', content: '', level: 0 }
  let match: RegExpExecArray | null

  while ((match = headingRegex.exec(html)) !== null) {
    // Contenu avant ce titre → ajouter à la section courante
    const before = html.slice(lastIndex, match.index).trim()
    if (before) currentSection.content += before

    // Sauvegarder la section précédente
    if (currentSection.title || currentSection.content) {
      sections.push({ ...currentSection })
    }

    // Nouvelle section
    currentSection = {
      title: match[2],
      content: '',
      level: parseInt(match[1].charAt(1)),
    }
    lastIndex = match.index + match[0].length
  }

  // Contenu restant après le dernier titre
  const remaining = html.slice(lastIndex).trim()
  if (remaining) currentSection.content += remaining

  if (currentSection.title || currentSection.content) {
    sections.push(currentSection)
  }

  if (sections.length === 0) {
    sections.push({ title: '', content: html, level: 0 })
  }

  return sections
}

// ============================================================
// Article — Server Component
// ============================================================
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const featuredMedia = post._embedded?.['wp:featuredmedia']?.[0]
  const author = post._embedded?.author?.[0]?.name
  const heroImage = getHeroImage(post)
  const cleanContent = getCleanContent(
    post.content.rendered,
    heroImage,
    !!featuredMedia?.source_url
  )
  const contentSections = organizeContentIntoSections(cleanContent)

  // JSON-LD Schema.org pour Google
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title.rendered,
    datePublished: post.date,
    dateModified: post.modified,
    author: {
      '@type': 'Organization',
      name: author || 'GONEXT Security',
    },
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr',
    },
    image: featuredMedia?.source_url,
    description: post.excerpt.rendered.replace(/<[^>]*>/g, '').trim(),
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Masquer les images cassées dans le contenu WordPress */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){function h(){document.querySelectorAll('.prose img').forEach(function(i){i.onerror=function(){this.style.display='none'};if(i.complete&&i.naturalWidth===0)i.style.display='none'})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',h);else h()})()`,
        }}
      />

      {/* Hero Section */}
      {heroImage && (
        <div className="relative h-96 overflow-hidden">
          <Image
            src={heroImage}
            alt={featuredMedia?.alt_text || post.title.rendered.replace(/<[^>]*>/g, '')}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/40" />

          {/* Titre sur l'image */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container mx-auto max-w-4xl">
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Contenu principal */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-4xl">
        {/* Titre si pas d'image */}
        {!heroImage && (
          <div className="mb-12">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
          </div>
        )}

        {/* Métadonnées */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 mb-8 sm:mb-12 pb-6 sm:pb-8 border-b border-gray-200">
          <div className="flex items-center text-gray-600 text-sm sm:text-base">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>

          {author && (
            <div className="flex items-center text-gray-600 text-sm sm:text-base">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Par {author}</span>
            </div>
          )}

          <div className="flex items-center text-gray-600 text-sm sm:text-base">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span>≈ 5 min de lecture</span>
          </div>
        </div>

        {/* Contenu de l'article en boîtes bento */}
        <div className="relative">
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {contentSections.map((section, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg border hover:shadow-xl hover:scale-[1.01] transition-all duration-300 ${
                  section.title ? 'p-4 sm:p-6 md:p-8 lg:p-10' : 'p-4 sm:p-6 md:p-8'
                } ${
                  section.level === 1
                    ? 'border-gonext-orange/20 shadow-gonext-orange/10'
                    : section.level === 2
                    ? 'border-orange-200/40 shadow-orange-200/10'
                    : section.level === 3
                    ? 'border-orange-300/40 shadow-orange-300/10'
                    : section.level === 4
                    ? 'border-orange-400/40 shadow-orange-400/10'
                    : section.title
                    ? 'border-orange-100/60'
                    : 'border-gray-100 bg-gradient-to-br from-white to-gray-50/30'
                }`}
              >
                {/* Layout Bento pour chaque bloc */}
                <div className="grid grid-cols-12 gap-4 h-full">
                  {/* Zone titre principale */}
                  {section.title && (
                    <div className="col-span-12 lg:col-span-8">
                      <div className="bg-gradient-to-br from-gonext-orange/5 to-orange-100/30 rounded-xl p-4 sm:p-6 h-full flex items-center">
                        <div>
                          <div className="w-12 h-1 bg-gradient-to-r from-gonext-orange to-orange-300 rounded-full mb-4" />
                          <h2
                            className={`font-bold leading-tight tracking-tight ${
                              section.level === 1
                                ? 'text-2xl sm:text-3xl md:text-4xl text-gray-900'
                                : section.level === 2
                                ? 'text-xl sm:text-2xl md:text-3xl text-gray-900'
                                : section.level === 3
                                ? 'text-lg sm:text-xl md:text-2xl text-gray-800'
                                : section.level === 4
                                ? 'text-base sm:text-lg md:text-xl text-gray-800'
                                : section.level === 5
                                ? 'text-sm sm:text-base md:text-lg text-gray-700'
                                : 'text-sm sm:text-base text-gray-700'
                            }`}
                            dangerouslySetInnerHTML={{ __html: section.title }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Zone accent décorative */}
                  {section.title && (
                    <div className="col-span-12 lg:col-span-4">
                      <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-xl p-4 sm:p-6 h-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-gonext-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                            <div className="w-8 h-8 bg-gonext-orange/20 rounded-xl flex items-center justify-center">
                              <div className="w-3 h-3 bg-gonext-orange rounded-full" />
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            Section {index + 1}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Zone contenu principal */}
                  {section.content && (
                    <div className="col-span-12">
                      <div className="bg-gradient-to-br from-white to-gray-50/30 rounded-xl p-4 sm:p-6 md:p-8 h-full">
                        <div
                          className="prose prose-base sm:prose-lg max-w-none
                            prose-p:text-gray-800 prose-p:text-base sm:prose-p:text-lg prose-p:leading-[1.7] sm:prose-p:leading-[1.8] prose-p:mb-4 sm:prose-p:mb-6 prose-p:font-normal
                            first:prose-p:text-lg sm:first:prose-p:text-xl first:prose-p:font-medium first:prose-p:text-gray-900 first:prose-p:leading-[1.6] sm:first:prose-p:leading-[1.7] first:prose-p:mb-6 sm:first:prose-p:mb-8
                            prose-headings:text-gray-900 prose-headings:font-bold prose-headings:mb-3 sm:prose-headings:mb-4 prose-headings:mt-4 sm:prose-headings:mt-6 prose-headings:leading-tight
                            prose-h1:text-xl sm:prose-h1:text-3xl prose-h2:text-lg sm:prose-h2:text-2xl prose-h3:text-base sm:prose-h3:text-xl prose-h4:text-sm sm:prose-h4:text-lg
                            prose-a:text-gonext-orange prose-a:no-underline prose-a:font-medium prose-a:transition-colors hover:prose-a:text-orange-600 hover:prose-a:underline
                            prose-img:rounded-xl prose-img:shadow-lg prose-img:my-4 sm:prose-img:my-6 prose-img:w-full prose-img:object-cover
                            prose-blockquote:border-l-4 prose-blockquote:border-gonext-orange prose-blockquote:bg-gradient-to-r prose-blockquote:from-orange-50 prose-blockquote:to-orange-25 prose-blockquote:pl-4 sm:prose-blockquote:pl-6 prose-blockquote:pr-3 sm:prose-blockquote:pr-4 prose-blockquote:py-3 sm:prose-blockquote:py-4 prose-blockquote:rounded-r-lg prose-blockquote:my-4 sm:prose-blockquote:my-6 prose-blockquote:italic prose-blockquote:text-gray-700 prose-blockquote:text-base sm:prose-blockquote:text-lg
                            prose-code:bg-orange-50 prose-code:px-2 sm:prose-code:px-3 prose-code:py-1 prose-code:rounded-lg prose-code:text-xs sm:prose-code:text-sm prose-code:font-mono prose-code:text-orange-800
                            prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:my-4 sm:prose-pre:my-6 prose-pre:p-4 sm:prose-pre:p-6 prose-pre:overflow-x-auto prose-pre:text-xs sm:prose-pre:text-sm
                            prose-ul:my-4 sm:prose-ul:my-6 prose-ul:space-y-2 prose-ul:list-none prose-ul:pl-0
                            prose-ol:my-4 sm:prose-ol:my-6 prose-ol:space-y-2 prose-ol:pl-4 sm:prose-ol:pl-6
                            prose-li:text-gray-700 prose-li:leading-relaxed prose-li:relative prose-li:pl-4 sm:prose-li:pl-6 prose-li:text-sm sm:prose-li:text-base
                            prose-li:before:content-['→'] prose-li:before:text-gonext-orange prose-li:before:font-bold prose-li:before:absolute prose-li:before:left-0
                            prose-hr:border-gray-200 prose-hr:my-6 sm:prose-hr:my-8 prose-hr:border-t-2
                            prose-strong:font-semibold prose-strong:text-gray-900 prose-strong:bg-orange-50 prose-strong:px-1 prose-strong:rounded
                            prose-em:italic prose-em:text-orange-700
                            prose-table:border-collapse prose-table:border prose-table:border-gray-200 prose-table:rounded-lg prose-table:overflow-hidden prose-table:my-4 sm:prose-table:my-6 prose-table:text-sm sm:prose-table:text-base
                            prose-th:bg-orange-50 prose-th:font-semibold prose-th:text-gray-900 prose-th:p-2 sm:prose-th:p-3 prose-th:border prose-th:border-gray-200 prose-th:text-left prose-th:text-xs sm:prose-th:text-sm
                            prose-td:p-2 sm:prose-td:p-3 prose-td:border prose-td:border-gray-200 prose-td:text-gray-700 prose-td:text-xs sm:prose-td:text-sm"
                          dangerouslySetInnerHTML={{ __html: section.content }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-white border-t border-gray-200 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Vous avez aimé cet article ?
            </h3>
            <p className="text-gray-600 text-lg mb-8">
              Découvrez nos autres conseils en sécurité et nos dernières actualités
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center px-8 py-3 bg-gonext-orange text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
                Voir tous nos articles
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-gonext-orange text-gonext-orange rounded-lg font-semibold hover:bg-gonext-orange hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
