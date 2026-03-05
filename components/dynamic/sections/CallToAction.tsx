'use client'

import { motion } from 'framer-motion'

interface CallToActionProps {
  isDark: boolean
  phone?: string
}

export default function CallToAction({ isDark, phone = '09.75.97.26.47' }: CallToActionProps) {
  const telHref = `tel:+33${phone.replace(/[^0-9]/g, '').replace(/^0/, '')}`

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-orange-500 rounded-xl shadow-lg overflow-hidden"
        >
          <div className="px-6 py-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              Vous avez d&apos;autres questions ?
            </h3>
            <p className="text-base text-white/90 mb-6">
              Contactez-nous dès maintenant
            </p>
            <motion.a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-500 px-6 py-3 rounded-lg font-bold text-base hover:bg-gray-100 transition-colors shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Appelez-nous : {phone}
            </motion.a>
            <p className="text-white/80 text-xs mt-4">
              Du lundi au vendredi de 8h00 à 19h00
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
