# Migration GONEXT → Next.js 15

## Démarrage rapide

```bash
cd "c:/Users/steve/OneDrive/Desktop/hh - Copie/gonext-next"
npm install
npm run dev
```

Ouvre http://localhost:3000

---

## Structure créée

```
gonext-next/
├── app/
│   ├── layout.tsx              # Layout global (Header + Footer + ThemeProvider)
│   ├── page.tsx                # Homepage (Server Component, SSR)
│   ├── globals.css             # Styles globaux + variables CSS
│   ├── not-found.tsx           # Page 404
│   ├── sitemap.ts              # Sitemap XML auto-généré
│   ├── robots.ts               # robots.txt
│   ├── blog/
│   │   ├── page.tsx            # Liste des articles
│   │   └── [slug]/page.tsx     # Article individuel
│   ├── [slug]/page.tsx         # Pages WordPress dynamiques
│   └── api/
│       └── wordpress/
│           └── revalidate/route.ts  # Webhook ISR revalidation
├── lib/
│   └── wordpress.ts            # Toutes les fonctions fetch WordPress
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Header avec mega menu
│   │   └── Footer.tsx          # Footer
│   ├── ui/
│   │   └── ThemeProvider.tsx   # Contexte thème dark/light
│   ├── sections/               # Sections de la homepage
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Statistics.tsx
│   │   ├── Partners.tsx
│   │   ├── About.tsx
│   │   ├── SolutionsGrid.tsx
│   │   ├── ProductsRotation.tsx
│   │   ├── ContactPresentation.tsx
│   │   ├── FAQ.tsx
│   │   ├── ReviewsSection.tsx
│   │   └── News.tsx
│   └── dynamic/
│       └── DynamicPage.tsx     # Rendu pages WordPress dynamiques
├── next.config.ts              # Config Next.js (headers sécurité, images, etc.)
├── tsconfig.json
├── postcss.config.mjs
├── .env.local                  # Variables d'env dev (à configurer)
└── .env.production             # Variables d'env prod
```

---

## Ce que ça change vs. le Vite

| Vite (avant) | Next.js (maintenant) |
|---|---|
| SPA + Puppeteer pre-render | SSR/ISR natif |
| `useHomepage()` hook client | `getHomepage()` server-side |
| `useWordPressCache` (client) | `fetch` avec `next: { revalidate }` |
| React Router `<Link>` | Next.js `<Link>` |
| `useLocation()` | `usePathname()` |
| `window.location.hostname` | Variables d'env |
| Pas de sitemap | `/sitemap.xml` auto-généré |
| Pas de `robots.txt` | `/robots.txt` auto-généré |
| `<img>` classique | `next/image` optimisé |
| Aucun header sécurité | X-Frame-Options, CSP, HSTS... |
| Puppeteer pour SEO | `generateMetadata()` natif |

---

## Configuration requise

### 1. Variables d'environnement

Éditer `.env.local` :

```env
WP_API_URL=http://gonext-api.local        # URL de ton WordPress en dev
NEXT_PUBLIC_SITE_URL=http://localhost:3000
REVALIDATE_SECONDS=3600
```

### 2. WordPress — Endpoint GONEXT

Le projet suppose que WordPress expose ces endpoints :
- `GET /wp-json/gonext/v1/homepage` → données ACF de la homepage
- `GET /wp-json/gonext/v1/page/:slug` → page par slug
- `GET /wp-json/gonext/v1/menus` → structure des menus
- `GET /wp-json/gonext/v1/footer-settings` → données ACF du footer
- `GET /wp-json/wp/v2/posts` → articles (API standard)
- `GET /wp-json/wp/v2/pages` → pages (API standard)

Si ces endpoints n'existent pas, `lib/wordpress.ts` a des fallbacks vers l'API standard.

### 3. ISR Revalidation (WordPress → Next.js)

Ajouter dans `functions.php` de ton thème WordPress :

```php
function gonext_notify_nextjs_revalidation($post_id, $post) {
    if (wp_is_post_revision($post_id)) return;

    $secret = 'votre-secret-revalidation'; // Même valeur que REVALIDATE_SECRET
    $type = $post->post_type === 'post' ? 'post' : 'page';

    wp_remote_post('https://votre-site.fr/api/wordpress/revalidate', [
        'headers' => [
            'Authorization' => 'Bearer ' . $secret,
            'Content-Type' => 'application/json',
        ],
        'body' => json_encode(['type' => $type]),
        'timeout' => 5,
        'blocking' => false,
    ]);
}
add_action('save_post', 'gonext_notify_nextjs_revalidation', 10, 2);
```

---

## Composants migrés ✅

| Vite (original) | Next.js (migré) | Notes |
|---|---|---|
| `App.jsx` | `app/layout.tsx` + routes | App Router |
| `pages/HomePage.jsx` | `app/page.tsx` | Server Component |
| `components/BlogList.jsx` | `app/blog/page.tsx` | Server Component |
| `components/BlogPost.jsx` | `app/blog/[slug]/page.tsx` | SSG + generateMetadata |
| `components/DynamicPage/` | `app/[slug]/page.tsx` | SSG + generateMetadata |
| `DynamicPage/templates/CatalogTemplate.jsx` | `components/dynamic/DynamicPage.tsx` (CatalogTemplate) | Tabs + sous-sections |
| `DynamicPage/templates/DefaultTemplate.jsx` | `components/dynamic/DynamicPage.tsx` (DefaultTemplate) | Bento grid ACF |
| `pages/ProductsPage.jsx` | `app/produits/page.tsx` + `ProductsClient.tsx` | Filtres + recherche |
| `hooks/useWordPress.js` | `lib/wordpress.ts#getHomepage()` | Server-side fetch |
| `hooks/useWordPressCache.js` | `fetch()` + `next: { revalidate }` | Cache natif Next.js |
| `hooks/useCatalog.js` | `lib/wordpress.ts#getCatalog()` | Server-side |
| `config/environment.js` | `.env.local` + `next.config.ts` | Variables d'env |
| `components/Header.jsx` | `components/layout/Header.tsx` | Client Component |
| `components/Footer.jsx` | `components/layout/Footer.tsx` | Server Component |
| `contexts/ThemeContext.jsx` | `components/ui/ThemeProvider.tsx` | localStorage + data-theme |
| Puppeteer pre-render | `generateStaticParams()` + ISR | Natif Next.js |
| Aucun sitemap | `app/sitemap.ts` | Auto-généré |
| Aucun robots.txt | `app/robots.ts` | Auto-généré |
| — | `app/contact/page.tsx` | Formulaire + Schema.org |
| — | `app/api/wordpress/revalidate/` | Webhook ISR |

## Reste à migrer (optionnel)

- [ ] `Header.jsx` — mega menu complet avec useMenuState (le Header.tsx actuel est simplifié)
- [x] `DynamicPage/templates/SolutionsTemplate.jsx` → ajouté dans DynamicPage.tsx
- [x] `DynamicPage/templates/SystemeAlarmeTemplate.jsx` → ajouté dans DynamicPage.tsx
- [x] `DynamicPage/templates/TelesurveillanceTemplate.jsx` → ajouté dans DynamicPage.tsx
- [x] WavesBackground — ajouté dans components/ui/WavesBackground.tsx

---

## Déploiement

### Vercel (recommandé)
```bash
npx vercel deploy
```

### VPS / Docker
Décommenter `output: 'standalone'` dans `next.config.ts` puis :
```bash
npm run build
node .next/standalone/server.js
```

### WordPress (co-hébergement)
Peu recommandé. Si nécessaire, exporter avec `output: 'export'` pour un site statique (perd le SSR).
