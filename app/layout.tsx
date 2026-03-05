import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import { getHeaderSettings, getFooterSettings } from '@/lib/wordpress'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gonext.fr'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'GONEXT Security — Expert en protection électronique',
    template: '%s | GONEXT Security',
  },
  description:
    "Alarme, vidéosurveillance, brouillard anti-intrusion, portiques antivols et contrôle d'accès. Solutions de sécurité pour maisons, commerces, entrepôts et chantiers.",
  keywords: [
    'alarme',
    'vidéosurveillance',
    'sécurité électronique',
    'brouillard anti-intrusion',
    'portiques antivols',
    "contrôle d'accès",
    'NFA2P',
    'protection électronique',
  ],
  authors: [{ name: 'GONEXT Security' }],
  creator: 'GONEXT Security',
  publisher: 'GONEXT Security',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: siteUrl,
    siteName: 'GONEXT Security',
    title: 'GONEXT Security — Expert en protection électronique',
    description:
      "Alarme, vidéosurveillance, brouillard anti-intrusion, portiques antivols et contrôle d'accès.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'GONEXT Security',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GONEXT Security — Expert en protection électronique',
    description:
      "Alarme, vidéosurveillance, brouillard anti-intrusion, portiques antivols et contrôle d'accès.",
    images: [`${siteUrl}/og-image.jpg`],
  },
  alternates: {
    canonical: siteUrl,
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [headerSettings, footerData] = await Promise.all([
    getHeaderSettings(),
    getFooterSettings(),
  ])


  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NF2285JR');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#F28400" />

        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />


        {/* Xeko AI Chatbot */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          async
          id="xeko-embed-chatbot-script"
          data-chatbot-id="6881566bd5bfee9acba14249"
          src="https://cdn.xeko.ai/embed.js"
        />

        {/* Theme init — évite le flash de couleur */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="overflow-x-hidden bg-white transition-colors duration-300">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NF2285JR"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider>
          {/* Cercles lumineux décoratifs */}
          <div aria-hidden="true">
            <div className="light-circle circle1" />
            <div className="light-circle circle2" />
            <div className="light-circle circle3" />
            <div className="light-circle circle4" />
            <div className="light-circle circle5" />
            <div className="light-circle circle6" />
          </div>

          <Header
            menus={[]}
            megaMenus={headerSettings?.menus ?? []}
            contactEmail={headerSettings?.contactEmail || headerSettings?.header_email || undefined}
            contactAddress={headerSettings?.contactAddress || headerSettings?.header_address || undefined}
            contactPhone={headerSettings?.header_numero || undefined}
            logo={headerSettings?.header_logo}
          />

          <main id="main-content" tabIndex={-1} className="pt-[108px] md:pt-[156px]">
            {children}
          </main>

          <Footer data={footerData} />
        </ThemeProvider>
      </body>
    </html>
  )
}
