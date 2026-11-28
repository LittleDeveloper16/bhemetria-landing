# BHEMETRIA Research

**Research-driven sustainable water innovation — a scientific dossier for the I2ASPO competition.**

> Status: dossier in preparation. All six research figures are stamped placeholders and are
> pending verification. No research result, product specification or safety claim on this site
> has been validated yet.

## About the project

BHEMETRIA Research is a static scientific research website built with **Astro**, **TypeScript**,
**Tailwind CSS** and **React islands** for the two genuinely interactive components (chart
viewer, figure gallery). Charts use **Chart.js**. Motion is CSS-only. Fonts are self-hosted
variable fonts. No heavy animation or 3D libraries.

Design language: **forest green / sage / lime / off-white**, Manrope (display), Inter (body),
Geist Mono (data). Scientific editorial layout, restrained motion, high readability.

## Commands

```bash
npm install
npm run verify   # astro check (TypeScript) + astro build (static output → dist/)
npm run dev      # dev server
npm run preview  # serve the production build
```

## Content model

Central datasets live in `src/data/`:

| File | Purpose |
| --- | --- |
| `site.ts` | Brand, navigation, page metadata, contact placeholders |
| `research.ts` | Figure registry (metadata, captions, status), chart definitions, methods, evidence layers |
| `results.ts` | Result records + placeholder notices |
| `content.ts` | Team roles, downloads, glossary, FAQ, claims, stage gates |

**Scientific integrity rules enforced by convention in this codebase:**

- A figure is only `status: 'verified'` when the verified instrument export, method metadata and
  reviewer sign-off exist. Until then it is `status: 'pending'`.
- Every result is presented *as a figure* (PNG placeholder) — never as prose numbers without a
  matching plate.
- Textual results contain placeholder (Lorem ipsum) copy until verified data replaces them.
- Product claims are qualitative targets only ("Not measured" until measured).
- Sustainability claims are tracked in a claims register; unsupported claims are marked pending.

## Editing content

- Page copy: each page under `src/pages/`, wired through `src/data/content.ts` and
  `src/data/site.ts` where centralised.
- Figure captions / notes / statuses: `src/data/research.ts` + replace the PNG in
  `public/figures/` (filename stability matters).
- Figure placeholders: `python3 scripts/make-placeholders.py` (regenerates stamped,
  empty PNG plates).
- Brand assets (logo, mark, favicon, apple touch icon): `python3 scripts/generate-brand.py`.

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for build, hosting and DNS requirements
(static host + custom subdomain `research.<…>`).

## Scientific honesty on this site

- No fabricated data, FTIR assignments, SEM findings, EDS peaks, antibacterial measurements,
  references, product specs or performance claims.
- Validated findings and proposed concepts are clearly separated.
- Placeholder figures are stamped **"PENDING VERIFICATION"** with footer
  **"PLACEHOLDER — NOT EXPERIMENTAL DATA"**, no scale numbers, no plotted content.
- Charts render with empty axes, hidden scale labels and a **"NO VERIFIED DATASET"** watermark;
  the Chart.js island only loads on `client:visible`.
- No drinking-water safety claim is made.
