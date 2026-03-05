'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useTheme } from '@/components/ui/ThemeProvider'

interface Post {
  id: number
  date: string
  slug: string
  title: { rendered: string }
  excerpt?: { rendered: string }
  content?: { rendered: string }
  _embedded?: { 'wp:featuredmedia'?: Array<{ source_url: string; alt_text?: string }> }
  featured_media_url?: string
}

interface NewsProps {
  posts?: Post[]
}

const fallbackPosts: Post[] = [
  {
    id: 1,
    date: '2024-06-14',
    slug: 'duree-vie-systeme-alarme',
    title: { rendered: "Quelle est la durée de vie moyenne d'un système d'alarme ?" },
    excerpt: { rendered: "Découvrez combien de temps vous pouvez compter sur votre système d'alarme." },
  },
  {
    id: 2,
    date: '2024-03-09',
    slug: 'guide-choix-alarme-maison-entreprise',
    title: { rendered: "Quel système d'alarme choisir en 2025 ? Guide complet…" },
    excerpt: { rendered: "Guide complet pour choisir le système d'alarme le plus adapté à vos besoins en 2025." },
  },
  {
    id: 3,
    date: '2024-12-10',
    slug: 'comment-choisir-un-systeme-de-controle-dacces-efficace',
    title: { rendered: "Comment choisir un système de contrôle d'accès efficace ?" },
    excerpt: { rendered: "Les critères essentiels pour sélectionner un système de contrôle d'accès performant." },
  },
  {
    id: 4,
    date: '2024-10-23',
    slug: 'choisir-installer-videosurveillance-magasin',
    title: { rendered: "Comment choisir et installer un système de vidéosurveillance…" },
    excerpt: { rendered: "Tout ce qu'il faut savoir pour installer un système de vidéosurveillance efficace." },
  },
]

function getPostImage(post: Post): string | null {
  if (post._embedded?.['wp:featuredmedia']?.[0]?.source_url) {
    return post._embedded['wp:featuredmedia'][0].source_url
  }
  if (post.featured_media_url) {
    return post.featured_media_url
  }
  return null
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim()
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function News({ posts }: NewsProps) {
  const { isDark } = useTheme()

  const displayPosts = posts && posts.length > 0 ? posts : fallbackPosts

  return (
    <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-5xl lg:text-6xl font-bold mb-6 font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Nos derniers <span className="text-gonext-orange">articles</span>
          </h2>
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Retrouvez nos conseils, actualités et guides pratiques sur la sécurité
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {displayPosts.map((post, index) => {
            const imageUrl = getPostImage(post)
            return (
              <motion.article
                key={post.id}
                className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`} className="block overflow-hidden aspect-video relative bg-gray-200">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={post.title.rendered}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <svg className={`w-12 h-12 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                  )}
                </Link>

                <div className="p-6">
                  <time
                    dateTime={post.date}
                    className={`text-xs block mb-2 ${isDark ? 'text-gray-400' : 'text-gray-400'}`}
                  >
                    {formatDate(post.date)}
                  </time>

                  <h3 className={`font-bold mb-3 line-clamp-2 font-poppins group-hover:text-gonext-orange transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    <Link href={`/blog/${post.slug}`}>
                      <span dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                    </Link>
                  </h3>

                  {post.excerpt?.rendered && (
                    <p className={`text-sm line-clamp-2 mb-4 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {stripHtml(post.excerpt.rendered)}
                    </p>
                  )}

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-semibold text-gonext-orange hover:text-gonext-orange/80 transition-colors font-poppins"
                    aria-label={`Lire ${post.title.rendered}`}
                  >
                    Lire l&apos;article →
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-gonext-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gonext-orange/90 transition-all duration-300 transform hover:scale-105 shadow-lg font-poppins"
          >
            Voir tous les articles
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
