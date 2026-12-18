/**
 * lib/content.ts
 * Lecture du contenu local (fichiers JSON dans content/).
 */

import fs from 'fs'
import path from 'path'

const CONTENT_DIR = path.join(process.cwd(), 'content')
const POSTS_DIR = path.join(CONTENT_DIR, 'posts')
const PAGES_DIR = path.join(CONTENT_DIR, 'pages')

// ============================================================
// Types
// ============================================================

export interface ContentImage {
  url: string
  alt?: string
  width?: number
  height?: number
}

export interface SitePage {
  id: number
  slug: string
  modified: string
  title: { rendered: string }
  content: { rendered: string }
  acf?: Record<string, unknown>
  template_type?: string
  seo?: {
    title?: string
    description?: string
    og_title?: string
    og_description?: string
    og_image?: { url: string }[]
    canonical?: string
  }
}

export interface ContentTerm {
  id: number
  name: string
  slug: string
  taxonomy: string
}

export interface Post {
  id: number
  slug: string
  title: { rendered: string }
  excerpt: { rendered: string }
  content: { rendered: string }
  date: string
  modified: string
  featured_media: number
  categories?: number[]
  tags?: number[]
  featured_media_url?: string
  _embedded?: {
    featuredMedia?: { source_url: string; alt_text: string }[]
    author?: { name: string }[]
    terms?: ContentTerm[][]
  }
  seo?: {
    title?: string
    description?: string
    og_title?: string
    og_description?: string
    og_image?: { url: string }[]
  }
}

export interface SiteMenu {
  id: number
  name: string
  slug: string
  items?: SiteMenuItem[]
}

export interface SiteMenuItem {
  id: number
  title: string
  url: string
  slug?: string
  children?: SiteMenuItem[]
}

// ============================================================
// Header / Footer settings types
// ============================================================

export interface HeaderMenuLink {
  link_label: string
  link_url: string
}

export interface HeaderDropdownGroup {
  group_title: string
  group_links: HeaderMenuLink[]
}

export interface HeaderMenuItem {
  menu_label: string
  menu_link?: string
  dropdown_groups?: HeaderDropdownGroup[] | false | null
  titre_button?: string
  button_de_menu?: string
  titre_button_2?: string
  button_de_menu_2?: string
}

export interface HeaderSettings {
  menus?: HeaderMenuItem[]
  contactEmail?: string
  contactAddress?: string
  header_logo?: string
  header_email?: string
  header_numero?: string
  header_address?: string
}

export interface FooterSocialLink {
  social_name: string
  social_url: string
  social_icon_path?: string
  social_hover_color?: string
}

export interface FooterService {
  service_name: string
  service_link: string
}

export interface FooterQuickAction {
  action_text: string
  action_link: string
  action_icon_color?: string
}

export interface FooterPartner {
  partner_name?: string
  partner_logo: string
  partner_url?: string
  partner_alt?: string
}

export interface FooterLegalLink {
  legal_text: string
  legal_link: string
}

export interface FooterSettings {
  footer_logo?: string
  footer_description?: string
  footer_certification_text?: string
  footer_social_links?: FooterSocialLink[]
  footer_services?: FooterService[]
  footer_address_line1?: string
  footer_address_line2?: string
  footer_email?: string
  footer_phone_display?: string
  footer_phone_link?: string
  footer_hours_line1?: string
  footer_hours_line2?: string
  footer_newsletter_title?: string
  footer_newsletter_description?: string
  footer_newsletter_placeholder?: string
  footer_newsletter_button?: string
  footer_quick_actions?: FooterQuickAction[]
  footer_partners?: FooterPartner[]
  footer_copyright?: string
  footer_legal_links?: FooterLegalLink[]
  footer_availability_text?: string
}

// ============================================================
// Catalogue produits types
// ============================================================

export interface CatalogProduct {
  title: string
  image?: { url: string; alt?: string; width?: number; height?: number }
  subtitle?: string
  excerpt?: string
  content?: string
  sku?: string
  price?: string
  button?: string
  product_title?: string
  product_image?: { url: string; alt?: string }
  modal_content?: string
  reference?: string
}

export interface CatalogSubSection {
  sub_section_title: string
  products: CatalogProduct[]
}

export interface CatalogSection {
  section_title: string
  section_link?: string
  products?: CatalogProduct[]
  sub_sections?: CatalogSubSection[]
}

export interface CatalogData {
  sections: CatalogSection[]
  updated_at?: string
}

// ============================================================
// Format local d'un article (content/posts/{slug}.json)
// ============================================================

