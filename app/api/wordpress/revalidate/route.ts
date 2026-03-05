/**
 * app/api/wordpress/revalidate/route.ts
 * Webhook WordPress → Next.js ISR revalidation.
 *
 * Dans WordPress (functions.php ou plugin), envoyer un POST sur:
 * https://votre-site.fr/api/wordpress/revalidate
 * avec le header Authorization: Bearer <REVALIDATE_SECRET>
 * et le body JSON: { "path": "/blog/mon-article" }
 */

import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

const SECRET = process.env.REVALIDATE_SECRET

export async function POST(req: NextRequest) {
  // Vérification du token secret
  const auth = req.headers.get('authorization')
  if (SECRET && auth !== `Bearer ${SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const { path, type } = body as { path?: string; type?: string }

    if (path) {
      revalidatePath(path)
      return NextResponse.json({ revalidated: true, path })
    }

    // Revalidation globale par type de contenu
    if (type === 'post') {
      revalidatePath('/blog')
      revalidatePath('/blog/[slug]', 'page')
    } else if (type === 'page') {
      revalidatePath('/[slug]', 'page')
      revalidatePath('/')
    }

    return NextResponse.json({ revalidated: true, type })
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
