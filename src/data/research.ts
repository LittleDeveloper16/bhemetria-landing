/**
 * RESEARCH DATASETS — single source of truth.
 *
 * IMPORTANT
 * ---------
 * Every figure below is a generated PNG placeholder. It contains no plotted
 * data, no micrograph and no measurement. Replace the file at `src` with the
 * verified instrument export (same filename) and, only then, set
 * `status: 'verified'`, update `caption` / `note` and add the corresponding
 * text to `results.ts`.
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
  /** Result caption. Placeholder copy until the verified export is in place. */
  caption: string;
  note: string;
  status: FigureStatus;
  width: number;
  height: number;
  /** Set only when the figure is verified; otherwise null. */
  verifiedOn: string | null;
}

const PENDING_CAPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Figure caption pending verification; no interpretation is offered until the instrument export has been reviewed.';

export const FIGURES: ResearchFigure[] = [
  {
    id: 'FIG. 01',
    slug: 'aas-calibration',
    src: '/figures/fig-01-aas-calibration.png',
    alt: 'Placeholder plate for the AAS calibration series. The plot area is empty and stamped pending verification; no calibration data is plotted.',
    title: 'AAS — Calibration series',
    method: 'AAS',
    methodLong: 'Atomic absorption spectrometry',
    question: 'How does instrument response relate to nominal concentration across the calibration range?',
    caption: PENDING_CAPTION,
    note: 'Calibrant levels, reagents, lamp current, wavelength and flame conditions belong in the method record.',
    status: 'pending',
    width: 1600,
    height: 1000,
    verifiedOn: null,
  },
  {
    id: 'FIG. 02',
    slug: 'aas-samples',
    src: '/figures/fig-02-aas-samples.png',
    alt: 'Placeholder plate for AAS sample quantification. Bar slots are empty and stamped pending verification; no concentrations are shown.',
    title: 'AAS — Sample quantification',
    method: 'AAS',
    methodLong: 'Atomic absorption spectrometry',
    question: 'What concentrations are measured in the prepared sample set, and within what uncertainty?',
    caption: PENDING_CAPTION,
    note: 'Sample identifiers shown on the plate are structural placeholders, not a sample plan.',
    status: 'pending',
    width: 1600,
    height: 1000,
    verifiedOn: null,
  },
  {
    id: 'FIG. 03',
    slug: 'ftir-spectrum',
    src: '/figures/fig-03-ftir-spectrum.png',
    alt: 'Placeholder plate for the FT-IR spectrum. The transmittance plot is empty and stamped pending verification; no absorption bands are shown.',
    title: 'FT-IR — Functional group survey',
    method: 'FT-IR',
    methodLong: 'Fourier-transform infrared spectroscopy',
    question: 'Which functional groups are present at the material surface?',
    caption: PENDING_CAPTION,
    note: 'Band assignments are withheld until each peak is checked against primary literature and the blank spectrum.',
    status: 'pending',
    width: 1600,
    height: 1000,
    verifiedOn: null,
  },
  {
    id: 'FIG. 04',
    slug: 'sem-surface',
    src: '/figures/fig-04-sem-surface.png',
    alt: 'Placeholder plate for a surface SEM micrograph. The image field is empty with a crosshair and stamped pending verification.',
    title: 'SEM — Surface morphology',
    method: 'SEM',
    methodLong: 'Scanning electron microscopy',
    question: 'What is the surface morphology at the documented magnification?',
    caption: PENDING_CAPTION,
    note: 'Magnification, accelerating voltage, working distance, detector, coating and any processing must accompany the image.',
    status: 'pending',
    width: 1400,
    height: 1100,
    verifiedOn: null,
  },
  {
    id: 'FIG. 05',
    slug: 'sem-cross-section',
    src: '/figures/fig-05-sem-cross-section.png',
    alt: 'Placeholder plate for a cross-section SEM micrograph. The image field is empty with a crosshair and stamped pending verification.',
    title: 'SEM — Cross-section',
    method: 'SEM',
    methodLong: 'Scanning electron microscopy',
    question: 'How is the internal pore structure organised through the material?',
    caption: PENDING_CAPTION,
    note: 'Sample preparation (fracture, embedding, polishing) must be disclosed alongside the final micrograph.',
    status: 'pending',
    width: 1400,
    height: 1100,
    verifiedOn: null,
  },
  {
    id: 'FIG. 06',
    slug: 'sem-eds-map',
    src: '/figures/fig-06-sem-eds-map.png',
    alt: 'Placeholder plate for a set of three SEM-EDS elemental maps. Each map field is empty and stamped pending verification.',
    title: 'SEM–EDS — Elemental map set',
    method: 'SEM–EDS',
    methodLong: 'Energy-dispersive X-ray spectroscopy',
    question: 'Which elements are detected, and how are they distributed across the mapped field?',
    caption: PENDING_CAPTION,
    note: 'Element channels, accelerating voltage, pixel size and quantification method must accompany the verified export.',
    status: 'pending',
    width: 1600,
    height: 1100,
    verifiedOn: null,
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
