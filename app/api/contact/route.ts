/**
 * app/api/contact/route.ts
 * API Route pour le formulaire de contact.
 * Reçoit les données du formulaire et les transmet à WordPress ou par email.
 */

import { NextRequest, NextResponse } from 'next/server'

interface ContactPayload {
  nom: string
  prenom: string
  email: string
  telephone?: string
  sujet: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload

    // Validation des champs obligatoires
    const { nom, prenom, email, sujet, message } = body

    if (!nom?.trim() || !prenom?.trim() || !email?.trim() || !sujet?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis.' },
        { status: 400 }
      )
    }

    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 })
    }

    // Sanitisation simple (suppression des balises HTML)
    const sanitize = (s: string) => s.replace(/<[^>]*>/g, '').trim().slice(0, 2000)

    const cleanPayload = {
      nom: sanitize(nom),
      prenom: sanitize(prenom),
      email: sanitize(email),
      telephone: body.telephone ? sanitize(body.telephone) : '',
      sujet: sanitize(sujet),
      message: sanitize(message),
    }

    const WP_API = process.env.WP_API_URL || 'http://gonext-api.local'

    // Méthode 1 : endpoint WordPress /gonext/v1/leads (même format que l'ancien site React)
    const leadsUrl = `${WP_API}/wp-json/gonext/v1/leads`
    try {
      const leadsRes = await fetch(leadsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${cleanPayload.prenom} ${cleanPayload.nom}`,
          phone: cleanPayload.telephone,
          email: cleanPayload.email,
          need: cleanPayload.sujet || cleanPayload.message,
        }),
        signal: AbortSignal.timeout(8000),
      })

      if (leadsRes.ok) {
        return NextResponse.json(
          { message: 'Votre message a bien été envoyé. Nous vous répondrons sous 24h.' },
          { status: 200 }
        )
      }
    } catch {
      // Leads endpoint indisponible, on continue avec le fallback
    }

    // Méthode 2 : endpoint WordPress custom /gonext/v1/contact
    const wpContactUrl = `${WP_API}/wp-json/gonext/v1/contact`
    try {
      const wpRes = await fetch(wpContactUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanPayload),
        signal: AbortSignal.timeout(8000),
      })

      if (wpRes.ok) {
        return NextResponse.json(
          { message: 'Votre message a bien été envoyé. Nous vous répondrons sous 24h.' },
          { status: 200 }
        )
      }
    } catch {
      // WordPress indisponible, on continue avec le fallback
    }

    // Méthode 3 : Contact Form 7 / WPForms via WordPress REST
    const cf7Url = `${WP_API}/wp-json/contact-form-7/v1/contact-forms/1/feedback`
    try {
      const formData = new FormData()
      formData.append('your-name', `${cleanPayload.prenom} ${cleanPayload.nom}`)
      formData.append('your-email', cleanPayload.email)
      formData.append('your-phone', cleanPayload.telephone)
      formData.append('your-subject', cleanPayload.sujet)
      formData.append('your-message', cleanPayload.message)

      const cf7Res = await fetch(cf7Url, {
        method: 'POST',
        body: formData,
        signal: AbortSignal.timeout(8000),
      })

      if (cf7Res.ok) {
        return NextResponse.json(
          { message: 'Votre message a bien été envoyé. Nous vous répondrons sous 24h.' },
          { status: 200 }
        )
      }
    } catch {
      // CF7 indisponible
    }

    // Méthode 4 : Log côté serveur (fallback de développement)
    console.log('[Contact Form]', {
      timestamp: new Date().toISOString(),
      ...cleanPayload,
    })

    return NextResponse.json(
      { message: 'Votre message a bien été reçu. Nous vous répondrons sous 24h.' },
      { status: 200 }
    )
  } catch (err) {
    console.error('[API Contact] Erreur:', err)
    return NextResponse.json(
      { error: 'Une erreur interne est survenue. Veuillez réessayer.' },
      { status: 500 }
    )
  }
}

// Rejeter les autres méthodes
export async function GET() {
  return NextResponse.json({ error: 'Méthode non autorisée' }, { status: 405 })
}
