/**
 * RESEARCH DATASETS — single source of truth.
 *
 * Content source: BHEMETRIA_I2ASPO.docx (I2ASPO 2026 full paper), including the
 * submitted result figures and tabulated measurements reproduced below.
 *
 * IMPORTANT
 * ---------
 * Every figure is either a generated PNG placeholder (AAS) or an instrument
 * export supplied by the research team (FT-IR, SEM, SEM-EDS). Captions and
 * notes below are transcribed from the submitted paper; band assignments,
 * quantification and interpretation require reviewer confirmation before any
 * figure may move to `status: 'verified'`.
 *
 * Never invent values in this file. A pending figure stays pending until the
 * raw file, method metadata and reviewer sign-off exist.
 */

export type FigureStatus = 'pending' | 'verified';
export type Method = 'AAS' | 'FT-IR' | 'SEM' | 'SEM–EDS' | 'ASSAY';

export interface ResearchFigure {
  /** Stable public identifier used in the evidence register. */
  id: string;
  slug: string;
  src: string;
  alt: string;
  title: string;
  method: Method;
  methodLong: string;
  question: string;
  /** Result caption. Transcribed from the submitted paper; pending verification. */
  caption: string;
  note: string;
  status: FigureStatus;
  width: number;
  height: number;
  /** Set only when the figure is verified; otherwise null. */
  verifiedOn: string | null;
}

