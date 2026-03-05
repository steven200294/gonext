import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site GONEXT Security : éditeur, hébergeur, propriété intellectuelle et responsabilité.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/mentions-legales`,
  },
  robots: { index: true, follow: true },
}

export default function MentionsLegalesPage() {
  return (
    <div className="pt-32 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mentions légales</h1>

        <div className="prose prose-gray max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Éditeur du site</h2>
            <p className="text-gray-600">
              Le site <strong>gonext-security.fr</strong> est édité par :
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-1 mt-2">
              <li>Raison sociale : GONEXT Security</li>
              <li>Forme juridique : SAS</li>
              <li>Siège social : 10 avenue Alfred Capus, 13090 Aix-en-Provence, France</li>
              <li>Téléphone : 04 65 26 00 14</li>
              <li>
                Email :{' '}
                <a href="mailto:contact@gonextsecurity.fr" className="text-orange-500 hover:underline">
                  contact@gonextsecurity.fr
                </a>
              </li>
              <li>Directeur de la publication : GONEXT Security</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Hébergeur</h2>
            <p className="text-gray-600">
              Le site est hébergé par Hostinger International Ltd., 61 Lordou Vironos Street, 6023
              Larnaca, Chypre.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Propriété intellectuelle</h2>
            <p className="text-gray-600">
              L&apos;ensemble des contenus présents sur ce site (textes, images, logos, vidéos,
              graphismes) sont la propriété exclusive de GONEXT Security ou de ses partenaires, sauf
              mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle,
              est interdite sans autorisation préalable écrite.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Données personnelles</h2>
            <p className="text-gray-600">
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez
              d&apos;un droit d&apos;accès, de rectification, de suppression et d&apos;opposition
              concernant vos données personnelles. Pour plus d&apos;informations, consultez notre{' '}
              <a href="/confidentialite" className="text-orange-500 hover:underline">
                politique de confidentialité
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookies</h2>
            <p className="text-gray-600">
              Ce site utilise des cookies techniques nécessaires à son fonctionnement et des cookies
              analytiques (Google Analytics) soumis à votre consentement. Vous pouvez configurer vos
              préférences à tout moment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Limitation de responsabilité</h2>
            <p className="text-gray-600">
              GONEXT Security s&apos;efforce de fournir des informations exactes et à jour. Cependant,
              la société ne saurait être tenue responsable des erreurs, omissions ou résultats obtenus
              par l&apos;utilisation de ces informations. Les liens externes présents sur ce site ne
              relèvent pas de la responsabilité de GONEXT Security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Droit applicable</h2>
            <p className="text-gray-600">
              Les présentes mentions légales sont soumises au droit français. En cas de litige, les
              tribunaux compétents d&apos;Aix-en-Provence seront seuls compétents.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
