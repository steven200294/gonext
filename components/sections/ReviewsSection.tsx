'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/components/ui/ThemeProvider'

export default function ReviewsSection() {
  const { isDark } = useTheme()

  const reviews = [
    { id: 1, name: "Maryse M.", city: "Paris", rating: 5, date: "Il y a 1 semaine", situation: "Installation alarme", review: "Rapidité d'intervention. Amabilité et disponibilité. Très bon suivi du SAV. Le responsable intervient personnellement. Nous sommes très satisfaits d'avoir choisi cette entreprise.", avatar: "MM" },
    { id: 2, name: "Brigitte S.", city: "Nice", rating: 5, date: "Il y a 3 jours", situation: "SAV vidéosurveillance", review: "Merci à Fabrice pour la qualité de son service. SAV top! Une équipe réactive qui comprend nos besoins en sécurité. Je recommande vivement.", avatar: "BS" },
    { id: 3, name: "San A.", city: "Lyon", rating: 5, date: "Il y a 2 semaines", situation: "Conseil sécurité", review: "Entreprise sérieuse, qui nous a donné d'excellents conseils. Et surtout toujours disponible lorsque l'on a un souci. Je recommande absolument!", avatar: "SA" },
    { id: 4, name: "Zdenka V.", city: "Marseille", rating: 5, date: "Il y a 1 mois", situation: "Protection complète", review: "Le conseil, le prix. Avec Gonext vous serez sûrs d'avoir la protection qu'il vous faut de votre maison ou de vos locaux. C'est rassurant un bon professionnel qui en plus assure son suivi à 200%.", avatar: "ZV" },
    { id: 5, name: "Charly M.", city: "Toulouse", rating: 5, date: "Il y a 3 semaines", situation: "Boutique + habitation", review: "J'ai confié la sécurisation de l'accès à ma boutique ainsi que la vidéo surveillance de mon habitation. Le matériel est au top et les prestations également pour des prix les meilleurs du marché.", avatar: "CM" },
    { id: 6, name: "Philippe D.", city: "Bordeaux", rating: 5, date: "Il y a 2 mois", situation: "Système d'alarme", review: "Installation rapide et professionnelle. L'équipe Gonext Security m'a accompagné dans le choix du système le plus adapté à mes besoins. Excellent rapport qualité-prix.", avatar: "PD" },
    { id: 7, name: "Marie L.", city: "Nantes", rating: 5, date: "Il y a 1 mois", situation: "Contrôle d'accès", review: "Très satisfaite du système de contrôle d'accès installé dans nos bureaux. L'équipe est compétente et le suivi après installation est parfait. Je recommande !", avatar: "ML" },
    { id: 8, name: "David R.", city: "Lille", rating: 5, date: "Il y a 2 semaines", situation: "Vidéosurveillance", review: "Installation de caméras de surveillance pour mon commerce. Travail soigné, conseils pertinents et prix compétitifs. Une équipe de professionnels à recommander.", avatar: "DR" },
  ]

  const getSituationColor = (situation: string) => {
    if (situation.includes('Installation') || situation.includes('complète')) return 'bg-green-100 text-green-800'
    if (situation.includes('SAV') || situation.includes('Conseil')) return 'bg-blue-100 text-blue-800'
    if (situation.includes('Boutique') || situation.includes('Commerce')) return 'bg-purple-100 text-purple-800'
    return 'bg-gonext-orange/10 text-gonext-orange'
  }

  const GoogleLogo = () => (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )

  const ReviewCard = ({ review, keyPrefix }: { review: typeof reviews[number]; keyPrefix: string }) => (
    <div
      key={`${keyPrefix}-${review.id}`}
      className={`review-card group rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}
    >
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center p-2">
              <GoogleLogo />
            </div>
            <div className="ml-3">
              <h4 className={`font-bold font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>{review.name}</h4>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{review.city}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center mb-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{review.date}</p>
          </div>
        </div>
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getSituationColor(review.situation)}`}>{review.situation}</span>
        </div>
      </div>
      <div className="px-6 pb-6">
        <div className="relative">
          <svg className={`absolute -top-2 -left-2 w-8 h-8 ${isDark ? 'text-gray-600' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
          </svg>
          <p className={`leading-relaxed text-sm pl-6 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>"{review.review}"</p>
        </div>
      </div>
      <div className="px-6 pb-6">
        <div className={`flex items-center justify-between text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Avis vérifié</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Google</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className={`reviews-section py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <style>{`
          @keyframes reviews-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }
          .reviews-section .reviews-scroll-container { overflow: hidden; white-space: nowrap; }
          .reviews-section .reviews-scroll-track { display: flex; animation: reviews-scroll 30s linear infinite; gap: 3rem; }
          @media (max-width: 768px) { .reviews-section .reviews-scroll-track { gap: 1.5rem; } }
          @media (max-width: 480px) { .reviews-section .reviews-scroll-track { gap: 1rem; } }
          .reviews-section .reviews-scroll-track:hover { animation-play-state: paused; }
          .reviews-section .review-card { flex: 0 0 600px; white-space: normal; display: inline-block; height: auto; min-height: 320px; }
          @media (max-width: 768px) { .reviews-section .review-card { flex: 0 0 280px; min-height: 300px; } }
          @media (max-width: 480px) { .reviews-section .review-card { flex: 0 0 250px; min-height: 280px; } }
        `}</style>

        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8 bg-white shadow-xl p-4">
            <GoogleLogo />
          </div>
          <h2 className={`text-5xl lg:text-6xl font-bold mb-8 font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Avis de nos <span className="text-gonext-orange">clients</span>
          </h2>
          <p className={`text-xl max-w-5xl mx-auto leading-relaxed font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Découvrez ce que nos clients pensent de nos services et de notre accompagnement dans leurs projets de sécurité.
          </p>
        </motion.div>

        <div className="reviews-scroll-container mb-16">
          <div className="reviews-scroll-track">
            {reviews.map((review) => (
              <ReviewCard key={`first-${review.id}`} review={review} keyPrefix="first" />
            ))}
            {reviews.map((review) => (
              <ReviewCard key={`second-${review.id}`} review={review} keyPrefix="second" />
            ))}
          </div>
        </div>

        <motion.div
          className={`max-w-5xl mx-auto rounded-3xl shadow-xl p-10 mb-20 ${isDark ? 'bg-gray-800' : 'bg-white'}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <svg className="w-10 h-10 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <div>
                  <h3 className={`text-2xl font-bold font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>Google Reviews</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Avis clients authentiques</p>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <div className="flex mr-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className={`text-2xl font-bold font-poppins ${isDark ? 'text-white' : 'text-gray-900'}`}>4.9/5</span>
              </div>
              <p className={`mb-4 font-poppins ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Basé sur <span className="font-semibold">156 avis</span> clients
              </p>
            </div>
            <div className="space-y-3">
              {[['5★', '94%'], ['4★', '4%'], ['3★', '1%'], ['2★', '1%'], ['1★', '0%']].map(([star, pct]) => (
                <div key={star} className="flex items-center">
                  <span className={`text-sm w-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{star}</span>
                  <div className={`flex-1 rounded-full h-2 mx-3 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: pct }}></div>
                  </div>
                  <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{pct}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden bg-gonext-orange">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 font-poppins">Rejoignez nos clients satisfaits</h3>
              <p className="text-base lg:text-lg mb-6 opacity-90 leading-relaxed max-w-2xl mx-auto font-poppins">
                Bénéficiez de notre expertise reconnue et de notre accompagnement personnalisé pour sécuriser votre domicile ou vos locaux professionnels
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.a
                  href="/contact"
                  className="bg-white px-8 py-3 lg:px-10 lg:py-4 rounded-full font-semibold text-base lg:text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl w-full sm:w-auto text-gonext-orange font-poppins"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  DEMANDER UN DEVIS GRATUIT
                </motion.a>
                <div className="flex items-center text-white/80 text-sm font-poppins">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  Réponse sous 24h garantie
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
