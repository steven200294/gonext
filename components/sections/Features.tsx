'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useTheme } from '@/components/ui/ThemeProvider'

interface FeaturesData {
  tagline?: string
  box1_title?: string
  box1_text?: string
  box1_url?: string
  box2_title?: string
  box2_text?: string
  box2_url?: string
  box3_title?: string
  box3_text?: string
  box3_url?: string
  services_box4_title?: string
  services_box4_text?: string
  box4_url?: string
}

interface FeaturesProps {
  servicesData?: FeaturesData | null
}

// ─── Icônes animées par carte ────────────────────────────────────────────────

function IconCamera({ hovering, isMobile }: { hovering: boolean; isMobile: boolean }) {
  const active = hovering || isMobile
  return (
    <motion.div className="relative">
      <motion.svg
        className="w-16 h-16 text-gonext-orange"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        animate={active ? { scale: 1.1, rotate: [0, -2, 2, 0] } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, repeat: active ? Infinity : 0, repeatDelay: 2 }}
      >
        <motion.path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          animate={active ? { pathLength: [1, 0, 1], stroke: ['#F28400', '#ff6b35', '#F28400'] } : { pathLength: 1, stroke: '#F28400' }}
          transition={{ duration: 1, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 2 }}
        />
      </motion.svg>
      <motion.div
        className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
        animate={active ? { opacity: [0, 1, 0, 1], scale: [1, 1.5, 1, 1.5] } : { opacity: 0, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 2 }}
      />
      <motion.div
        className="absolute -bottom-1 -left-1 w-2 h-2 bg-gonext-orange rounded-full"
        animate={active ? { opacity: [0, 1, 0.7, 1], scale: [1, 1.3, 1, 1.3] } : { opacity: 0, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3, repeat: active ? Infinity : 0, repeatDelay: 2 }}
      />
    </motion.div>
  )
}

function IconScreen({ hovering, isMobile }: { hovering: boolean; isMobile: boolean }) {
  const active = hovering || isMobile
  return (
    <motion.div className="relative">
      <motion.svg
        className="w-16 h-16 text-gonext-orange"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        animate={active ? { scale: 1.1, rotateY: [0, 15, -15, 0] } : { scale: 1, rotateY: 0 }}
        transition={{ duration: 1, repeat: active ? Infinity : 0, repeatDelay: 3 }}
      >
        <motion.path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          animate={active ? { pathLength: [1, 0.3, 1], stroke: ['#F28400', '#00ff88', '#F28400'] } : { pathLength: 1, stroke: '#F28400' }}
          transition={{ duration: 1.5, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 3 }}
        />
      </motion.svg>
      <motion.div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-500 rounded-full"
            style={{ left: `${i * 4}px` }}
            animate={active ? { y: [0, -15, -25], opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] } : { y: 0, opacity: 0, scale: 0.5 }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: i * 0.2, repeat: active ? Infinity : 0, repeatDelay: 3 }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}

function IconPortique({ hovering, isMobile }: { hovering: boolean; isMobile: boolean }) {
  const active = hovering || isMobile
  return (
    <motion.div className="relative">
      <motion.svg
        className="w-16 h-16 text-gonext-orange"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        animate={active ? { scale: 1.1, rotateX: [0, 10, -10, 0] } : { scale: 1, rotateX: 0 }}
        transition={{ duration: 0.9, repeat: active ? Infinity : 0, repeatDelay: 2.8 }}
      >
        <motion.path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 18h16M8 6v12M16 6v12"
          animate={active ? { pathLength: [1, 0.4, 1], stroke: ['#F28400', '#8b5cf6', '#F28400'] } : { pathLength: 1, stroke: '#F28400' }}
          transition={{ duration: 1.4, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 2.8 }}
        />
      </motion.svg>
      <motion.div
        className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full"
        animate={active ? { opacity: [0, 1, 0, 1, 0], scale: [0.8, 1.4, 0.8, 1.4, 0.8] } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 2, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 2.8 }}
      />
    </motion.div>
  )
}

