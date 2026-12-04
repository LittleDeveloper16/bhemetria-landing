/**
 * EDITABLE STRUCTURED CONTENT.
 * Product targets, claim registers, team roles, glossary, FAQ and downloads.
 * All performance figures are deliberately absent: the arrays below record
 * intent and evidence status only.
 */

export interface TargetRow {
  parameter: string;
  intent: string;
  evidence: string;
  status: string;
}

/** Product concept targets — qualitative until bench data exists. */
export const PRODUCT_TARGETS: TargetRow[] = [
  {
    parameter: 'Adsorption capacity',
    intent: 'Report capacity per gram of material under a defined aqueous condition.',
    evidence: 'Batch isotherm, replicated, with uncertainty.',
    status: 'Not measured',
  },
  {
    parameter: 'Selectivity',
    intent: 'Describe competition between target species in a defined matrix.',
    evidence: 'Multi-component batch tests; matrix documented.',
    status: 'Not measured',
  },
  {
    parameter: 'Regeneration',
    intent: 'Quantify retained performance across repeated cycles.',
    evidence: 'Cyclic loading/regeneration with mass balance.',
    status: 'Not measured',
  },
  {
    parameter: 'Hydraulic behaviour',
    intent: 'Characterise flow and pressure drop in a packed bed.',
    evidence: 'Column test with flow rate and bed depth recorded.',
    status: 'Not measured',
  },
  {
    parameter: 'Material integrity',
    intent: 'Track mass loss, leaching and structural change in use.',
    evidence: 'Post-use characterisation and leachate analysis.',
    status: 'Not measured',
  },
  {
    parameter: 'Biological safety',
    intent: 'Establish whether the material is safe for its intended contact scenario.',
    evidence: 'Assays defined with a qualified laboratory; not assumed.',
    status: 'Not assessed',
  },
];

export const PRODUCT_BOUNDARIES = {
  is: [
    'A bench-stage material concept for water treatment research.',
    'A characterisation programme with a public, versioned evidence register.',
    'A design exploration of circular, low-input treatment.',
  ],
  isNot: [
    'A certified water treatment device or a commercial product.',
    'A source of drinking water, or a drinking-water safety claim.',
    'A substitute for site-specific water quality testing.',
  ],
  stage: [
    'No figure in this dossier is verified yet.',
    'No performance, capacity or safety specification is published.',
    'All targets are design intents, not measured results.',
  ],
};

/** Process train shown as a concept schematic on the Product page. */
export const PROCESS_TRAIN = [
  { id: '01', name: 'Feed', note: 'Water to be characterised before any contact with the material.' },
  { id: '02', name: 'Pre-treatment', note: 'Concept stage; unit operations depend on feed quality.' },
  { id: '03', name: 'Material contact', note: 'Fixed bed or batch, to be selected from bench results.' },
  { id: '04', name: 'Polishing', note: 'Proposed barrier, not a validated step.' },
  { id: '05', name: 'Effluent monitoring', note: 'Mandatory measurement before any use or discharge.' },
];

/** Mechanism steps — explicitly hypotheses. */
export const MECHANISM_STEPS = [
  {
    id: '01',
    title: 'Bulk transport',
    body: 'Target species move from the bulk solution toward the material surface.',
  },
  {
    id: '02',
    title: 'Film diffusion',
    body: 'Species cross the boundary layer surrounding the particle.',
  },
  {
    id: '03',
    title: 'Pore diffusion',
    body: 'Species migrate through the pore network toward available sites.',
  },
  {
    id: '04',
    title: 'Surface interaction',
    body: 'Retention at a functional site — electrostatic, complexation or hydrophobic interaction.',
  },
];

export const MECHANISM_DISCLAIMER =
  'These steps describe a general adsorption pathway used to frame the experimental design. No mechanism is asserted for this material until it is supported by the verified FT-IR, SEM–EDS and kinetic data.';

