/**
 * lib/wordpress.ts
 * Fonctions server-side pour fetch les données WordPress.
 * Remplace tous les hooks useWordPress* du projet Vite.
 * Utilise le cache Next.js (ISR + fetch cache natif).
 */

const WP_API = process.env.WP_API_URL || 'http://gonext-api.local'
const REVALIDATE = Number(process.env.REVALIDATE_SECONDS || 3600)

// ============================================================
// Utilitaire fetch avec cache Next.js
// ============================================================

async function wpFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  const url = `${WP_API}/wp-json${path}`

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE },
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })

    if (!res.ok) {
      console.error(`[WordPress] HTTP ${res.status} pour ${url}`)
      return null
    }

    const contentType = res.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      console.error(`[WordPress] Réponse non-JSON (${contentType}) pour ${url}`)
      return null
    }

    return res.json() as Promise<T>
  } catch (err) {
    console.error(`[WordPress] Erreur fetch ${url}:`, err)
    return null
  }
}

// ============================================================
// Types de base WordPress
// ============================================================

export interface WPImage {
  url: string
  alt?: string
  width?: number
  height?: number
}

export interface WPPage {
  id: number
  slug: string
  title: { rendered: string }
  content: { rendered: string }
  acf?: Record<string, unknown>
  template_type?: string
  yoast_head_json?: {
    title?: string
    description?: string
    og_title?: string
    og_description?: string
    og_image?: { url: string }[]
    canonical?: string
  }
}

export interface WPPost {
  id: number
  slug: string
  title: { rendered: string }
  excerpt: { rendered: string }
  content: { rendered: string }
  date: string
  modified: string
  featured_media: number
  _embedded?: {
    'wp:featuredmedia'?: { source_url: string; alt_text: string }[]
    author?: { name: string }[]
  }
  yoast_head_json?: {
    title?: string
    description?: string
    og_title?: string
    og_description?: string
    og_image?: { url: string }[]
  }
}

export interface WPMenu {
  id: number
  name: string
  slug: string
  items?: WPMenuItem[]
}

export interface WPMenuItem {
  id: number
  title: string
  url: string
  slug?: string
  children?: WPMenuItem[]
}

// ============================================================
// Homepage
// ============================================================

export async function getHomepage(): Promise<WPPage | null> {
  // Méthode 1: Endpoint GONEXT personnalisé
  const custom = await wpFetch<WPPage>('/gonext/v1/homepage')
  if (custom?.acf) return custom

  // Méthode 2: Par slug
  const bySlug = await wpFetch<WPPage[]>('/wp/v2/pages?slug=accueil&_embed=true')
  if (bySlug?.[0]) return bySlug[0]

  // Méthode 3: Par ID fixe
  const byId = await wpFetch<WPPage>('/wp/v2/pages/22?_embed=true')
  if (byId) return byId

  return null
}

// ============================================================
// Pages dynamiques
// ============================================================

export async function getPageBySlug(slug: string): Promise<WPPage | null> {
  // Endpoint GONEXT custom (priorité)
  const custom = await wpFetch<WPPage>(`/gonext/v1/page/${slug}`)
  if (custom) return custom

  // Fallback API standard
  const pages = await wpFetch<WPPage[]>(
    `/wp/v2/pages?slug=${encodeURIComponent(slug)}&_embed=true`
  )
  return pages?.[0] ?? null
}

export async function getAllPageSlugs(): Promise<string[]> {
  const pages = await wpFetch<WPPage[]>('/wp/v2/pages?per_page=100&_fields=slug')
  return pages?.map((p) => p.slug) ?? []
}

// ============================================================
// Blog / Articles
// ============================================================

export async function getPosts(options?: {
  perPage?: number
  page?: number
  search?: string
}): Promise<WPPost[]> {
  const { perPage = 9, page = 1, search } = options ?? {}

  let path = `/wp/v2/posts?_embed=true&per_page=${perPage}&page=${page}`
  if (search) path += `&search=${encodeURIComponent(search)}`

  const posts = await wpFetch<WPPost[]>(path)
  return posts ?? []
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await wpFetch<WPPost[]>(
    `/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=true`
  )
  return posts?.[0] ?? null
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await wpFetch<WPPost[]>('/wp/v2/posts?per_page=100&_fields=slug')
  return posts?.map((p) => p.slug) ?? []
}

// ============================================================
// Menus
// ============================================================

export async function getMenus(): Promise<WPMenu[]> {
  // Endpoint GONEXT custom pour les menus avec sous-menus
  const menus = await wpFetch<WPMenu[]>('/gonext/v1/menus')
  if (menus) return menus

  return []
}

export async function getMenuBySlug(slug: string): Promise<WPMenu | null> {
  const menus = await wpFetch<WPMenu[]>('/gonext/v1/menus')
  return menus?.find((m) => m.slug === slug) ?? null
}

// ============================================================
// Header / Footer settings
// ============================================================

// ─── Header/Footer settings types ────────────────────────────────────────────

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

export async function getHeaderSettings(): Promise<HeaderSettings | null> {
  return wpFetch<HeaderSettings>('/gonext/v1/header-settings')
}

