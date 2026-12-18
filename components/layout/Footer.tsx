'use client'

/**
 * components/layout/Footer.tsx
 * Footer Client Component — données fetchées côté serveur puis passées en props.
 * Migré depuis Footer.jsx (useEffect fetch → Server Component dans layout → props ici)
 */

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import customLoader from '@/lib/image-loader'
import { motion } from 'framer-motion'

// ─── Types ────────────────────────────────────────────────────────────────────

interface SocialLink {
  social_name: string
  social_url: string
  social_icon_path?: string
  social_hover_color?: string
}

interface ServiceLink {
  service_name: string
  service_link: string
}

interface QuickAction {
  action_text: string
  action_link: string
  action_icon_color?: string
}

interface Partner {
  partner_name?: string
  partner_logo: string
  partner_url?: string
  partner_alt?: string
}

interface LegalLink {
  legal_text: string
  legal_link: string
}

export interface FooterData {
  footer_logo?: string
  footer_description?: string
  footer_certification_text?: string
  footer_social_links?: SocialLink[]
  footer_services?: ServiceLink[]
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
  footer_quick_actions?: QuickAction[]
  footer_partners?: Partner[]
  footer_copyright?: string
  footer_legal_links?: LegalLink[]
  footer_availability_text?: string
}

interface FooterProps {
  data?: FooterData | null
}

// ─── Default fallback data ─────────────────────────────────────────────────

const DEFAULT_DATA: FooterData = {
  footer_description:
    'Votre partenaire sécurité de confiance depuis plus de 10 ans. Basés à Aix-en-Provence, nous protégeons vos biens avec expertise et innovation.',
  footer_certification_text: 'Certifié APSAD & NF A2P',
  footer_social_links: [
    {
      social_name: 'Facebook',
      social_url: '#',
      social_icon_path:
        'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
      social_hover_color: 'hover:text-blue-500',
    },
    {
      social_name: 'LinkedIn',
      social_url: '#',
      social_icon_path:
        'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
      social_hover_color: 'hover:text-blue-600',
    },
    {
      social_name: 'Instagram',
      social_url: '#',
      social_icon_path:
        'M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM12 16.624c-2.563 0-4.624-2.061-4.624-4.624S9.437 7.376 12 7.376s4.624 2.061 4.624 4.624S14.563 16.624 12 16.624zm4.848-8.352c-.594 0-1.075-.481-1.075-1.075s.481-1.075 1.075-1.075 1.075.481 1.075 1.075-.481 1.075-1.075 1.075z',
      social_hover_color: 'hover:text-pink-500',
    },
  ],
  footer_services: [
    { service_name: "Contrôle d'accès", service_link: '#' },
    { service_name: 'Générateur de brouillard', service_link: '#' },
    { service_name: 'Portiques antivols', service_link: '#' },
    { service_name: "Système d'alarme", service_link: '#' },
    { service_name: 'Vidéoprotection', service_link: '#' },
    { service_name: 'Télésurveillance', service_link: '#' },
  ],
  footer_address_line1: '10 avenue Alfred Capus',
  footer_address_line2: '13090 Aix-en-Provence',
  footer_email: 'contact@gonextsecurity.fr',
  footer_phone_display: '09.75.97.26.47',
  footer_phone_link: '+33975972647',
  footer_hours_line1: 'Lundi - Vendredi : 8h00 - 19h00',
  footer_hours_line2: 'Intervention 24h/7j',
  footer_newsletter_title: 'Newsletter',
  footer_newsletter_description:
    "Restez informé de nos dernières actualités sécurité et de nos offres spéciales.",
  footer_newsletter_placeholder: 'Votre adresse email',
  footer_newsletter_button: "S'abonner",
  footer_quick_actions: [
    { action_text: 'Devis gratuit', action_link: '/devis', action_icon_color: 'text-orange-400' },
    { action_text: 'Urgence 24h/7j', action_link: 'tel:+33975972647', action_icon_color: 'text-red-400' },
  ],
  footer_partners: [],
  footer_copyright: `© ${new Date().getFullYear()} Gonext Security. Tous droits réservés.`,
  footer_legal_links: [
    { legal_text: 'Mentions légales', legal_link: '/mentions-legales' },
    { legal_text: 'Confidentialité', legal_link: '/confidentialite' },
    { legal_text: 'Plan du site', legal_link: '/sitemap.xml' },
  ],
  footer_availability_text: 'Service disponible 24h/7j',
}

