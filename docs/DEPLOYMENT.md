# Deployment & DNS — BHEMETRIA Research

This dossier is a **fully static site** (Astro static output). There is no server-side
runtime, no database and no build-time backend dependency. Only a static web host is
required, plus DNS pointing at it.

## 1. Production URL

```
https://research.<school-or-team-subdomain>
```

The placeholder value currently used throughout the source is:

```
https://research.bhemetria.example
```

**This value must be replaced before the final build** (two places):

1. `src/data/site.ts` → `SITE.url`
2. `astro.config.mjs` → `site` (affects canonical URLs, sitemap, OG image URLs)

## 2. Build

```bash
npm install
npm run verify        # = astro check + astro build
npm run build         # static output to /dist
```

Requirements:

- Node.js ≥ 18 (tested on Node 26)
- npm ≥ 9

The production output is static HTML, hashed assets in `dist/_astro/`, copied fonts
(Fontsource, self-hosted), figures (`public/figures/`), brand assets and `public/robots.txt`.

## 3. Hosting (any static host)

Astro emits a standard static folder. Recommended targets:

| Host | Command |
| --- | --- |
| Vercel | `astro build` then deploy `dist` (framework preset: Astro) |
| Netlify | publish directory `dist`, build command `npm run build` |
| GitHub Pages | `npx astro build` + deploy `dist` |
| Cloudflare Pages | build command `npm run build`, output `dist` |
| Plain nginx / Apache | serve the contents of `dist/` at the root of the vhost |

All rewrites/redirects can be minimal because the site is a single-page application
serving one real file (`/` → `dist/index.html`).

## 4. DNS

Point the custom subdomain `research.<partner-domain>` at the static host:

```
Type:  A
Value: <the host's static IP(s), or CNAME target>
Proxy: DNS only / proxy status depending on host
TTL:   default

or

Type:  CNAME
Value: <hosted site target, e.g. <hash>.deploy.<provider>.app>
```

If the school/team domain is not yet available, use a temporary placeholder hostname
during judging and update `site` + re-deploy before the final submission build.

## 5. Post-deploy verification

After the final build is deployed:

1. `https://research.<…>/sitemap-index.xml` returns 200 and lists the single dossier route
   (`/`) only.
2. Canonical URLs on every page resolve to the final domain.
3. OG image (`/og.png`, 1200×630) renders when shared.
4. All figure PNGs return 200 (`/figures/*.png`).
5. Lighthouse-style audit (or the in-browser axe check from the QA script) is clean on the
   final deployment.

## 6. Operational notes

- No analytics, no tracking pixels, no third-party embeds, no CDN JS beyond self-hosted
  islands. The only client-side JavaScript is the React islands (`client:visible`):
  - `ResearchChart` (~55 KB gzip Chart.js, lazy)
  - `FigureGallery` (filter + `<dialog>` lightbox)
- No server-side functions. Contact is a `mailto:` link. Downloads are placeholder-only.
- Fonts are self-hosted variable Fontsource files (woff2) — no external font CDN requests.
