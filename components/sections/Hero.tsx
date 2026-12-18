'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import customLoader from '@/lib/image-loader'

interface HeroProps {
  titre?: string | null
  sousTitre?: string | null
  imageFond?: string | null
  ctaLabel?: string | null
  ctaUrl?: string | null
  tagline?: string | null
  serenite?: string | null
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

export default function Hero({
  titre,
  sousTitre,
  imageFond,
  ctaLabel,
  ctaUrl,
  tagline,
  serenite,
}: HeroProps) {
  const titleParts = titre?.split(',') ?? []
  const titleLine1 = titleParts[0] ?? ''
  const titleLine2 = titleParts[1]?.trim() ?? ''

  return (
    <section
      id="hero-section"
      className="relative h-screen sm:h-[80vh] min-h-[500px] sm:min-h-[600px] flex items-center overflow-hidden"
    >
      {/* Background principal */}
      <div className="absolute inset-0 bg-gray-950" />

      {/* Image de fond si fournie */}
      {imageFond && (
        <>
          <Image
            src={imageFond}
            alt="Sécurité électronique GONEXT Security - Alarme vidéosurveillance Aix-en-Provence"
            fill
            priority
            className="object-cover opacity-60"
            sizes="100vw"
            loader={imageFond.startsWith('/') ? undefined : customLoader}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(3,7,18,0.7), rgba(17,24,39,0.5), rgba(3,7,18,0.4))',
            }}
          />
        </>
      )}

      {/* Overlay nuit */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(circle at 25% 75%, rgba(30,41,59,0.8) 0%, transparent 40%),
            radial-gradient(circle at 75% 25%, rgba(15,23,42,0.7) 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(31,41,55,0.5) 0%, transparent 60%)
          `,
        }}
      />

      {/* Étoiles subtiles */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, white 1px, transparent 1px),
            radial-gradient(circle at 60% 70%, white 0.5px, transparent 0.5px),
            radial-gradient(circle at 80% 40%, white 0.8px, transparent 0.8px),
            radial-gradient(circle at 30% 90%, white 0.6px, transparent 0.6px)
          `,
          backgroundSize: '200px 200px, 150px 150px, 300px 300px, 250px 250px',
        }}
      />

      {/* Mesh gradient */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(59,130,246,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(242,132,0,0.08) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(16,185,129,0.06) 0%, transparent 50%)
          `,
        }}
      />

      {/* Lignes géométriques */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-blue-400/15 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 2, delay: 1 }}
        />
        <motion.div
          className="absolute right-1/3 top-0 w-px h-full bg-gradient-to-b from-transparent via-slate-400/10 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 2, delay: 1.5 }}
        />
        <motion.div
          className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-500/20 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, delay: 2 }}
        />
      </div>

      {/* Particules flottantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              i % 4 === 0
                ? 'w-1 h-1 bg-blue-400/60'
                : i % 4 === 1
                ? 'w-1.5 h-1.5 bg-slate-400/40'
                : i % 4 === 2
                ? 'w-1 h-1 bg-gonext-orange/50'
                : 'w-0.5 h-0.5 bg-white/60'
            }`}
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [-15, 15, -15],
              opacity: [0.3, 0.9, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Contenu principal */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            {/* Badge tagline */}
            <motion.div
              className="inline-flex items-center justify-center mb-4 sm:mb-6"
              variants={itemVariants}
            >
              <div className="bg-gray-900/70 border border-gonext-orange/30 rounded-full px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-md shadow-lg shadow-black/20">
                <span
                  className="text-gonext-orange text-xs sm:text-xs font-medium uppercase tracking-wider sm:tracking-widest"
                  dangerouslySetInnerHTML={{
                    __html: tagline ?? 'GONEXT SECURITY — EXPERT EN PROTECTION ÉLECTRONIQUE',
                  }}
                />
              </div>
            </motion.div>

            {/* Titre principal */}
            <motion.h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 sm:mb-6 leading-tight sm:leading-[0.9] px-2 sm:px-0"
              variants={itemVariants}
            >
              <span
                className="block font-extralight text-slate-100"
                dangerouslySetInnerHTML={{ __html: titleLine1 }}
              />
              {titleLine2 && (
                <span
                  className="block font-bold text-gonext-orange mt-1 sm:mt-2"
                  dangerouslySetInnerHTML={{ __html: titleLine2 }}
                />
              )}
            </motion.h1>

            {/* Sous-titre */}
            <motion.p
              className="text-base sm:text-lg lg:text-xl text-slate-400 mb-4 sm:mb-6 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0"
              variants={itemVariants}
              dangerouslySetInnerHTML={{ __html: sousTitre ?? '' }}
            />

            {/* Message sérénité */}
            <motion.div className="mb-6 sm:mb-8" variants={itemVariants}>
              <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-6 sm:mb-8 px-4">
                <div className="w-8 sm:w-16 h-px bg-gonext-orange/50" />
                <span
                  className="text-gonext-orange font-medium tracking-wide italic text-sm sm:text-base text-center"
                  dangerouslySetInnerHTML={{
                    __html: serenite ?? 'VOTRE SÉRÉNITÉ COMMENCE ICI',
                  }}
                />
                <div className="w-8 sm:w-16 h-px bg-gonext-orange/50" />
              </div>
            </motion.div>

            {/* Boutons d'action */}
            <motion.div
              className="flex flex-col gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-10 px-4"
              variants={itemVariants}
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={ctaUrl || '/solutions'}
                  className="group relative bg-gonext-orange text-white px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base font-medium transition-all duration-300 overflow-hidden w-full sm:w-auto text-center inline-block"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 100%, 20px 100%)' }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/10"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  <span
                    className="relative z-10"
                    dangerouslySetInnerHTML={{ __html: ctaLabel ?? 'DÉCOUVREZ NOS SERVICES' }}
                  />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="group border border-slate-600 text-slate-300 px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base font-medium hover:border-gonext-orange hover:text-white transition-all duration-300 backdrop-blur-sm w-full sm:w-auto inline-flex items-center justify-center"
                  style={{ clipPath: 'polygon(20px 0, 100% 0, calc(100% - 20px) 100%, 0 100%)' }}
                >
                  <span className="flex items-center justify-center space-x-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                    <span>NOUS CONTACTER</span>
                    <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                      →
                    </motion.span>
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Badge Google Reviews */}
            <motion.div className="inline-flex items-center justify-center" variants={itemVariants}>
              <div className="bg-white rounded-full px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-md shadow-xl flex items-center gap-2 sm:gap-3">
                <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-900 font-bold text-sm sm:text-base">4.9</span>
                <div className="w-px h-4 bg-gray-300" />
                <span className="text-gray-700 text-xs sm:text-sm font-medium">Google Reviews</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Ligne décorative bas */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gonext-orange/60 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 3, delay: 2.5 }}
      />

      {/* Points décoratifs coins */}
      <motion.div
        className="absolute top-8 left-8 w-3 h-3 border-2 border-gonext-orange/60 rotate-45"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 3 }}
      />
      <motion.div
        className="absolute top-8 right-8 w-3 h-3 border-2 border-gonext-orange/40 rotate-45"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 3.2 }}
      />
      <motion.div
        className="absolute bottom-8 left-8 w-3 h-3 border-2 border-gonext-orange/30 rotate-45"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 3.4 }}
      />
    </section>
  )
}