/** Design matrix on the Technology page. */
export const DESIGN_QUESTIONS = [
  {
    id: '01',
    title: 'Feedstock',
    body: 'Which abundant, low-impact precursor can be sourced reproducibly and documented by batch?',
    status: 'To be specified',
  },
  {
    id: '02',
    title: 'Surface chemistry',
    body: 'Which functional groups are actually present, and how do they change with processing?',
    status: 'Analysis pending',
  },
  {
    id: '03',
    title: 'Pore architecture',
    body: 'What pore-size distribution is achieved, and how does it relate to transport?',
    status: 'Analysis pending',
  },
  {
    id: '04',
    title: 'Form factor',
    body: 'Powder, granule or immobilised media — chosen from hydraulic and handling evidence.',
    status: 'Concept only',
  },
];

export const METHOD_WORKFLOW = [
  { id: '01', name: 'Design', note: 'Define the question, variables and acceptance criteria before sampling.' },
  { id: '02', name: 'Synthesise', note: 'Produce material in documented batches with mass balance.' },
  { id: '03', name: 'Characterise', note: 'FT-IR, SEM, SEM–EDS on registered specimens.' },
  { id: '04', name: 'Quantify', note: 'AAS against a calibration series, with blanks and replicates.' },
  { id: '05', name: 'Validate', note: 'Antibacterial assay and independent review of the dataset.' },
  { id: '06', name: 'Report', note: 'Publish figure, metadata and uncertainty together.' },
];

/** Sustainability claim register — nothing is claimed as achieved. */
export const SUSTAINABILITY_CLAIMS: TargetRow[] = [
  {
    parameter: 'Reduced material footprint',
    intent: 'Compare feedstock demand against a defined incumbent on a functional unit.',
    evidence: 'Cradle-to-gate LCA, third-party reviewed.',
    status: 'Not yet assessed',
  },
  {
    parameter: 'Regenerable media',
    intent: 'Demonstrate retained performance over a stated number of cycles.',
    evidence: 'Cyclic column or batch study with mass balance.',
    status: 'Not yet measured',
  },
  {
    parameter: 'Low-energy operation',
    intent: 'Report energy demand per volume treated in a defined pilot.',
    evidence: 'Metered pilot data, not modelled estimates.',
    status: 'Not yet measured',
  },
  {
    parameter: 'Waste valorisation',
    intent: 'Document the origin and pre-treatment of any residual feedstock.',
    evidence: 'Supply-chain record and composition analysis.',
    status: 'To be documented',
  },
  {
    parameter: 'End-of-life pathway',
    intent: 'Establish a real disposal or recovery route before scale-up.',
    evidence: 'Partner confirmation and leachate testing.',
    status: 'Open question',
  },
];

export const SDG_ALIGNMENT = [
  {
    code: 'SDG 6',
    title: 'Clean water and sanitation',
    body: 'The research question sits within water quality. Alignment is aspirational until treatment performance is demonstrated.',
    status: 'Under assessment',
  },
  {
    code: 'SDG 12',
    title: 'Responsible consumption and production',
    body: 'Material sourcing and end-of-life are treated as design constraints, not afterthoughts.',
    status: 'Under assessment',
  },
  {
    code: 'SDG 13',
    title: 'Climate action',
    body: 'Energy and emissions are to be measured across the process, not estimated from marketing assumptions.',
    status: 'Under assessment',
  },
];

export const TEAM_ROLES = [
  { role: 'Principal investigator', focus: 'Research design, review and sign-off', status: 'Profile pending' },
  { role: 'Materials & synthesis', focus: 'Feedstock, processing and batch records', status: 'Profile pending' },
  { role: 'Instrumentation & analysis', focus: 'AAS, FT-IR, SEM and SEM–EDS data', status: 'Profile pending' },
  { role: 'Microbiology & assay', focus: 'Antibacterial protocol and controls', status: 'Profile pending' },
  { role: 'Sustainability & outreach', focus: 'Claims register, LCA scoping and communication', status: 'Profile pending' },
  { role: 'Design & communication', focus: 'Dossier, figures and this website', status: 'Profile pending' },
];

