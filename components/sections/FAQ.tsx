'use client'

import { useState } from 'react'
import WavesBackground from '@/components/ui/WavesBackground'

const faqs = [
  {
    q: "Comment déterminer les besoins en sécurité de mon entreprise ou de mon domicile ?",
    a: "Commencez par évaluer les vulnérabilités de votre propriété, en considérant les points d'entrée, la valeur des biens à protéger, et les menaces spécifiques de votre région. Pour une évaluation précise, contactez-nous pour une consultation personnalisée.",
  },
  {
    q: "Quels types de systèmes de sécurité électroniques proposez-vous ?",
    a: "Nous mettons à votre disposition une vaste gamme de solutions en matière de sécurité électronique, comprenant à la fois du matériel et des services, afin de répondre de manière précise à vos besoins particuliers. Nos offres englobent une variété de solutions telles que la vidéosurveillance intelligente, des systèmes de contrôle d'accès avancés, des dispositifs de détection d'intrusion, des systèmes d'interphonie et de visiophonie connectée, la surveillance à distance, la gestion des accès, des portiques antivols, des équipements de protection contre les incendies, et bien d'autres encore. Nos services incluent l'installation, la maintenance et un service de télésurveillance disponible 24h/24, 7 jrs/7. Notre équipe d'experts est à votre disposition pour vous conseiller et pour concevoir des solutions sur mesure parfaitement adaptées à vos exigences en matière de sécurité.",
  },
  {
    q: "Est-ce que l'installation est assurée par Gonext Security ?",
    a: "Oui, chez Gonext Security, nous assurons non seulement la vente de dispositifs de détection d'intrusion, de vidéosurveillance, de portiques de sécurité antivols et de contrôle d'accès, mais nous nous chargeons également de leur installation. Nous sommes présents lors de toutes nos installations, ce qui garantit une pose qualitative et une efficacité sans faille de votre dispositif de sécurité. Que vous soyez basé à Aix-en-Provence ou dans ses régions avoisinantes, notre équipe se déplace pour installer les systèmes de sécurité dans les points stratégiques de votre entreprise ou de vos locaux. Vous pouvez compter sur notre expertise pour vous offrir une solution complète, de la sélection du dispositif à son installation professionnelle.",
  },
  {
    q: "Quels dispositifs sont proposés ?",
    a: "Gonext Security propose une gamme complète de dispositifs de sécurité pour répondre à vos besoins spécifiques. Voici certains des dispositifs que nous proposons : Systèmes de vidéoprotection : Nos systèmes de vidéosurveillance avancés permettent une surveillance en temps réel de vos locaux, offrant une dissuasion efficace contre les intrusions et une documentation précieuse en cas d'incident. Portiques de sécurité antivols : Les portiques de sécurité antivols sont conçus pour prévenir les vols et protéger vos biens. Ils détectent les tentatives de vol et déclenchent des alarmes dissuasives pour protéger vos marchandises. Contrôles d'accès : Nos solutions de contrôle d'accès vous permettent de restreindre l'entrée à vos locaux en autorisant uniquement les personnes autorisées. Détections d'intrusions : Nous proposons des systèmes d'alarme d'intrusion et des générateurs de brouillard pour détecter les tentatives d'intrusion et réagir rapidement en cas de violation de la sécurité. Nous vous aiderons à choisir les dispositifs les plus adaptés à vos besoins et nous nous occuperons de leur installation professionnelle pour assurer une protection optimale de vos locaux.",
  },
  {
    q: "Suis-je obligé de prendre un abonnement pour me sécuriser ?",
    a: "Non, chez Gonext Security, vous avez le choix entre l'acquisition de votre propre matériel de sécurité ou la souscription à un service de sécurité incluant la mise à disposition d'un matériel dont nous garantissons le bon fonctionnement. Nous comprenons que chaque client a des besoins et des préférences différents, ainsi qu'un budget spécifique. Par conséquent, vous êtes libre de choisir l'option qui correspond le mieux à vos besoins et à votre budget. Notre équipe est là pour vous conseiller et vous aider à prendre la décision la plus adaptée à votre situation.",
  },
  {
    q: "Proposez-vous des contrats de maintenance pour le matériel de sécurité acquis ?",
    a: "Oui, nous proposons des contrats de maintenance pour le matériel de sécurité que vous avez acquis. Ces contrats vous offrent des avantages tels que des inspections régulières, des mises à jour logicielles, des réparations et un support technique dédié. La maintenance régulière est essentielle pour garantir le bon fonctionnement et la longévité de votre matériel de sécurité. Nos contrats de maintenance vous permettent d'avoir l'esprit tranquille en assurant la continuité de votre protection.",
  },
  {
    q: "Pourquoi choisir GONEXT Security ?",
    a: "Chez GONEXT Security, nous sommes convaincus que nous sommes le choix idéal pour répondre à vos besoins en matière de sécurité électronique. Voici quelques raisons : Une entreprise à taille humaine : En tant qu'entreprise à échelle humaine, nous mettons un point d'honneur à considérer chaque client avec soin. Sélection des meilleurs fabricants : Nous sélectionnons les meilleurs fabricants du marché pour garantir la performance et la qualité de nos systèmes. Systèmes professionnels et adaptatifs : Nous privilégions des systèmes professionnels et adaptatifs qui offrent une flexibilité pour répondre à vos besoins présents et futurs. Service client de qualité incomparable : Notre service client est notre fierté. Contrairement aux grandes sociétés, nous sommes toujours accessibles et vos interlocuteurs connaissent parfaitement votre installation. Choisir GONEXT Security signifie choisir une entreprise qui met l'accent sur la performance, l'adaptabilité, et un service client de qualité incomparable.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="relative py-0 md:py-16 bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <WavesBackground stroke="#9CA3AF" opacity={0.6} gap={25} />
      <div className="container mx-auto px-4 relative z-10">

        {/* Section Titre */}
        <div className="text-center mb-4 md:mb-16">
          <p
            className="text-xl md:text-2xl font-bold text-gonext-orange uppercase tracking-wider mb-3 md:mb-6"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            FAQ
          </p>
          <h2
            className="text-3xl md:text-6xl font-bold text-gray-900 mb-4 md:mb-8"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            Quelques questions <span className="text-gonext-orange">pour vous aider</span>
          </h2>
        </div>

        {/* Section Accordéon */}
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-3 md:mb-6 border border-gray-200 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-4 md:p-6 font-semibold text-gray-900 hover:text-gonext-orange focus:outline-none flex justify-between items-center transition-colors duration-300"
              >
                <span className="text-lg" dangerouslySetInnerHTML={{ __html: faq.q }} />
                <div className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  <svg className="w-6 h-6 text-gonext-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-screen opacity-100 pb-6' : 'max-h-0 opacity-0 pb-0'}`}
              >
                <div
                  className="px-4 md:px-6 text-gray-600 leading-relaxed text-base"
                  dangerouslySetInnerHTML={{ __html: faq.a }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
