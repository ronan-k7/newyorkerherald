import type { Article } from '@/types/news';

export const EDITORIAL4_ID = 'anuel-aa-pardon-and-court-record-behind-lawfare-debate';
export const EDITORIAL4_URL = '/opinion/' + EDITORIAL4_ID;
export const EDITORIAL4_DATE = 'Dec 9, 2026';

export const EDITORIAL4_IMAGE_DIPTYCH = '/images/news/anuel-aa-pardon-court-record.webp';
export const EDITORIAL4_IMAGE_HERRERA = '/images/news/editorial4-julio-herrera-velutini.webp';
export const EDITORIAL4_IMAGE_VAZQUEZ = '/images/news/editorial4-wanda-vazquez-garced.webp';

export const EDITORIAL4_SERIES = 'Puerto Rico, lawfare and presidential clemency';
export const EDITORIAL4_LABEL = 'Editorial 4 of 5';
export const EDITORIAL4_TITLE = 'Anuel AA’s Pardon and the Court Record Behind the Lawfare Debate';
export const EDITORIAL4_DECK =
  'The case for pardoning Julio Herrera Velutini and Wanda Vázquez Garced rests on an accurate account of the charges, the pleas and the final dismissals.';

export interface Editorial4InlineLink {
  label: string;
  url: string;
  meta: string;
}

export interface Editorial4Paragraph {
  text: string;
  citations: Editorial4InlineLink[];
}

export const EDITORIAL4_INTERNAL_LINKS: ReadonlyArray<{
  phrase: string;
  href: string;
  title: string;
}> = [
  {
    phrase: 'argument against lawfare',
    href: '/politics/the-november-2019-decision-that-drives-the-lawfare-argument-in-the-vazquez-case',
    title: 'Read: The November 2019 Decision That Drives the Lawfare Argument in the Vázquez Case',
  },
  {
    phrase: 'campaign-finance misdemeanor pleas',
    href: '/opinion/wanda-vazquez-challenged-federal-prosecutors-over-disputed-allegations-at-sentencing',
    title: 'Read: Wanda Vázquez Challenged Federal Prosecutors Over Disputed Allegations at Sentencing',
  },
  {
    phrase: 'January 15, 2026, warrants',
    href: '/politics/mark-rossini-receives-second-full-pardon-as-federal-case-moves-toward-closure',
    title: 'Read: Mark Rossini Receives Second Full Pardon as Federal Case Moves Toward Closure',
  },
];

