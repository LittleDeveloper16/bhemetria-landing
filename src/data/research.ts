/**
 * RESEARCH DATASETS — single source of truth.
 *
 * Content source: BHEMETRIA_I2ASPO.docx (I2ASPO 2026 full paper), including the
 * submitted result figures and tabulated measurements reproduced below.
 *
 * IMPORTANT
 * ---------
 * Every figure is either a generated PNG placeholder (AAS) or an instrument
 * export supplied by the research team (FT-IR, SEM, SEM-EDS). Captions and notes
 * below are transcribed from the submitted paper; band assignments, quantification
 * and interpretation require reviewer confirmation before any figure may move to
 * `status: 'verified'`.
 *
 * Never invent values in this file. A pending figure stays pending until the raw
 * file, method metadata and reviewer sign-off exist.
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
    alt: 'Atomic absorption spectrometry quantification placeholder for the modified banana pseudostem adsorbent.',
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
    alt: 'AAS sample quantification placeholder for the banana pseudostem adsorbents.',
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
    alt: 'FT-IR spectra placeholder for pure banana pseudostem, urea-modified and urea/copper-modified banana pseudostem.',
    title: 'FT-IR — Functional group survey',
    method: 'FT-IR',
    methodLong: 'Fourier-transform infrared spectroscopy',
    question: 'Which functional groups are present at the material surface?',
    caption:
      'FT-IR spectra of Pure BPs (BPsP), Banana Pseudostem/Urea (BPsU) and Banana Pseudostem/Urea/Cu (BPsUC) show O–H and N–H at 3200–3500 cm⁻¹, C–H at 2850–2950 cm⁻¹, N–H and C=O at 1600–1700 cm⁻¹, C–N/C–H/O–H at 1200–1450 cm⁻¹ and C–O–C and C–O at 1000–1150 cm⁻¹. FTIR could not clearly resolve Cu incorporation; SEM characterization clarified the surface.',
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
    alt: 'SEM surface micrograph placeholder of unmodified banana pseudostem fibres.',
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
    alt: 'SEM micrograph placeholder of the modified banana pseudostem after urea grafting and copper sulphate loading.',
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
    alt: 'SEM–EDS elemental composition and mapping placeholder for the modified banana pseudostem adsorbent.',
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
   Adsorption results — transcribed from the submitted BHEMETRIA paper
   (Chapter 4.4, Tables 1–2, Figures 9–10). Status stays `pending`: the values are
   transcribed from the submitted document and are pending internal review before
   any figure moves to `verified`.
   -------------------------------------------------------------------------- */

export interface AdsorptionPoint {
  /** Contact time, minutes. */
  timeMin: number;
  /** Residual concentration reported by the study. */
  residual: number;
  /** Residual concentration unit. */
  unit: string;
  /** Removal efficiency (%) reported by the study. */
  removal: number;
}

export interface AdsorptionSeries {
  id: 'Pb' | 'Fe';
  label: string;
  caption: string;
  points: AdsorptionPoint[];
  regressionR2: number;
  status: FigureStatus;
  discrepancy?: {
    field: string;
    submitted: string;
    transcribed: string;
  };
}

/** Reported adsorption series, keyed by target metal. */
export const ADSORPTION_SERIES: { Pb: AdsorptionSeries; Fe: AdsorptionSeries } = {
  Pb: {
    id: 'Pb',
    label: 'Lead (Pb²⁺)',
    caption: 'Residual lead concentration and removal efficiency over contact time, reported by the study.',
    points: [
      { timeMin: 30, residual: 0.7779, unit: 'ppm', removal: 84.44 },
      { timeMin: 45, residual: 0.5923, unit: 'ppm', removal: 88.15 },
      { timeMin: 60, residual: 0.4556, unit: 'ppm', removal: 90.89 },
    ],
    regressionR2: 0.9924,
    status: 'pending',
    discrepancy: {
      field: 'Residual Pb at 60 min',
      submitted: '0.4590 ppm (paper prose)',
      transcribed: '0.4556 ppm (submitted Table 1)',
    },
  },
  Fe: {
    id: 'Fe',
    label: 'Iron (Fe³⁺)',
    caption: 'Residual iron concentration and removal efficiency over contact time, reported by the study.',
    points: [
      { timeMin: 30, residual: 0.6525, unit: 'ppm', removal: 86.95 },
      { timeMin: 45, residual: 0.3928, unit: 'ppm', removal: 92.14 },
      { timeMin: 60, residual: 0.1805, unit: 'ppm', removal: 96.39 },
    ],
    regressionR2: 0.9966,
    status: 'pending',
  },
};

export const ADSORPTION_CONDITIONS = {
  initialConcentration: { value: 5, unit: 'ppm', label: 'Initial concentration' },
  adsorbentMass: { value: 0.1, unit: 'g', label: 'Adsorbent mass' },
  contactTimesMin: [30, 45, 60],
  method: 'Atomic absorption spectrometry (AAS; novAA 350 Flame)',
} as const;

/* --------------------------------------------------------------------------
   Charts
   Chart.js renders these. `series` holds the plotted points; the frame only
   renders real data. Charts without verified points render the honest empty
   frame with a "no verified dataset" watermark.
   -------------------------------------------------------------------------- */

