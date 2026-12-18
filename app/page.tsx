import type { Metadata } from 'next'
import { getHomepage, getPartners, getPosts, getCatalog } from '@/lib/content'
import Hero from '@/components/sections/Hero'
import Features from '@/components/sections/Features'
import Statistics from '@/components/sections/Statistics'
import Partners from '@/components/sections/Partners'
import About from '@/components/sections/About'
import SolutionsGrid from '@/components/sections/SolutionsGrid'
import ContactPresentation from '@/components/sections/ContactPresentation'
import FAQ from '@/components/sections/FAQ'
import ReviewsSection from '@/components/sections/ReviewsSection'
import News from '@/components/sections/News'

export const revalidate = 3600

// ============================================================
// SEO — Métadonnées de la homepage
// ============================================================
export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomepage()
  const pageSeo = data?.seo
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'

  return {
    title: pageSeo?.title || 'GONEXT Security — Expert en protection électronique',
    description:
      pageSeo?.description ||
      "Alarme, vidéosurveillance, brouillard anti-intrusion, portiques antivols et contrôle d'accès. Solutions de sécurité pour maisons, commerces, entrepôts et chantiers.",
    openGraph: {
      title: pageSeo?.og_title || 'GONEXT Security — Expert en protection électronique',
      description: pageSeo?.og_description || "Alarme, vidéosurveillance, brouillard anti-intrusion, portiques antivols et contrôle d'accès.",
      url: baseUrl,
      type: 'website',
      images: pageSeo?.og_image?.[0]?.url
        ? [{ url: pageSeo.og_image[0].url }]
        : [{
            url: `${baseUrl}/images/gonext-security-expert-protection-electronique.jpg`,
            width: 1200,
            height: 630,
            alt: 'GONEXT Security - Expert en protection électronique à Aix-en-Provence',
          }],
    },
    alternates: {
      canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr',
    },
  }
}

