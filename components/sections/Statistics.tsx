'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const statisticsData = [
  { id: 1, value: 24, suffix: '/7', label: 'Surveillance continue', description: 'Votre sécurité 24h/24, 7j/7' },
  { id: 2, value: 500, suffix: '+', label: 'Clients protégés', description: 'Plus de 500 clients font confiance à nos solutions' },
  { id: 3, value: 15, suffix: '+', label: "Années d'expérience", description: "Plus de 15 ans d'expertise en sécurité électronique" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.4, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' as const } },
}

function CountUpNumber({ end, suffix, active }: { end: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) { setCount(0); return }
    const duration = 3500
    const delay = 1000
    const steps = 60
    const increment = end / steps
    let current = 0
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment
        if (current >= end) { setCount(end); clearInterval(interval) }
        else setCount(Math.floor(current))
      }, duration / steps)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timeout)
  }, [active, end])

  return <span>{count}{suffix}</span>
}

export default function Statistics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <section ref={ref} className="py-16" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {statisticsData.map((stat) => (
            <motion.div key={stat.id} variants={itemVariants} className="text-center p-8">
              <div className="mb-4">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-gonext-orange">
                  <CountUpNumber end={stat.value} suffix={stat.suffix} active={isInView} />
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                  {stat.label}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