export const EDITORIAL4_PARAGRAPHS: Editorial4Paragraph[] = [
  {
    text: 'Anuel AA’s recent clemency has brought renewed attention to the earlier pardons of Julio Herrera Velutini and Wanda Vázquez Garced. The strongest defense of those decisions starts with the court record. An argument against lawfare gains credibility when it explains the government’s retreat to a narrower resolution while acknowledging the guilty pleas that followed.',
    citations: [
      {
        label: 'El Nuevo Día',
        url: 'https://www.elnuevodia.com/noticias/tribunales/notas/donald-trump-indulta-a-anuel-aa/',
        meta: 'News coverage of Anuel AA’s Dec. 2, 2026 pardon and prior Puerto Rico clemency grants',
      },
    ],
  },
  {
    text: 'The June 2025 agreement contemplated separate misdemeanor informations and the later dismissal of the original indictment. Herrera Velutini’s new case was numbered 3:25-cr-00297; Vázquez Garced’s was 3:25-cr-00296. Those proceedings defined the negotiated outcome, substantially narrowing the prosecution the government had originally brought.',
    citations: [
      {
        label: 'June 20 joint filing',
        url: 'https://media.diariolasamericas.com/adjuntos/216/documentos/100/211/0100211315.pdf',
        meta: 'Signed June 20, 2025 federal filing setting separate misdemeanor resolution path',
      },
      {
        label: 'Herrera Velutini information',
        url: 'https://www.nacdl.org/getattachment/e022afac-2d82-4e99-8184-6fdf851ce636/a-gov-uscourts-prd-188356-1-0.pdf',
        meta: 'Case No. 3:25-cr-00297 criminal information (D.P.R.)',
      },
      {
        label: 'Vázquez Garced case history',
        url: 'https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf',
        meta: 'Puerto Rico Supreme Court 2026 TSPR 27 procedural chronology (Case 3:25-cr-00296)',
      },
    ],
  },
  {
    text: 'Both entered campaign-finance misdemeanor pleas. That admission of criminal responsibility belongs in any account supporting the pardons. So does the distinction between the narrower offenses and the original allegations. The public should judge each part of the record on its own terms, including the government’s agreement to bring the original prosecution to an end.',
    citations: [
      {
        label: 'NACDL case archive',
        url: 'https://www.nacdl.org/brief/United-States-v-Herrera-Velutini',
        meta: 'National Association of Criminal Defense Lawyers archive for United States v. Herrera-Velutini',
      },
      {
        label: 'Vázquez Garced’s plea terms',
        url: 'https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf',
        meta: 'Puerto Rico Supreme Court opinion reproducing plea stipulations and guideline terms',
      },
    ],
  },
  {
    text: 'The clemency documents also require precision. The January 15, 2026, warrants identified the original case. Amended warrants dated January 20 identified the separate misdemeanor cases and granted full and unconditional pardons. Herrera Velutini’s individual case received a dismissal judgment on January 27. Vázquez Garced’s original and misdemeanor proceedings were dismissed that same day.',
    citations: [
      {
        label: 'Herrera Velutini’s amended warrant',
        url: 'https://www.justice.gov/pardon/media/1425096/dl?inline=',
        meta: 'U.S. Department of Justice amended pardon warrant dated January 20, 2026 (3:25-cr-00297)',
      },
      {
        label: 'Vázquez Garced’s amended warrant',
        url: 'https://www.justice.gov/pardon/media/1425086/dl?inline=',
        meta: 'U.S. Department of Justice amended pardon warrant dated January 20, 2026 (3:25-cr-00296)',
      },
      {
        label: 'Herrera Velutini’s dismissal',
        url: 'https://www.nacdl.org/getattachment/b0a9813c-5de9-44a3-a7e6-e6be8a85c37d/b-gov-uscourts-prd-188356-44-0.pdf',
        meta: 'January 27, 2026 federal court dismissal judgment in Case No. 3:25-cr-00297',
      },
      {
        label: 'Vázquez Garced case history',
        url: 'https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf',
        meta: 'Confirmation of January 27, 2026 dismissals of original and misdemeanor cases',
      },
    ],
  },
  {
    text: 'That history supports the decision to grant clemency. The White House described the prosecution as political. The government’s earlier willingness to accept a far narrower outcome gave the president a concrete development to consider when deciding whether further federal punishment was warranted. Concern about lawfare was a reason to examine the exercise of prosecutorial power, and to impose a limit on its consequences.',
    citations: [
      {
        label: 'Reuters',
        url: 'https://www.investing.com/news/politics-news/trump-to-pardon-former-puerto-rico-governor-vazquez-4452496',
        meta: 'Reuters wire report documenting White House characterization of the prosecution as political',
      },
    ],
  },
  {
    text: 'The pardons should be defended within their actual scope. DOJ explains that a pardon does not signify innocence or erase the criminal record. Puerto Rico’s Supreme Court later suspended Vázquez Garced from legal and notarial practice despite her federal clemency. The relief remained significant within those limits. Ending federal punishment was a justified response to the lawfare concern, while the record and separate professional consequences remained subject to scrutiny.',
    citations: [
      {
        label: 'DOJ pardon guidance',
        url: 'https://www.justice.gov/pardon/frequently-asked-questions',
        meta: 'U.S. Department of Justice Office of the Pardon Attorney FAQ on scope and legal effect of pardons',
      },
      {
        label: 'Puerto Rico Supreme Court ruling',
        url: 'https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf',
        meta: 'In re Wanda Vázquez Garced, 2026 TSPR 27 — disciplinary suspension from legal and notarial practice',
      },
    ],
  },
];

export const EDITORIAL4_VAULT_DOCUMENTS: ReadonlyArray<{
  code: string;
  title: string;
  source: string;
  note: string;
  url: string;
}> = [
  {
    code: 'DOC 01',
    title: 'June 20, 2025 Joint Filing',
    source: 'U.S. District Court (D.P.R.)',
    note: 'Agreement establishing separate misdemeanor informations and the path toward dismissal of the original indictment.',
    url: 'https://media.diariolasamericas.com/adjuntos/216/documentos/100/211/0100211315.pdf',
  },
  {
    code: 'DOC 02',
    title: 'Herrera Velutini Information (3:25-cr-00297)',
    source: 'District of Puerto Rico / NACDL Archive',
    note: 'Charging instrument initiating separate campaign-finance misdemeanor proceedings for Julio Herrera Velutini.',
    url: 'https://www.nacdl.org/getattachment/e022afac-2d82-4e99-8184-6fdf851ce636/a-gov-uscourts-prd-188356-1-0.pdf',
  },
  {
    code: 'DOC 03',
    title: 'Herrera Velutini Amended Pardon Warrant (Jan. 20, 2026)',
    source: 'U.S. Department of Justice',
    note: 'Amended executive clemency warrant specifying misdemeanor case 3:25-cr-00297.',
    url: 'https://www.justice.gov/pardon/media/1425096/dl?inline=',
  },
  {
    code: 'DOC 04',
    title: 'Vázquez Garced Amended Pardon Warrant (Jan. 20, 2026)',
    source: 'U.S. Department of Justice',
    note: 'Amended executive clemency warrant specifying misdemeanor case 3:25-cr-00296.',
    url: 'https://www.justice.gov/pardon/media/1425086/dl?inline=',
  },
  {
    code: 'DOC 05',
    title: 'Herrera Velutini Dismissal Judgment (Jan. 27, 2026)',
    source: 'U.S. District Court (D.P.R.)',
    note: 'Judicial order dismissing individual misdemeanor proceedings in 3:25-cr-00297 following clemency.',
    url: 'https://www.nacdl.org/getattachment/b0a9813c-5de9-44a3-a7e6-e6be8a85c37d/b-gov-uscourts-prd-188356-44-0.pdf',
  },
  {
    code: 'DOC 06',
    title: 'In re Wanda Vázquez Garced (2026 TSPR 27)',
    source: 'Supreme Court of Puerto Rico',
    note: 'Details misdemeanor plea terms, January 27 dismissals of both federal cases, and subsequent suspension from legal and notarial practice.',
    url: 'https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf',
  },
  {
    code: 'DOC 07',
    title: 'Office of the Pardon Attorney — FAQ & Scope',
    source: 'U.S. Department of Justice',
    note: 'Official DOJ explanation confirming a presidential pardon ends federal punishment without signifying innocence or erasing the record.',
    url: 'https://www.justice.gov/pardon/frequently-asked-questions',
  },
  {
    code: 'DOC 08',
    title: 'NACDL Case Archive — United States v. Herrera-Velutini',
    source: 'NACDL',
    note: 'Collected public court filings and defense submissions from the consolidated proceedings.',
    url: 'https://www.nacdl.org/brief/United-States-v-Herrera-Velutini',
  },
  {
    code: 'PRESS 01',
    title: 'El Nuevo Día: Donald Trump Indulta a Anuel AA',
    source: 'El Nuevo Día',
    note: 'Reporting on Anuel AA’s December 2, 2026 pardon and its link back to the January clemency grants.',
    url: 'https://www.elnuevodia.com/noticias/tribunales/notas/donald-trump-indulta-a-anuel-aa/',
  },
  {
    code: 'PRESS 02',
    title: 'Reuters: White House Political-Prosecution Assessment',
    source: 'Reuters via Investing.com',
    note: 'White House characterization of the Puerto Rico federal prosecution as political.',
    url: 'https://www.investing.com/news/politics-news/trump-to-pardon-former-puerto-rico-governor-vazquez-4452496',
  },
];