// ============================================================
// Homepage — Server Component (SSR/ISR)
// ============================================================
export default async function HomePage() {
  const [data, rawPartners, rawPosts, catalogData] = await Promise.all([
    getHomepage(),
    getPartners(),
    getPosts({ perPage: 4 }).catch(() => []),
    getCatalog().catch(() => null),
  ])
  const acf = data?.acf as Record<string, string> | undefined

  // Normalise les partenaires vers le format attendu par le composant
  const partners = ((rawPartners ?? []) as Array<Record<string, string>>).map((p) => ({
    name: p.name || p.partner_name || '',
    logo: p.logo || p.partner_logo || '',
    url: p.url || p.partner_url || '',
    alt: p.alt || p.partner_alt || '',
  }))

  // Données Hero
  const heroData = {
    titre:
      acf?.hero_titre ||
      'Maisons, commerces, entrepôts, chantiers : on veille pour vous.',
    sousTitre:
      acf?.['hero_sous-titre'] ||
      "Alarme, vidéo, brouillard, portiques antivols et contrôle d'accès : des solutions qui dissuadent.",
    imageFond: acf?.hero_image_fond || null,
    ctaLabel: acf?.hero_cta_label || null,
    ctaUrl: acf?.hero_cta_url || null,
    tagline:
      acf?.section_services_titre || 'GONEXT SECURITY — EXPERT EN PROTECTION ÉLECTRONIQUE',
    serenite: acf?.section_solutions_titre || 'VOTRE SÉRÉNITÉ COMMENCE ICI',
  }

  // Données Features (4 boxes de services)
  const featuresData = acf
    ? {
        box1_title: acf.services_box1_title,
        box1_text: acf.services_box1_text,
        box1_url: acf['box_1_–_url'],
        box2_title: acf.services_box2_title,
        box2_text: acf.services_box2_text,
        box2_url: acf['box_2_–_url'],
        box3_title: acf.services_box3_title,
        box3_text: acf.services_box3_text,
        box3_url: acf['box_3_–_url'],
        services_box4_title: acf.services_box4_title,
        services_box4_text: acf.services_box4_text,
        box4_url: acf['box_4_–_url'],
        tagline: acf.section_services_tagline,
      }
    : null

  // Données About
  const aboutData = acf
    ? {
        tagline: acf.about_tagline,
        title: acf.about_title,
        subtitle: acf.about_subtitle,
        paragraphe1: acf.about_paragraphe1,
        paragraphe2: acf.about_paragraphe2,
        paragraphe3: acf.about_paragraphe3,
        citation_texte: acf.about_citation_texte,
        quote_author: acf.about_quote_author,
        cta_label: acf.about_cta_label,
        bouton_url: acf.about_bouton_url,
        image1: acf.about_image1,
        image2: acf.about_image2,
      }
    : null

  // Données Secteurs (SolutionsGrid)
  const secteursData = acf
    ? {
        tagline: acf.section_secteurs_tagline,
        titre: acf.section_secteurs_titre,
        secteur1_title: acf.secteur1_title,
        secteur1_text: acf.secteur1_text,
        secteur2_title: acf.secteur2_title,
        secteur2_text: acf.secteur2_text,
        secteur3_title: acf.secteur3_title,
        secteur3_text: acf.secteur3_text,
        secteur4_title: acf.secteur4_title,
        secteur4_text: acf.secteur4_text,
        secteur5_title: acf.secteur5_title,
        secteur5_text: acf.secteur5_text,
        secteur6_title: acf.secteur6_title,
        secteur6_text: acf.secteur6_text,
        box_1_liens: acf['box_1_–_liens'],
        box_2_liens: acf['box_2_–_liens'],
        box_3_liens: acf['box_3_–_liens'],
        box_4_liens: acf['box_4_–_liens'],
        box_5_liens: acf['box_5_–_liens'],
        box_6_liens: acf['box_6_–_liens'],
        cta_label: acf.secteurs_cta_label,
        cta_url: acf.secteurs_cta_url,
      }
    : null

  // Données Contact
  const contactData = acf
    ? {
        tagline: acf.contact_tagline,
        titre: acf.contact_titre,
        subtitle: acf.contact_subtitle,
        intro: acf.contact_intro,
        image_1: acf.contact_image_1,
        image_2: acf.contact_image_2,
        image_3: acf.contact_image_3,
        footer_tagline: acf.contact_footer_tagline,
        footer_text: acf.contact_footer_text,
        footer_cta_label: acf.contact_footer_cta_label,
        footer_cta_url: acf.contact_footer_cta_url,
      }
    : null

  // Catalogue produits — normalise CatalogProduct → Product attendu par ProductsRotation
  const catalogSections = (catalogData?.sections ?? []).map((section) => ({
    section_title: section.section_title,
    products: [
      ...(section.products ?? []),
      ...(section.sub_sections?.flatMap((sub) => sub.products) ?? []),
    ].map((p) => ({
      title: p.title || p.product_title || '',
      image: p.image || (p.product_image ? { url: p.product_image.url, alt: p.product_image.alt } : undefined),
      content: p.content || p.modal_content,
      price: p.price,
      sku: p.sku || p.reference,
    })),
  }))

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'
  const webSiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'GONEXT Security',
    url: siteUrl,
    description:
      "Expert en sécurité électronique à Aix-en-Provence : alarme intrusion, vidéosurveillance, portiques antivols, contrôle d'accès et télésurveillance.",
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: siteUrl,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/blog?s={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <Hero {...heroData} />
      <Features servicesData={featuresData} />
      <Statistics />
      <Partners partners={partners} />
      <About aboutData={aboutData} />
      <SolutionsGrid secteursData={secteursData} />
      {/* <ProductsRotation sections={catalogSections} /> */}
      <ContactPresentation contactData={contactData} />
      <FAQ />
      <ReviewsSection />
      <News posts={rawPosts ?? []} />
    </div>
  )
}
