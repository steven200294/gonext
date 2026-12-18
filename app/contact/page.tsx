import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact — Devis gratuit sécurité électronique',
  description:
    "Contactez GONEXT Security pour un audit gratuit et un devis personnalisé. Alarme, vidéosurveillance, contrôle d'accès. Réponse sous 24h.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact — Devis gratuit sécurité électronique | GONEXT Security',
    description: "Contactez GONEXT Security pour un audit gratuit et un devis personnalisé. Réponse sous 24h.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
    type: 'website',
    images: [{
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/images/gonext-security-expert-protection-electronique.jpg`,
      width: 1200,
      height: 630,
      alt: 'Contact GONEXT Security',
    }],
  },
}

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact GONEXT Security',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
    description: 'Demandez un devis gratuit pour votre système de sécurité.',
    publisher: {
      '@type': 'Organization',
      name: 'GONEXT Security',
      url: process.env.NEXT_PUBLIC_SITE_URL,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-32 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* En-tête */}
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold tracking-widest uppercase text-sm mb-3">
              Contact
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Parlons de votre projet
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Notre équipe d&apos;experts vous répond sous 24h et établit un audit de sécurité gratuit,
              sans engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Formulaire (Client Component) */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Infos contact */}
            <aside className="lg:col-span-2 space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h2 className="font-bold text-gray-900 mb-4">Nos coordonnées</h2>
                <ul className="space-y-4" aria-label="Informations de contact">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Email</p>
                      <a href="mailto:contact@gonextsecurity.fr" className="text-sm text-orange-500 hover:underline">
                        contact@gonextsecurity.fr
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Téléphone</p>
                      <a href="tel:+33975972647" className="text-sm text-orange-500 hover:underline">
                        09.75.97.26.47
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Temps de réponse</p>
                      <p className="text-sm text-gray-600">Sous 24h ouvrées</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
                <h2 className="font-bold text-gray-900 mb-3">Audit gratuit inclus</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Chaque devis est accompagné d&apos;un audit de sécurité gratuit réalisé par un expert
                  certifié NFA2P.
                </p>
                <ul className="space-y-2">
                  {['Analyse de vos besoins', 'Étude des risques', 'Solution sur mesure', 'Devis détaillé'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}