export const DOSSIER_SEQUENCE = [
  { id: '01', title: 'Question & protocol', note: 'Acceptance criteria written before samples are prepared.' },
  { id: '02', title: 'Sample preparation', note: 'Batches registered with unique identifiers.' },
  { id: '03', title: 'Instruments', note: 'Raw exports archived; metadata captured at acquisition.' },
  { id: '04', title: 'Analysis', note: 'Replicates, blanks and uncertainty reported together.' },
  { id: '05', title: 'Review', note: 'A second team member checks every figure against raw data.' },
  { id: '06', title: 'Publication', note: 'Figure, caption and method note go live as one unit.' },
];

export const INTEGRITY_RULES = [
  {
    title: 'Placeholders are labelled',
    body: 'Any image without verified data is stamped, captioned and listed as pending in the evidence register.',
  },
  {
    title: 'No borrowed certainty',
    body: 'General scientific definitions are separated from claims about this material. A technique existing is not evidence that it produced a result.',
  },
  {
    title: 'Figures stay intact',
    body: 'Micrographs are not cropped, retouched or contrast-adjusted without disclosure. Original exports are retained.',
  },
  {
    title: 'Uncertainty travels with the number',
    body: 'A value is only published with its method, replicate count and uncertainty.',
  },
  {
    title: 'References are verified before use',
    body: 'No citation is added to this site until the source has been read and its claim checked.',
  },
  {
    title: 'No drinking-water claim',
    body: 'The project will not describe its output as safe to drink without independent, context-specific evidence.',
  },
];

export const GLOSSARY = [
  {
    term: 'Adsorption',
    definition:
      'Accumulation of dissolved species at the surface of a solid. Distinct from absorption, where species enter the bulk of a material.',
  },
  {
    term: 'AAS',
    definition:
      'Atomic absorption spectrometry. Quantifies an element by measuring light absorbed by its atoms in a flame or graphite furnace, typically against a calibration series.',
  },
  {
    term: 'FT-IR',
    definition:
      'Fourier-transform infrared spectroscopy. Probes molecular bond vibrations; absorption bands can indicate functional groups present in a sample.',
  },
  {
    term: 'SEM',
    definition:
      'Scanning electron microscopy. Images a surface by rastering an electron beam and detecting emitted electrons; provides morphology, not chemical identity.',
  },
  {
    term: 'SEM–EDS',
    definition:
      'Energy-dispersive X-ray spectroscopy performed in an SEM. Detects characteristic X-rays to identify elements and map their distribution.',
  },
  {
    term: 'Calibration curve',
    definition:
      'A relationship between instrument response and known concentration, used to convert measurements of unknown samples into concentrations.',
  },
  {
    term: 'Limit of detection',
    definition:
      'The lowest concentration that can be reliably distinguished from a blank under stated conditions. It is method-specific and must be reported.',
  },
  {
    term: 'Regeneration',
    definition:
      'Restoring the uptake capacity of a spent material. Performance claims require repeated cycles with documented recovery conditions.',
  },
];

export const FAQS = [
  {
    q: 'Are any results on this site final?',
    a: 'No. Every figure and result is currently a labelled placeholder. The evidence register shows the status of each item, and the site is updated only when a dataset has passed internal review.',
  },
  {
    q: 'Can this material make water safe to drink?',
    a: 'No such claim is made. Drinking-water safety depends on source water, treatment train, verification and regulation. The project will not assert it without independent, context-specific evidence.',
  },
  {
    q: 'Why publish an incomplete dossier?',
    a: 'Because the alternative — presenting illustrative data as measured — would be dishonest. The structure, method and integrity rules are ready; the figures are added as they are verified.',
  },
  {
    q: 'How can I cite the work?',
    a: 'Citations will be provided once the dossier is finalised. Until then, please contact the team rather than quoting placeholder text.',
  },
];