// ─── Newsletter sub-component (needs client state) ─────────────────────────

function NewsletterForm({
  placeholder,
  buttonLabel,
}: {
  placeholder: string
  buttonLabel: string
}) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const json = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage(json.message || 'Inscription confirmée !')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(json.error || 'Une erreur est survenue.')
      }
    } catch {
      setStatus('error')
      setMessage('Impossible de contacter le serveur.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Formulaire newsletter">
      <div className="relative">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          disabled={status === 'loading' || status === 'success'}
          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white/20 transition-all duration-300 disabled:opacity-60"
        />
      </div>

      {message && (
        <p className={`text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
          {message}
        </p>
      )}

      <motion.button
        type="submit"
        disabled={status === 'loading' || status === 'success'}
        className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed"
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>{status === 'loading' ? 'Envoi...' : status === 'success' ? 'Inscrit !' : buttonLabel}</span>
        {status !== 'success' && (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        )}
      </motion.button>
    </form>
  )
}

// ─── Main Footer component ─────────────────────────────────────────────────

export default function Footer({ data }: FooterProps) {
  const d: FooterData = { ...DEFAULT_DATA, ...data }

  const services = d.footer_services ?? DEFAULT_DATA.footer_services!
  const socialLinks = d.footer_social_links ?? DEFAULT_DATA.footer_social_links!
  const quickActions = d.footer_quick_actions ?? DEFAULT_DATA.footer_quick_actions!
  const partners = d.footer_partners ?? []
  const legalLinks = d.footer_legal_links ?? DEFAULT_DATA.footer_legal_links!

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ── Col 1 — Company Info ── */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Image src="/images/logo-gonext-security.png" alt="Logo GONEXT Security - Expert sécurité électronique Aix-en-Provence" width={180} height={56} className="h-14 w-auto mb-6" />

            <p className="text-gray-300 mb-6 text-base leading-relaxed">
              {d.footer_description}
            </p>

            {/* Social Links */}
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.social_name}
                  href={social.social_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.social_name}
                  className={`w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gray-300 ${social.social_hover_color ?? ''} transition-all duration-300`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {social.social_icon_path ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={social.social_icon_path} />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold">{social.social_name[0]}</span>
                  )}
                </motion.a>
              ))}
            </div>

            {/* Certification */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm text-gray-400">{d.footer_certification_text}</span>
            </div>
          </motion.div>

          {/* ── Col 2 — Services ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bold text-xl mb-6 text-white flex items-center">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              Nos Services
            </h2>
            <ul className="space-y-3" role="list">
              {services.map((service, index) => (
                <motion.li
                  key={service.service_name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.07 }}
                  viewport={{ once: true }}
                >
                  <motion.div whileHover={{ x: 5 }}>
                    <Link
                      href={service.service_link || '#'}
                      className="flex items-center text-gray-300 hover:text-orange-400 transition-colors duration-300 group text-sm"
                    >
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                      {service.service_name}
                      <svg
                        className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </motion.div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* ── Col 3 — Contact ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bold text-xl mb-6 text-white flex items-center">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              Contact
            </h2>

            <div className="space-y-4">
              {/* Address */}
              {(d.footer_address_line1 || d.footer_address_line2) && (
                <motion.div className="flex items-start space-x-3 group" whileHover={{ x: 5 }}>
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 transition-colors duration-300">
                    <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {d.footer_address_line1 && <>{d.footer_address_line1}<br /></>}
                    {d.footer_address_line2}
                  </p>
                </motion.div>
              )}

              {/* Email */}
              {d.footer_email && (
                <motion.div className="flex items-center space-x-3 group" whileHover={{ x: 5 }}>
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 transition-colors duration-300">
                    <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <a
                    href={`mailto:${d.footer_email}`}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm"
                    aria-label={`Envoyer un email à ${d.footer_email}`}
                  >
                    {d.footer_email}
                  </a>
                </motion.div>
              )}

              {/* Phone */}
              {d.footer_phone_display && (
                <motion.div className="flex items-center space-x-3 group" whileHover={{ x: 5 }}>
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 transition-colors duration-300">
                    <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <a
                    href={`tel:${d.footer_phone_link ?? d.footer_phone_display}`}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-300 font-semibold text-sm"
                    aria-label={`Appeler le ${d.footer_phone_display}`}
                  >
                    {d.footer_phone_display}
                  </a>
                </motion.div>
              )}

              {/* Hours */}
              {(d.footer_hours_line1 || d.footer_hours_line2) && (
                <div className="pt-2">
                  <p className="text-sm text-gray-400 mb-1">Horaires d&apos;ouverture :</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {d.footer_hours_line1 && <>{d.footer_hours_line1}<br /></>}
                    {d.footer_hours_line2}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* ── Col 4 — Newsletter + Quick Actions ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bold text-xl mb-6 text-white flex items-center">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              {d.footer_newsletter_title ?? 'Newsletter'}
            </h2>

            <p className="text-gray-300 mb-6 leading-relaxed text-sm">
              {d.footer_newsletter_description}
            </p>

            <NewsletterForm
              placeholder={d.footer_newsletter_placeholder ?? 'Votre adresse email'}
              buttonLabel={d.footer_newsletter_button ?? "S'abonner"}
            />

            {/* Quick Actions */}
            {quickActions.length > 0 && (
              <div className="mt-8 space-y-3">
                {quickActions.map((action, index) => (
                  <motion.a
                    key={index}
                    href={action.action_link}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm">
                      {action.action_text}
                    </span>
                    <svg
                      className={`w-5 h-5 ${action.action_icon_color ?? 'text-orange-400'} group-hover:translate-x-1 transition-transform duration-300`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* ── Partners Section ── */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="font-bold text-xl mb-8 text-white text-center flex items-center justify-center">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            </div>
            Nos Partenaires
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {partners.length > 0
              ? partners.map((partner, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-orange-500/50 min-h-[120px]"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    {partner.partner_url ? (
                      <a
                        href={partner.partner_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-full flex items-center justify-center"
                        aria-label={partner.partner_alt ?? partner.partner_name ?? 'Partenaire'}
                      >
                        <Image
                          src={partner.partner_logo}
                          alt={partner.partner_alt ?? partner.partner_name ?? 'Partenaire'}
                          width={160}
                          height={80}
                          className="max-w-full max-h-20 object-contain"
                          loading="lazy"
                          loader={partner.partner_logo.startsWith('/') ? undefined : customLoader}
                        />
                      </a>
                    ) : (
                      <Image
                        src={partner.partner_logo}
                        alt={partner.partner_alt ?? partner.partner_name ?? 'Partenaire'}
                        width={160}
                        height={80}
                        className="max-w-full max-h-20 object-contain"
                        loading="lazy"
                        loader={partner.partner_logo.startsWith('/') ? undefined : customLoader}
                      />
                    )}
                  </motion.div>
                ))
              : [1, 2, 3, 4, 5, 6].map((i) => (
                  <motion.div
                    key={i}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-orange-500/50 min-h-[120px]"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div className="text-center w-full">
                      <div className="w-16 h-16 mx-auto bg-white/10 rounded-lg flex items-center justify-center mb-3">
                        <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path
                            fillRule="evenodd"
                            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-xs text-gray-400">Partenaire {i}</p>
                    </div>
                  </motion.div>
                ))}
          </div>
        </motion.div>

        {/* ── Divider ── */}
        <motion.div
          className="border-t border-white/10 my-12"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        {/* ── Bottom Bar ── */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-gray-400 text-sm">
            <p>{d.footer_copyright}</p>
            <nav className="flex space-x-4" aria-label="Liens légaux">
              {legalLinks.map((link, index) => (
                <motion.div key={index} whileHover={{ y: -2 }}>
                  <Link
                    href={link.legal_link ?? '#'}
                    className="hover:text-orange-400 transition-colors duration-300"
                  >
                    {link.legal_text}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </div>

          <motion.div
            className="flex items-center space-x-2 text-gray-400 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center" aria-hidden="true">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            </div>
            <span>{d.footer_availability_text}</span>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
