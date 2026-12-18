'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface ContactData {
  tagline?: string
  titre?: string
  subtitle?: string
  intro?: string
  image_1?: string
  image_2?: string
  image_3?: string
  footer_tagline?: string
  footer_text?: string
  footer_cta_label?: string
  footer_cta_url?: string
}

interface ContactPresentationProps {
  contactData?: ContactData | null
}

export default function ContactPresentation({ contactData }: ContactPresentationProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handle_submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const fd = new FormData(e.currentTarget)
    const need = (fd.get('need') as string) || 'Demande de rappel'

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: fd.get('name') as string,
          prenom: '-',
          email: fd.get('email') as string,
          telephone: fd.get('phone') as string,
          sujet: need,
          message: `Demande de rappel — Besoin : ${need}`,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        alert(data?.error || "Erreur lors de l'envoi")
        return
      }

      setIsSubmitted(true)
    } catch {
      alert('Erreur de connexion. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-8 md:py-16 bg-white">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <p
            className="text-sm font-semibold text-gonext-orange uppercase tracking-wider mb-2"
            data-aos="fade-up"
            data-aos-duration="600"
            dangerouslySetInnerHTML={{ __html: contactData?.tagline || '' }}
          />
          <h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            data-aos="fade-up"
            data-aos-duration="800"
            dangerouslySetInnerHTML={{
              __html:
                contactData?.titre ||
                '<span class="text-gonext-orange">Nos experts</span> réalisent votre étude de sécurité',
            }}
          />
          <p
            className="text-xl text-gray-600"
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-delay="200"
            dangerouslySetInnerHTML={{
              __html: contactData?.subtitle || 'Audit gratuit du lieu à protéger',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-8 md:mb-20">
            {/* Left Side - Contact Form */}
            <div className="order-2 lg:order-1" data-aos="fade-right" data-aos-duration="800">
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-xl border border-gray-100">
                {!isSubmitted ? (
                  <>
                    <div className="flex items-center mb-6">
                      <motion.div
                        className="w-12 h-12 bg-gonext-orange rounded-full flex items-center justify-center text-white mr-4"
                        whileHover={{
                          scale: 1.1,
                          rotate: [0, -10, 10, 0],
                          boxShadow: '0 0 20px rgba(242, 132, 0, 0.4)',
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.svg
                          className="w-6 h-6"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{
                            scale: { duration: 0.2 },
                            rotate: { duration: 0.8, ease: 'easeInOut' },
                          }}
                        >
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </motion.svg>
                      </motion.div>
                      <h3
                        className="text-2xl font-bold text-gray-900"
                        dangerouslySetInnerHTML={{ __html: 'Être rappelé sous 24h' }}
                      />
                    </div>
                    <p
                      className="text-gray-600 mb-8"
                      dangerouslySetInnerHTML={{
                        __html: "Un besoin en sécurité ? On s'occupe de vous rapidement.",
                      }}
                    />
                  </>
                ) : (
                  <>
                    <div className="flex items-center mb-6">
                      <motion.div
                        className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white mr-4"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </motion.div>
                      <h3
                        className="text-2xl font-bold text-green-600"
                        dangerouslySetInnerHTML={{ __html: 'Message envoyé !' }}
                      />
                    </div>
                    <p
                      className="text-gray-600 mb-8"
                      dangerouslySetInnerHTML={{
                        __html:
                          'Merci pour votre demande. Nous vous recontacterons sous 24h.',
                      }}
                    />
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="w-full bg-gonext-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all duration-300"
                    >
                      <span dangerouslySetInnerHTML={{ __html: 'Envoyer une nouvelle demande' }} />
                    </button>
                  </>
                )}

                {!isSubmitted && (
                  <form className="space-y-6" onSubmit={handle_submit}>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <i className="bx bx-user text-gonext-orange text-xl"></i>
                      </div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Nom"
                        className="w-full bg-white border-2 border-gray-200 rounded-xl pl-12 pr-4 py-4 focus:border-gonext-orange focus:ring-0 transition-all duration-300 text-gray-800"
                        required
                      />
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <i className="bx bx-phone text-gonext-orange text-xl"></i>
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Téléphone"
                        className="w-full bg-white border-2 border-gray-200 rounded-xl pl-12 pr-4 py-4 focus:border-gonext-orange focus:ring-0 transition-all duration-300 text-gray-800"
                        required
                      />
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <i className="bx bx-envelope text-gonext-orange text-xl"></i>
                      </div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full bg-white border-2 border-gray-200 rounded-xl pl-12 pr-4 py-4 focus:border-gonext-orange focus:ring-0 transition-all duration-300 text-gray-800"
                        required
                      />
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <i className="bx bx-list-ul text-gonext-orange text-xl"></i>
                      </div>
                      <select
                        name="need"
                        className="w-full bg-white border-2 border-gray-200 rounded-xl pl-12 pr-4 py-4 focus:border-gonext-orange focus:ring-0 transition-all duration-300 text-gray-800 appearance-none"
                      >
                        <option value="">Choisissez un besoin</option>
                        {[
                          'Vidéosurveillance',
                          'Alarme',
                          'Portiques antivols',
                          "Contrôle d'accès",
                          'Télésurveillance',
                          'Maintenance',
                        ].map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <i className="bx bx-chevron-down text-gonext-orange text-xl"></i>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gonext-orange hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <i className="bx bx-check text-xl"></i>
                          <span>Être rappelé</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <div data-aos="fade-left" data-aos-duration="800">
                <div className="space-y-6">
                  <div
                    className="text-lg text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html:
                        contactData?.intro ||
                        `<p class="mb-4">Chez Gonext Security, nous sommes dévoués à nos clients.</p>
                        <p class="mb-4">Nous croyons en l'importance de l'écoute et de la transparence pour établir des collaborations durables.</p>
                        <p>C'est pourquoi nous sommes toujours disponibles pour vous offrir des solutions personnalisées.
                        Notre siège social est situé à <strong class="text-gonext-orange">Aix-en-Provence</strong>, dans les Bouches-du-Rhône.</p>`,
                    }}
                  />
                </div>
              </div>

              {/* Images Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div
                    className="relative overflow-hidden rounded-2xl shadow-xl group"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay="200"
                  >
                    {contactData?.image_1 ? (
                      <img
                        src={contactData.image_1}
                        alt="Sécurité GONEXT"
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gray-200 rounded-2xl flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Image sécurité</span>
                      </div>
                    )}
                  </div>

                  <div
                    className="relative overflow-hidden rounded-2xl shadow-xl group"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay="600"
                  >
                    {contactData?.image_2 ? (
                      <img
                        src={contactData.image_2}
                        alt="Solutions sécurité"
                        className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-32 bg-gray-200 rounded-2xl flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Image solutions</span>
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className="relative overflow-hidden rounded-2xl shadow-xl group"
                  data-aos="fade-up"
                  data-aos-duration="600"
                  data-aos-delay="400"
                >
                  {contactData?.image_3 ? (
                    <img
                      src={contactData.image_3}
                      alt="Expertise sécurité"
                      className="w-full h-full min-h-[336px] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full min-h-[336px] bg-gray-200 rounded-2xl flex items-center justify-center">
                      <span className="text-gray-400 text-sm">Image expertise</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Report Section */}
          <div
            className="bg-gradient-to-br from-gonext-orange/10 to-orange-100 rounded-3xl p-6 md:p-12 text-center"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="800"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gonext-orange p-4 rounded-full mr-4">
                  <i className="bx bx-file-blank text-3xl text-white"></i>
                </div>
                <h3
                  className="text-3xl font-bold text-gray-900"
                  dangerouslySetInnerHTML={{
                    __html: contactData?.footer_tagline || 'Rapport offert',
                  }}
                />
              </div>

              <p
                className="text-xl text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html:
                    contactData?.footer_text ||
                    'Suite à notre visite, nous vous proposons <strong class="text-gonext-orange">gratuitement et sans engagement</strong> toutes nos recommandations pour la protection de vos biens et la sécurisation de vos locaux.',
                }}
              />

              <div className="mt-8">
                <a
                  href={contactData?.footer_cta_url || '/brochure-gonext.pdf'}
                  download={contactData?.footer_cta_url ? undefined : 'Presentation-GONEXT-Security.pdf'}
                  className="inline-flex items-center bg-gonext-orange hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <i className="bx bx-download mr-2"></i>
                  <span
                    dangerouslySetInnerHTML={{
                      __html:
                        contactData?.footer_cta_label ||
                        'Télécharger notre brochure de présentation',
                    }}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