interface LocalArticle {
  slug: string
  title: string
  content: string
  excerpt: string
  metaDescription: string
  datePublished: string
  dateModified: string
  author: string
  featuredImage: string
  featuredImageAlt: string
  category: string
  readingTime: string
}

// ============================================================
// Utilitaires de lecture de fichiers
// ============================================================

function readJsonFile<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T
  } catch {
    console.error(`[Content] Erreur lecture ${filePath}`)
    return null
  }
}

// ============================================================
// Conversion contenu local → Post
// ============================================================

const CATEGORY_IDS: Record<string, number> = {
  'Vidéosurveillance': 10,
  'Protection commerce': 20,
  'Antivol': 30,
  'Anti-intrusion': 40,
  'Alarme': 50,
  'Sécurité nautique': 60,
  'Guide': 70,
  'Télésurveillance': 80,
  'Incendie': 90,
  "Contrôle d'accès": 100,
  'Sécurité': 110,
  'Maintenance': 120,
}

function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function extractRawContent(html: string): string {
  if (!html) return ''
  let content = html
    .replace(/^<article[^>]*>/, '')
    .replace(/<\/article>\s*$/, '')
  content = content.replace(/<\/?section[^>]*>/g, '')
  content = content.replace(/<div class="[^"]*prose[^"]*">([\s\S]*?)<\/div>/g, '$1')
  return content.trim()
}

function stableId(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) || 1
}

function isValidImageUrl(url: string | undefined | null): boolean {
  if (!url) return false
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')
}

function localToPost(article: LocalArticle): Post {
  const catName = article.category || 'Sécurité'
  const catId = CATEGORY_IDS[catName] ?? 110
  const catSlugStr = categorySlug(catName)
  const hasImage = isValidImageUrl(article.featuredImage)

  return {
    id: stableId(article.slug),
    slug: article.slug,
    title: { rendered: article.title },
    excerpt: { rendered: `<p>${article.excerpt}</p>` },
    content: { rendered: extractRawContent(article.content) },
    date: article.datePublished,
    modified: article.dateModified,
    featured_media: hasImage ? 1 : 0,
    categories: [catId],
    _embedded: {
      featuredMedia: hasImage
        ? [{ source_url: article.featuredImage, alt_text: article.featuredImageAlt || article.title }]
        : [],
      author: [{ name: article.author || 'GONEXT Security' }],
      terms: [[
        {
          id: catId,
          name: catName,
          slug: catSlugStr,
          taxonomy: 'category',
        },
      ]],
    },
    seo: {
      title: article.title,
      description: article.metaDescription,
      og_title: article.title,
      og_description: article.metaDescription,
      og_image: hasImage ? [{ url: article.featuredImage }] : [],
    },
  }
}

// ============================================================
// Blog / Articles
// ============================================================

function loadAllArticles(): LocalArticle[] {
  const indexPath = path.join(POSTS_DIR, 'index.json')
  const index = readJsonFile<Array<Omit<LocalArticle, 'content'>>>(indexPath)
  if (!index) return []

  return index.map((entry) => {
    const full = readJsonFile<LocalArticle>(path.join(POSTS_DIR, `${entry.slug}.json`))
    return full ?? { ...entry, content: '' } as LocalArticle
  })
}

export async function getPosts(options?: {
  perPage?: number
  page?: number
  search?: string
  categories?: number[]
  exclude?: number[]
}): Promise<Post[]> {
  const { perPage = 9, page = 1, search, categories, exclude } = options ?? {}

  let articles = loadAllArticles()

  articles.sort(
    (a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
  )

  if (search) {
    const q = search.toLowerCase()
    articles = articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
    )
  }

  let posts = articles.map(localToPost)

  if (categories?.length) {
    posts = posts.filter((p) => p.categories?.some((c) => categories.includes(c)))
  }

  if (exclude?.length) {
    posts = posts.filter((p) => !exclude.includes(p.id))
  }

  const start = (page - 1) * perPage
  return posts.slice(start, start + perPage)
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const article = readJsonFile<LocalArticle>(path.join(POSTS_DIR, `${slug}.json`))
  if (!article) return null
  return localToPost(article)
}

export async function getAllPostSlugs(): Promise<string[]> {
  const index = readJsonFile<Array<{ slug: string }>>(path.join(POSTS_DIR, 'index.json'))
  return index?.map((a) => a.slug) ?? []
}