export async function getFooterSettings(): Promise<FooterSettings | null> {
  const raw = await wpFetch<{ acf?: Record<string, string> }>('/gonext/v1/footer-settings')
  if (!raw) return null

  // The WordPress endpoint returns { acf: { footer_social_1_name, ... } }
  // Transform numbered ACF fields into typed arrays
  const acf = raw.acf ?? (raw as unknown as Record<string, string>)

  const get = (key: string): string => (acf as Record<string, string>)[key] ?? ''

  const socialLinks: FooterSocialLink[] = [1, 2, 3]
    .map((i) => ({
      social_name: get(`footer_social_${i}_name`),
      social_url: get(`footer_social_${i}_url`),
      social_icon_path: get(`footer_social_${i}_icon`) || undefined,
      social_hover_color: get(`footer_social_${i}_hover`) || undefined,
    }))
    .filter((s) => s.social_name)

  const services: FooterService[] = [1, 2, 3, 4, 5, 6]
    .map((i) => ({
      service_name: get(`footer_service_${i}_name`),
      service_link: get(`footer_service_${i}_link`),
    }))
    .filter((s) => s.service_name)

  const quickActions: FooterQuickAction[] = [1, 2]
    .map((i) => ({
      action_text: get(`footer_action_${i}_text`),
      action_link: get(`footer_action_${i}_link`),
      action_icon_color: get(`footer_action_${i}_color`) || undefined,
    }))
    .filter((a) => a.action_text)

  const partners: FooterPartner[] = [1, 2, 3, 4, 5, 6]
    .map((i) => ({
      partner_name: get(`footer_partner_${i}_name`) || undefined,
      partner_logo: get(`footer_partner_${i}_logo`),
      partner_url: get(`footer_partner_${i}_url`) || undefined,
      partner_alt: get(`footer_partner_${i}_alt`) || undefined,
    }))
    .filter((p) => p.partner_logo)

  const legalLinks: FooterLegalLink[] = [1, 2, 3]
    .map((i) => ({
      legal_text: get(`footer_legal_${i}_text`),
      legal_link: get(`footer_legal_${i}_link`),
    }))
    .filter((l) => l.legal_text)

  return {
    footer_logo: get('footer_logo') || undefined,
    footer_description: get('footer_description') || undefined,
    footer_certification_text: get('footer_certification_text') || undefined,
    footer_social_links: socialLinks.length ? socialLinks : undefined,
    footer_services: services.length ? services : undefined,
    footer_address_line1: get('footer_address_line1') || undefined,
    footer_address_line2: get('footer_address_line2') || undefined,
    footer_email: get('footer_email') || undefined,
    footer_phone_display: get('footer_phone_display') || undefined,
    footer_phone_link: get('footer_phone_link') || undefined,
    footer_hours_line1: get('footer_hours_line1') || undefined,
    footer_hours_line2: get('footer_hours_line2') || undefined,
    footer_newsletter_title: get('footer_newsletter_title') || undefined,
    footer_newsletter_description: get('footer_newsletter_description') || undefined,
    footer_newsletter_placeholder: get('footer_newsletter_placeholder') || undefined,
    footer_newsletter_button: get('footer_newsletter_button') || undefined,
    footer_quick_actions: quickActions.length ? quickActions : undefined,
    footer_partners: partners,
    footer_copyright: get('footer_copyright') || undefined,
    footer_legal_links: legalLinks.length ? legalLinks : undefined,
    footer_availability_text: get('footer_availability_text') || undefined,
  }
}

// ============================================================
// Partenaires
// ============================================================

export async function getPartners(): Promise<unknown[]> {
  const data = await wpFetch<{ partners?: unknown[] }>('/gonext/v1/partners')
  return data?.partners ?? []
}

// ============================================================
// Catalogue produits (useCatalog → getCatalog)
// ============================================================

export interface CatalogProduct {
  // Real API fields
  title: string
  image?: { url: string; alt?: string; width?: number; height?: number }
  subtitle?: string
  excerpt?: string
  content?: string
  sku?: string
  price?: string
  button?: string
  // Legacy aliases (kept for backward compat)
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

export async function getCatalog(): Promise<CatalogData | null> {
  return wpFetch<CatalogData>('/gonext/v1/catalog')
}

// ============================================================
// Page dynamique (getDynamicPage — endpoint GONEXT custom)
// ============================================================

export async function getDynamicPage(slug: string): Promise<WPPage | null> {
  const cleanSlug = slug.split('/').pop() || slug

  // Endpoint GONEXT custom (priorité — inclut template_type + catalog_data)
  const custom = await wpFetch<WPPage>(`/gonext/v1/dynamic-page/${cleanSlug}`)
  if (custom) return custom

  // Fallback API standard
  const pages = await wpFetch<WPPage[]>(
    `/wp/v2/pages?slug=${encodeURIComponent(cleanSlug)}&_embed=true`
  )
  return pages?.[0] ?? null
}

// ============================================================
// Sitemap helper (pour app/sitemap.ts)
// ============================================================

export interface SitemapEntry {
  url: string
  lastModified?: Date
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.gonext-security.fr'

  const [pageSlugs, postSlugs] = await Promise.all([getAllPageSlugs(), getAllPostSlugs()])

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

  const pageRoutes: SitemapEntry[] = pageSlugs
    .filter((s) => !['accueil', 'homepage', 'sample-page', 'footer', 'header-settings', 'par-profil-client', 'clients', 'page-dynamiquetrois', 'catalogue', 'nos-partenaires', 'solutions', 'nos-solutions', 'alarme-intrusion-2', 'alarmes-nfa2p-2', 'centrale-radio-hybridegamme-pro', 'securite-electronique-alarmes-videosurveillance-contole-acces'].includes(s))
    .map((slug) => ({
      url: `${siteUrl}/${slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

  const postRoutes: SitemapEntry[] = postSlugs.map((slug) => ({
    url: `${siteUrl}/blog/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...pageRoutes, ...postRoutes]
}
