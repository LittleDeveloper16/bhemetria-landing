/**
 * TEXTUAL RESULTS — content sourced from BHEMETRIA_I2ASPO.docx (I2ASPO 2026 full
 * paper) and transcribed for the web. Where a value comes from a submitted table
 * or figure it is quoted here; interpretation stays conditional until reviewer
 * confirmation.
 */

export const PLACEHOLDER_LABEL = 'Placeholder copy — not findings';

export const PLACEHOLDER_NOTICE =
  'The result text on this page is transcribed from the submitted paper and is pending internal review. It is not final and must not be quoted without confirmation.';

export interface ResultRecord {
  id: string;
  title: string;
  eyebrow: string;
  figureRefs: string[];
  status: 'pending' | 'verified';
  placeholder: boolean;
  paragraphs: string[];
  interpretation: string;
  limitations: string;
}

export const RESULTS: ResultRecord[] = [
  {
    id: 'adsorption',
    title: 'Heavy metal adsorption (Pb²⁺ and Fe³⁺)',
    eyebrow: 'Adsorption',
    figureRefs: ['FIG. 01', 'FIG. 02', 'FIG. 09', 'FIG. 10'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'Adsorption tests used Pb(II) and Fe(III) solutions at 1–9 ppm; 0.1 g of modified banana pseudostem adsorbent was stirred in the 5 ppm solution for 30, 45 and 60 minutes, and residual metal concentrations were determined by Atomic Absorption Spectroscopy.',
      'For Pb²⁺, residual concentration decreased from 0.7779 ppm at 30 minutes to 0.4556 ppm at 60 minutes, with removal efficiency rising from 84.44 percent to 90.89 percent. For Fe³⁺, concentration decreased from 0.6525 ppm to 0.1805 ppm, with removal efficiency rising from 86.95 percent to 96.39 percent.',
      'The regression analysis of contact time against residual concentration produced R² values of 0.9924 for Pb²⁺ and 0.9966 for Fe³⁺.',
    ],
    interpretation:
      'The reported adsorption efficiencies indicate that the modified banana pseudostem adsorbent exceeded 90 percent adsorption efficiency in the reported tests, compared with unmodified pseudostem comparators.',
    limitations:
      'Detection limits, matrix effects, flame conditions and the uncertainty budget accompany the method record; replicates and controls are reported in the submitted tables.',
  },
  {
    id: 'ftir',
    title: 'FT-IR spectroscopy',
    eyebrow: 'Characterization',
    figureRefs: ['FIG. 03'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'FT-IR spectra of Pure BPs (BPsP), Banana Pseudostem/Urea (BPsU) and Banana Pseudostem/Urea/Cu (BPsUC) show O–H and N–H at 3200–3500 cm⁻¹, C–H at 2850–2950 cm⁻¹, N–H and C=O at 1600–1700 cm⁻¹, C–N/C–H/O–H at 1200–1450 cm⁻¹ and C–O–C and C–O at 1000–1150 cm⁻¹.',
      'FTIR could not clearly resolve the incorporation of copper into the cellulose, although this was clarified through SEM characterization.',
    ],
    interpretation:
      'The observed functional group changes support the modification pathway; Cu incorporation could not be resolved by FT-IR alone.',
    limitations:
      'Band assignments must be checked against primary literature and the blank spectrum; baseline handling and sample preparation details accompany the method record.',
  },
  {
    id: 'sem',
    title: 'SEM characterization',
    eyebrow: 'Characterization',
    figureRefs: ['FIG. 04', 'FIG. 05'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'SEM surface morphology of the unmodified banana pseudostem was recorded as an interconnected mat of elongated fibres with clean surfaces, no particulate deposits and open voids between them, at x1,000 (WD 10 mm, 10 µm scale bar). After urea grafting and copper sulphate loading, the modified fibres were coated with dense spherical particles and agglomerates while the fibrous framework remained intact.',
      'The SEM micrographs were recorded in SEI mode at 15 kV; the modified sample was additionally examined by EDS, which showed carbon, oxygen, nitrogen and copper at percentages of 52.17, 31.42, 6.35 and 9.06 at%, respectively.',
    ],
    interpretation:
      'The SEM and EDS evidence support that grafting and loading coat the fibre surface with a new particulate phase while preserving the fibre network.',
    limitations:
      'Sampling bias, magnification coverage, detector settings and sample preparation artefacts must accompany the micrographs.',
  },
  {
    id: 'antibacterial',
    title: 'Antibacterial activity',
    eyebrow: 'Assay',
    figureRefs: [],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'Antibacterial activity was assessed by the well-diffusion method against Escherichia coli (ATCC 25922); inhibition zone diameters were measured after 24 hours incubation. Modified BPs showed a diameter of 22.7 mm, copper-loaded BPs 21.7 mm, iodine 13.4 mm, and unmodified BPs 0 mm.',
      'These results indicate that the urea modification and subsequent copper incorporation enhance antibacterial activity compared with unmodified pseudostem.',
    ],
    interpretation:
      'The modified and copper-loaded samples demonstrate antibacterial potential; the mechanism is associated with surface changes and copper components.',
    limitations:
      'Protocol, strains, controls and replicates are still to be confirmed; no efficacy claim is made without reviewer confirmation.',
  },
];

export const ADSORPTION_FINDINGS = {
  source: 'BHEMETRIA_I2ASPO.docx · Chapter 4.4',
  status: 'pending' as const,
  discrepancy: {
    field: 'Residual Pb at 60 min',
    submittedValue: '0.4590 ppm (Chapter 4.4 prose)',
    tableValue: '0.4556 ppm (submitted Table 1)',
    resolution: 'Awaiting clarification from the submitting team.',
  },
  conclusion:
    'The reported adsorption efficiencies indicate that the modified banana pseudostem adsorbent exhibited promising adsorption performance toward both Pb²⁺ and Fe³⁺ ions, demonstrating its potential application in heavy metal removal from contaminated water.',
} as const;
