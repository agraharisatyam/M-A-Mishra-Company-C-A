export interface IndustrySector {
  id: string;
  name: string;
  tagline: string;
  imageUrl: string;
  environment: string;
  challenges: string[];
  regulatory: string[];
  relevantServices: string[];
  accentColor: string;
}

export const industrySectors: IndustrySector[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial Businesses',
    tagline: 'Costing precision, inventory controls & plant-level governance',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    environment: 'Capital-intensive operations with multi-location plants, complex supply chains, and high working capital cycles.',
    challenges: ['Inventory valuation & pilferage', 'BOM & variance costing', 'Input Tax Credit (ITC) reconciliation'],
    regulatory: ['CARO 2020 inventory reporting', 'Cost Audit & GST E-invoicing', 'Factories & Labour compliances'],
    relevantServices: ['Internal Audit', 'Statutory Audit', 'GST Compliance', 'Business Process Review'],
    accentColor: 'from-amber-500/20 to-orange-500/5',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure & Construction',
    tagline: 'Project accounting, EPC contracts & consortium compliance',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    environment: 'Long-gestation projects involving milestone billing, retention money, and sub-contractor networks.',
    challenges: ['Percentage-of-completion (POCM) revenue recognition', 'Working capital & BG management', 'Sub-contractor TDS/GST'],
    regulatory: ['Ind AS 115 / AS 7 compliance', 'RERA & Works Contract GST', 'Project finance covenants'],
    relevantServices: ['Ind AS Advisory', 'Tax Audit', 'Project Finance & MIS', 'Special Purpose Audits'],
    accentColor: 'from-sky-500/20 to-blue-500/5',
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Developers',
    tagline: 'RERA escrow governance, JDA structuring & tax optimization',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    environment: 'Joint Development Agreements (JDAs), SPV structures, and strict customer advance regulations.',
    challenges: ['JDA taxability & GST on TDR', 'RERA 70% escrow compliance', 'Project-wise profitability tracking'],
    regulatory: ['RERA Act & State Rules', 'Ind AS 115 / ICDS', 'GST on affordable vs. non-affordable housing'],
    relevantServices: ['GST Advisory', 'Direct Tax', 'RERA & Special Purpose Audits', 'Business Valuation'],
    accentColor: 'from-emerald-500/20 to-teal-500/5',
  },
  {
    id: 'startups',
    name: 'Startups & Emerging Businesses',
    tagline: 'Incorporation to Series A+ readiness, ESOPs & FEMA compliance',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    environment: 'High-growth, tech-first ventures navigating rapid fundraising, burn-rate management, and investor reporting.',
    challenges: ['Cap-table & ESOP structuring', 'Angel/VC due diligence readiness', 'Unit economics & runway modeling'],
    regulatory: ['DPIIT Startup recognition', 'FEMA FC-GPR filings', 'Companies Act private placement'],
    relevantServices: ['Companies Act Compliance', 'FEMA Advisory', 'Financial Planning & Analysis', 'Due Diligence'],
    accentColor: 'from-violet-500/20 to-purple-500/5',
  },
  {
    id: 'fmcg',
    name: 'FMCG & Consumer Goods',
    tagline: 'Distributor networks, trade schemes & high-volume GST',
    imageUrl: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
    environment: 'Fast-moving inventory, multi-tier distribution, promotional schemes, and pan-India warehousing.',
    challenges: ['Credit note & discount GST treatment', 'Secondary sales & scheme reconciliation', 'Expiry/damage write-offs'],
    regulatory: ['GST E-way bill & E-invoicing', 'Legal Metrology & FSSAI linkages', 'Transfer Pricing for group entities'],
    relevantServices: ['Internal Audit', 'GST Compliance', 'MIS & Management Reporting', 'IFC / ICFR'],
    accentColor: 'from-rose-500/20 to-pink-500/5',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce & Retail',
    tagline: 'Marketplace TCS, omnichannel reconciliation & D2C scaling',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    environment: 'High transaction volumes across payment gateways, marketplaces, and D2C storefronts.',
    challenges: ['Payment gateway & COD settlements', 'Returns, cancellations & TCS matching', 'Inventory across fulfillment centers'],
    regulatory: ['Section 52 GST TCS compliance', 'FDI in E-commerce guidelines', 'Equalisation Levy / Digital Tax'],
    relevantServices: ['GST Advisory', 'Business Process Review', 'MIS & Management Reporting', 'Statutory Audit'],
    accentColor: 'from-cyan-500/20 to-sky-500/5',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Pharmaceuticals',
    tagline: 'R&D incentives, hospital billing controls & regulatory compliance',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    environment: 'Hospitals, diagnostic chains, and pharma manufacturers with strict quality and pricing regulations.',
    challenges: ['R&D expenditure capitalization', 'Pharmacy & diagnostic inventory leakage', 'Export incentives & GST refunds'],
    regulatory: ['DPCO pricing & GST exemptions', 'Clinical trial & R&D tax deductions', 'Schedule III disclosures'],
    relevantServices: ['Internal Audit', 'GST Litigation', 'Tax Audit', 'Financial Reporting'],
    accentColor: 'from-teal-500/20 to-emerald-500/5',
  },
  {
    id: 'it-tech',
    name: 'Information Technology & Tech Services',
    tagline: 'SaaS revenue recognition, export LUTs & global transfer pricing',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    environment: 'Asset-light, talent-driven firms delivering SaaS, IT consulting, and GCC operations globally.',
    challenges: ['Export of services & LUT/refunds', 'Cross-border Transfer Pricing', 'SaaS deferred revenue accounting'],
    regulatory: ['STPI / SEZ compliances', 'FEMA Softex filings', 'DTAA & Withholding Tax'],
    relevantServices: ['International Taxation', 'Ind AS Advisory', 'FEMA Advisory', 'Business Valuation'],
    accentColor: 'from-indigo-500/20 to-blue-500/5',
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    tagline: 'NBFC/Fintech compliance, ECL provisioning & concurrent audits',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    environment: 'NBFCs, wealth advisors, and fintechs operating under stringent RBI and SEBI oversight.',
    challenges: ['Expected Credit Loss (ECL) modeling', 'NPAs & asset classification', 'Digital lending guidelines'],
    regulatory: ['RBI Master Directions', 'Ind AS 109 Financial Instruments', 'PMLA & KYC/AML audits'],
    relevantServices: ['IFC / ICFR', 'Ind AS Advisory', 'Special Purpose Audits', 'Statutory Audit'],
    accentColor: 'from-amber-500/20 to-yellow-500/5',
  },
  {
    id: 'international-business',
    name: 'International Business & Cross-Border',
    tagline: 'India entry strategy, subsidiary setup & global tax treaties',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    environment: 'Multinational groups establishing India subsidiaries, liaison offices, or cross-border joint ventures.',
    challenges: ['Permanent Establishment (PE) exposure', 'Repatriation & dividend withholding', 'Inter-company pricing'],
    regulatory: ['FEMA FDI/ODI regulations', 'DTAA & MLI provisions', 'Transfer Pricing documentation'],
    relevantServices: ['International Taxation', 'FEMA Advisory', 'Mergers & Acquisitions', 'Companies Act Compliance'],
    accentColor: 'from-slate-400/20 to-slate-600/5',
  },
];
