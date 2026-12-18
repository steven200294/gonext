import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPostSlugs, getRelatedPosts, rewriteContentUrls } from '@/lib/content'
import type { Post } from '@/lib/content'
import { buildBreadcrumbJsonLd } from '@/lib/breadcrumbs'

export const revalidate = 3600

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

  const seo = post.seo
  const featuredImage = post._embedded?.featuredMedia?.[0]?.source_url
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'

  return {
    title: seo?.title || post.title.rendered,
    description:
      seo?.description ||
      post.excerpt.rendered.replace(/<[^>]*>/g, '').trim().slice(0, 160),
    openGraph: {
      title: seo?.og_title || post.title.rendered,
      description: seo?.og_description,
      type: 'article',
      url: `${siteUrl}/blog/${slug}`,
      publishedTime: post.date,
      modifiedTime: post.modified,
      images:
        seo?.og_image?.[0]?.url
          ? [{ url: seo.og_image[0].url }]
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
// Helpers
// ============================================================

interface ContentSection {
  title: string
  content: string
  level: number
}

function getHeroImage(post: {
  _embedded?: { featuredMedia?: { source_url?: string }[] }
  content?: { rendered?: string }
}): string | null {
  const featured = post._embedded?.featuredMedia?.[0]?.source_url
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
    const before = html.slice(lastIndex, match.index).trim()
    if (before) currentSection.content += before

    if (currentSection.title || currentSection.content) {
      sections.push({ ...currentSection })
    }

    currentSection = {
      title: match[2],
      content: '',
      level: parseInt(match[1].charAt(1)),
    }
    lastIndex = match.index + match[0].length
  }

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

function estimateReadingTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, '')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(2, Math.ceil(words / 200))
}

