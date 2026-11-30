/**
 * Global site configuration.
 * Change brand details, navigation, contact and dossier status here.
 */

export const SITE = {
  name: 'BHEMETRIA Research',
  shortName: 'BHEMETRIA',
  tagline: 'Research-driven sustainable water innovation',
  description:
    'BHEMETRIA Research is a scientific landing page on a modified banana pseudostem (BPs) adsorbent for heavy metal (Pb, Fe) removal and antibacterial (E. coli) evaluation.',
  /** TODO: replace with the production custom subdomain before building. */
  url: 'https://research.bhemetria.example',
  locale: 'en',
  edition: '2026',
  programme: 'I2ASPO',
  /** TODO: replace with the team's real contact address. */
  email: 'research@bhemetria.example',
  /** TODO: replace with the school / institution once confirmed. */
  institution: 'MTs Kafila International Islamic School Jakarta',
  location: 'Jakarta, Indonesia',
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

/**
 * Single-page navigation. Every entry scrolls to an in-page section.
 * The dossier keeps one primary route: `/`.
 */
export const NAV: NavItem[] = [
  { label: 'Home', href: '#home', index: '01' },
  { label: 'About', href: '#about', index: '02' },
  { label: 'Innovation', href: '#innovation', index: '03' },
  { label: 'Process', href: '#process', index: '04' },
  { label: 'Research', href: '#research', index: '05' },
  { label: 'Team', href: '#team', index: '06' },
];

/** Primary calls to action reused in several places. */
export const CTAS = {
  research: { label: 'Explore Our Research', href: '#research' },
  innovation: { label: 'Discover the Innovation', href: '#innovation' },
  team: { label: 'Meet the Team', href: '#team' },
} as const;

/** Human-readable metadata for the single route. */
export const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'BHEMETRIA Research',
    description:
      'BHEMETRIA explores a modified banana pseudostem as a sustainable material for heavy metal adsorption and antibacterial water treatment. Single-page scientific landing for the I2ASPO programme.',
  },
};
