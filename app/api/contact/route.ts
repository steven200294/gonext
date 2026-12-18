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

    const { nom, prenom, email, sujet, message } = body

    if (!nom?.trim() || !prenom?.trim() || !email?.trim() || !sujet?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 })
    }

    const sanitize = (s: string) => s.replace(/<[^>]*>/g, '').trim().slice(0, 2000)

    const cleanPayload = {
      nom: sanitize(nom),
      prenom: sanitize(prenom),
      email: sanitize(email),
      telephone: body.telephone ? sanitize(body.telephone) : '',
      sujet: sanitize(sujet),
      message: sanitize(message),
    }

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

export async function GET() {
  return NextResponse.json({ error: 'Méthode non autorisée' }, { status: 405 })
}
