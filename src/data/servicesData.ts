export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  scopeOfWork: string[];
  scenarios: string[];
  faqs: { q: string; a: string }[];
}

export interface ServicePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'ShieldCheck' | 'Calculator' | 'Scale' | 'TrendingUp';
  services: ServiceItem[];
}

export const servicePillars: ServicePillar[] = [
  {
    id: 'audit-assurance',
    title: 'Audit & Assurance',
    subtitle: 'Independent Verification & Risk Governance',
    description:
      'Technology-assisted audit methodologies delivering objective assurance, internal control evaluation, and statutory compliance.',
    iconName: 'ShieldCheck',
    services: [
      {
        id: 'statutory-audit',
        name: 'Statutory Audit',
        shortDesc: 'Independent examination of financial statements under the Companies Act, 2013 and applicable accounting standards.',
        scopeOfWork: [
          'Verification of books of accounts and financial statements',
          'Compliance assessment with Ind AS / AS and Schedule III',
          'CARO 2020 reporting and statutory disclosures',
          'Audit committee presentations and management letter',
        ],
        scenarios: [
          'Annual statutory reporting for private and public limited companies',
          'Multi-location manufacturing and service enterprises',
        ],
        faqs: [
          {
            q: 'What documents are required to initiate a Statutory Audit?',
            a: 'Trial balance, general ledger, bank statements, fixed asset register, GST/TDS reconciliations, and statutory registers.',
          },
        ],
      },
      {
        id: 'internal-audit',
        name: 'Internal Audit',
        shortDesc: 'Risk-based internal audit evaluating operational efficiency, governance, and internal controls.',
        scopeOfWork: [
          'Process walkthroughs and risk control matrix (RCM) design',
          'Procurement-to-pay and order-to-cash cycle testing',
          'Inventory and fixed asset physical verification',
          'Quarterly executive audit reports with remediation tracking',
        ],
        scenarios: [
          'Companies mandated under Section 138 of the Companies Act, 2013',
          'Growing enterprises seeking tighter operational and fraud controls',
        ],
        faqs: [
          {
            q: 'How is Internal Audit different from Statutory Audit?',
            a: 'Internal Audit focuses on operational efficiency, risk management, and internal controls throughout the year, whereas Statutory Audit expresses an opinion on year-end financial statements.',
          },
        ],
      },
      {
        id: 'tax-audit',
        name: 'Tax Audit',
        shortDesc: 'Comprehensive audit under Section 44AB of the Income-tax Act, 1961 with Form 3CA/3CB and 3CD.',
        scopeOfWork: [
          'Clause-by-clause verification for Form 3CD',
          'TDS, GST, and MSME payment compliance checks',
          'Depreciation computation as per Income-tax Act',
        ],
        scenarios: ['Businesses and professionals exceeding prescribed turnover thresholds'],
        faqs: [
          {
            q: 'What is the due date for Tax Audit filing?',
            a: 'Generally 30th September of the relevant assessment year (or 31st October for transfer pricing cases), subject to CBDT notifications.',
          },
        ],
      },
      {
        id: 'ifc-icfr',
        name: 'IFC / ICFR',
        shortDesc: 'Design, implementation, and testing of Internal Financial Controls over Financial Reporting.',
        scopeOfWork: [
          'Entity-level and process-level control documentation',
          'IT General Controls (ITGC) and automated control testing',
          'Gap remediation and management certification support',
        ],
        scenarios: ['Listed entities, large private companies, and IPO-bound businesses'],
        faqs: [],
      },
      {
        id: 'limited-reviews',
        name: 'Limited Reviews',
        shortDesc: 'Quarterly and half-yearly limited review engagements under SEBI LODR and SRE 2410.',
        scopeOfWork: ['Analytical procedures and management inquiries', 'Quarterly financial results review'],
        scenarios: ['Listed companies and subsidiaries reporting to parent entities'],
        faqs: [],
      },
      {
        id: 'due-diligence',
        name: 'Due Diligence',
        shortDesc: 'Financial, tax, and regulatory due diligence for investments, acquisitions, and joint ventures.',
        scopeOfWork: ['Quality of earnings analysis', 'Working capital and debt-like items review', 'Contingent liability assessment'],
        scenarios: ['PE/VC funding rounds, M&A transactions, and strategic partnerships'],
        faqs: [],
      },
      {
        id: 'special-purpose-audits',
        name: 'Special Purpose Audits',
        shortDesc: 'Tailored assurance engagements for grant utilization, certifications, and forensic reviews.',
        scopeOfWork: ['Utilization certificates and covenant compliance', 'Agreed-upon procedures (AUP)'],
        scenarios: ['Lender requirements, government grants, and contractual audits'],
        faqs: [],
      },
    ],
  },
  {
    id: 'taxation',
    title: 'Taxation',
    subtitle: 'Direct, Indirect & Cross-Border Tax Intelligence',
    description:
      'Structured tax compliance, advisory, and representation across Income Tax, GST, and International Taxation.',
    iconName: 'Calculator',
    services: [
      {
        id: 'direct-tax',
        name: 'Direct Tax',
        shortDesc: 'End-to-end corporate and non-corporate income tax compliance and return filings.',
        scopeOfWork: ['Advance tax computation', 'Corporate ITR filing', 'MAT / AMT and TDS compliance'],
        scenarios: ['Domestic companies, LLPs, firms, and HNIs'],
        faqs: [],
      },
      {
        id: 'income-tax-advisory',
        name: 'Income Tax Advisory',
        shortDesc: 'Strategic tax structuring, transaction advisory, and capital gains planning.',
        scopeOfWork: ['Tax impact analysis of business restructuring', 'Withholding tax advisory'],
        scenarios: ['New business setup, asset transfers, and group reorganizations'],
        faqs: [],
      },
      {
        id: 'tax-litigation',
        name: 'Tax Litigation',
        shortDesc: 'Representation before Assessing Officers, CIT(A), and ITAT.',
        scopeOfWork: ['Drafting submissions and legal replies', 'Faceless assessment & appeal representation'],
        scenarios: ['Scrutiny assessments, reassessment notices, and appellate proceedings'],
        faqs: [],
      },
      {
        id: 'gst-advisory',
        name: 'GST Advisory',
        shortDesc: 'Classification, place of supply, ITC optimization, and transaction structuring under GST.',
        scopeOfWork: ['HSN/SAC classification review', 'Input Tax Credit eligibility mapping'],
        scenarios: ['Multi-state operations, e-commerce operators, and exporters'],
        faqs: [],
      },
      {
        id: 'gst-compliance',
        name: 'GST Compliance',
        shortDesc: 'Monthly/quarterly GSTR filings, 2B reconciliations, and Annual Return (GSTR-9/9C).',
        scopeOfWork: ['Automated GSTR-2B vs. Books reconciliation', 'E-way bill and e-invoicing health checks'],
        scenarios: ['Regular taxpayers, SEZ units, and multi-GSTIN entities'],
        faqs: [],
      },
      {
        id: 'gst-litigation',
        name: 'GST Litigation',
        shortDesc: 'Handling show cause notices (DRC-01), departmental audits, and GST appeals.',
        scopeOfWork: ['Reply drafting to ASMT-10 and SCNs', 'Representation before adjudicating authorities'],
        scenarios: ['ITC mismatch notices, demand orders, and refund rejections'],
        faqs: [],
      },
      {
        id: 'international-taxation',
        name: 'International Taxation',
        shortDesc: 'DTAA analysis, Transfer Pricing studies, Form 15CA/15CB, and cross-border structuring.',
        scopeOfWork: ['Transfer Pricing benchmarking & Form 3CEB', 'PE risk assessment & DTAA relief'],
        scenarios: ['Inbound/outbound investments and foreign subsidiaries'],
        faqs: [],
      },
    ],
  },
  {
    id: 'corporate-regulatory',
    title: 'Corporate & Regulatory Advisory',
    subtitle: 'Governance, Structuring & Statutory Frameworks',
    description:
      'Navigating the Companies Act, FEMA, Ind AS, and complex corporate transactions with precision.',
    iconName: 'Scale',
    services: [
      {
        id: 'companies-act-compliance',
        name: 'Companies Act Compliance',
        shortDesc: 'Entity incorporation, ROC filings, secretarial compliance, and board governance.',
        scopeOfWork: ['Company/LLP incorporation', 'Annual ROC filings (AOC-4, MGT-7)', 'Event-based compliances'],
        scenarios: ['Startups, private companies, and foreign subsidiaries in India'],
        faqs: [],
      },
      {
        id: 'business-restructuring',
        name: 'Business Restructuring',
        shortDesc: 'Entity conversion, capital restructuring, demergers, and slump sales.',
        scopeOfWork: ['Structuring options evaluation', 'Regulatory and tax-neutral execution support'],
        scenarios: ['Group simplification and pre-investment restructuring'],
        faqs: [],
      },
      {
        id: 'mergers-acquisitions',
        name: 'Mergers & Acquisitions',
        shortDesc: 'End-to-end financial, tax, and regulatory support for M&A transactions.',
        scopeOfWork: ['Deal structuring', 'NCLT scheme support', 'Post-merger integration'],
        scenarios: ['Strategic acquisitions, amalgamations, and joint ventures'],
        faqs: [],
      },
      {
        id: 'ind-as-advisory',
        name: 'Ind AS Advisory',
        shortDesc: 'Technical accounting opinions, Ind AS transition, and complex standard implementation.',
        scopeOfWork: ['Ind AS 115, 116, and 109 impact assessments', 'GAAP conversion'],
        scenarios: ['Entities crossing net-worth thresholds or preparing for listing'],
        faqs: [],
      },
      {
        id: 'financial-reporting',
        name: 'Financial Reporting',
        shortDesc: 'Preparation and review of consolidated and standalone financial statements.',
        scopeOfWork: ['Schedule III financial statement preparation', 'Consolidation of subsidiaries'],
        scenarios: ['Multi-entity groups and international reporting'],
        faqs: [],
      },
      {
        id: 'fema-advisory',
        name: 'FEMA Advisory',
        shortDesc: 'FDI/ODI compliance, FC-GPR/FC-TRS filings, ECBs, and RBI compounding.',
        scopeOfWork: ['FEMA compliance health checks', 'RBI/AD Bank reporting'],
        scenarios: ['Cross-border capital flows and foreign investments'],
        faqs: [],
      },
    ],
  },
  {
    id: 'business-financial',
    title: 'Business & Financial Advisory',
    subtitle: 'Decision Support, Valuation & Performance Analytics',
    description:
      'Transforming financial data into actionable executive insights, robust budgets, and defensible valuations.',
    iconName: 'TrendingUp',
    services: [
      {
        id: 'fpa',
        name: 'Financial Planning & Analysis',
        shortDesc: 'Driver-based financial modeling, unit economics, and cash flow forecasting.',
        scopeOfWork: ['3-statement financial models', 'Scenario & sensitivity analysis'],
        scenarios: ['Growth-stage companies and board-level strategic planning'],
        faqs: [],
      },
      {
        id: 'mis-reporting',
        name: 'MIS & Management Reporting',
        shortDesc: 'Automated executive dashboards, KPI tracking, and variance analysis.',
        scopeOfWork: ['Monthly MIS pack design', 'Departmental profitability tracking'],
        scenarios: ['Founders and CFOs needing real-time financial visibility'],
        faqs: [],
      },
      {
        id: 'business-process-review',
        name: 'Business Process Review',
        shortDesc: 'SOP drafting, workflow optimization, and ERP control alignment.',
        scopeOfWork: ['As-is vs. To-be process mapping', 'Standard Operating Procedures (SOPs)'],
        scenarios: ['Scaling businesses and ERP implementations'],
        faqs: [],
      },
      {
        id: 'financial-due-diligence',
        name: 'Financial Due Diligence',
        shortDesc: 'Buy-side and sell-side financial diligence for informed deal-making.',
        scopeOfWork: ['Historical financial trend analysis', 'Working capital normalization'],
        scenarios: ['M&A, fundraising, and strategic exits'],
        faqs: [],
      },
      {
        id: 'budgeting-forecasting',
        name: 'Budgeting & Forecasting',
        shortDesc: 'Annual operating plans (AOP), rolling forecasts, and capex budgeting.',
        scopeOfWork: ['Zero-based or incremental budgeting', 'Budget vs. Actuals governance'],
        scenarios: ['Annual planning cycles across mid-market enterprises'],
        faqs: [],
      },
      {
        id: 'business-valuation',
        name: 'Business Valuation',
        shortDesc: 'DCF, comparable company, and regulatory valuations under Companies Act, FEMA, and Income Tax.',
        scopeOfWork: ['Valuation modeling', 'Registered Valuer coordination & reports'],
        scenarios: ['Fundraising, ESOPs, share transfers, and regulatory filings'],
        faqs: [],
      },
    ],
  },
];
