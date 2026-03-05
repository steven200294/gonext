'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface SecurityCardProps {
  isDark: boolean
  isMobile?: boolean
}

export default function SecurityCard({ isDark, isMobile = false }: SecurityCardProps) {
  const [isHovering, setIsHovering] = useState(false)
  const animate = isHovering || isMobile

  return (
    <motion.div
      className={`rounded-3xl p-8 shadow-xl transition-all duration-300 cursor-pointer relative flex flex-col ${
        isDark
          ? 'bg-slate-800 border border-slate-700'
          : 'bg-white border border-gray-200'
      }`}
      whileHover={{
        scale: 1.03,
        y: -8,
        boxShadow:
          '0 20px 40px -12px rgba(242, 132, 0, 0.6), 0 0 60px rgba(242, 132, 0, 0.5), 0 0 100px rgba(242, 132, 0, 0.3)',
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
    >
      <div className="p-6 flex-1 flex flex-col justify-center">
        <div className="flex flex-col items-center text-center space-y-6">
          <motion.div
            className="p-6 rounded-2xl relative overflow-hidden"
            animate={
              animate
                ? {
                    background:
                      'linear-gradient(135deg, rgba(242,132,0,0.12), rgba(242,132,0,0.18))',
                    boxShadow:
                      '0 0 20px rgba(242,132,0,0.4), inset 0 0 20px rgba(242,132,0,0.1)',
                  }
                : {
                    background:
                      'linear-gradient(135deg, rgba(242,132,0,0.1), rgba(242,132,0,0.2))',
                    boxShadow: '0 0 0px rgba(242,132,0,0)',
                  }
            }
            transition={{ duration: 0.3 }}
          >
            <motion.div className="relative">
              {/* Bouclier animé */}
              <motion.svg
                className="w-16 h-16 text-orange-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={
                  animate
                    ? { scale: 1.1, rotateX: [0, 10, -10, 0] }
                    : { scale: 1, rotateX: 0 }
                }
                transition={{
                  duration: 0.9,
                  repeat: isMobile ? Infinity : 0,
                  repeatDelay: 2.8,
                }}
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  animate={
                    animate
                      ? {
                          pathLength: [1, 0.4, 1],
                          stroke: ['#f97316', '#10b981', '#f97316'],
                        }
                      : { pathLength: 1, stroke: '#f97316' }
                  }
                  transition={{
                    duration: 1.4,
                    ease: 'easeInOut',
                    repeat: isMobile ? Infinity : 0,
                    repeatDelay: 2.8,
                  }}
                />
              </motion.svg>

              {/* Barres d'intensité */}
              <motion.div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-6 bg-green-500 rounded-full opacity-20"
                    style={{ left: `${-6 + i * 4}px`, transformOrigin: 'bottom center' }}
                    animate={
                      animate
                        ? {
                            opacity: [0.2, 0.8, 0.3, 0.8],
                            scaleY: [1, 1.3, 0.8, 1.2],
                            backgroundColor: ['#10b981', '#f97316', '#10b981', '#f97316'],
                          }
                        : { opacity: 0.2, scaleY: 1, backgroundColor: '#10b981' }
                    }
                    transition={{
                      duration: 1.6,
                      ease: 'easeInOut',
                      delay: i * 0.15,
                      repeat: isMobile ? Infinity : 0,
                      repeatDelay: 2.8,
                    }}
                  />
                ))}
              </motion.div>

              {/* Point vert */}
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full"
                animate={
                  animate
                    ? {
                        opacity: [0, 1, 0, 1, 0],
                        scale: [0.8, 1.4, 0.8, 1.4, 0.8],
                        backgroundColor: ['#10b981', '#f97316', '#10b981', '#f97316', '#10b981'],
                      }
                    : { opacity: 0, scale: 0.8, backgroundColor: '#10b981' }
                }
                transition={{
                  duration: 2,
                  ease: 'easeInOut',
                  repeat: isMobile ? Infinity : 0,
                  repeatDelay: 2.8,
                }}
              />
            </motion.div>

            {/* Particules */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{ opacity: isHovering ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-orange-400/60 rounded-full"
                  style={{ top: `${20 + i * 15}%`, left: `${15 + i * 17}%` }}
                  animate={
                    isHovering
                      ? { scale: [0, 1.5, 0], opacity: [0, 1, 0], y: [0, -20, -30] }
                      : { scale: 0, opacity: 0, y: 0 }
                  }
                  transition={{ duration: 1.5, delay: i * 0.1, ease: 'easeOut' }}
                />
              ))}
            </motion.div>
          </motion.div>

          <div>
            <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Système de sécurité actif
            </h3>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Protection 24h/24 — Certifié NFA2P
            </p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-green-500 font-semibold">Surveillance active</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
