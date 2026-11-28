/**
 * Global site configuration.
 * Change brand details, navigation, contact and dossier status here.
 */

export const SITE = {
  name: 'BHEMETRIA Research',
  shortName: 'BHEMETRIA',
  tagline: 'Research-driven sustainable water innovation',
  description:
    'BHEMETRIA Research is a scientific dossier on a material-led approach to sustainable water treatment, prepared for the I2ASPO competition.',
  /** TODO: replace with the production custom subdomain before building. */
  url: 'https://research.bhemetria.example',
  locale: 'en',
  edition: '2026',
  programme: 'I2ASPO',
  /** TODO: replace with the team's real contact address. */
  email: 'research@bhemetria.example',
  /** TODO: replace with the school / institution once confirmed. */
  institution: 'School / institution to be confirmed',
  location: 'To be confirmed',
  status: {
    label: 'Dossier in preparation',
    detail: 'Research figures pending verification',
    tone: 'pending' as const,
  },
  social: {
    instagram: '',
    linkedin: '',
  },
} as const;

export type NavItem = { label: string; href: string; index: string };

export const NAV: NavItem[] = [
  { label: 'Home', href: '/', index: '01' },
  { label: 'Product', href: '/product/', index: '02' },
  { label: 'Technology', href: '/technology/', index: '03' },
  { label: 'Methodology', href: '/methodology/', index: '04' },
  { label: 'Research', href: '/research/', index: '05' },
  { label: 'Sustainability', href: '/sustainability/', index: '06' },
  { label: 'About', href: '/about/', index: '07' },
  { label: 'Resources', href: '/resources/', index: '08' },
];

/** Primary calls to action reused in several places. */
export const CTAS = {
  research: { label: 'Read the research', href: '/research/' },
  method: { label: 'See the methodology', href: '/methodology/' },
  contact: { label: 'Contact the team', href: '/about/#contact' },
};

/** Human-readable page titles used in metadata. */
export const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Material-led water research',
    description:
      'BHEMETRIA Research — a scientific dossier on sustainable water treatment, with every figure explicitly tracked as pending or verified.',
  },
  '/product/': {
    title: 'Product concept',
    description:
      'A material-first water treatment concept in development. Design targets, intended use and boundaries, stated without unverified performance claims.',
  },
  '/technology/': {
    title: 'Technology',
    description:
      'The proposed material architecture, mechanism hypotheses and characterisation pathway behind BHEMETRIA Research.',
  },
  '/methodology/': {
    title: 'Methodology',
    description:
      'Instruments, analytical workflow and data-integrity rules used to build the BHEMETRIA evidence register.',
  },
  '/research/': {
    title: 'Research & evidence',
    description:
      'The BHEMETRIA evidence register: AAS, FT-IR, SEM, SEM–EDS and antibacterial work. Figures are placeholders pending verification.',
  },
  '/sustainability/': {
    title: 'Sustainability',
    description:
      'Sustainability as a design constraint: circularity questions, SDG alignment under assessment and a claim register with no unsubstantiated green claims.',
  },
  '/about/': {
    title: 'About the team',
    description:
      'Who is behind BHEMETRIA Research, how the dossier is governed, and how to contact the team.',
  },
  '/resources/': {
    title: 'Resources',
    description:
      'Dossier downloads, the figure register, glossary and citation policy. Files are published only once verified.',
  },
};
