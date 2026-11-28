/**
 * TEXTUAL RESULTS — placeholder copy.
 *
 * Every paragraph here is dummy Lorem ipsum. It contains NO findings, NO
 * interpretation and NO numbers. When a figure becomes verified, replace the
 * relevant record with the reviewed text, set `placeholder: false`, and cite
 * the underlying data package.
 *
 * Never paste unverified claims into this file.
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
    placeholder: true,
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    ],
    interpretation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    limitations:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder for detection limits, matrix effects and uncertainty discussion.',
  },
  {
    id: 'ftir',
    title: 'FT-IR spectroscopy',
    eyebrow: 'Surface chemistry',
    figureRefs: ['FIG. 03'],
    status: 'pending',
    placeholder: true,
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    ],
    interpretation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder for the band-assignment table and its literature basis.',
    limitations:
      'Lorem ipsum dolor sit amet. Placeholder for baseline handling, sample preparation and assignment confidence.',
  },
  {
    id: 'sem',
    title: 'Scanning electron microscopy',
    eyebrow: 'Morphology',
    figureRefs: ['FIG. 04', 'FIG. 05'],
    status: 'pending',
    placeholder: true,
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    ],
    interpretation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder for the morphological description, written only from the verified micrograph.',
    limitations:
      'Lorem ipsum dolor sit amet. Placeholder for sampling bias, magnification coverage and preparation artefacts.',
  },
  {
    id: 'eds',
    title: 'SEM–EDS elemental mapping',
    eyebrow: 'Elemental composition',
    figureRefs: ['FIG. 06'],
    status: 'pending',
    placeholder: true,
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.',
    ],
    interpretation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder for element-channel interpretation and spatial distribution.',
    limitations:
      'Lorem ipsum dolor sit amet. Placeholder for peak overlap, quantification standards and map resolution.',
  },
  {
    id: 'antibacterial',
    title: 'Antibacterial activity',
    eyebrow: 'Function',
    figureRefs: [],
    status: 'pending',
    placeholder: true,
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.',
    ],
    interpretation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder for the assay endpoint and control comparison.',
    limitations:
      'Protocol, strains, controls and replicates are still to be confirmed. No antibacterial figure has been supplied for this dossier, and no efficacy claim is made.',
  },
];
