# BHEMETRIA Research — Asset Manifest

All visual assets for the single-page landing website live under `public/assets/` (generated
placeholders) and `public/research/` (research documentation assets supplied by the team).
Assets are local, WebP where a raster placeholder is used, and never remote.

## Status legend

- `PLACEHOLDER` — Temporary visual for layout development. Must be replaced by verified
  research documentation before publication.
- `VERIFIED` — Actual research documentation (instrument export, photograph or figure).
- `CONCEPT` — Proposed product or mechanism visualisation. Not a validated commercial product.

## Branding

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `brand/logo.svg` | PLACEHOLDER (SVG lockup) | Wordmark + strata mark | Generated from `Research Assets/LOGO.png` via `scripts/generate-brand.py` | Global |
| `brand/favicon.svg` | PLACEHOLDER (SVG mark) | Favicon mark | Generated from `Research Assets/LOGO.png` via `scripts/generate-brand.py` | Global |

## Hero

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `/research/sem-unmodified.png` | PLACEHOLDER (pending verification) | SEM surface micrograph of unmodified banana pseudostem (Plate 04 / surface) | Research team (instrument export) | Hero |

## About

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `/research/bps-modified.jpg` | PLACEHOLDER (pending verification) | Modified banana pseudostem (BPs) material photograph | Research team | About BHEMETRIA |

## Problem

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `problem/problem-placeholder.webp` | PLACEHOLDER | Environmental contamination visual | Generated locally | The Problem |

## Innovation

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `/research/sem-unmodified.png` | PLACEHOLDER (pending verification) | Unmodified banana pseudostem fibres — SEM micrograph | Research team (instrument export) | Our Innovation |
| `/research/sem-modified.png` | PLACEHOLDER (pending verification) | Modified banana pseudostem (urea + CuSO₄) — SEM micrograph | Research team (instrument export) | Our Innovation |
| `/research/produk.jpg` | CONCEPT | BHEMETRIA filter pouch concept render | Research team | Our Innovation |

## Process

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `process/preparation-placeholder.webp` | PLACEHOLDER | Pseudostem preparation stage | Generated locally | How It Works |
| `process/modification-placeholder.webp` | PLACEHOLDER | Urea / CuSO₄ modification stage | Generated locally | How It Works |
| `process/testing-placeholder.webp` | PLACEHOLDER | Adsorption / antibacterial testing stage | Generated locally | How It Works |

## Research

### Adsorption

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `research/adsorption/pb-results-placeholder.webp` | PLACEHOLDER | Pb adsorption result plate | Generated locally | Research Results · Heavy metal adsorption |
| `research/adsorption/fe-results-placeholder.webp` | PLACEHOLDER | Fe adsorption result plate | Generated locally | Research Results · Heavy metal adsorption |

### Characterization

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `research/characterization/ftir-placeholder.webp` | PLACEHOLDER | FT-IR spectrum placeholder | Generated locally | Research Results · Material characterization |
| `research/characterization/sem-placeholder.webp` | PLACEHOLDER | SEM micrograph placeholder | Generated locally | Research Results · Material characterization |

### Antibacterial

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `/research/antibacterial-plate.png` | PLACEHOLDER (pending verification) | Well-diffusion antibacterial assay plate photograph (four samples a–d) | Research team (`Research Assets/a (1).png`) | Research Results · Antibacterial evaluation |

## Team

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `/research/team-picture.jpg` | PLACEHOLDER (pending verification) | Research team photograph | Research team (`Research Assets/Team picture.jpeg`) | The Team |
| `team/member-placeholder.webp` | PLACEHOLDER | Individual member portrait | Generated locally | The Team |

## Regeneration

```bash
python3 scripts/generate-asset-placeholders.py
```

The script writes the WebP placeholders and copies the branding files into
`public/assets/`.

## Research documentation assets (source, not section placeholders)

| Filename | Status | Expected content | Source / owner | Target section |
| --- | --- | --- | --- | --- |
| `../../Research Assets/BHEMETRIA_I2ASPO.docx` | VERIFIED | Original submitted research paper | Research team | Scientific source of truth |
| `../../public/figures/*.png` | PLACEHOLDER | Stamped dossier plates (AAS, FT-IR, SEM, SEM–EDS) | Generated via `scripts/make-placeholders.py` | Research Results |
| `../../public/research/*.{png,jpeg,jpg}` | PLACEHOLDER (pending verification) | Real research exports supplied by the team (SEM, FT-IR, SEM–EDS, background, BPs material, product concept, team photograph, AAS adsorption charts) | Research team | Research Results, The Team |

## Integrity

- No asset under `public/assets/` is a fabricated measurement; placeholders are
  labelled and must not be cited as experimental evidence.
- No remote image URLs are used as permanent dependencies.
