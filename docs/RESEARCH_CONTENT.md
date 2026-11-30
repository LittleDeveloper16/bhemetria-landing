# BHEMETRIA Research — Content Summary (from `Research Assets/BHEMETRIA_I2ASPO.docx`)

> Source of truth: `Research Assets/BHEMETRIA_I2ASPO.docx` (submitted full paper, I2ASPO 2026).
> This summary feeds the single-page landing website at `/`.

## Verified facts

1. **Title.** “BHEMETRIA: Development of Banana Pseudostem (BPs) Cellulose for Heavy Metals
   (Pb2+ and Fe3+) Removal and Escherichia coli Inactivation in Contaminated Water”.
2. **Compiled by.** Hafizh Nur Muttaqy, Fayyadzh Ziqri Nur Rohim, Muhammad Ilham, Muhammad Nabil
   Al Hamdi, Muhammad Zafran Alwy, Shaqueelah Ayyaaah Arrasy.
3. **Prepared at / by.** MTs Kafila International Islamic School Jakarta, edition 2026.
4. **Research question.** Can a low-impact, sustainably sourced material remove target
   contaminants reproducibly, and can it also inactivate the biological threat?
5. **Method.** Two-step modification of banana pseudostem cellulose (BPs): alkali treatment
   (10% NaOH, 50 g in 500 mL) for 24 h → thermal urea grafting (1 M urea, 30 g in 500 mL) for 24 h at
   120 °C → copper(II) sulphate loading (1.5 M, 37.45 g CuSO₄·5H₂O in 100 mL) for 24 h.
6. **Characterisation.** FT-IR, SEM, SEM–EDS. Equipment: AAS (novAA 350 Flame), FT-IR
   (Shimadzu IRSpirit-X), SEM (JEOL JSM-6510LA).
7. **Evaluation.** AAS for Pb²⁺/Fe³⁺; well-diffusion assay against *Escherichia coli*
   (ATCC 25922); inhibition zones (DIZ) measured with a vernier caliper after 24 h incubation.
8. **Product concept.** Urea-modified + copper-coated BPs incorporated into an aluminium-laminated
   pouch with gravel / sand / activated-carbon layers; transparent filter housing.

## Verified numerical data

| Data point | Value | Source in paper |
| --- | --- | --- |
| Initial concentration | 5 ppm | Ch. 3.8 (5 ppm test solution) |
| Adsorbent mass | 0.1 g | Ch. 3.8 |
| Contact times | 30 / 45 / 60 min | Ch. 3.8 |
| Pb residual @ 30 min | 0.7779 ppm | Table 1 |
| Pb residual @ 45 min | 0.5923 ppm | Table 1 |
| Pb residual @ 60 min | 0.4556 ppm (prose says 0.4590 ppm) | Table 1 vs Ch. 4.4 prose |
| Pb removal efficiency | 84.44% / 88.15% / 90.89% (30/45/60 min) | Table 1 |
| Pb regression R² | 0.9924 | Ch. 4.4 |
| Fe residual @ 30 min | 0.6525 ppm | Table 2 |
| Fe residual @ 45 min | 0.3928 ppm | Table 2 |
| Fe residual @ 60 min | 0.1805 ppm | Table 2 |
| Fe removal efficiency | 86.95% / 92.14% / 96.39% (30/45/60 min) | Table 2 |
| Fe regression R² | 0.9966 | Ch. 4.4 |
| EDS composition (modified BPs) | C 52.17 / O 31.42 / N 6.35 / Cu 9.06 at% | Ch. 4.2 |
| Antibacterial DIZ — Modified BPs | 22.7 mm | Table 3 / Fig. 11 |
| Antibacterial DIZ — Cu-loaded BPs | 21.7 mm | Table 3 / Fig. 11 |
| Antibacterial DIZ — Iodine (control) | 13.4 mm | Table 3 / Fig. 11 |
| Antibacterial DIZ — Unmodified BPs | 0 mm | Table 3 / Fig. 11 |

## Important research findings

- The modified banana pseudostem exceeded 90% adsorption efficiency in reported tests for both
  Pb²⁺ and Fe³⁺.
- Removal efficiency increased with contact time; both metals showed strong linear correlation
  with contact time (R² = 0.9924 Pb, 0.9966 Fe).
- Modified BPs showed the largest inhibition zone (22.7 mm) followed by Cu-loaded BPs (21.7 mm);
  unmodified BPs showed no inhibition (0 mm).
- Conclusion framing: the study reports the material as a *promising* multifunctional adsorbent,
  not as a validated product or drinking-water solution.

## Available figures and photographs

- Figure 1: Structure of *E. coli* (table caption).
- Figure 2: Unmodified BPs / Figure 3: Modified BPs (colour change after modification).
- Figure 4: FT-IR spectrum; Figure 5: SEM images of Unmodified BPs; Figure 6: SEM images of Modified BPs; Figure 7: SEM + EDS of Modified BPs.
- Figure 8: Structure of Cellulose Modified with Urea and Cu (conceptual model).
- Figure 9: Adsorption Kinetics of Iron Ion; Figure 10: Adsorption Kinetics of Lead Ion.
- Figure 11: Antibacterial activity of Modified BPs (a), Copper-Loaded BPs (b), Iodine (c), Unmodified BPs (d).
- Figure 12: BHEMETRIA Implementation Plan (filter pouch concept).

Instrument exports and micrographs are stored in `Research Assets/` and `public/research/`;
the web figure register under `public/figures/` contains generated placeholder plates.

## Missing information / pending items

- Individual team member photographs and confirmed individual affiliations.
- Contact address confirmation.
- Institution name confirmation.
- Raw instrument exports, acquisition metadata, calibration/blank details and uncertainty budgets.
- Reviewer sign-off for each figure.

## Conflicts requiring confirmation

1. **Pb residual at 60 min:** submitted Table 1 records 0.4556 ppm (removal 90.89%); Chapter 4.4
   prose records 0.4590 ppm. Flagged in `src/data/research.ts` (`ADSORPTION_SERIES.Pb.discrepancy`).
2. **Antibacterial plate:** the paper references Figure 11 and Table 4 (DIZ), but the site figure
   register tracks the assay without a plate (`ANTIBACTERIAL_RESULTS`).

## Integrity constraints applied on the website

- No fabricated experimental results, FTIR assignments, SEM observations or inhibition values.
- No drinking-water safety claims.
- Pending items are labelled; nothing is presented as verified before reviewer confirmation.