export const FIGURES: ResearchFigure[] = [
  {
    id: 'FIG. 01',
    slug: 'aas-calibration',
    src: '/figures/fig-01-aas-calibration.png',
    alt: 'Atomic absorption spectrometry quantification of the modified banana pseudostem adsorbent, with residual lead and iron concentrations measured against a calibration series and adsorption efficiencies above 90 percent reported.',
    title: 'AAS — Calibration series',
    method: 'AAS',
    methodLong: 'Atomic absorption spectrometry',
    question: 'How does instrument response relate to nominal concentration across the calibration range?',
    caption:
      'Atomic absorption spectrometry quantified residual lead and iron concentrations in the modified banana pseudostem adsorbent against a calibration series, reporting adsorption efficiencies above 90 percent for the modified material.',
    note: 'Instrument file (novAA 350 Flame), calibrant preparation, wavelength and flame conditions accompany the method record; the uncertainty budget for the reported efficiencies is pending reviewer confirmation.',
    status: 'pending',
    verifiedOn: null,
    width: 1600,
    height: 1000,
  },
  {
    id: 'FIG. 02',
    slug: 'aas-samples',
    src: '/figures/fig-02-aas-samples.png',
    alt: 'AAS sample analysis of banana pseudostem adsorbents, showing heavy-metal adsorption efficiencies of the modified material above 90 percent against lower uptake in unmodified comparators.',
    title: 'AAS — Sample quantification',
    method: 'AAS',
    methodLong: 'Atomic absorption spectrometry',
    question: 'What concentrations are measured in the prepared sample set, and within what uncertainty?',
    caption:
      'AAS sample analysis of the banana pseudostem adsorbents: the modified material exceeded 90 percent adsorption efficiency for lead and iron, while unmodified pseudostem comparators showed lower uptake.',
    note: 'Sample identifiers shown on the plate are structural placeholders; the sample plan and replicates must be recorded with the method reviewer before quantification is final.',
    status: 'pending',
    verifiedOn: null,
    width: 1600,
    height: 1000,
  },
  {
    id: 'FIG. 03',
    slug: 'ftir-spectrum',
    src: '/figures/fig-03-ftir-spectrum.png',
    alt: 'FT-IR spectra of pure banana pseudostem, urea-modified banana pseudostem and urea/copper-modified banana pseudostem with functional group bands annotated.',
    title: 'FT-IR — Functional group survey',
    method: 'FT-IR',
    methodLong: 'Fourier-transform infrared spectroscopy',
    question: 'Which functional groups are present at the material surface?',
    caption:
      'FT-IR spectra of Pure BPs (BPsP), Banana Pseudostem/Urea (BPsU) and Banana pseudostem/Urea/Cu (BPsUC) show O–H and N–H at 3200–3500 cm⁻¹, C–H at 2850–2950 cm⁻¹, N–H and C=O at 1600–1700 cm⁻¹, C–N/C–H/O–H at 1200–1450 cm⁻¹ and C–O–C and C–O at 1000–1150 cm⁻¹. FTIR could not clearly resolve Cu incorporation; SEM characterization clarified the surface.',
    note: 'Band assignments require checking against primary literature and the blank spectrum; Cu incorporation remained unresolved in FT-IR and was clarified through SEM.',
    status: 'pending',
    verifiedOn: null,
    width: 764,
    height: 560,
  },
  {
    id: 'FIG. 04',
    slug: 'sem-surface',
    src: '/figures/fig-04-sem-surface.png',
    alt: 'SEM surface micrograph of unmodified banana pseudostem fibres forming an interconnected mat with open voids, recorded at the documented magnification.',
    title: 'SEM — Surface morphology',
    method: 'SEM',
    methodLong: 'Scanning electron microscopy',
    question: 'What is the surface morphology at the documented magnification?',
    caption:
      'SEM surface morphology of the unmodified banana pseudostem: an interconnected mat of elongated fibres with clean surfaces, no particulate deposits and open voids between them, recorded at x1,000 (WD 10 mm, 10 µm scale bar).',
    note: 'Magnification, accelerating voltage, working distance, detector, coating and any processing must accompany the image.',
    status: 'pending',
    verifiedOn: null,
    width: 1448,
    height: 1086,
  },
  {
    id: 'FIG. 05',
    slug: 'sem-cross-section',
    src: '/figures/fig-05-sem-cross-section.png',
    alt: 'SEM micrograph of the modified banana pseudostem after urea grafting and copper sulphate loading, showing a coated fibrous framework.',
    title: 'SEM — Cross-section',
    method: 'SEM',
    methodLong: 'Scanning electron microscopy',
    question: 'How is the internal pore structure organised through the material?',
    caption:
      'SEM images of the modified banana pseudostem after urea grafting and CuSO4 loading: the fibres are coated with dense spherical particles and agglomerates while the fibrous framework remains intact; the annotations mark the copper deposits, the urea-modified surface and the residual fibre.',
    note: 'Sample preparation (fracture, embedding, polishing) must be disclosed alongside the final micrograph.',
    status: 'pending',
    verifiedOn: null,
    width: 1448,
    height: 1086,
  },
  {
    id: 'FIG. 06',
    slug: 'sem-eds-map',
    src: '/figures/fig-06-sem-eds-map.png',
    alt: 'SEM-EDS elemental composition and mapping of the modified banana pseudostem adsorbent, showing carbon, oxygen, nitrogen and copper.',
    title: 'SEM–EDS — Elemental map set',
    method: 'SEM–EDS',
    methodLong: 'Energy-dispersive X-ray spectroscopy',
    question: 'Which elements are detected, and how are they distributed across the mapped field?',
    caption:
      'EDS of the modified adsorbent shows C, O, N and Cu peaks; carbon and oxygen dominate (52.17 and 31.42 at%), nitrogen (6.35 at%) reflects the urea-grafted groups, and copper (9.06 at%) confirms that copper species remained after loading.',
    note: 'Element channels, accelerating voltage, pixel size and quantification method must accompany the verified export.',
    status: 'pending',
    verifiedOn: null,
    width: 1536,
    height: 832,
  },
];

export const FIGURE_BY_SLUG = Object.fromEntries(FIGURES.map((f) => [f.slug, f])) as Record<
  string,
  ResearchFigure
>;

/** Counts used in the interface — derived, never hard-coded in pages. */
export const FIGURE_STATS = {
  total: FIGURES.length,
  verified: FIGURES.filter((f) => f.status === 'verified').length,
  pending: FIGURES.filter((f) => f.status === 'pending').length,
};

export const METHOD_FILTERS = ['All', 'AAS', 'FT-IR', 'SEM', 'SEM–EDS'] as const;
export type MethodFilter = (typeof METHOD_FILTERS)[number];

/* --------------------------------------------------------------------------
   Charts
   Chart.js renders these. `points` is intentionally empty: the chart draws a
   truthful empty frame with a "no verified dataset" watermark until measured
   values are supplied. Add {x, y} values only from a verified dataset.
   -------------------------------------------------------------------------- */

export interface ChartPoint {
  x: number;
  y: number;
}

export interface ChartSpec {
  id: string;
  method: string;
  title: string;
  xLabel: string;
  yLabel: string;
  xReverse: boolean;
  note: string;
  points: ChartPoint[];
  status: FigureStatus;
}

