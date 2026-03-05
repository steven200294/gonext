import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page introuvable — 404',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <div className="pt-32 min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <p className="text-orange-500 font-bold text-6xl mb-4">404</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Page introuvable
        </h1>
        <p className="text-gray-600 mb-8">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-orange-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors"
        >
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}
