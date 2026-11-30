# BHEMETRIA Research — Implementation Report

Single-page landing website for BHEMETRIA Research (I2ASPO 2026), built with Astro 5,
TypeScript, Tailwind CSS 4, React islands and Chart.js.

## Completed work

### Phase 1 — Inspect & research

- Located the original research paper: `Research Assets/BHEMETRIA_I2ASPO.docx`.
- Analysed the full document: abstract, introduction, literature review, method, results,
  discussion, conclusion, references, appendix.
- Extracted verified facts, numerical data and flagged discrepancies (notably the Pb residual
  at 60 min recorded as 0.4556 ppm in the submitted table vs 0.4590 ppm in the chapter prose).
- Wrote the research content summary: `docs/RESEARCH_CONTENT.md`.

### Phase 2 — Design

- Aligned the design tokens with the PRD palette (primary `#123D2B`, secondary `#315F46`, sage
  `#A8C3A0`, accent `#C6E86B`, background `#F7F8F3`, text `#202820`).
- Typography: Manrope (display), Inter (body), Geist Mono (scientific data).
- Editorial layout system (shell, plates, rules, type utilities) in `src/styles/global.css`.

### Phase 3 — Implement

- Converted the project from a multi-page dossier into a **single-page** site on the single
  primary route `/` with all eight sections:
  1. Hero — `id="home"`
  2. About BHEMETRIA — `id="about"`
  3. The Problem — `id="problem"`
  4. Our Innovation — `id="innovation"`
  5. How It Works — `id="process"`
  6. Research Results — `id="research"` (adsorption `#adsorption`, characterisation
     `#characterization`, antibacterial `#antibacterial`)
  7. The Team — `id="team"`
  8. Footer — via `BaseLayout`
- Implemented sticky navigation with in-page anchors (Home, About, Innovation, Process,
  Research, Team), smooth scrolling, active-state styling and responsive mobile disclosure.
- Implemented all sections with editorial copy, plates and placeholders.
- Implemented research charts (`src/components/islands/ResearchChart.tsx`) with Chart.js:
  lead removal efficiency, iron removal efficiency and residual metal concentration — plotted
  from transcribed submitted-paper values, or rendering an honest empty frame when no dataset
  is available.
- Implemented the material-characterisation figure gallery (`FigureGallery`) with method
  filters and lightbox.
- Implemented single-page calls to action and footer navigation.
- Generated local placeholder assets under `public/assets/` (`scripts/generate-asset-placeholders.py`)
  and documented them in `ASSET_MANIFEST.md`.
- Content datasets centralised in `src/data/site.ts`, `src/data/research.ts`, `src/data/results.ts`
  and `src/data/content.ts`.

### Phase 4 — Verify

- `npx astro check` — 0 errors, 0 warnings (1 pre-existing hint in `Logo.astro`).
- `npm run build` — successful static production build (`dist/`).
- Served the production build (`npm run preview`) and verified:
  - Home route returns 200 with the expected sections and copy.
  - All placeholder asset paths referenced by the page return 200.
  - Branding and figure assets resolve.
  - Sitemap contains the single content route.

### Phase 5 — Final review

- Fixed duplicated document title.
- Fixed invalid inline style on the hero image.
- Fixed process timeline markup (horizontal on desktop, vertical on mobile).

## Missing assets / pending items

- Hero, about, problem, process, team and antibacterial placeholder photographs remain
  `PLACEHOLDER`; replace with verified research documentation.
- Innovation placeholders: unmodified pseudostem and modified material are `PLACEHOLDER`;
  the filter pouch render is `CONCEPT`.
- Research plates under `public/figures/` remain stamped placeholders; no plate is `VERIFIED`
  yet.
- Individual team member photographs and confirmed affiliations remain pending.
- Contact address and institution details remain placeholders.

## Integrity constraints applied

- No fabricated experimental results, FTIR assignments, SEM observations, EDS values or
  antibacterial inhibition numbers.
- Reported adsorption values are transcribed from the submitted paper and marked pending.
- No drinking-water safety claims.
- Pending items are labelled; empty chart frames carry a "NO VERIFIED DATASET" watermark.
