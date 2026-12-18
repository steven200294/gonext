import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.gonext.fr',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'gonext.fr',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'gonext-security.fr',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.gonext-security.fr',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.gonext-security.fr',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'os.gonext-securite.fr',
        pathname: '/**',
      },
    ],
  },

  // Variables d'environnement exposées côté client
  env: {
    NEXT_PUBLIC_SITE_NAME: 'GONEXT Security',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext-security.fr',
  },

  // Headers de sécurité
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.xeko.ai https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com",
              "style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com",
              "img-src 'self' data: blob: https://*.gonext.fr https://gonext.fr https://gonext-security.fr https://*.gonext-security.fr https://www.gonext-security.fr https://os.gonext-securite.fr",
              "font-src 'self' data: https://fonts.gstatic.com https://unpkg.com",
              "connect-src 'self' https://*.gonext.fr https://gonext.fr https://gonext-security.fr https://*.gonext-security.fr https://os.gonext-securite.fr https://assistant.xeko.ai https://www.google-analytics.com https://www.googletagmanager.com",
              "frame-src 'self' https://assistant.xeko.ai",
              "object-src 'none'",
              "base-uri 'self'",
            ].join('; '),
          },
        ],
      },
      // Cache des assets statiques
      {
        source: '/(_next/static|images|fonts)/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },

  // Redirections pour garder les anciens liens
  async redirects() {
    return [
      // Redirect 301 nos-offres → www (consolidation SEO)
      {
                source: '/:path*',
                has: [{ type: 'host', value: 'nos-offres.gonext-security.fr' }],
                destination: 'https://www.gonext-security.fr/:path*',
                permanent: true,
      },
      {
        source: '/debug-pages',
        destination: '/',
        permanent: false,
      },
      {
        source: '/brochure',
        destination: '/brochure-gonext.pdf',
        permanent: false,
      },
      // Redirections SEO — anciennes landing pages /lp/ vers nouvelles URL
      {
        source: '/lp/cassis',
        destination: '/alarme-videosurveillance-cassis',
        permanent: true,
      },
      {
        source: '/lp/eguilles',
        destination: '/alarme-videosurveillance-eguilles',
        permanent: true,
      },
      {
        source: '/lp/marseille',
        destination: '/alarme-videosurveillance-marseille',
        permanent: true,
      },
      {
        source: '/lp/pertuis',
        destination: '/alarme-videosurveillance-pertuis',
        permanent: true,
      },
      // Redirections SEO — anciennes images vers nouveaux noms optimisés
      {
        source: '/logo.png',
        destination: '/images/logo-gonext-security.png',
        permanent: true,
      },
      {
        source: '/og-image.jpg',
        destination: '/images/gonext-security-expert-protection-electronique.jpg',
        permanent: true,
      },
      {
        source: '/IMG/Image1.jpg',
        destination: '/images/expertise-securite-electronique-aix-en-provence.jpg',
        permanent: true,
      },
      {
        source: '/IMG/Image2.jpg',
        destination: '/images/installateur-alarme-videosurveillance-gonext-security.jpg',
        permanent: true,
      },
      {
        source: '/IMG/image3.png',
        destination: '/images/systeme-securite-professionnel-gonext.png',
        permanent: true,
      },
      {
        source: '/IMG/image4.png',
        destination: '/images/installation-alarme-commerce-entreprise.png',
        permanent: true,
      },
      {
        source: '/IMG/image5.jpg',
        destination: '/images/protection-electronique-bouches-du-rhone.jpg',
        permanent: true,
      },
    ]
  },

  // Compression
  compress: true,

  // PoweredBy header désactivé (sécurité)
  poweredByHeader: false,

  // Output standalone pour déploiement Docker/VPS
  // output: 'standalone',
}

export default nextConfig