// ============================================================
// Page
// ============================================================
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const featuredMedia = post._embedded?.featuredMedia?.[0]
  const author = post._embedded?.author?.[0]?.name
  const heroImage = getHeroImage(post)
  const rawContent = rewriteContentUrls(post.content.rendered)
  const cleanContent = getCleanContent(rawContent, heroImage, !!featuredMedia?.source_url)
  const contentSections = organizeContentIntoSections(cleanContent)
  const relatedPosts = await getRelatedPosts(post, 3)
  const readTime = estimateReadingTime(post.content.rendered)
  const categories = post._embedded?.terms?.[0]?.filter(
    (t) => t.taxonomy === 'category' && t.slug !== 'uncategorized'
  )

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  const postTitle = post.title.rendered.replace(/<[^>]*>/g, '')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: postTitle,
    datePublished: post.date,
    dateModified: post.modified,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${slug}` },
    author: { '@type': 'Organization', name: author || 'GONEXT Security', url: siteUrl },
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: siteUrl,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/images/logo-gonext-security.png` },
    },
    image: featuredMedia?.source_url || `${siteUrl}/images/gonext-security-expert-protection-electronique.jpg`,
    description: post.excerpt.rendered.replace(/<[^>]*>/g, '').trim(),
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Accueil', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: postTitle, url: `/blog/${slug}` },
  ])

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){function h(){document.querySelectorAll('.prose img').forEach(function(i){i.onerror=function(){this.style.display='none'};if(i.complete&&i.naturalWidth===0)i.style.display='none'})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',h);else h()})()`,
        }}
      />

      {/* ══════════════════ HERO ══════════════════ */}
      <header className="relative overflow-hidden">
        {heroImage ? (
          <>
            <div className="relative h-[70vh] min-h-[480px] max-h-[720px]">
              <img
                src={heroImage}
                alt={featuredMedia?.alt_text || post.title.rendered.replace(/<[^>]*>/g, '')}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Overlay cinématique */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-gray-950/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950/50 to-transparent" />
            </div>

            {/* Contenu Hero */}
            <div className="absolute bottom-0 left-0 right-0">
              <div className="container mx-auto px-6 sm:px-8 max-w-5xl pb-12 sm:pb-16">
                {/* Catégorie */}
                {categories && categories.length > 0 && (
                  <div className="flex gap-2 mb-5">
                    {categories.map((cat) => (
                      <span
                        key={cat.id}
                        className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gonext-orange bg-gonext-orange/10 backdrop-blur-sm border border-gonext-orange/20 rounded-full"
                      >
                        {cat.name}
                      </span>
                    ))}
                  </div>
                )}

                <h1
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 max-w-4xl"
                  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                />

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                  <time dateTime={post.date} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-gonext-orange" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(post.date).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>

                  <span className="w-1 h-1 rounded-full bg-gray-500" />

                  {author && (
                    <>
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-gonext-orange" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        {author}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-gray-500" />
                    </>
                  )}

                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-gonext-orange" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {readTime} min de lecture
                  </span>
                </div>
              </div>

              {/* Ligne décorative bas du hero */}
              <div className="h-px bg-gradient-to-r from-transparent via-gonext-orange/60 to-transparent" />
            </div>
          </>
        ) : (
          /* Hero sans image */
          <div className="bg-gray-950 pt-32 pb-16">
            <div className="container mx-auto px-6 sm:px-8 max-w-5xl">
              {categories && categories.length > 0 && (
                <div className="flex gap-2 mb-5">
                  {categories.map((cat) => (
                    <span
                      key={cat.id}
                      className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gonext-orange border border-gonext-orange/30 rounded-full"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              )}
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 max-w-4xl"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                </time>
                <span className="w-1 h-1 rounded-full bg-gray-600" />
                <span>{readTime} min de lecture</span>
              </div>
            </div>
            <div className="mt-16 h-px bg-gradient-to-r from-transparent via-gonext-orange/60 to-transparent" />
          </div>
        )}
      </header>

      {/* ══════════════════ ARTICLE ══════════════════ */}
      <div className="relative">
        {/* Filet décoratif latéral (desktop) */}
        <div className="hidden lg:block absolute left-[calc(50%-560px)] top-0 bottom-0 w-px bg-gradient-to-b from-gonext-orange/20 via-gray-200/50 to-transparent" />

        <div className="container mx-auto px-6 sm:px-8 max-w-3xl py-12 sm:py-20">
          <article>
            {contentSections.map((section, index) => (
              <div key={index} className={index > 0 && section.title ? 'mt-14' : ''}>
                {section.title && (
                  <div className="mb-6 relative">
                    {section.level <= 2 ? (
                      <>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="inline-block w-8 h-0.5 bg-gonext-orange rounded-full" />
                          <span className="text-xs font-semibold uppercase tracking-widest text-gonext-orange/70">
                            {section.level === 1 ? 'Introduction' : `Partie ${index}`}
                          </span>
                        </div>
                        <h2
                          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight"
                          dangerouslySetInnerHTML={{ __html: section.title }}
                        />
                        <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-gonext-orange to-orange-300 rounded-full" />
                      </>
                    ) : section.level === 3 ? (
                      <h3
                        className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug"
                        dangerouslySetInnerHTML={{ __html: section.title }}
                      />
                    ) : (
                      <h4
                        className="text-lg sm:text-xl font-bold text-gray-800 leading-snug"
                        dangerouslySetInnerHTML={{ __html: section.title }}
                      />
                    )}
                  </div>
                )}

                {section.content && (
                  <div
                    className={`prose prose-lg max-w-none
                      ${index === 0 && !section.title ? '[&>p:first-child]:text-xl [&>p:first-child]:sm:text-2xl [&>p:first-child]:text-gray-600 [&>p:first-child]:leading-relaxed [&>p:first-child]:font-light [&>p:first-child]:mb-8 [&>p:first-child]:first-letter:text-5xl [&>p:first-child]:first-letter:sm:text-7xl [&>p:first-child]:first-letter:font-extrabold [&>p:first-child]:first-letter:text-gonext-orange [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:mr-3 [&>p:first-child]:first-letter:mt-1 [&>p:first-child]:first-letter:leading-[0.8]' : ''}

                      prose-p:text-gray-700 prose-p:text-base prose-p:sm:text-lg prose-p:leading-[1.8] prose-p:mb-5

                      prose-headings:text-gray-900 prose-headings:font-bold prose-headings:leading-tight
                      prose-h2:text-2xl prose-h2:sm:text-3xl prose-h2:mt-12 prose-h2:mb-4
                      prose-h3:text-xl prose-h3:sm:text-2xl prose-h3:mt-10 prose-h3:mb-3
                      prose-h4:text-lg prose-h4:sm:text-xl prose-h4:mt-8 prose-h4:mb-3

                      prose-a:text-gonext-orange prose-a:font-medium prose-a:underline prose-a:underline-offset-2 prose-a:decoration-gonext-orange/30 hover:prose-a:decoration-gonext-orange prose-a:transition-colors

                      prose-img:rounded-2xl prose-img:shadow-xl prose-img:my-10 prose-img:w-full prose-img:object-cover

                      prose-blockquote:border-l-[3px] prose-blockquote:border-gonext-orange prose-blockquote:bg-gradient-to-r prose-blockquote:from-orange-50/80 prose-blockquote:to-transparent prose-blockquote:pl-6 prose-blockquote:py-4 prose-blockquote:my-8 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-gray-700 prose-blockquote:text-lg prose-blockquote:font-medium

                      prose-ul:my-6 prose-ul:space-y-2
                      prose-ol:my-6 prose-ol:space-y-2
                      prose-li:text-gray-700 prose-li:leading-relaxed prose-li:text-base prose-li:sm:text-lg

                      prose-hr:border-0 prose-hr:h-px prose-hr:bg-gradient-to-r prose-hr:from-transparent prose-hr:via-gray-300 prose-hr:to-transparent prose-hr:my-12

                      prose-strong:font-bold prose-strong:text-gray-900
                      prose-em:text-gray-600

                      prose-code:bg-gray-100 prose-code:px-2 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm prose-code:font-mono prose-code:text-gray-800
                      prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-2xl prose-pre:my-8 prose-pre:p-6

                      prose-table:border-collapse prose-table:overflow-hidden prose-table:rounded-xl prose-table:shadow-sm prose-table:my-8
                      prose-thead:bg-gray-900 prose-thead:text-white
                      prose-th:p-3 prose-th:sm:p-4 prose-th:text-left prose-th:text-sm prose-th:font-semibold
                      prose-td:p-3 prose-td:sm:p-4 prose-td:border-t prose-td:border-gray-100 prose-td:text-gray-700 prose-td:text-sm
                      prose-tr:even:bg-gray-50/50`}
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />
                )}
              </div>
            ))}
          </article>

          {/* Séparateur fin d'article */}
          <div className="mt-16 mb-8 flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gray-300" />
            <div className="w-2 h-2 rounded-full bg-gonext-orange" />
            <div className="w-12 h-px bg-gray-300" />
          </div>
        </div>
      </div>

      {/* ══════════════════ ARTICLES LIÉS ══════════════════ */}
      {relatedPosts.length > 0 && (
        <section className="bg-gray-950 py-16 sm:py-24">
          <div className="container mx-auto px-6 sm:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gonext-orange border border-gonext-orange/30 rounded-full mb-4">
                Lectures complémentaires
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Continuez votre lecture
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedPosts.map((related) => {
                const img =
                  related._embedded?.featuredMedia?.[0]?.source_url ||
                  related.featured_media_url
                return (
                  <Link
                    key={related.id}
                    href={`/blog/${related.slug}`}
                    className="group relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gonext-orange/40 transition-all duration-500"
                  >
                    {img && (
                      <div className="h-52 overflow-hidden relative">
                        <img
                          src={img}
                          alt={related.title.rendered.replace(/<[^>]*>/g, '')}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                      </div>
                    )}
                    <div className="p-6 relative">
                      <h3
                        className="font-bold text-lg text-white group-hover:text-gonext-orange transition-colors duration-300 line-clamp-2 mb-3"
                        dangerouslySetInnerHTML={{ __html: related.title.rendered }}
                      />
                      <div
                        className="text-sm text-gray-400 line-clamp-2 mb-4"
                        dangerouslySetInnerHTML={{ __html: related.excerpt.rendered }}
                      />
                      <span className="inline-flex items-center gap-2 text-gonext-orange text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                        Lire l&apos;article
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════ CTA ══════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gonext-orange to-orange-600 py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-white blur-3xl" />
        </div>
        <div className="container mx-auto px-6 sm:px-8 max-w-3xl text-center relative z-10">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Besoin d&apos;un conseil en sécurité ?
          </h3>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Nos experts sont à votre disposition pour un audit gratuit et personnalisé de vos besoins en protection
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/devis"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gonext-orange rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-xl shadow-black/10"
            >
              Demander un devis gratuit
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/40 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Tous nos articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