export interface DownloadItem {
  title: string;
  format: string;
  description: string;
  href: string | null;
  status: 'pending' | 'available';
}

export const DOWNLOADS: DownloadItem[] = [
  {
    title: 'Research dossier',
    format: 'PDF · in preparation',
    description: 'Full method notes, figure register and discussion, released after internal review.',
    href: null,
    status: 'pending',
  },
  {
    title: 'Figure pack',
    format: 'PNG · 6 plates',
    description: 'The six current plates. All are stamped placeholders until verified exports replace them.',
    href: '#figures',
    status: 'pending',
  },
  {
    title: 'Method summary',
    format: 'PDF · in preparation',
    description: 'Instrument conditions, sample preparation and acceptance criteria.',
    href: null,
    status: 'pending',
  },
  {
    title: 'Data package',
    format: 'CSV / ZIP · in preparation',
    description: 'Raw exports and processed tables, published with a version and checksum.',
    href: null,
    status: 'pending',
  },
];

/* --------------------------------------------------------------------------
   Landing page content — section data transcribed from the submitted paper.
   -------------------------------------------------------------------------- */

export interface ProblemStat {
  id: string;
  label: string;
  value: string;
  unit: string;
  source: string;
  note: string;
}

/** Environmental-problem figures reported in the submitted paper (Ch. 2). */
export const PROBLEM_STATS: ProblemStat[] = [
  {
    id: 'who',
    label: 'WHO provisional guideline for lead',
    value: '0.01',
    unit: 'mg/L',
    source: 'World Health Organization, Drinking-water Quality (2022)',
    note: 'No established safe level exists for lead in children.',
  },
  {
    id: 'indonesia',
    label: 'Indonesian drinking-water maximum for lead',
    value: '0.01',
    unit: 'mg/L',
    source: 'Kementerian Kesehatan, Peraturan Menteri Kesehatan (2023)',
    note: 'Iron maximum is 0.2 mg/L in the same regulation.',
  },
  {
    id: 'east-java',
    label: 'Mean river Pb and Fe concentrations, East Java (2023)',
    value: '0.155 / 0.857',
    unit: 'mg/L',
    source: 'Fadlillah et al., Heliyon (2023)',
    note: 'Both exceeded the applicable quality thresholds.',
  },
  {
    id: 'batanghari',
    label: 'Mean river Fe concentration, Batanghari (2025)',
    value: '1.030',
    unit: 'mg/L',
    source: 'Puari et al., Journal of Ecological Engineering (2025)',
    note: 'Above the established safety threshold; Pb not detected in the water phase.',
  },
  {
    id: 'dug-wells',
    label: 'Dug wells failing the iron standard (2025 survey)',
    value: '29.41',
    unit: '%',
    source: 'Setyowati et al., International Journal of Environmental Impacts (2025)',
    note: 'Of 34 surveyed wells, nearly a third failed the iron quality standard.',
  },
];

export interface InnovationStep {
  id: string;
  title: string;
  body: string;
}

/** Two-step modification pathway, submitted paper (Ch. 3.4–3.6). */
export const INNOVATION_STEPS: InnovationStep[] = [
  {
    id: '01',
    title: 'Banana pseudostem preparation',
    body: 'Fresh pseudostems were chopped, washed, blended into a slurry, filtered and dried at 100 °C before processing.',
  },
  {
    id: '02',
    title: 'Alkali treatment (processing)',
    body: 'The dried fibers were immersed in 10% sodium hydroxide (50 g in 500 mL) for 24 hours, then neutralised, washed and dried.',
  },
  {
    id: '03',
    title: 'Urea modification',
    body: 'Alkali-treated fibers were immersed in a 1 M urea solution (30 g urea in 500 mL) for 24 hours, then heated at 120 °C to yield cellulose carbamate.',
  },
  {
    id: '04',
    title: 'Copper(II) loading',
    body: 'The urea-modified fibers were loaded with copper(II) sulphate (CuSO₄·5H₂O) for 24 hours and air-dried.',
  },
  {
    id: '05',
    title: 'Characterization',
    body: 'FT-IR, SEM and SEM–EDS characterised the modified material; AAS quantified Pb²⁺ and Fe³⁺ removal.',
  },
  {
    id: '06',
    title: 'Adsorption and antibacterial evaluation',
    body: 'Batch adsorption kinetics were run at 30/45/60 minutes; antibacterial activity was measured by well diffusion against E. coli (ATCC 25922).',
  },
];

