import { Article } from '@/types/news';

export const HERRERA_AUDIT_ID = 'rossini-says-herrera-velutini-sought-a-fair-audit-of-his-bank';
export const HERRERA_AUDIT_URL = '/politics/' + HERRERA_AUDIT_ID;
export const HERRERA_AUDIT_IMAGE = '/images/rossini/herrera-audit-thumbnail.webp';
export const HERRERA_AUDIT_SHARE_IMAGE = '/images/rossini/herrera-audit-share-card.jpg';
export const HERRERA_AUDIT_DATE = 'Nov 30, 2026';

export const HERRERA_AUDIT_LINKS = {
  defenseMotion: {
    label: 'Defense motion',
    url: 'https://es.scribd.com/document/900828014/Mocion-informativa-para-aclarar-el-expediente-respecto-a-las-negociaciones-de-acuerdo-de-culpabilidad'
  },
  presidentialClemency: {
    label: 'Presidential clemency',
    url: 'https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present'
  }
} as const;

export const HERRERA_AUDIT_TITLE = 'Rossini says Herrera Velutini sought a fair audit of his bank';
export const HERRERA_AUDIT_DECK =
  'The former FBI agent says outside firms concluded that Bancrédito was operating properly. He faults Puerto Rico’s financial regulator for how it conducted its own audits.';

export const HERRERA_AUDIT_PARAGRAPHS: string[] = [
  'Mark Rossini recalled a request he said he had heard repeatedly from banker Julio Herrera Velutini. “I cannot count the number of times Mr. Herrera Velutini insisted that all he wanted was a fair and honest audit conducted by professionals.”',
  'Rossini, a former FBI agent who had advised Herrera Velutini, was charged alongside the banker and former Puerto Rico Governor Wanda Vázquez Garced. Herrera Velutini’s bank, Bancrédito International Bank & Trust Corporation, was subject to oversight by Puerto Rico’s Office of the Commissioner of Financial Institutions, known as OCIF.',
  'According to Rossini, Herrera Velutini spent “hundreds of thousands, if not millions of dollars” to hire auditing firms he described as the world’s most respected and renowned. Rossini said the outside firms concluded that Bancrédito was operating properly. He said OCIF continued its own audits, “asking absurd and redundant questions over and over again.”',
  'The regulator also figured in the federal indictment announced in August 2022. Prosecutors alleged that Herrera Velutini had offered financial support to Vázquez’s campaign in exchange for favorable treatment for Bancrédito. According to the indictment, Vázquez replaced OCIF Commissioner George Joyner with someone previously connected to the bank as part of that alleged exchange. The defendants rejected the prosecution’s account from the outset.',
  'In a motion filed during the proceedings, Vázquez’s attorneys said the decision to replace Joyner had been made in November 2019 as part of an administrative reorganization. They placed that decision before the contacts prosecutors identified as the origin of the alleged agreement.',
  'The case continued for more than three years through motions, hearings and disputes over the evidence. The original corruption charges went unproven. The three defendants pleaded guilty to a campaign-finance misdemeanor and received presidential pardons from Donald Trump in January 2026.',
  '“We all know that the audits conducted by OCIF were not carried out fairly. This is documented in the case file,” Rossini said of the regulator.'
];

export const HERRERA_AUDIT_ARTICLE: Article = {
  id: HERRERA_AUDIT_ID,
  title: HERRERA_AUDIT_TITLE,
  kicker: 'POLITICS • PUERTO RICO CASE',
  summary: HERRERA_AUDIT_DECK,
  body: HERRERA_AUDIT_PARAGRAPHS.join('\n\n'),
  category: 'Politics',
  edition: ['US & Americas', 'Global'],
  author: {
    name: 'Newyorkerherald Staff',
    role: 'Federal Judiciary & Public Affairs Desk',
    avatar: '/images/authors/staff.webp'
  },
  publishedAt: HERRERA_AUDIT_DATE,
  readTime: '4 min read',
  imageUrl: HERRERA_AUDIT_IMAGE,
  imageCaption: 'Mark Rossini and Julio Herrera Velutini, with Bancrédito International Bank & Trust Corporation and financial audit records.',
  tags: ['Mark Rossini', 'Julio Herrera Velutini', 'Wanda Vázquez Garced', 'Bancrédito', 'OCIF', 'Puerto Rico', 'Politics']
};
