export interface BlogPost {
  id: string;
  title: string;
  category: 'Audit & AI' | 'Taxation' | 'Corporate Law' | 'Advisory';
  date: string;
  readTime: string;
  author: string;
  imageUrl: string;
  excerpt: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 'ai-statutory-audit-2026',
    title: 'How AI-Assisted Sampling Is Transforming Statutory Audits in India',
    category: 'Audit & AI',
    date: 'Dec 2026',
    readTime: '5 min read',
    author: 'M A Mishra & Co. Assurance Desk',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'Moving beyond random vouching: how 100% ledger anomaly detection strengthens CARO 2020 reporting and audit quality.',
    content: [
      'Modern statutory audits require more than traditional sample testing. With enterprise transaction volumes growing exponentially, AI-assisted ledger analysis enables auditors to scan 100% of journal entries for unusual patterns, weekend postings, and round-sum anomalies.',
      'Under CARO 2020 and revised Standards on Auditing (SA), documentation of audit evidence and internal financial controls (ICFR) is paramount. Technology-driven workflows allow Chartered Accountants to focus professional judgment on high-risk areas.',
      'At M A Mishra & Company, our digital audit methodology integrates automated trial balance mapping with partner-led risk evaluation.',
    ],
  },
  {
    id: 'gst-2b-reconciliation-guide',
    title: 'Preventing DRC-01A Notices: Automated GSTR-2B vs. Books Reconciliation',
    category: 'Taxation',
    date: 'Nov 2026',
    readTime: '4 min read',
    author: 'Indirect Tax Practice',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'A practical framework for CFOs and finance teams to eliminate Input Tax Credit mismatches before monthly GSTR-3B filings.',
    content: [
      'Rule 36(4) of the CGST Rules strictly links Input Tax Credit (ITC) eligibility to invoices reflected in Form GSTR-2B. Even minor vendor filing delays can trigger automated ASMT-10 or DRC-01A intimations.',
      'Implementing a pre-filing reconciliation workflow—matching invoice numbers, GSTINs, and tax amounts across ERP and GSTN—protects working capital and reduces litigation exposure.',
    ],
  },
  {
    id: 'startup-fema-fcgpr-checklist',
    title: 'Startup Fundraising & FEMA Compliance: Navigating FC-GPR Within 30 Days',
    category: 'Corporate Law',
    date: 'Nov 2026',
    readTime: '6 min read',
    author: 'Corporate & FEMA Desk',
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'Essential RBI reporting timelines, valuation requirements, and Companies Act filings for startups raising foreign capital.',
    content: [
      'When an Indian startup issues shares to a non-resident investor, compliance spans both the Companies Act, 2013 (PAS-3) and FEMA (NDI Rules) via the RBI FIRMS portal.',
      'Missing the 30-day Form FC-GPR filing window can attract Late Submission Fees (LSF) or compounding proceedings. Early coordination between your Registered Valuer, AD Bank, and Chartered Accountant ensures seamless capital infusion.',
    ],
  },
  {
    id: 'ind-as-116-lease-pitfalls',
    title: 'Ind AS 116 Lease Accounting: Key Considerations for CFOs & Audit Committees',
    category: 'Advisory',
    date: 'Oct 2026',
    readTime: '5 min read',
    author: 'Financial Reporting Advisory',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'Evaluating incremental borrowing rates, lease modifications, and Schedule III disclosures for multi-location enterprises.',
    content: [
      'Ind AS 116 significantly impacts EBITDA, debt-equity ratios, and right-of-use (ROU) asset schedules for retail, manufacturing, and IT enterprises with long-term office or plant leases.',
      'Accurate determination of lease term—including renewal options reasonably certain to be exercised—and incremental borrowing rate (IBR) documentation are critical for smooth statutory audit sign-off.',
    ],
  },
];
