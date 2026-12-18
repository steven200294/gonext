import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Notre Entreprise',
  description:
    "GONEXT Security, spécialiste en sécurité électronique à Aix-en-Provence. Notre histoire, nos valeurs et notre équipe d'experts certifiés.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/notre-entreprise`,
  },
  openGraph: {
    title: 'Notre Entreprise | GONEXT Security',
    description: "GONEXT Security, spécialiste en sécurité électronique à Aix-en-Provence. Notre histoire et nos valeurs.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/notre-entreprise`,
    type: 'website',
    images: [{
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/images/gonext-security-expert-protection-electronique.jpg`,
      width: 1200,
      height: 630,
      alt: 'GONEXT Security - Notre entreprise',
    }],
  },
}

const values = [
  {
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    title: 'Expertise Certifiée',
    desc: "Équipe d'experts certifiés NFA2P et agréés CNAPS. Nous respectons les normes de sécurité les plus strictes.",
  },
  {
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    title: 'Proximité Client',
    desc: "Service personnalisé, audit gratuit et accompagnement de A à Z pour chaque projet de sécurité.",
  },
  {
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    title: 'Innovation Technologique',
    desc: 'Systèmes dernière génération : alarme sans fil, vidéo-analyse IA, domotique intégrée.',
  },
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Réactivité',
    desc: 'Réponse sous 24h, intervention rapide et service SAV disponible pour nos clients.',
  },
]

const reasons = [
  "Équipe d'experts certifiés et expérimentés",
  'Technologies de pointe et solutions sur-mesure',
  'Service client réactif et support technique',
  'Respect des normes et certifications professionnelles',
  'Couverture régionale PACA et au-delà',
  'Télésurveillance certifiée APSAD P3 et P5',
]

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GONEXT Security',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr',
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr'}/images/logo-gonext-security.png`,
  description:
    "Entreprise spécialisée dans la sécurité électronique à Aix-en-Provence : alarme, vidéosurveillance, contrôle d'accès, portiques antivols et brouillard anti-intrusion.",
  address: {
    '@type': 'PostalAddress',
    streetAddress: '10 avenue Alfred Capus',
    addressLocality: 'Aix-en-Provence',
    postalCode: '13090',
    addressCountry: 'FR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+33-4-65-26-00-14',
    contactType: 'customer service',
    availableLanguage: 'French',
  },
  sameAs: [
    'https://www.facebook.com/GONEXTSECURITE/',
    'https://www.instagram.com/gonextsecurity/',
    'https://fr.linkedin.com/company/gonext-security',
  ],
}

export default function NotreEntreprisePage() {
  return (
    <div className="pt-32 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* En-tête */}
        <div className="text-center mb-16">
          <p className="text-orange-500 font-semibold tracking-widest uppercase text-sm mb-3">
            À propos
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Notre Entreprise
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Gonext Security est une entreprise spécialisée dans la sécurité électronique, forte de
            plusieurs années d&apos;expérience dans la protection des biens et des personnes.
          </p>
        </div>

        {/* Mission & Valeurs */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Notre Mission</h2>
            <p className="text-gray-600">
              Offrir des solutions de sécurité innovantes et fiables, adaptées aux besoins
              spécifiques de chaque client — particuliers, commerçants, chefs d&apos;entreprise et
              gestionnaires d&apos;entrepôts.
            </p>
          </div>
          <div className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Nos Certifications</h2>
            <p className="text-gray-600">
              Agréés CNAPS, certifiés NFA2P. Nos techniciens suivent des formations continues pour
              rester au meilleur niveau des normes françaises et européennes.
            </p>
          </div>
        </div>

        {/* Valeurs clés */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nos Valeurs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d={v.icon} />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pourquoi nous choisir */}
        <div className="bg-gray-900 text-white rounded-2xl p-10 mb-16">
          <h2 className="text-2xl font-bold mb-6">Pourquoi Choisir Gonext Security ?</h2>
          <ul className="space-y-3">
            {reasons.map((r) => (
              <li key={r} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0" />
                <span className="text-gray-300">{r}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </div>
  )
}