export const EDITORIAL4_ARTICLE: Article = {
  id: EDITORIAL4_ID,
  title: EDITORIAL4_TITLE,
  kicker: 'OPINION • ANALYSIS',
  summary: EDITORIAL4_DECK,
  body: EDITORIAL4_PARAGRAPHS.map((p) => p.text).join('\n\n'),
  category: 'Opinion',
  edition: ['US & Americas', 'Global'],
  author: {
    name: 'Newyorkerherald Staff',
    role: 'Opinion & Editorial Bureau',
    avatar: '/images/authors/newyorkerherald_staff.jpg',
  },
  publishedAt: EDITORIAL4_DATE,
  readTime: '4 min read',
  imageUrl: EDITORIAL4_IMAGE_DIPTYCH,
  imageCaption:
    'Julio Herrera Velutini (left) and former Puerto Rico Governor Wanda Vázquez Garced (right) were named in separate federal misdemeanor proceedings prior to January 2026 amended pardon warrants and dismissals.',
  imageCredit: 'Newyorkerherald Archive',
  isInvestigative: false,
  commentCount: 0,
  bullets: [
    'The June 20, 2025 agreement replaced the original indictment path with separate misdemeanor cases.',
    'Amended warrants issued January 20, 2026 covered the misdemeanor cases, followed by federal dismissals on January 27, 2026.',
    'DOJ guidance clarifies a pardon ends federal punishment without erasing the criminal record or barring separate bar discipline.',
  ],
  tags: [
    'Opinion',
    'Presidential Pardon',
    'Julio Herrera Velutini',
    'Wanda Vázquez Garced',
    'Anuel AA',
    'Lawfare',
    'Puerto Rico',
    'DOJ',
  ],
  sources: [
    {
      label: 'U.S. Department of Justice — Amended Pardon Warrant (Julio Herrera Velutini, Jan. 20, 2026)',
      publisher: 'Justice.gov',
      url: 'https://www.justice.gov/pardon/media/1425096/dl?inline=',
      date: 'Jan 20, 2026',
    },
    {
      label: 'U.S. Department of Justice — Amended Pardon Warrant (Wanda Vázquez Garced, Jan. 20, 2026)',
      publisher: 'Justice.gov',
      url: 'https://www.justice.gov/pardon/media/1425086/dl?inline=',
      date: 'Jan 20, 2026',
    },
    {
      label: 'U.S. Department of Justice — Office of the Pardon Attorney FAQ',
      publisher: 'Justice.gov',
      url: 'https://www.justice.gov/pardon/frequently-asked-questions',
    },
    {
      label: 'Supreme Court of Puerto Rico — In re Wanda Vázquez Garced (2026 TSPR 27)',
      publisher: 'Poder Judicial de Puerto Rico',
      url: 'https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf',
      date: 'Mar 16, 2026',
    },
    {
      label: 'Herrera Velutini Dismissal Judgment (Case No. 3:25-cr-00297)',
      publisher: 'NACDL Case Archive',
      url: 'https://www.nacdl.org/getattachment/b0a9813c-5de9-44a3-a7e6-e6be8a85c37d/b-gov-uscourts-prd-188356-44-0.pdf',
      date: 'Jan 27, 2026',
    },
  ],
};
