/**
 * TEXTUAL RESULTS — content sourced from BHEMETRIA_I2ASPO.docx (I2ASPO 2026 full
 * paper) and transcribed for the web. Where a value comes from a submitted table
 * or figure it is quoted here; interpretation stays conditional until reviewer
 * confirmation.
 */

export const PLACEHOLDER_LABEL = 'Placeholder copy — not findings';

export const PLACEHOLDER_NOTICE =
  'The result text on this page is dummy copy (Lorem ipsum) used for layout only. It is not experimental evidence and must not be quoted.';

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
    id: 'aas',
    title: 'Atomic absorption spectrometry',
    eyebrow: 'Quantification',
    figureRefs: ['FIG. 01', 'FIG. 02'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'Adsorption tests used Pb(II) and Fe(III) solutions at 1–9 ppm; residual metal concentrations were determined by atomic absorption spectrometry. For lead, residual concentration decreased from 0.7779 ppm at 30 minutes to 0.4556 ppm at 60 minutes, with removal efficiency rising from 84.44 percent to 90.89 percent. For iron, concentration decreased from 0.6525 ppm to 0.1805 ppm, with removal efficiency rising from 86.95 percent to 96.39 percent.',
      'The modified banana pseudostem adsorbent therefore exceeded 90 percent adsorption efficiency in the reported tests, compared with unmodified pseudostem comparators.',
    ],
    interpretation:
      'The reported adsorption efficiencies indicate that the urea-grafted and copper-loaded banana pseudostem is a promising heavy-metal adsorbent; the adsorption mechanism remains to be evaluated.',
    limitations:
      'Detection limits, matrix effects, flame conditions and the uncertainty budget accompany the method record; replicates and controls are reported in the submitted tables.',
  },
  {
    id: 'ftir',
    title: 'FT-IR spectroscopy',
    eyebrow: 'Surface chemistry',
    figureRefs: ['FIG. 03'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'FT-IR spectra of Pure BPs (BPsP), Banana Pseudostem/Urea (BPsU) and Banana pseudostem/Urea/Cu (BPsUC) show O–H and N–H at 3200–3500 cm⁻¹, C–H at 2850–2950 cm⁻¹, N–H and C=O at 1600–1700 cm⁻¹, C–N/C–H/O–H at 1200–1450 cm⁻¹ and C–O–C and C–O at 1000–1150 cm⁻¹.',
      'FTIR could not clearly resolve the incorporation of copper into the cellulose, although this was clarified through SEM characterization.',
    ],
    interpretation:
      'The observed functional group changes support the modification pathway; Cu incorporation could not be resolved by FT-IR alone.',
    limitations:
      'Band assignments must be checked against primary literature and the blank spectrum; baseline handling and sample preparation details accompany the method record.',
  },
  {
    id: 'sem',
    title: 'Scanning electron microscopy',
    eyebrow: 'Morphology',
    figureRefs: ['FIG. 04', 'FIG. 05'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'SEM surface morphology of the unmodified banana pseudostem was recorded as an interconnected mat of elongated fibres with clean surfaces, no particulate deposits and open voids between them, at x1,000 (WD 10 mm, 10 µm scale bar). After urea grafting and copper sulphate loading, the modified fibres were coated with dense spherical particles and agglomerates while the fibrous framework remained intact.',
      'The modified material was additionally examined by EDS, which showed carbon, oxygen, nitrogen and copper at percentages of 52.17, 31.42, 6.35 and 9.06 at%, respectively.',
    ],
    interpretation:
      'The SEM and EDS evidence support that grafting and loading coat the fibre surface with a new particulate phase while preserving the fibre network.',
    limitations:
      'Sampling bias, magnification coverage, detector settings and sample preparation artefacts must accompany the micrographs.',
  },
  {
    id: 'eds',
    title: 'SEM–EDS elemental mapping',
    eyebrow: 'Elemental composition',
    figureRefs: ['FIG. 06'],
    status: 'pending',
    placeholder: false,
    paragraphs: [
      'EDS of the modified adsorbent shows C, O, N and Cu peaks; carbon and oxygen dominate (52.17 and 31.42 at%), nitrogen (6.35 at%) reflects the urea-grafted groups, and copper (9.06 at%) confirms that copper species remained after loading.',
      'SEM and EDS together indicate that grafting and loading coat the fibre surface with a new particulate phase while preserving the fibre network.',
    ],
    interpretation:
      'Elemental composition confirms the intended modification chemistry; spatial distribution of the copper phase requires the mapped acquisition.',
    limitations:
      'Peak overlap, quantification standards and map resolution must accompany the elemental analysis.',
  },
  {
    id: 'antibacterial',
    title: 'Antibacterial activity',
    eyebrow: 'Function',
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