export async function getRelatedPosts(
  currentPost: Post,
  limit = 3
): Promise<Post[]> {
  const catIds = currentPost.categories?.filter((id) => id !== 110) ?? []

  if (catIds.length) {
    const related = await getPosts({
      perPage: limit + 1,
      categories: catIds,
      exclude: [currentPost.id],
    })
    if (related.length) return related.slice(0, limit)
  }

  const fallback = await getPosts({
    perPage: limit + 1,
    exclude: [currentPost.id],
  })
  return fallback.slice(0, limit)
}

export function rewriteContentUrls(html: string): string {
  if (!html) return html
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  return html.replace(
    /https?:\/\/yellow-dragonfly-691074\.hostingersite\.com/gi,
    siteUrl
  )
}

// ============================================================
// Homepage
// ============================================================

export async function getHomepage(): Promise<SitePage | null> {
  const data = readJsonFile<SitePage>(path.join(CONTENT_DIR, 'homepage', 'data.json'))
  return data ?? null
}

// ============================================================
// Pages dynamiques
// ============================================================

interface LocalPage {
  slug: string
  title: string
  content: string
  metaDescription?: string
  ogImage?: string
  jsonLd?: string
  template_type?: string
}

function localToPage(page: LocalPage): SitePage {
  return {
    id: stableId(page.slug),
    slug: page.slug,
    modified: new Date().toISOString(),
    title: { rendered: page.title },
    content: { rendered: page.content || '' },
    template_type: page.template_type,
    seo: {
      title: page.title,
      description: page.metaDescription,
      og_title: page.title,
      og_description: page.metaDescription,
      og_image: page.ogImage ? [{ url: page.ogImage }] : [],
    },
  }
}

export async function getPageBySlug(slug: string): Promise<SitePage | null> {
  const raw = readJsonFile<LocalPage | SitePage>(path.join(PAGES_DIR, `${slug}.json`))
  if (!raw) return null
  if (typeof (raw as SitePage).title === 'object' && (raw as SitePage).title?.rendered) {
    return raw as SitePage
  }
  return localToPage(raw as LocalPage)
}

export async function getAllPageSlugs(): Promise<string[]> {
  const index = readJsonFile<Array<{ slug: string }>>(path.join(PAGES_DIR, 'index.json'))
  if (index) return index.map((p) => p.slug)

  try {
    const files = fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith('.json') && f !== 'index.json')
    return files.map((f) => f.replace('.json', ''))
  } catch {
    return []
  }
}

export async function getDynamicPage(slug: string): Promise<SitePage | null> {
  const cleanSlug = slug.split('/').pop() || slug
  return getPageBySlug(cleanSlug)
}

// ============================================================
// Menus
// ============================================================

export async function getMenus(): Promise<SiteMenu[]> {
  return []
}

export async function getMenuBySlug(_slug: string): Promise<SiteMenu | null> {
  return null
}

// ============================================================
// Header / Footer settings
// ============================================================

export async function getHeaderSettings(): Promise<HeaderSettings | null> {
  return readJsonFile<HeaderSettings>(path.join(CONTENT_DIR, 'header-settings.json'))
}

export async function getFooterSettings(): Promise<FooterSettings | null> {
  return readJsonFile<FooterSettings>(path.join(CONTENT_DIR, 'footer-settings.json'))
}

// ============================================================
// Partenaires
// ============================================================

export async function getPartners(): Promise<unknown[]> {
  const data = readJsonFile<{ partners?: unknown[] }>(
    path.join(CONTENT_DIR, 'partners', 'data.json')
  )
  if (Array.isArray(data)) return data
  return data?.partners ?? []
}

// ============================================================
// Catalogue produits
// ============================================================

export async function getCatalog(): Promise<CatalogData | null> {
  return readJsonFile<CatalogData>(path.join(CONTENT_DIR, 'catalog.json'))
}

// ============================================================
// Sitemap
// ============================================================

export interface SitemapEntry {
  url: string
  lastModified?: Date
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'

  const staticRoutes: SitemapEntry[] = [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${siteUrl}/blog`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${siteUrl}/produits`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/devis`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/notre-entreprise`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/mentions-legales`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/confidentialite`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const pageSlugs = await getAllPageSlugs()
  const pageRoutes: SitemapEntry[] = pageSlugs.map((slug) => ({
    url: `${siteUrl}/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const articles = loadAllArticles()
  const postRoutes: SitemapEntry[] = articles.map((a) => ({
    url: `${siteUrl}/blog/${a.slug}`,
    lastModified: new Date(a.dateModified || a.datePublished),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...pageRoutes, ...postRoutes]
}