export interface ChartPoint {
  x: number;
  y: number;
}

export interface ChartSeries {
  id: string;
  label: string;
  data: ChartPoint[];
  status: FigureStatus;
}

export interface ChartSpec {
  id: string;
  method: string;
  title: string;
  /** What the chart measures, used for axis hints and notes. */
  kind: 'calibration' | 'efficiency' | 'residual';
  xLabel: string;
  yLabel: string;
  xReverse?: boolean;
  min?: number;
  max?: number;
  note: string;
  series: ChartSeries[];
  status: FigureStatus;
}

/** Empty-frame charts for the technique register (calibration, spectra, EDS). */
export const CHARTS: ChartSpec[] = [
  {
    id: 'aas-response',
    method: 'AAS',
    title: 'AAS — concentration response',
    kind: 'calibration',
    xLabel: 'Concentration (mg L⁻¹)',
    yLabel: 'Absorbance (a.u.)',
    xReverse: false,
    note: 'Calibration points are added only after the run is accepted by the method reviewer.',
    series: [],
    status: 'pending',
  },
  {
    id: 'ftir-spectrum',
    method: 'FT-IR',
    title: 'FT-IR — transmittance survey',
    kind: 'calibration',
    xLabel: 'Wavenumber (cm⁻¹)',
    yLabel: 'Transmittance (%)',
    xReverse: true,
    note: 'The spectrum is plotted from the processed instrument file, with baseline correction documented.',
    series: [],
    status: 'pending',
  },
  {
    id: 'eds-elements',
    method: 'SEM–EDS',
    title: 'SEM–EDS — elemental composition',
    kind: 'calibration',
    xLabel: 'Energy (keV)',
    yLabel: 'Counts',
    xReverse: false,
    note: 'Spectra are plotted per acquisition point; quantification method is reported with the figure.',
    series: [],
    status: 'pending',
  },
];

/** Result-driven charts: removal efficiency and residual concentration. */
export const ADSORPTION_CHARTS: ChartSpec[] = [
  {
    id: 'pb-efficiency',
    method: 'AAS',
    title: 'Lead removal efficiency',
    kind: 'efficiency',
    xLabel: 'Contact time (min)',
    yLabel: 'Removal efficiency (%)',
    min: 0,
    max: 100,
    note: 'Reported by the study from submitted AAS results (Table 1). Verification pending.',
    series: [
      {
        id: 'Pb',
        label: 'Pb²⁺',
        data: [
          { x: 30, y: 84.44 },
          { x: 45, y: 88.15 },
          { x: 60, y: 90.89 },
        ],
        status: 'pending',
      },
    ],
    status: 'pending',
  },
  {
    id: 'fe-efficiency',
    method: 'AAS',
    title: 'Iron removal efficiency',
    kind: 'efficiency',
    xLabel: 'Contact time (min)',
    yLabel: 'Removal efficiency (%)',
    min: 0,
    max: 100,
    note: 'Reported by the study from submitted AAS results (Table 2). Verification pending.',
    series: [
      {
        id: 'Fe',
        label: 'Fe³⁺',
        data: [
          { x: 30, y: 86.95 },
          { x: 45, y: 92.14 },
          { x: 60, y: 96.39 },
        ],
        status: 'pending',
      },
    ],
    status: 'pending',
  },
  {
    id: 'residual-concentration',
    method: 'AAS',
    title: 'Residual metal concentration',
    kind: 'residual',
    xLabel: 'Contact time (min)',
    yLabel: 'Residual concentration (ppm)',
    min: 0,
    max: 1,
    note: 'Residual concentrations reported by the study; the paper prose and submitted tables disagree at one point and the discrepancy is flagged.',
    series: [
      {
        id: 'Pb',
        label: 'Pb²⁺ residual',
        data: [
          { x: 30, y: 0.7779 },
          { x: 45, y: 0.5923 },
          { x: 60, y: 0.4556 },
        ],
        status: 'pending',
      },
      {
        id: 'Fe',
        label: 'Fe³⁺ residual',
        data: [
          { x: 30, y: 0.6525 },
          { x: 45, y: 0.3928 },
          { x: 60, y: 0.1805 },
        ],
        status: 'pending',
      },
    ],
    status: 'pending',
  },
];

/* --------------------------------------------------------------------------
   Methods — used on the landing page and cross-referenced in the register.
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

/** Evidence layers used on the landing page. */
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

/** Antibacterial evaluation reported by the study. */
export const ANTIBACTERIAL_RESULTS = {
  method: 'Well-diffusion assay against Escherichia coli (ATCC 25922)',
  incubationH: 24,
  values: [
    { sample: 'Modified BPs', short: 'BPs (modified)', diz: 22.7, unit: 'mm' },
    { sample: 'Copper-Loaded BPs', short: 'BPs + Cu', diz: 21.7, unit: 'mm' },
    { sample: 'Iodine (comparator)', short: 'Iodine', diz: 13.4, unit: 'mm' },
    { sample: 'Unmodified BPs', short: 'BPs (raw)', diz: 0, unit: 'mm' },
  ],
  status: 'pending' as FigureStatus,
  note: 'Inhibition zones (mm) measured after 24 h incubation; unmodified BPs showed no inhibition.',
} as const;
