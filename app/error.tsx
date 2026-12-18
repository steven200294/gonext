'use client'

import Link from 'next/link'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-white dark:bg-gray-950">
      <div className="text-center max-w-lg">
        <div className="w-20 h-20 mx-auto mb-8 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
          <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Une erreur est survenue
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
          Nous nous excusons pour ce d&eacute;sagr&eacute;ment. Veuillez r&eacute;essayer ou revenir &agrave; l&apos;accueil.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center px-6 py-3 bg-gonext-orange text-white rounded-xl font-semibold hover:bg-orange-600 transition-colors"
          >
            R&eacute;essayer
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Retour &agrave; l&apos;accueil
          </Link>
        </div>

        <p className="mt-12 text-sm text-gray-400">
          GONEXT Security &mdash; 09.75.97.26.47
        </p>
      </div>
    </div>
  )
}
