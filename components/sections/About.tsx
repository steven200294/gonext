'use client'

import WavesBackground from '@/components/ui/WavesBackground'
import { useTheme } from '@/components/ui/ThemeProvider'

interface AboutData {
  tagline?: string
  title?: string
  subtitle?: string
  paragraphe1?: string
  paragraphe2?: string
  paragraphe3?: string
  citation_texte?: string
  quote_author?: string
  cta_label?: string
  bouton_url?: string
  image1?: string
  image2?: string
}

interface AboutProps {
  aboutData?: AboutData | null
}

export default function About({ aboutData }: AboutProps) {
  const { isDark } = useTheme()

  return (
    <div>
      <section className="relative py-20 bg-gray-50">
        <WavesBackground stroke="#D1D5DB" opacity={0.4} gap={25} />
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <p
              className="text-sm font-semibold text-gonext-orange uppercase tracking-wider mb-2"
              data-aos="fade-up"
              data-aos-duration="600"
              dangerouslySetInnerHTML={{ __html: aboutData?.tagline || 'À PROPOS DE GONEXT SECURITY' }}
            />
            <h2
              className={`text-4xl font-bold text-gray-900 mb-4`}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="200"
              dangerouslySetInnerHTML={{
                __html:
                  aboutData?.title ||
                  'Intégrateur référent en système de <span class="text-gonext-orange">sécurité électronique</span>',
              }}
            />
            <p
              className={`text-lg text-gray-600`}
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay="400"
              dangerouslySetInnerHTML={{
                __html: aboutData?.subtitle || 'À Aix-en-Provence depuis plus de 10 ans',
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="mb-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="lg:pr-8">
                  <div className="flex items-center mb-6" data-aos="fade-right" data-aos-duration="800">
                    <div className="bg-gonext-orange p-3 rounded-full mr-4">
                      <i className="bx bx-shield-check text-2xl text-white"></i>
                    </div>
                    <h3 className={`text-3xl font-bold text-gray-900`}>
                      Notre philosophie
                    </h3>
                  </div>
                  <div className="space-y-6">
                    <p
                      className={`text-lg text-gray-600 leading-relaxed`}
                      data-aos="fade-right"
                      data-aos-duration="600"
                      data-aos-delay="200"
                      dangerouslySetInnerHTML={{
                        __html:
                          aboutData?.paragraphe1 ||
                          '<strong class="text-gonext-orange">GONEXT Security</strong> : Intégrateur référent en système de sécurité électronique à Aix-en-Provence',
                      }}
                    />
                    <p
                      className={`text-lg text-gray-600 leading-relaxed`}
                      data-aos="fade-right"
                      data-aos-duration="600"
                      data-aos-delay="400"
                      dangerouslySetInnerHTML={{
                        __html:
                          aboutData?.paragraphe2 ||
                          "Nous avons une <strong class=\"text-gonext-orange\">politique directe qui fait passer la qualité avant la quantité</strong>, et nous donnons des conseils fiables sans essayer de vous convaincre d'acheter des choses dont vous n'avez pas vraiment besoin.",
                      }}
                    />
                    <p
                      className={`text-lg text-gray-600 leading-relaxed`}
                      data-aos="fade-right"
                      data-aos-duration="600"
                      data-aos-delay="600"
                      dangerouslySetInnerHTML={{
                        __html:
                          aboutData?.paragraphe3 ||
                          'Nous proposons des <strong class="text-gonext-orange">prix raisonnables et un service de qualité supérieure</strong>.',
                      }}
                    />
                    <div
                      className={`bg-white p-6 rounded-xl shadow-sm border-l-4 border-gonext-orange`}
                      data-aos="fade-up"
                      data-aos-duration="600"
                      data-aos-delay="800"
                    >
                      <div className="flex items-start space-x-4">
                        <i className="bx bx-quote-alt-left text-2xl text-gonext-orange mt-1"></i>
                        <div>
                          <p
                            className={`text-gray-600 italic`}
                            dangerouslySetInnerHTML={{
                              __html: `"${aboutData?.citation_texte || 'Expertise locale, confiance client et solutions sur mesure'}"`,
                            }}
                          />
                          <p
                            className={`text-sm text-gray-500 mt-2`}
                            dangerouslySetInnerHTML={{
                              __html: `— ${aboutData?.quote_author || "L'équipe GONEXT Security"}`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="mt-8" data-aos="zoom-in" data-aos-duration="600" data-aos-delay="1000">
                      <a
                        href={aboutData?.bouton_url || '/nos-services'}
                        className="inline-flex items-center px-6 py-3 bg-gonext-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors duration-300 shadow-md hover:shadow-lg"
                      >
                        <span dangerouslySetInnerHTML={{ __html: aboutData?.cta_label || 'En savoir plus' }} />
                        <i className="bx bx-right-arrow-alt ml-2 text-xl"></i>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="grid grid-cols-1 gap-6">
                    <div
                      className={`relative overflow-hidden rounded-2xl shadow-xl group ring-1 ring-gray-200`}
                      data-aos="fade-left"
                      data-aos-duration="800"
                      data-aos-delay="200"
                    >
                      <img
                        src={aboutData?.image1 || '/images/expertise-securite-electronique-aix-en-provence.jpg'}
                        alt="Expertise en sécurité électronique à Aix-en-Provence - GONEXT Security"
                        className={`w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110 brightness-110 group-hover:brightness-125`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <h4 className="text-white font-semibold text-lg">Expertise locale</h4>
                          <p className="text-white/90 text-sm">Aix-en-Provence</p>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`relative overflow-hidden rounded-2xl shadow-xl group ring-1 ring-gray-200`}
                      data-aos="fade-left"
                      data-aos-duration="800"
                      data-aos-delay="400"
                    >
                      <img
                        src={aboutData?.image2 || '/images/installateur-alarme-videosurveillance-gonext-security.jpg'}
                        alt="Installateur alarme et vidéosurveillance à Aix-en-Provence - GONEXT Security"
                        className={`w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110 brightness-110 group-hover:brightness-125`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <h4 className="text-white font-semibold text-lg">Confiance client</h4>
                          <p className="text-white/90 text-sm">Bouche-à-oreille</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gonext-orange/10 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-200/20 rounded-full blur-2xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
