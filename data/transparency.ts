// Transparency board — every government response to the MBT proposal, in date order.
// Letters are published redacted: signatures/initials and personal contact details
// blacked out, names and official titles kept. Originals stay in /transparency (not
// served, git-ignored); only the redacted copies in public/transparency go online.

export type TransparencyKind = 'review' | 'referral' | 'reply';

export interface TransparencyEntry {
  date: string; // ISO date, used for sorting and <time>
  dateLabel: string;
  agency: string;
  kind: TransparencyKind;
  title: string;
  /** Who signed / who it came from, as written on the letter */
  from?: string;
  summary: string;
  /** Short verbatim lines from the letter, so the gist is readable without the PDF */
  quotes?: string[];
  pdf?: { href: string; label: string };
}

export const KIND_LABEL: Record<TransparencyKind, string> = {
  review: 'Internal review',
  referral: 'Referral',
  reply: 'Reply',
};

export const TRANSPARENCY: TransparencyEntry[] = [
  {
    date: '2020-06-11',
    dateLabel: 'June 11, 2020',
    agency: 'DOTr',
    kind: 'review',
    title: 'DOTr reviews an early version of MBT — then called Metro Busway Transit.',
    from: 'Maria Sheilah G. Napalang — then Assistant Secretary for Planning and Project Development, DOTr',
    summary:
      'An internal DOTr memorandum on “Metro Busway Transit”, submitted by email on 7 June 2020 after an earlier submission to the Department. It found that the routes “may have some merit” but lacked network studies and a feasibility study, and that the submission did not meet the requirements of the BOT Law; it recommended referral to the LTFRB. The memo was included with DOTr’s August 2026 reply.',
    quotes: [
      'While the proposed routes may have some merit, the paper does not justify said routes through comprehensive network studies, origin-destination matrices, or any other established quantitative route rationalization technique.',
    ],
    pdf: { href: '/transparency/2020-06-11-dotr-memo.pdf', label: 'DOTr memo (PDF)' },
  },
  {
    date: '2026-06-04',
    dateLabel: 'June 4, 2026',
    agency: 'DPWH',
    kind: 'referral',
    title: 'DPWH Central Office refers it to the NCR office.',
    from: 'Randy R. del Rosario, CESO III — Director IV, Stakeholders Relations Service',
    summary:
      'Logged as Transaction No. LR-CFMC-20264400 and referred to the DPWH National Capital Region office, noting that the proposal’s dedicated lanes and station platforms fall within the Department’s mandate.',
    quotes: [
      'The proposal highlights the need for road infrastructure support, including dedicated lanes, station platforms, and related facilities, which fall within the Department’s mandate.',
    ],
    pdf: { href: '/transparency/2026-06-17-dpwh-reply.pdf', label: 'DPWH letters (PDF, page 2)' },
  },
  {
    date: '2026-06-17',
    dateLabel: 'June 17, 2026',
    agency: 'DPWH',
    kind: 'referral',
    title: 'DPWH-NCR endorses it to DOTr.',
    from: 'Joel F. Limpengco — Regional Director, DPWH National Capital Region',
    summary:
      'DPWH-NCR endorses the proposal to the Department of Transportation as the agency with jurisdiction, and asks DOTr to reply directly with a copy to DPWH.',
    quotes: [
      'This Office has endorsed your request to the Department of Transportation (DOTr) for appropriate action, considering that the matter falls within their mandate and technical jurisdiction.',
    ],
    pdf: { href: '/transparency/2026-06-17-dpwh-reply.pdf', label: 'DPWH letters (PDF)' },
  },
  {
    date: '2026-06-23',
    dateLabel: 'June 23, 2026',
    agency: 'MMDA',
    kind: 'reply',
    title: 'MMDA replies: coordinate with DOTr.',
    from: 'Atty. Romando S. Artes — Chairman, MMDA',
    summary:
      'The MMDA commends the proposal and points to DOTr as the lead agency for bus rapid transit, recommending that MBT be aligned with DOTr’s busway expansion programs before any presentation to the Metro Manila Council.',
    quotes: [
      'We also commend the paper for highlighting the potential of dedicated bus infrastructure, especially in light of the EDSA Busway experience.',
      'The Department of Transportation (DOTr) serves as the lead agency for bus rapid transit planning and development.',
    ],
    pdf: { href: '/transparency/2026-06-23-mmda-reply.pdf', label: 'MMDA letter (PDF)' },
  },
  {
    date: '2026-08-24',
    dateLabel: 'August 24, 2026',
    agency: 'DOTr',
    kind: 'reply',
    title: 'DOTr replies: C5 bus lanes under study; formal review goes through the PPP Center.',
    from: 'Teodorico Jose R. Delfin — Undersecretary for Planning and Project Development, DOTr',
    summary:
      'DOTr acknowledges the analysis, says it is studying high-quality bus lanes on corridors such as C-5 (still at the conceptualization stage), and directs MBT to the Public-Private Partnership Center’s unsolicited-proposal process for any formal review.',
    quotes: [
      'The Department has been studying the prospects of transforming key Metro Manila corridors, such as the Circumferential Road-5 (C5), with high-quality bus lanes.',
    ],
    pdf: { href: '/transparency/2026-08-24-dotr-reply.pdf', label: 'DOTr letter (PDF)' },
  },
];