function IconLock({ hovering, isMobile }: { hovering: boolean; isMobile: boolean }) {
  const active = hovering || isMobile
  return (
    <motion.div className="relative">
      <motion.svg
        className="w-16 h-16 text-gonext-orange"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        animate={active ? { scale: 1.1, y: [0, -3, 0] } : { scale: 1, y: 0 }}
        transition={{ duration: 0.8, repeat: active ? Infinity : 0, repeatDelay: 2.5 }}
      >
        <motion.path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          animate={active ? { pathLength: [1, 0.5, 1], strokeWidth: [2, 3, 2], stroke: ['#F28400', '#ffd700', '#F28400'] } : { pathLength: 1, strokeWidth: 2, stroke: '#F28400' }}
          transition={{ duration: 1.2, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 2.5 }}
        />
      </motion.svg>
      <motion.div
        className="absolute inset-0 rounded-full border-2"
        animate={active ? { scale: [1, 1.6, 1.2], borderColor: ['rgba(242,132,0,0)', 'rgba(242,132,0,0.6)', 'rgba(242,132,0,0.2)'], rotate: [0, 180, 360] } : { scale: 1, borderColor: 'rgba(242,132,0,0)', rotate: 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut', repeat: active ? Infinity : 0, repeatDelay: 2.5 }}
      />
    </motion.div>
  )
}

// ─── Carte individuelle (besoin de useState propre) ──────────────────────────

const ICON_COMPONENTS = [IconCamera, IconScreen, IconPortique, IconLock]

function FeatureCard({
  item,
  index,
  isDark,
  isMobile,
}: {
  item: { url: string; title: string; text: string }
  index: number
  isDark: boolean
  isMobile: boolean
}) {
  const [isHovering, setIsHovering] = useState(false)
  const IconComponent = ICON_COMPONENTS[index]

  return (
    <Link href={item.url}>
      <motion.div
        className={`${isDark ? 'bg-gray-900' : 'bg-white'} rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group cursor-pointer relative aspect-square flex flex-col`}
        whileHover={{
          scale: 1.03,
          y: -8,
          boxShadow: '0 20px 40px -12px rgba(242, 132, 0, 0.3), 0 0 30px rgba(242, 132, 0, 0.2)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        onHoverStart={() => setIsHovering(true)}
        onHoverEnd={() => setIsHovering(false)}
      >
        <div className="p-6 flex-1 flex flex-col justify-center">
          <div className="flex flex-col items-center text-center space-y-6">
            <motion.div
              className="bg-gradient-to-br from-gonext-orange/10 to-gonext-orange/20 p-6 rounded-2xl transition-all duration-300 relative overflow-hidden"
              animate={
                isHovering
                  ? {
                      background: 'linear-gradient(135deg, rgba(242,132,0,0.12), rgba(242,132,0,0.18))',
                      boxShadow: '0 0 20px rgba(242,132,0,0.4), inset 0 0 20px rgba(242,132,0,0.1)',
                    }
                  : {
                      background: 'linear-gradient(135deg, rgba(242,132,0,0.1), rgba(242,132,0,0.2))',
                      boxShadow: '0 0 0px rgba(242,132,0,0)',
                    }
              }
              transition={{ duration: 0.3 }}
            >
              <IconComponent hovering={isHovering} isMobile={isMobile} />

              {/* Particules au hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: isHovering ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {[0, 1, 2, 3, 4].map((particleIndex) => (
                  <motion.div
                    key={particleIndex}
                    className="absolute w-1 h-1 bg-gonext-orange/60 rounded-full"
                    style={{
                      top: `${20 + particleIndex * 15}%`,
                      left: `${15 + particleIndex * 17}%`,
                    }}
                    animate={
                      isHovering
                        ? {
                            scale: [0, 1.5, 0],
                            opacity: [0, 1, 0],
                            y: [0, -20, -30],
                            x: [0, Math.sin(particleIndex) * 10, 0],
                          }
                        : { scale: 0, opacity: 0, y: 0, x: 0 }
                    }
                    transition={{ duration: 1.5, delay: particleIndex * 0.1, ease: 'easeOut' }}
                  />
                ))}
              </motion.div>
            </motion.div>

            <h3
              className={`text-lg font-bold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}
              dangerouslySetInnerHTML={{ __html: item.title }}
            />

            <p
              className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
              dangerouslySetInnerHTML={{ __html: item.text }}
            />
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

// ─── Composant principal ─────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function Features({ servicesData }: FeaturesProps) {
  const { isDark } = useTheme()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const items = [
    {
      url: servicesData?.box1_url || '#',
      title: servicesData?.box1_title || 'Détection intrusion et vidéoprotection',
      text: servicesData?.box1_text || 'Protégez vos locaux contre les cambriolages et les intrusions de personnes mal intentionnées',
    },
    {
      url: servicesData?.box3_url || '#',
      title: servicesData?.box3_title || 'Télésurveillance',
      text: servicesData?.box3_text || "Surveillez vos systèmes à distance pour une réaction rapide et efficace en cas d'urgence",
    },
    {
      url: servicesData?.box4_url || '#',
      title: servicesData?.services_box4_title || 'Portique antivol',
      text: servicesData?.services_box4_text || "Sécurisez vos points de vente et espaces commerciaux avec nos portiques antivol haute performance pour une protection optimale contre le vol à l'étalage",
    },
    {
      url: servicesData?.box2_url || '#',
      title: servicesData?.box2_title || "Contrôle d'accès, Portiques antivol",
      text: servicesData?.box2_text || "Gérez, surveillez et restreignez les accès aux bâtiments, aux entrées de bureaux et de magasins.",
    },
  ]

  return (
    <section className="py-8 md:py-20">
      {/* Section Title */}
      <div className="text-center mb-16">
        <p className="text-sm font-semibold text-gonext-orange uppercase tracking-wider mb-2">
          {servicesData?.tagline || 'NOS SERVICES'}
        </p>
        <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Notre expertise <span className="text-gonext-orange">à votre service</span>
        </h2>
      </div>

      <motion.div
        className="container mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10 px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {items.map((item, i) => (
          <motion.div key={i} variants={itemVariants}>
            <FeatureCard item={item} index={i} isDark={isDark} isMobile={isMobile} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
