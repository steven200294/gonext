'use client'

/**
 * components/sections/Partners.tsx
 * Client Component — Infinite scroll carousel (uses Partners CSS from globals.css)
 */

import Image from 'next/image'
import customLoader from '@/lib/image-loader'

interface Partner {
  name: string
  logo?: string
  url?: string
  alt?: string
}

interface PartnersProps {
  partners?: Partner[]
}

function LogoCard({ partner }: { partner: Partner }) {
  return (
    <div className="partner-logo">
      {partner.logo ? (
        <Image
          src={partner.logo}
          alt={partner.alt || partner.name}
          width={140}
          height={75}
          className="object-contain"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
          loader={partner.logo.startsWith('/') ? undefined : customLoader}
        />
      ) : (
        <span style={{ color: '#6b7280', fontWeight: 'bold', fontSize: '0.875rem', textAlign: 'center', padding: '0 0.5rem' }}>
          {partner.name}
        </span>
      )}
    </div>
  )
}

export default function Partners({ partners = [] }: PartnersProps) {
  if (!partners.length) {
    return (
      <section className="partners-section">
        <div className="partners-container">
          <h2 className="partners-title">Nos partenaires de confiance</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', opacity: 0.4 }}>
            {['Partenaire 1', 'Partenaire 2', 'Partenaire 3', 'Partenaire 4', 'Partenaire 5'].map((name) => (
              <div key={name} style={{ color: '#9ca3af', fontWeight: 'bold' }}>{name}</div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Duplicate partners for seamless infinite loop
  const doubled = [...partners, ...partners]

  return (
    <section className="partners-section">
      <div className="partners-container">
        <h2 className="partners-title">Nos partenaires de confiance</h2>
      </div>

      <div className="partners-scroll">
        <div className="partners-track">
          {doubled.map((partner, i) =>
            partner.url ? (
              <a
                key={i}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visiter le site de ${partner.name}`}
                style={{ textDecoration: 'none' }}
              >
                <LogoCard partner={partner} />
              </a>
            ) : (
              <LogoCard key={i} partner={partner} />
            )
          )}
        </div>
      </div>
    </section>
  )
}