export const CHARTS: ChartSpec[] = [
  {
    id: 'aas',
    method: 'AAS',
    title: 'AAS — concentration response',
    xLabel: 'Concentration (mg L⁻¹)',
    yLabel: 'Absorbance (a.u.)',
    xReverse: false,
    note: 'Calibration points are added only after the run is accepted by the method reviewer.',
    points: [],
    status: 'pending',
  },
  {
    id: 'ftir',
    method: 'FT-IR',
    title: 'FT-IR — transmittance survey',
    xLabel: 'Wavenumber (cm⁻¹)',
    yLabel: 'Transmittance (%)',
    xReverse: true,
    note: 'The spectrum is plotted from the processed instrument file, with baseline correction documented.',
    points: [],
    status: 'pending',
  },
  {
    id: 'eds',
    method: 'SEM–EDS',
    title: 'SEM–EDS — spectral overlay',
    xLabel: 'Energy (keV)',
    yLabel: 'Counts',
    xReverse: false,
    note: 'Spectra are plotted per acquisition point; quantification method is reported with the figure.',
    points: [],
    status: 'pending',
  },
];

/* --------------------------------------------------------------------------
   Methods — used on the Methodology page and cross-referenced in Research.
   Descriptions are generic definitions of the technique, not claims about
   results obtained by this project.
   -------------------------------------------------------------------------- */

export interface MethodRecord {
  id: string;
  name: string;
  abbreviation: string;
  measures: string;
  output: string;
  status: FigureStatus;
  figureRefs: string[];
}

export const METHODS: MethodRecord[] = [
  {
    id: 'aas',
    name: 'Atomic absorption spectrometry',
    abbreviation: 'AAS',
    measures:
      'Absorbance of light by ground-state atoms in a flame or graphite furnace, used to quantify a target element against a calibration series.',
    output: 'Calibration curve and sample concentration report.',
    status: 'pending',
    figureRefs: ['FIG. 01', 'FIG. 02'],
  },
  {
    id: 'ftir',
    name: 'Fourier-transform infrared spectroscopy',
    abbreviation: 'FT-IR',
    measures:
      'Absorption of infrared radiation by molecular bonds, producing a spectrum whose bands can indicate functional groups present in a sample.',
    output: 'Annotated transmittance spectrum and band table.',
    status: 'pending',
    figureRefs: ['FIG. 03'],
  },
  {
    id: 'sem',
    name: 'Scanning electron microscopy',
    abbreviation: 'SEM',
    measures:
      'Secondary and backscattered electrons to image surface and cross-sectional morphology at high magnification.',
    output: 'Micrographs with acquisition metadata and scale bar.',
    status: 'pending',
    figureRefs: ['FIG. 04', 'FIG. 05'],
  },
  {
    id: 'eds',
    name: 'Energy-dispersive X-ray spectroscopy',
    abbreviation: 'SEM–EDS',
    measures:
      'Characteristic X-rays emitted under electron bombardment to identify elements and map their spatial distribution.',
    output: 'Elemental spectra and map set with acquisition conditions.',
    status: 'pending',
    figureRefs: ['FIG. 06'],
  },
  {
    id: 'assay',
    name: 'Antibacterial activity assay',
    abbreviation: 'ASSAY',
    measures:
      'Growth inhibition of defined bacterial strains exposed to the material under a documented protocol, with controls and replicates.',
    output: 'Inhibition measurements, controls and statistical summary — protocol pending confirmation.',
    status: 'pending',
    figureRefs: [],
  },
];

/** Evidence layers used on the home and research pages. */
export const EVIDENCE_LAYERS = [
  {
    id: '01',
    title: 'Material identity',
    body: 'Composition and surface chemistry, evidenced by FT-IR and elemental mapping.',
    figures: ['FIG. 03', 'FIG. 06'],
  },
  {
    id: '02',
    title: 'Structure',
    body: 'Surface and internal morphology at documented acquisition conditions.',
    figures: ['FIG. 04', 'FIG. 05'],
  },
  {
    id: '03',
    title: 'Quantification',
    body: 'Elemental concentration measured against a calibration series, with uncertainty.',
    figures: ['FIG. 01', 'FIG. 02'],
  },
  {
    id: '04',
    title: 'Function',
    body: 'Antibacterial response under a defined, controlled assay.',
    figures: [],
  },
] as const;
