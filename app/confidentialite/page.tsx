import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité et protection des données personnelles de GONEXT Security.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/confidentialite`,
  },
  robots: { index: false, follow: false },
}

export default function ConfidentialitePage() {
  return (
    <div className="pt-32 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Politique de confidentialité</h1>

        <div className="prose prose-gray max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Collecte des données</h2>
            <p className="text-gray-600">
              GONEXT Security collecte uniquement les données nécessaires au traitement de vos
              demandes : nom, prénom, adresse email, numéro de téléphone et message. Ces données
              sont transmises via le formulaire de contact.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Utilisation des données</h2>
            <p className="text-gray-600">
              Vos données sont utilisées exclusivement pour vous répondre et établir un devis. Elles
              ne sont ni vendues, ni louées, ni transmises à des tiers sans votre consentement,
              sauf obligation légale.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Durée de conservation</h2>
            <p className="text-gray-600">
              Vos données sont conservées pour la durée nécessaire au traitement de votre demande et
              au maximum 3 ans à compter du dernier contact.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Vos droits</h2>
            <p className="text-gray-600">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification,
              d&apos;effacement et d&apos;opposition. Pour exercer ces droits, contactez-nous à{' '}
              <a href="mailto:contact@gonextsecurity.fr" className="text-orange-500 hover:underline">
                contact@gonextsecurity.fr
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookies</h2>
            <p className="text-gray-600">
              Ce site utilise des cookies techniques nécessaires à son fonctionnement. Aucun cookie
              publicitaire ou de tracking tiers n&apos;est déposé sans votre consentement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Contact DPO</h2>
            <p className="text-gray-600">
              Pour toute question relative à la protection de vos données, contactez-nous par email à{' '}
              <a href="mailto:contact@gonextsecurity.fr" className="text-orange-500 hover:underline">
                contact@gonextsecurity.fr
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