export interface ProcessStage extends InnovationStep {
  order: string;
  duration?: string;
}

/** Horizontal-on-desktop / vertical-on-mobile process timeline (Ch. 3.4–3.8). */
export const PROCESS_STAGES: ProcessStage[] = [
  {
    order: '01',
    title: 'Banana pseudostem preparation',
    body: 'Chopped, washed, blended, filtered and dried at 100 °C.',
    id: 'prep',
  },
  {
    order: '02',
    title: 'Alkali treatment',
    body: 'Immersed in 10% NaOH for 24 h, neutralised, washed and dried.',
    id: 'alkali',
  },
  {
    order: '03',
    title: 'Urea modification',
    body: '1 M urea immersion for 24 h, then heated at 120 °C to cellulose carbamate.',
    id: 'urea',
  },
  {
    order: '04',
    title: 'Copper(II) loading',
    body: 'CuSO₄·5H₂O solution immersion for 24 h, then air-dried.',
    id: 'copper',
  },
  {
    order: '05',
    title: 'Material characterization',
    body: 'FT-IR, SEM and SEM–EDS characterised the modified material.',
    id: 'characterization',
  },
  {
    order: '06',
    title: 'Adsorption and antibacterial evaluation',
    body: 'AAS batch adsorption at 30/45/60 min; well-diffusion assay against E. coli (ATCC 25922).',
    id: 'evaluation',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  affiliation: string;
  status?: string;
  /** Instagram profile URL — omit when the member has no account (see TEAM_INSTAGRAM.txt). */
  instagram?: string;
}

/** Research team compiled in the submitted paper (Ch. front matter). */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Arifudin Zulzadani, S.Pd.',
    role: 'Supervisor',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/arizul_zadani/',
  },
  {
    name: 'Octaviano Hartanto, S.Pd., M.Si.',
    role: 'Supervisor',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/octaviano_hartanto/',
  },
  {
    name: 'Hafizh Nur Muttaqy',
    role: 'Research Leader',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/fishnoor13.png/',
  },
  {
    name: 'Fayyadzh Ziqri Nur Rohim',
    role: 'Creative Crew',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/fayyadh.nra/',
  },
  {
    name: 'Muhammad Ilham',
    role: 'Data Processor',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/hamzz_____27',
  },
  {
    name: 'Muhammad Nabil Al Hamdi',
    role: 'Creative Crew',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/nabil.alhamdi/',
  },
  {
    name: 'Muhammad Zafran Alwy',
    role: 'Vice Leader',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    instagram: 'https://www.instagram.com/zaa_afff/',
  },
  {
    name: 'Shaquelle Ayyaaah Arrasy',
    role: 'Experimenter',
    affiliation: 'MTs Kafila International Islamic School Jakarta',
    /* no Instagram account — see TEAM_INSTAGRAM.txt ("-") */
  },
];

export interface ConceptTarget {
  parameter: string;
  intent: string;
  status: string;
}

/** Concept-stage design intents — deliberately absent performance data. */
export const CONCEPT_TARGETS: ConceptTarget[] = [
  { parameter: 'Adsorption capacity', intent: 'Capacity per gram under a defined aqueous condition.', status: 'Not measured' },
  { parameter: 'Selectivity', intent: 'Competition between target species in a defined matrix.', status: 'Not measured' },
  { parameter: 'Regeneration', intent: 'Retained performance across repeated cycles.', status: 'Not measured' },
  { parameter: 'Biological safety', intent: 'Safety for the intended contact scenario.', status: 'Not assessed' },
];
