export type KnowledgeCategory =
  | 'Income Tax'
  | 'GST'
  | 'Companies Act'
  | 'Ind AS'
  | 'ICAI'
  | 'Checklists';

export interface KnowledgeItem {
  id: string;
  title: string;
  category: KnowledgeCategory;
  date: string;
  summary: string;
  readTime: string;
  isChecklist?: boolean;
}

export const knowledgeItems: KnowledgeItem[] = [
  {
    id: 'it-1',
    title: 'Key Direct Tax & TDS Amendments for FY 2026–27',
    category: 'Income Tax',
    date: 'Dec 2026',
    summary: 'Overview of updated TDS thresholds, faceless assessment timelines, and MSME Section 43B(h) compliance.',
    readTime: '4 min read',
  },
  {
    id: 'gst-1',
    title: 'GST Council Clarifications on ITC Reversals & Rule 36(4)',
    category: 'GST',
    date: 'Nov 2026',
    summary: 'Practical guide to GSTR-2B auto-population, vendor compliance tracking, and DRC-01A notice responses.',
    readTime: '5 min read',
  },
  {
    id: 'mca-1',
    title: 'MCA V3 Portal: Annual ROC Filing & Director KYC Best Practices',
    category: 'Companies Act',
    date: 'Nov 2026',
    summary: 'Step-by-step compliance calendar for AOC-4, MGT-7, and DIR-3 KYC on the modernized MCA V3 ecosystem.',
    readTime: '3 min read',
  },
  {
    id: 'indas-1',
    title: 'Ind AS 116 Lease Accounting: Common Audit Pitfalls',
    category: 'Ind AS',
    date: 'Oct 2026',
    summary: 'Evaluating lease modifications, incremental borrowing rates, and Schedule III presentation.',
    readTime: '6 min read',
  },
  {
    id: 'icai-1',
    title: 'ICAI Standards on Auditing (SA) & Quality Management Updates',
    category: 'ICAI',
    date: 'Oct 2026',
    summary: 'Summary of recent ICAI technical pronouncements, UDIN mandates, and peer review guidelines.',
    readTime: '4 min read',
  },
  {
    id: 'chk-1',
    title: 'Downloadable Statutory Audit Readiness Checklist (FY 2025–26)',
    category: 'Checklists',
    date: 'Updated',
    summary: 'Comprehensive pre-audit checklist covering Trial Balance, GST/TDS reconciliations, and CARO 2020 schedules.',
    readTime: 'Checklist PDF',
    isChecklist: true,
  },
];
