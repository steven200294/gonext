/**
 * app/api/newsletter/route.ts
 * API Route pour l'inscription à la newsletter.
 */

import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { email?: string }
    const email = body.email?.trim()

    if (!email) {
      return NextResponse.json({ error: 'Adresse email requise.' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 })
    }

    const WP_API = process.env.WP_API_URL || 'http://gonext-api.local'

    // Méthode 1 : endpoint WordPress custom
    try {
      const wpRes = await fetch(`${WP_API}/wp-json/gonext/v1/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(6000),
      })

      if (wpRes.ok) {
        return NextResponse.json(
          { message: 'Inscription confirmée ! Merci de votre confiance.' },
          { status: 200 }
        )
      }
    } catch {
      // WP indisponible
    }

    // Méthode 2 : MailChimp / Brevo via env variables (optionnel)
    const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY
    const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID
    const MAILCHIMP_DC = process.env.MAILCHIMP_DC

    if (MAILCHIMP_API_KEY && MAILCHIMP_LIST_ID && MAILCHIMP_DC) {
      try {
        const mcRes = await fetch(
          `https://${MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`,
          {
            method: 'POST',
            headers: {
              Authorization: `Basic ${Buffer.from(`anystring:${MAILCHIMP_API_KEY}`).toString('base64')}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email_address: email, status: 'subscribed' }),
            signal: AbortSignal.timeout(8000),
          }
        )

        if (mcRes.ok || mcRes.status === 400) {
          // 400 peut signifier "déjà inscrit" chez Mailchimp
          return NextResponse.json(
            { message: 'Inscription confirmée ! Merci de votre confiance.' },
            { status: 200 }
          )
        }
      } catch {
        // Mailchimp indisponible
      }
    }

    // Fallback : log
    console.log('[Newsletter] Nouvelle inscription:', email, new Date().toISOString())

    return NextResponse.json(
      { message: 'Inscription confirmée ! Merci de votre confiance.' },
      { status: 200 }
    )
  } catch (err) {
    console.error('[API Newsletter] Erreur:', err)
    return NextResponse.json(
      { error: 'Une erreur interne est survenue. Veuillez réessayer.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Méthode non autorisée' }, { status: 405 })
}
