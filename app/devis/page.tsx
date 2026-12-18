import type { Metadata } from 'next'
import DevisWizard from './DevisWizard'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'

export const metadata: Metadata = {
  title: 'Devis en ligne — Simulation gratuite',
  description:
    "Simulez votre devis de sécurité en ligne gratuitement. Alarme, vidéosurveillance, contrôle d'accès, brouillard anti-intrusion. Réponse sous 24h.",
  alternates: {
    canonical: `${siteUrl}/devis`,
  },
  openGraph: {
    title: 'Devis en ligne — Simulation gratuite | GONEXT Security',
    description:
      "Simulez votre devis de sécurité en ligne gratuitement. Réponse personnalisée sous 24h.",
    url: `${siteUrl}/devis`,
    type: 'website',
    images: [{
      url: `${siteUrl}/images/gonext-security-expert-protection-electronique.jpg`,
      width: 1200,
      height: 630,
      alt: 'Devis en ligne - GONEXT Security',
    }],
  },
}

export default function DevisPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Devis en ligne — GONEXT Security',
    url: `${siteUrl}/devis`,
    description: 'Simulez votre devis de sécurité en ligne gratuitement.',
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
      <DevisWizard />
    </>
  )
}
