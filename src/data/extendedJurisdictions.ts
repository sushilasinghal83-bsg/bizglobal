import {
  LOCAL_IMAGES,
  type EntityCategory,
  type EntityStructure,
  type Jurisdiction,
  type RegionName,
  type StateJurisdiction,
} from './types';
import { EXTENDED_COMPLIANCE_ITEMS } from './entityOverviews';

/** Strip parenthetical local-language glosses for repeated authority mentions after first mention. */
function plainAuthorityName(label: string): string {
  return label.replace(/\s*\([^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim();
}

interface CompactEntitySpec {
  name: string;
  shortCode: string;
  category: EntityCategory;
  minShareholders: string;
  minDirectors: string;
  minCapital: string;
  liability?: string;
  bestFor: string;
  keyNotes: string;
}

interface CompactCountrySpec {
  slug: string;
  name: string;
  isoCode: string;
  flag: string;
  region: RegionName;
  additionalRegions?: RegionName[];
  capitalHub: string;
  currency: string;
  image: string;
  governingAuthority: string;
  taxAuthority: string;
  headlineCorporateTax: string;
  vatOrGst: string;
  standardTimeline: string;
  foreignOwnership: string;
  minDirectors: string;
  residentDirectorRule: string;
  auditThreshold: string;
  indiaDtaaStatus: string;
  subdivisionLabel: string;
  summary: string;
  caAdvisoryNote: string;
  entities: CompactEntitySpec[];
  subdivisions: Array<{
    name: string;
    hubCity: string;
    stateTax: string;
    filingFee: string;
    processingTime: string;
    annualObligation: string;
    regulatoryHighlight: string;
    idealFor: string;
  }>;
  annualReturnDeadline: string;
  taxReturnDeadline: string;
  vatDeadline: string;
}

interface LandmarkOverride {
  image: string;
  caption: string;
  alt: string;
}

const COUNTRY_LANDMARK_OVERRIDES: Record<string, LandmarkOverride> = {
  // Europe
  netherlands: {
    image: LOCAL_IMAGES.netherlands,
    caption: 'Historic Canal Ring, Amsterdam · Netherlands',
    alt: 'Amsterdam historic canal ring with Dutch gabled houses and arch bridges at sunset',
  },
  estonia: {
    image: LOCAL_IMAGES.estonia,
    caption: 'Tallinn Old Town & Baltic Harbor · Estonia',
    alt: 'Tallinn medieval terracotta rooftops, Gothic church spires, and modern glass business skyline along the Baltic Sea',
  },
  russia: {
    image: LOCAL_IMAGES.russia,
    caption: 'Saint Basil’s Cathedral & Moscow Kremlin · Russia',
    alt: 'Moscow skyline featuring Saint Basil’s Cathedral, Kremlin walls, and Moskva River at golden hour',
  },

  // Asia
  'hong-kong': {
    image: LOCAL_IMAGES.hongkong,
    caption: 'Victoria Harbour & Hong Kong Island · Hong Kong',
    alt: 'Hong Kong Victoria Harbour skyline with glass skyscrapers and Victoria Peak at twilight',
  },
  china: {
    image: LOCAL_IMAGES.china,
    caption: 'Pudong Lujiazui Skyline & The Bund, Shanghai · China',
    alt: 'Shanghai Pudong financial district skyscrapers and Oriental Pearl Tower reflected in the Huangpu River at sunset',
  },
  thailand: {
    image: LOCAL_IMAGES.thailand,
    caption: 'Wat Arun & Chao Phraya River, Bangkok · Thailand',
    alt: 'Bangkok skyline along the Chao Phraya River with ornate Wat Arun spire and financial towers at golden hour',
  },
  indonesia: {
    image: LOCAL_IMAGES.indonesia,
    caption: 'Sudirman Financial District, Jakarta · Indonesia',
    alt: 'Jakarta Sudirman Central Business District modern skyscrapers glowing in golden hour sunlight',
  },
  vietnam: {
    image: LOCAL_IMAGES.vietnam,
    caption: 'Saigon River & Landmark 81 Skyline, Ho Chi Minh City · Vietnam',
    alt: 'Ho Chi Minh City financial skyline with Landmark 81 and riverside glass towers along the Saigon River at sunset',
  },
  philippines: {
    image: LOCAL_IMAGES.philippines,
    caption: 'Makati & Bonifacio Global City, Metro Manila · Philippines',
    alt: 'Makati and Bonifacio Global City modern financial skyline in Metro Manila bathed in golden hour light',
  },

  // Africa
  mauritius: {
    image: LOCAL_IMAGES.mauritius,
    caption: 'Le Morne Coastline & Port Louis Hub · Mauritius',
    alt: 'Mauritius iconic Le Morne mountain, turquoise Indian Ocean lagoon, and waterfront at golden hour',
  },
};

function buildJurisdiction(spec: CompactCountrySpec): Jurisdiction {
  const entityTypes: EntityStructure[] = spec.entities.map((e) => ({
    ...e,
    liability:
      e.liability || 'Limited to subscribed share capital / corporate assets',
  }));

  const states: StateJurisdiction[] = spec.subdivisions.map((s) => ({
    id: `${spec.slug}-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    ...s,
  }));

  const landmark = COUNTRY_LANDMARK_OVERRIDES[spec.slug];

  const plainGoverning = plainAuthorityName(spec.governingAuthority);
  const plainTax = plainAuthorityName(spec.taxAuthority);

  return {
    slug: spec.slug,
    name: spec.name,
    isoCode: spec.isoCode,
    flag: spec.flag,
    region: spec.region,
    additionalRegions: spec.additionalRegions,
    capitalHub: spec.capitalHub,
    currency: spec.currency,
    image: landmark?.image || spec.image,
    imageAlt:
      landmark?.alt ||
      `${spec.name} commercial skyline and business center — ${spec.capitalHub}`,
    imageCaption: landmark?.caption || `${spec.capitalHub} · ${spec.name}`,
    governingAuthority: spec.governingAuthority,
    taxAuthority: spec.taxAuthority,
    headlineCorporateTax: spec.headlineCorporateTax,
    standardTimeline: spec.standardTimeline,
    foreignOwnership: spec.foreignOwnership,
    minDirectors: spec.minDirectors,
    residentDirectorRule: spec.residentDirectorRule,
    auditThreshold: spec.auditThreshold,
    indiaDtaaStatus: spec.indiaDtaaStatus,
    subdivisionLabel: spec.subdivisionLabel,
    summary: spec.summary,
    caAdvisoryNote: spec.caAdvisoryNote,
    entityTypes,
    states,
    incorporationSteps: [
      {
        stepNumber: '01',
        title: 'Entity Structuring & Name Clearance',
        authority: plainGoverning,
        timeframe: 'Days 1 – 3',
        deliverable: 'Name Approval & Entity Structuring Memorandum',
        description: `Assess optimal legal vehicle (${spec.entities[0].shortCode} vs ${spec.entities[1]?.shortCode || 'Branch'}), verify trade name availability, and align shareholding with cross-border tax and RBI ODI/FEMA rules.`,
      },
      {
        stepNumber: '02',
        title: 'KYC Due Diligence & Charter Execution',
        authority: 'BSG Desk & Local Notary / Counsel',
        timeframe: 'Days 3 – 7',
        deliverable: 'Apostilled Promoter KYC, Articles & Director Consents',
        description:
          'Compile notarized/apostilled passport and parent corporate records, appoint required statutory officers, and execute formation charter.',
      },
      {
        stepNumber: '03',
        title: 'Statutory Registry Incorporation',
        authority: plainGoverning,
        timeframe: spec.standardTimeline,
        deliverable: 'Certificate of Incorporation & Corporate Registration ID',
        description: `File formal incorporation dossier with ${plainGoverning} and obtain official legal existence and constitutional extracts.`,
      },
      {
        stepNumber: '04',
        title: 'Tax, VAT/GST & Social Registration',
        authority: plainTax,
        timeframe: 'Post-Incorporation (5 – 14 Days)',
        deliverable: `Corporate Tax ID, ${spec.vatOrGst.split(' ')[0]} Registration & Payroll Account`,
        description: `Activate corporate income tax profile with ${plainTax}, register indirect tax (${spec.vatOrGst}), and configure local payroll reporting.`,
      },
      {
        stepNumber: '05',
        title: 'Corporate Banking & Compliance Calendar',
        authority: 'Commercial Banks & BSG Compliance Desk',
        timeframe: 'Weeks 2 – 4',
        deliverable: `Active ${spec.currency} Business Account & Annual Statutory Calendar`,
        description:
          'Coordinate corporate bank KYC onboarding, share capital deposit confirmation, and handover of recurring filing calendars.',
      },
    ],
    complianceItems: EXTENDED_COMPLIANCE_ITEMS[spec.slug] ?? [
      {
        obligation: 'Corporate Income Tax Return',
        authority: plainTax,
        frequency: 'Annual',
        statutoryDeadline: spec.taxReturnDeadline,
        applicability: `All resident entities and local branches in ${spec.name} (${spec.headlineCorporateTax})`,
        penaltyNote:
          'Statutory late filing surcharges plus daily compounding interest on unpaid tax.',
      },
      {
        obligation: 'Annual Corporate Return & Financial Statements',
        authority: plainGoverning,
        frequency: 'Annual',
        statutoryDeadline: spec.annualReturnDeadline,
        applicability: `Mandatory for all active companies registered with ${plainGoverning}`,
        penaltyNote:
          'Administrative late lodgment fines, loss of good standing, or registry strike-off.',
      },
      {
        obligation: `Indirect Tax Filings (${spec.vatOrGst})`,
        authority: plainTax,
        frequency: 'Monthly / Quarterly',
        statutoryDeadline: spec.vatDeadline,
        applicability:
          'Entities crossing statutory turnover registration thresholds or electing voluntary registration',
        penaltyNote:
          'Percentage-based late remittance surcharges and input tax credit disallowance.',
      },
      {
        obligation: 'Statutory Audit & Financial Assurance',
        authority: `${plainGoverning} / Local Audit Board`,
        frequency: 'Annual',
        statutoryDeadline:
          'Prior to annual shareholder approval and statutory accounts filing',
        applicability: spec.auditThreshold,
        penaltyNote:
          'Non-audited accounts may be rejected by registries, banks, and tax authorities.',
      },
      {
        obligation: 'Beneficial Ownership & Transfer Pricing',
        authority: `${plainGoverning} & ${plainTax}`,
        frequency: 'Ongoing / Annual',
        statutoryDeadline:
          'Updated within 14–30 days of shareholding change; TP contemporaneously with tax filing',
        applicability:
          'Mandatory for entities with 25%+ beneficial owners or cross-border intercompany dealings',
        penaltyNote:
          'Substantial regulatory fines and arm’s-length tax adjustments on related-party charges.',
      },
      {
        obligation: 'India Parent Overseas Direct Investment Annual Performance Report',
        authority: 'Reserve Bank of India (via AD Category-I Bank)',
        frequency: 'Annual (If Indian-Owned)',
        statutoryDeadline:
          'December 31 each year based on audited overseas accounts',
        applicability:
          'Indian companies or resident individuals holding overseas equity under FEMA OI Rules',
        penaltyNote:
          'Late Submission Fee (LSF) and restriction on future outbound remittances until regularized.',
      },
    ],
    requiredDocuments: [
      'Valid Passport copies and recent Proof of Residential Address (< 3 months) for all Directors & 25%+ Ultimate Beneficial Owners',
      'Apostilled / Legalized Certificate of Incorporation, Articles & Board Resolution (for Corporate Shareholders)',
      `Registered Office Street Address within ${spec.name} and proposed Principal Business Activities`,
      'Shareholding Ownership Chart and Source-of-Funds summary for Corporate Bank KYC compliance',
    ],
  };
}

const COMPACT_SPECS: CompactCountrySpec[] = [
  // =========================================================================
  // EUROPE (Netherlands, Estonia, Russia — alongside UK & Germany)
  // =========================================================================
  {
    slug: 'netherlands',
    name: 'Netherlands',
    isoCode: 'NL',
    flag: '🇳🇱',
    region: 'Europe',
    capitalHub: 'Amsterdam · Rotterdam · Eindhoven · The Hague',
    currency: 'EUR (€)',
    image: LOCAL_IMAGES.netherlands,
    governingAuthority:
      'Netherlands Chamber of Commerce (Kamer van Koophandel, KvK) & Dutch Civil Law Notary',
    taxAuthority: 'Dutch Tax Administration (Belastingdienst)',
    headlineCorporateTax: '19% (up to €200,000) · 25.8% Above',
    vatOrGst: 'VAT 21% Standard',
    standardTimeline: '7 – 15 Business Days',
    foreignOwnership: '100% Foreign Ownership Permitted',
    minDirectors: '1 Managing Director (Individual or Corporate)',
    residentDirectorRule:
      'No local residency required by law; Dutch substance recommended for treaty/banking access',
    auditThreshold:
      'Exempt if meeting 2 of 3: Revenue ≤ €15M, Assets ≤ €7.5M, Staff ≤ 50',
    indiaDtaaStatus:
      'Active India–Netherlands DTAA (10% Dividends · Participation Exemption)',
    subdivisionLabel: 'Dutch Provinces & Hubs',
    summary:
      'Europe’s premier holding, logistics, and European distribution jurisdiction. The Dutch Private Limited Company pairs Participation Exemption (0% tax on qualifying subsidiary dividends and capital gains) with Port of Rotterdam customs efficiency and English-fluent regulatory portals.',
    caAdvisoryNote:
      'The Dutch Participation Exemption exempts qualifying dividends and capital gains from foreign subsidiaries (5%+ stake) from Dutch corporate tax. For EU import distribution, the Article 23 Import VAT Deferment Permit (Artikel 23-vergunning) eliminates upfront import VAT cash-flow lockup at Dutch customs.',
    entities: [
      {
        name: 'Private Limited Liability Company (Besloten Vennootschap, B.V.)',
        shortCode: 'B.V.',
        category: 'Company',
        minShareholders: '1 (Individual or Foreign Corporation)',
        minDirectors: '1 Director (Any nationality)',
        minCapital: '€0.01 minimum (Flexible capital rules)',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'EU headquarters, holding companies, logistics distribution, and SaaS hubs',
        keyNotes:
          'Formed via Dutch Civil Law Notary (remote Power of Attorney supported); eligible for Participation Exemption.',
      },
      {
        name: 'Public Limited Company (Naamloze Vennootschap, N.V.)',
        shortCode: 'N.V.',
        category: 'Company',
        minShareholders: '1+',
        minDirectors: '1+ (Management Board; optional Supervisory Board)',
        minCapital: '€45,000 minimum issued & paid-up capital',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Large enterprises, Euronext Amsterdam listings, and institutional capital raises',
        keyNotes:
          'Supports freely transferable and listed shares under EU corporate governance rules.',
      },
      {
        name: 'General Partnership (Vennootschap onder Firma, V.O.F.)',
        shortCode: 'V.O.F.',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners',
        minDirectors: 'Managed jointly by Partners',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited joint and several liability of all partners',
        bestFor:
          'Local trading firms, small family enterprises, and co-founded service practices',
        keyNotes:
          'Tax-transparent structure where partners report business income individually.',
      },
      {
        name: 'Limited Partnership (Commanditaire Vennootschap, C.V.)',
        shortCode: 'C.V.',
        category: 'Partnership & Sole',
        minShareholders: '1 General Partner + 1 Limited (Silent) Partner',
        minDirectors: 'Managed solely by General Partner',
        minCapital: 'No statutory minimum capital',
        liability:
          'Unlimited for General Partner; limited to investment for Silent Partner',
        bestFor:
          'Investment funds, real estate syndicates, and joint capital ventures',
        keyNotes:
          'Silent partners cannot perform external management acts without losing limited liability protection.',
      },
      {
        name: 'Sole Proprietorship (Eenmanszaak)',
        shortCode: 'Sole Trader',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-operated',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited personal liability of the owner',
        bestFor:
          'Independent consultants, freelancers, and local small-scale businesses',
        keyNotes:
          'Fast direct registration with the Netherlands Chamber of Commerce; eligible for entrepreneur tax deductions.',
      },
      {
        name: 'Foreign Branch Office',
        shortCode: 'NL Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Authorized Branch Representative',
        minCapital: 'No separate local capital requirement',
        liability: 'Direct legal and financial liability of the foreign parent',
        bestFor:
          'Foreign companies expanding into the EU without forming a separate Dutch legal entity',
        keyNotes:
          'No notary deed required; registered directly at the Chamber of Commerce with parent charter.',
      },
      {
        name: 'Cooperative Association (Coöperatie)',
        shortCode: 'Co-op',
        category: 'Special & Non-Profit',
        minShareholders: '2+ Members',
        minDirectors: '1+ Board Members',
        minCapital: 'No statutory minimum capital',
        liability: 'Limited or excluded liability under member articles',
        bestFor:
          'Joint ventures, private equity holding structures, and international consortiums',
        keyNotes:
          'Flexible profit allocation without rigid share capital mechanics.',
      },
      {
        name: 'Foundation (Stichting)',
        shortCode: 'Foundation',
        category: 'Special & Non-Profit',
        minShareholders: 'No shareholders or members',
        minDirectors: '1+ Board Members',
        minCapital: 'No statutory minimum capital',
        liability: 'Separate legal entity with limited liability',
        bestFor:
          'Charitable causes, employee share-option trusts, and voting/economic share separation',
        keyNotes:
          'Widely used in Dutch corporate governance as an administration office holding voting shares.',
      },
    ],
    subdivisions: [
      {
        name: 'North Holland (Amsterdam)',
        hubCity: 'Amsterdam & Schiphol',
        stateTax: '19% / 25.8% National CIT · Innovation Box 9% on qualifying IP',
        filingFee: '€85.15 Chamber Registration + Notary Deed Fees',
        processingTime: '7 – 12 Business Days',
        annualObligation:
          'Chamber Annual Accounts, Beneficial Owner Register & Corporate Tax / VAT',
        regulatoryHighlight:
          'Global finance, tech headquarters, and Schiphol air-cargo gateway with 30% expat ruling support.',
        idealFor:
          'European tech HQs, holding companies, fintech, and global trading desks.',
      },
      {
        name: 'South Holland (Rotterdam & The Hague)',
        hubCity: 'Rotterdam & The Hague',
        stateTax:
          '19% / 25.8% National CIT · Article 23 Import VAT Deferment',
        filingFee: '€85.15 Chamber Registration + Notary Deed Fees',
        processingTime: '7 – 14 Business Days',
        annualObligation: 'Chamber Annual Accounts, Customs Registration & Quarterly VAT',
        regulatoryHighlight:
          'Europe’s largest deep-sea port enabling seamless customs clearance into all 27 EU member states.',
        idealFor:
          'Import/export distributors, maritime logistics, and e-commerce fulfillment.',
      },
      {
        name: 'North Brabant (Eindhoven Brainport)',
        hubCity: 'Eindhoven',
        stateTax: '19% / 25.8% National CIT · R&D Payroll Tax Credit (WBSO)',
        filingFee: '€85.15 Chamber Registration + Notary Deed Fees',
        processingTime: '7 – 14 Business Days',
        annualObligation:
          'Chamber Annual Accounts, R&D Tax Credit Filings & Corporate Tax / VAT',
        regulatoryHighlight:
          'Europe’s leading high-tech hardware, photonics, and semiconductor engineering cluster.',
        idealFor:
          'Deep-tech R&D subsidiaries, hardware engineering, and AI robotics.',
      },
    ],
    annualReturnDeadline:
      'Within 12 months of financial year-end (Chamber digital filing)',
    taxReturnDeadline:
      'Within 5 months of FY end (extendable up to 11 months via tax advisor)',
    vatDeadline: 'Last day of the month following each calendar quarter',
  },
  {
    slug: 'estonia',
    name: 'Estonia',
    isoCode: 'EE',
    flag: '🇪🇪',
    region: 'Europe',
    capitalHub: 'Tallinn · Tartu · Parnu',
    currency: 'EUR (€)',
    image: LOCAL_IMAGES.estonia,
    governingAuthority: 'Estonian Business Register (Äriregister)',
    taxAuthority: 'Estonian Tax and Customs Board (Maksu- ja Tolliamet, EMTA)',
    headlineCorporateTax: '0% on Retained Profits · 22% Only Upon Distribution',
    vatOrGst: 'VAT 24% Standard (Threshold €40,000)',
    standardTimeline: '1 – 3 Business Days (Digital e-Residency / POA)',
    foreignOwnership: '100% Foreign Ownership Permitted',
    minDirectors: '1 Management Board Member (Any nationality)',
    residentDirectorRule:
      'No Estonian resident director required; licensed Local Contact Person required if Board resides abroad',
    auditThreshold:
      'Statutory audit if meeting 2 of 3: Revenue > €5M, Assets > €2.5M, Staff > 50 (Review if 2 of 3: > €2M revenue, > €1M assets, > 24 staff)',
    indiaDtaaStatus:
      'Active India–Estonia DTAA (10% Dividends, Interest & Royalties)',
    subdivisionLabel: 'Estonian Hubs & Regions',
    summary:
      'Europe’s world-leading digital business jurisdiction. Estonia charges 0% corporate income tax on all retained and reinvested profits—taxing profits only when distributed as dividends—with 100% online company formation and EU Single Market access via e-Residency or Power of Attorney.',
    caAdvisoryNote:
      'Estonia’s distributed-profit tax model makes it exceptional for high-growth SaaS, digital agencies, and boot-strapped startups reinvesting earnings. Note that if a company is effectively managed from outside Estonia, permanent establishment rules in the founder’s home country must be carefully structured alongside Estonian substance.',
    entities: [
      {
        name: 'Private Limited Company (Osaühing, OÜ)',
        shortCode: 'OÜ',
        category: 'Company',
        minShareholders: '1+ (Individual or Corporate)',
        minDirectors: '1 Management Board Member',
        minCapital: '€0.01 minimum per share (Flexible capitalization)',
        liability: 'Limited to company share capital and assets',
        bestFor:
          'EU startups, SaaS platforms, digital agencies, e-Residency founders, and holding companies',
        keyNotes:
          '0% tax on retained earnings; can be incorporated 100% online via e-Residency card or notarized POA.',
      },
      {
        name: 'Public Limited Company (Aktsiaselts, AS)',
        shortCode: 'AS',
        category: 'Company',
        minShareholders: '1+',
        minDirectors: 'Management Board + 3-Member Supervisory Board',
        minCapital: '€25,000 minimum paid-up share capital',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Large corporations, regulated financial institutions, and Nasdaq Baltic IPO candidates',
        keyNotes:
          'Shares must be registered in the Estonian Central Securities Depository; mandatory annual audit.',
      },
      {
        name: 'General Partnership (Täisühing, TÜ)',
        shortCode: 'TÜ',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners',
        minDirectors: 'Managed jointly by General Partners',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited joint and several liability of partners',
        bestFor:
          'Small professional firms and co-owned domestic trading businesses',
        keyNotes:
          'Operates under a written partnership agreement with simplified governance.',
      },
      {
        name: 'Limited Partnership (Usaldusühing, UÜ)',
        shortCode: 'UÜ',
        category: 'Partnership & Sole',
        minShareholders: '1 General Partner + 1 Limited Partner',
        minDirectors: 'Managed by General Partner',
        minCapital: 'No statutory minimum capital',
        liability:
          'Unlimited for General Partner; capped at contribution for Limited Partner',
        bestFor:
          'Venture capital funds, angel syndicates, and passive investor structures',
        keyNotes:
          'Widely used by Baltic and European venture funds as an investment vehicle.',
      },
      {
        name: 'Sole Proprietor (Füüsilisest isikust ettevõtja, FIE)',
        shortCode: 'FIE',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-operated',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited personal liability of the individual',
        bestFor:
          'Local Estonian freelancers, artisans, and micro-entrepreneurs',
        keyNotes:
          'Simple Business Register enrollment with annual personal income and social tax filings.',
      },
      {
        name: 'Foreign Company Branch (Filiaal)',
        shortCode: 'EE Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Branch Manager (At least 1 EU/EEA or Swiss resident)',
        minCapital: 'No local capital requirement',
        liability: 'Full legal liability rests with the foreign parent company',
        bestFor:
          'Overseas enterprises offering goods or services permanently in Estonia under parent credentials',
        keyNotes:
          'Not a separate legal person; files annual accounts of the parent plus local branch tax returns.',
      },
      {
        name: 'Non-Profit Association (Mittetulundusühing, MTÜ) / Commercial Association (Tulundusühing)',
        shortCode: 'MTÜ / Co-op',
        category: 'Special & Non-Profit',
        minShareholders: '2+ Members (Non-Profit) or 5+ (Commercial Co-op)',
        minDirectors: '1+ Management Board Member',
        minCapital: 'No minimum (Non-Profit) / €2,500 (Co-op)',
        liability: 'Limited to association assets',
        bestFor:
          'Industry alliances, open-source foundations, member cooperatives, and social enterprises',
        keyNotes:
          'Eligible for public-benefit tax-exempt list status upon meeting charitable criteria.',
      },
    ],
    subdivisions: [
      {
        name: 'Tallinn & Harju County',
        hubCity: 'Tallinn',
        stateTax: '0% Retained Profit Tax · 22% Distributed Profit Tax · 24% VAT',
        filingFee: '€265 Electronic State Fee (Business Register)',
        processingTime: '1 – 3 Business Days',
        annualObligation:
          'Annual Financial Report (within 6 months of FY end), Monthly Payroll/Distribution Tax & VAT',
        regulatoryHighlight:
          'Europe’s highest startups-per-capita capital, home to digital banking, fintech, and e-Residency infrastructure.',
        idealFor:
          'EU SaaS startups, remote-first tech companies, and European commercial hubs.',
      },
      {
        name: 'Tartu Science & Innovation Hub',
        hubCity: 'Tartu',
        stateTax: '0% Retained Profit Tax · R&D Grant Eligibility',
        filingFee: '€265 Electronic State Fee',
        processingTime: '1 – 3 Business Days',
        annualObligation:
          'Annual Business Register Report & Monthly Tax Declarations',
        regulatoryHighlight:
          'University-driven deep-tech, biotech, AI engineering, and software talent cluster.',
        idealFor: 'Deep-tech R&D labs, biotech ventures, and engineering centers.',
      },
    ],
    annualReturnDeadline:
      'Annual Financial Report due within 6 months of financial year-end (June 30 for Dec 31 FY)',
    taxReturnDeadline:
      'Monthly TSD return due by the 10th of the following month (only if dividends/payroll/fringe benefits paid)',
    vatDeadline:
      'Monthly VAT return due by the 20th of the following month (mandatory above €40,000 turnover)',
  },
  {
    slug: 'russia',
    name: 'Russia',
    isoCode: 'RU',
    flag: '🇷🇺',
    region: 'Europe',
    capitalHub: 'Moscow · Saint Petersburg · Kazan · Vladivostok',
    currency: 'RUB (₽)',
    image: LOCAL_IMAGES.russia,
    governingAuthority:
      'Federal Tax Service (Federalnaya Nalogovaya Sluzhba, FNS) — Unified State Register (YGRYUL)',
    taxAuthority: 'Federal Tax Service of Russia',
    headlineCorporateTax: '25% Standard (5% Accredited IT · SEZ Incentives)',
    vatOrGst: 'VAT 20% Standard (10% Essential Goods · 0% Exports)',
    standardTimeline: '5 – 10 Business Days (Notarized & Tax Registry)',
    foreignOwnership:
      'Up to 100% Foreign Ownership Permitted (outside restricted strategic sectors)',
    minDirectors: '1 General Director (Resident or Work Permit holder)',
    residentDirectorRule:
      'General Director requires Russian residency or valid Highly Qualified Specialist (HQS) / standard work permit',
    auditThreshold:
      'Mandatory annual audit if Revenue > RUB 800M, Assets > RUB 400M, or for all Public JSCs',
    indiaDtaaStatus:
      'Active India–Russia DTAA (10% Dividends, Interest & Royalties)',
    subdivisionLabel: 'Russian Federal Hubs & SEZs',
    summary:
      'Eurasia’s largest domestic market and industrial corridor, featuring streamlined Unified State Registry incorporation, INR–RUB bilateral trade settlement corridors, Special Economic Zones (Alabuga, Technopolis Moscow), and preferential tax regimes for accredited IT and manufacturing ventures.',
    caAdvisoryNote:
      'Foreign investors incorporating in Russia must carefully verify current sector licensing, currency control procedures, and banking corridors prior to capital remittance. A Limited Liability Company offers straightforward governance with low minimum capital (RUB 10,000), while accredited IT companies and Special Economic Zone residents unlock steep corporate tax reductions.',
    entities: [
      {
        name: 'Limited Liability Company (Obshchestvo s Ogranichennoy Otvetstvennostyu, OOO)',
        shortCode: 'OOO',
        category: 'Company',
        minShareholders: '1 – 50 Participants (Individual or Corporate)',
        minDirectors: '1 General Director',
        minCapital: 'RUB 10,000 minimum charter capital (paid within 4 months)',
        liability: 'Limited to participants’ charter capital contributions',
        bestFor:
          'Foreign subsidiaries, trading companies, IT development centers, and manufacturing',
        keyNotes:
          'Most popular Russian corporate form; single-shareholder companies are permitted to wholly own another LLC following 2025 amendments.',
      },
      {
        name: 'Non-Public Joint-Stock Company (Aktsionernoye Obshchestvo, AO)',
        shortCode: 'AO',
        category: 'Company',
        minShareholders: '1+ Shareholders',
        minDirectors: '1 General Director (Optional Board of Directors)',
        minCapital: 'RUB 10,000 minimum charter capital',
        liability: 'Limited to value of owned shares',
        bestFor:
          'Joint ventures, private equity holdings, and structured investor equity classes',
        keyNotes:
          'Requires share issue registration with the Central Bank of Russia and maintenance by a licensed registrar.',
      },
      {
        name: 'Public Joint-Stock Company (Publichnoye Aktsionernoye Obshchestvo, PAO)',
        shortCode: 'PAO',
        category: 'Company',
        minShareholders: '1+ (Open public share offering)',
        minDirectors: 'Board of Directors (min 5 members) + General Director',
        minCapital: 'RUB 100,000 minimum charter capital',
        liability: 'Limited to value of owned shares',
        bestFor:
          'Large industrial groups, public market capital raises, and Moscow Exchange issuers',
        keyNotes:
          'Subject to mandatory annual audit, public financial disclosure, and corporate governance codes.',
      },
      {
        name: 'General Partnership (Polnoye Tovarishchestvo) & Limited Partnership (Tovarishchestvo na Vere)',
        shortCode: 'Partnership',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners (Commercial entities or Individual Entrepreneurs)',
        minDirectors: 'Managed by General Partners',
        minCapital: 'Agreed by partners (no fixed statutory floor)',
        liability:
          'Unlimited for General Partners; limited to contribution for Limited Partners',
        bestFor:
          'Joint industrial projects and specialist domestic commercial collaborations',
        keyNotes:
          'Less common for foreign subsidiaries than LLCs due to general partner liability exposure.',
      },
      {
        name: 'Individual Entrepreneur (Individualny Predprinimatel, IP)',
        shortCode: 'IP',
        category: 'Partnership & Sole',
        minShareholders: '1 Natural Person (Russian citizen or resident permit holder)',
        minDirectors: 'Owner-operated',
        minCapital: 'No charter capital required',
        liability: 'Unlimited personal liability across personal assets',
        bestFor:
          'Resident solo consultants, small retailers, and service contractors',
        keyNotes:
          'Eligible for the Simplified Tax System (USN: 6% on gross revenue or 15% on profit) and Patent regimes.',
      },
      {
        name: 'Accredited Branch Office of a Foreign Company (Filial)',
        shortCode: 'Foreign Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Head of Branch (under Power of Attorney)',
        minCapital: 'Funded directly by parent company',
        liability: 'Direct legal and tax liability of the foreign parent',
        bestFor:
          'Foreign corporations conducting full commercial and contract execution directly under parent name',
        keyNotes:
          'Requires formal accreditation with the Federal Tax Service (Inter-District Inspectorate No. 47).',
      },
      {
        name: 'Accredited Representative Office (Predstavitelstvo)',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Head of Representative Office',
        minCapital: 'No local charter capital',
        liability: 'Direct legal liability of the foreign parent',
        bestFor:
          'Market research, quality control, marketing liaison, and supplier coordination',
        keyNotes:
          'Strictly non-commercial; prohibited from concluding sales contracts or generating local revenue.',
      },
      {
        name: 'Non-Commercial Organization (Nekommercheskaya Organizatsiya, NKO) / Foundation',
        shortCode: 'NKO',
        category: 'Special & Non-Profit',
        minShareholders: '1+ Founders (Association, Autonomous Non-Profit, or Foundation)',
        minDirectors: '1 Executive Head / Board',
        minCapital: 'RUB 10,000 if conducting auxiliary revenue activities',
        liability: 'Separate legal entity with limited liability',
        bestFor:
          'Trade chambers, educational institutes, R&D foundations, and cultural bodies',
        keyNotes:
          'Registered through the Ministry of Justice prior to entry in the Unified State Register.',
      },
    ],
    subdivisions: [
      {
        name: 'Moscow & Technopolis Moscow SEZ',
        hubCity: 'Moscow',
        stateTax:
          '25% Standard CIT (Reduced Regional Rate in Technopolis SEZ · 5% Accredited IT)',
        filingFee: 'RUB 4,000 State Duty (Zero via Electronic Digital Filing)',
        processingTime: '5 – 7 Business Days',
        annualObligation:
          'Annual Financial Statements, Quarterly CIT/VAT, Payroll & Currency Control Filings',
        regulatoryHighlight:
          'Primary financial, corporate headquarters, legal, and high-tech SEZ ecosystem.',
        idealFor:
          'National headquarters, bilateral trade desks, accredited IT hubs, and distribution.',
      },
      {
        name: 'Saint Petersburg & Baltic Logistics Hub',
        hubCity: 'Saint Petersburg',
        stateTax: '25% Standard CIT (Preferential SEZ Industrial & Tech Rates)',
        filingFee: 'RUB 4,000 State Duty (Zero Electronic)',
        processingTime: '5 – 10 Business Days',
        annualObligation:
          'Annual Financial Statements, Quarterly Tax/VAT & Customs Compliance',
        regulatoryHighlight:
          'Major deep-sea port, pharmaceutical, engineering, and industrial SEZ cluster.',
        idealFor:
          'Pharma manufacturing, maritime logistics, industrial engineering, and R&D.',
      },
      {
        name: 'Tatarstan (Alabuga & Innopolis SEZs)',
        hubCity: 'Kazan & Innopolis',
        stateTax:
          'Reduced SEZ Profit Tax (2%–15.5% tiered) · 0% Property & Land Tax Holidays',
        filingFee: 'RUB 4,000 State Duty + SEZ Resident Application',
        processingTime: '7 – 14 Business Days',
        annualObligation:
          'Annual Financial Statements, SEZ Activity Reports & Tax Filings',
        regulatoryHighlight:
          'Russia’s highest-ranked industrial manufacturing SEZ (Alabuga) and dedicated IT city (Innopolis).',
        idealFor:
          'Heavy/light manufacturing, chemicals, automotive components, and software ventures.',
      },
    ],
    annualReturnDeadline:
      'Annual Financial Statements due to the Federal Tax Service by March 31',
    taxReturnDeadline:
      'Annual Corporate Profit Tax Return due by March 28 + Quarterly advance filings',
    vatDeadline:
      'Quarterly electronic VAT Return due by the 25th of the month following each quarter',
  },

  // =========================================================================
  // ASIA (Hong Kong, China, Thailand, Indonesia, Vietnam, Philippines — alongside India & Singapore)
  // =========================================================================
  {
    slug: 'hong-kong',
    name: 'Hong Kong',
    isoCode: 'HK',
    flag: '🇭🇰',
    region: 'Asia',
    capitalHub: 'Central · Admiralty · Kowloon · Science Park',
    currency: 'HKD (HK$)',
    image: LOCAL_IMAGES.hongkong,
    governingAuthority: 'Companies Registry (CR)',
    taxAuthority: 'Inland Revenue Department (IRD)',
    headlineCorporateTax: '8.25% (first HK$2M) · 16.5% Above · 0% Offshore',
    vatOrGst: '0% VAT / GST · 0% Capital Gains & Dividend Tax',
    standardTimeline: '2 – 4 Business Days',
    foreignOwnership: '100% Foreign Ownership Permitted',
    minDirectors: '1 Individual Director (Any nationality)',
    residentDirectorRule:
      'No Hong Kong resident director required; licensed Trust or Company Service Provider (TCSP) Company Secretary mandatory',
    auditThreshold:
      'Mandatory annual statutory audit by a Hong Kong Certified Public Accountant for ALL active companies',
    indiaDtaaStatus:
      'Active India–Hong Kong DTAA (5% Dividends · 10% Interest & Royalties)',
    subdivisionLabel: 'Hong Kong Districts & Hubs',
    summary:
      'Asia’s premier free-port trading, holding, and Greater Bay Area treasury center. Hong Kong’s territorial profits tax system taxes only Hong Kong-sourced profits at two-tier rates (8.25%/16.5%), with zero VAT/GST, zero capital gains tax, and zero dividend withholding tax.',
    caAdvisoryNote:
      'Under Hong Kong’s refined Foreign-Sourced Income Exemption (FSIE) regime, offshore passive income (dividends, interest, IP income, disposal gains) requires meeting economic substance or participation exemption tests to remain tax-exempt. Every Hong Kong company must appoint a licensed Company Secretary and complete an annual statutory CPA audit.',
    entities: [
      {
        name: 'Private Company Limited by Shares',
        shortCode: 'Private Ltd.',
        category: 'Company',
        minShareholders: '1 – 50 (Individual or Corporate)',
        minDirectors: '1 Natural Person Director (Any nationality)',
        minCapital: 'HK$1 minimum (typically HK$10,000)',
        liability: 'Limited to unpaid amount on shares held',
        bestFor:
          'Asia-Pacific trading desks, holding companies, Greater Bay Area supply chains, and fintech',
        keyNotes:
          'Fast electronic registry setup; 8.25% two-tier rate on first HK$2M of assessable profits.',
      },
      {
        name: 'Public Company Limited by Shares',
        shortCode: 'Public Ltd.',
        category: 'Company',
        minShareholders: '1+ (Over 50 shareholders permitted)',
        minDirectors: '2 Natural Person Directors minimum',
        minCapital: 'No statutory minimum (Stock Exchange rules apply if listed)',
        liability: 'Limited to unpaid amount on shares held',
        bestFor:
          'Large commercial groups, pre-IPO issuers, and publicly offered capital vehicles',
        keyNotes:
          'Permitted to invite the public to subscribe for shares; stricter disclosure rules.',
      },
      {
        name: 'Limited Partnership Fund (LPF) / General Partnership',
        shortCode: 'LPF / Partnership',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners (1 General + 1 Limited for LP/LPF)',
        minDirectors: 'Managed by General Partner / Investment Manager',
        minCapital: 'No statutory minimum capital',
        liability:
          'Unlimited for General Partners; limited to contribution for Limited Partners',
        bestFor:
          'Private equity/VC funds, law/accounting firms, and family investment syndicates',
        keyNotes:
          'Provides streamlined fund registration and unified fund tax exemptions.',
      },
      {
        name: 'Sole Proprietorship',
        shortCode: 'Sole Prop.',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-operated',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited personal liability of the proprietor',
        bestFor:
          'Local Hong Kong consultants, retail shops, and micro-traders',
        keyNotes:
          'Registered solely via a Business Registration Certificate (BRC) with the Inland Revenue Department; 7.5%/15% profits tax.',
      },
      {
        name: 'Registered Non-Hong Kong Company (Branch)',
        shortCode: 'HK Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Local Authorized Representative',
        minCapital: 'Parent company share capital applies',
        liability: 'Direct legal and financial liability of the foreign parent',
        bestFor:
          'Established multinationals operating directly under their parent balance sheet',
        keyNotes:
          'Must register under Part 16 of the Companies Ordinance (Cap. 622) within 1 month of establishing a place of business.',
      },
      {
        name: 'Representative Office',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Local Representative',
        minCapital: 'No local capital requirement',
        liability: 'Direct liability of the foreign parent corporation',
        bestFor:
          'Liaison, market promotion, and sourcing coordination without local revenue billing',
        keyNotes:
          'Obtains Business Registration Certificate; cannot enter binding sales contracts or invoice.',
      },
      {
        name: 'Company Limited by Guarantee',
        shortCode: 'CLG (Non-Profit)',
        category: 'Special & Non-Profit',
        minShareholders: '1+ Guarantor Members (No share capital)',
        minDirectors: '2 Natural Person Directors minimum',
        minCapital: 'No share capital (nominal guarantee amount)',
        liability: 'Limited to each member’s guaranteed contribution',
        bestFor:
          'Charities, chambers of commerce, industry associations, and educational bodies',
        keyNotes:
          'Eligible for Section 88 charitable tax-exempt status.',
      },
    ],
    subdivisions: [
      {
        name: 'Central & Admiralty (Hong Kong Island)',
        hubCity: 'Central Financial District',
        stateTax: '8.25% / 16.5% Territorial Profits Tax · 0% VAT/GST',
        filingFee:
          'HK$1,545 Registry e-Filing Fee (HK$1,720 Paper) + HK$2,200 Business Registration Certificate',
        processingTime: '2 – 4 Business Days',
        annualObligation:
          'Annual Return, Statutory CPA Audit, Profits Tax Return & Business Registration Renewal',
        regulatoryHighlight:
          'Global capital markets, Stock Exchange of Hong Kong, international commercial banking, and cross-border legal hub.',
        idealFor:
          'Regional holding companies, family offices, trade finance, and wealth management.',
      },
      {
        name: 'Kowloon East & Tsim Sha Tsui',
        hubCity: 'Kowloon',
        stateTax: '8.25% / 16.5% Territorial Profits Tax · 0% Customs Duties',
        filingFee: 'HK$1,545 Registry e-Filing Fee (HK$1,720 Paper) + HK$2,200 Business Registration',
        processingTime: '2 – 4 Business Days',
        annualObligation: 'Annual Return, Statutory CPA Audit & Profits Tax Return',
        regulatoryHighlight:
          'Premier supply chain, sourcing, textiles, electronics trading, and logistics corridor.',
        idealFor:
          'India–China–Global sourcing offices, e-commerce logistics, and B2B trading.',
      },
      {
        name: 'Hong Kong Science Park & Cyberport',
        hubCity: 'Sha Tin & Pok Fu Lam',
        stateTax: '8.25% / 16.5% · Up to 300% Enhanced R&D Tax Deduction',
        filingFee: 'HK$1,545 Registry e-Filing Fee (HK$1,720 Paper) + HK$2,200 Business Registration',
        processingTime: '2 – 4 Business Days',
        annualObligation: 'Annual Return, Statutory CPA Audit & Innovation Grant Reporting',
        regulatoryHighlight:
          'Government-backed AI, Web3, biotech, and fintech ecosystem with Greater Bay Area R&D connectivity.',
        idealFor:
          'Deep-tech startups, Web3/digital finance ventures, and AI research labs.',
      },
    ],
    annualReturnDeadline:
      'Form NAR1 due within 42 days of incorporation anniversary',
    taxReturnDeadline:
      '1 month from issue (first return issued ~18 months post-incorporation; extensions via CPA)',
    vatDeadline: 'Not Applicable — Hong Kong levies zero VAT, GST, or Sales Tax',
  },
  {
    slug: 'china',
    name: 'China',
    isoCode: 'CN',
    flag: '🇨🇳',
    region: 'Asia',
    capitalHub: 'Shanghai · Beijing · Shenzhen · Guangzhou',
    currency: 'CNY (¥)',
    image: LOCAL_IMAGES.china,
    governingAuthority:
      'State Administration for Market Regulation (Guojia Shichang Jiandu Guanli Zongju, SAMR)',
    taxAuthority: 'State Taxation Administration (Guojia Shuiwu Zongju, STA)',
    headlineCorporateTax: '25% Standard (15% High-Tech / 5% Small Low-Profit)',
    vatOrGst: 'VAT 13% Goods · 6% Services',
    standardTimeline: '4 – 8 Weeks',
    foreignOwnership:
      '100% Foreign Ownership via Wholly Foreign-Owned Enterprise (outside Negative List)',
    minDirectors:
      '1 Executive Director + 1 Supervisor (or Audit Committee under 2024 Company Law)',
    residentDirectorRule:
      'No Chinese residency required for Legal Representative; local physical office lease required',
    auditThreshold:
      'Mandatory annual statutory CPA audit for all Foreign-Invested Enterprises',
    indiaDtaaStatus:
      'Active India–China DTAA (10% Dividends, Interest & Royalties)',
    subdivisionLabel: 'Municipalities & Free Trade Zones',
    summary:
      'Establish a Wholly Foreign-Owned Enterprise, Joint Venture, or Representative Office for manufacturing, sourcing, or domestic RMB invoicing in Shanghai, Shenzhen, or Beijing—aligned with China’s revised 2024 Company Law (Gongsifa) five-year capital contribution rules.',
    caAdvisoryNote:
      'Under China’s revised Company Law (effective July 2024), subscribed registered capital of new foreign-owned LLCs must be fully paid in within 5 years of incorporation—so sizing initial registered capital realistically is essential. Every company requires official Corporate Seals (Gongzhang) and strict State Administration of Foreign Exchange (SAFE) compliance for dividend repatriation.',
    entities: [
      {
        name: 'Wholly Foreign-Owned Enterprise (Waishang Duzi Qiye, WFOE)',
        shortCode: 'WFOE',
        category: 'Company',
        minShareholders: '1 – 50 Foreign Shareholders',
        minDirectors: '1 Executive Director + 1 Legal Representative',
        minCapital:
          'Must be fully paid within 5 years (industry-realistic sizing)',
        liability: 'Limited to subscribed registered capital',
        bestFor:
          'Sourcing, manufacturing, local RMB sales, and independent China operations',
        keyNotes:
          'Full operational autonomy, Official Tax Invoice (Fapiao) capability, and direct staff hiring.',
      },
      {
        name: 'Foreign-Invested Joint Venture (Zhongwai Hezi Qiye)',
        shortCode: 'Joint Venture',
        category: 'Company',
        minShareholders: '1+ Foreign Investor + 1+ Chinese Corporate Partner',
        minDirectors: 'Board of Directors (or Executive Director)',
        minCapital: 'Agreed by partners; paid in within 5 years',
        liability: 'Limited to subscribed registered capital',
        bestFor:
          'Regulated Negative List sectors, local distribution alliances, and manufacturing JVs',
        keyNotes:
          'Governed by the Foreign Investment Law (Waishang Touzi Fa) with unified corporate governance rules.',
      },
      {
        name: 'Company Limited by Shares (Gufen Youxian Gongsi)',
        shortCode: 'JSC',
        category: 'Company',
        minShareholders: '1 – 200 Promoters (at least half domiciled in China)',
        minDirectors: 'Board of Directors (3+ members)',
        minCapital: 'Full paid-in capital prior to incorporation',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Large capital-intensive enterprises and mainland A-share listing candidates',
        keyNotes:
          'Supports public share issuance and institutional board governance.',
      },
      {
        name: 'Foreign-Invested Partnership Enterprise (Waishang Touzi Hehuo Qiye)',
        shortCode: 'FIPE',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners (General or Limited Partnership)',
        minDirectors: 'Managing Partner',
        minCapital: 'No statutory minimum capital',
        liability:
          'Unlimited for General Partners; limited to commitment for Limited Partners',
        bestFor:
          'RMB venture funds, Qualified Foreign Limited Partner platforms, and advisory partnerships',
        keyNotes:
          'Pass-through tax treatment at the partner level with flexible profit sharing.',
      },
      {
        name: 'Domestic Private LLC (Youxian Zeren Gongsi) / Individual Household Business (Geti Gongshanghu)',
        shortCode: 'Domestic LLC',
        category: 'Partnership & Sole',
        minShareholders: '1 – 50 Chinese Shareholders (or 1 Individual)',
        minDirectors: '1 Executive Director / Operator',
        minCapital: 'Paid-in within 5 years (LLC) / None (Individual)',
        liability:
          'Limited (Domestic LLC); Unlimited personal liability (Individual Business)',
        bestFor:
          'Local Chinese entrepreneurs and domestic-only retail or service operations',
        keyNotes:
          'Exempt from foreign investment Negative List restrictions.',
      },
      {
        name: 'Representative Office (Daibiaochu)',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent (Operating ≥ 2 Years)',
        minDirectors: '1 Chief Representative',
        minCapital: 'No registered capital',
        liability: 'Direct legal liability of the foreign parent corporation',
        bestFor:
          'Market research, quality inspection, and supplier liaison (no revenue invoicing)',
        keyNotes:
          'Prohibited from generating direct revenue or signing commercial sales contracts.',
      },
      {
        name: 'Foreign Company Branch (Financial / Specialized)',
        shortCode: 'CN Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Appointed Branch Head',
        minCapital: 'Allocated operating funds (sector-specific)',
        liability: 'Direct liability of the foreign parent company',
        bestFor:
          'Foreign banks, insurance companies, airlines, and energy exploration operators',
        keyNotes:
          'Available strictly in approved regulated sectors; most commercial firms use a Wholly Foreign-Owned Enterprise instead.',
      },
    ],
    subdivisions: [
      {
        name: 'Shanghai (incl. Lingang Free Trade Zone)',
        hubCity: 'Shanghai',
        stateTax: '25% Standard CIT (15% Lingang Key Industries)',
        filingFee: 'Zero Registry Gov Fee + Translation, Corporate Seals & Notary Costs',
        processingTime: '4 – 6 Weeks',
        annualObligation:
          'Annual CPA Audit, Corporate Tax Reconciliation, Joint Annual Report & Monthly VAT',
        regulatoryHighlight:
          'China’s international finance, regional headquarters, and premier cross-border trade gateway.',
        idealFor:
          'Asia trade hubs, multinational China HQs, and industrial distribution.',
      },
      {
        name: 'Shenzhen & Qianhai Cooperation Zone (Guangdong)',
        hubCity: 'Shenzhen',
        stateTax: '25% Standard CIT (15% Qianhai Qualifying Tech/Finance)',
        filingFee: 'Zero Registry Gov Fee + Apostille & Corporate Seals Fees',
        processingTime: '4 – 6 Weeks',
        annualObligation:
          'Annual CPA Audit, Monthly/Quarterly Tax & Foreign Exchange Reporting',
        regulatoryHighlight:
          'Global hardware prototyping, electronics supply chain, and Hong Kong Greater Bay Area link.',
        idealFor:
          'Hardware/electronics sourcing, cross-border e-commerce, and AI/robotics.',
      },
      {
        name: 'Beijing Municipality',
        hubCity: 'Beijing',
        stateTax: '25% Standard CIT (15% High-Tech Enterprise Status)',
        filingFee: 'Zero Registry Gov Fee + Apostille & Corporate Seals Fees',
        processingTime: '5 – 8 Weeks',
        annualObligation:
          'Annual CPA Audit, Tax Filings & Annual Foreign Investment Report',
        regulatoryHighlight:
          'Regulatory, enterprise software, state-enterprise partnerships, and Zhongguancun R&D center.',
        idealFor:
          'Enterprise technology, regulatory advisory, and R&D subsidiaries.',
      },
    ],
    annualReturnDeadline: 'SAMR & MOFCOM Joint Annual Report due by June 30',
    taxReturnDeadline:
      'Annual CIT reconciliation due by May 31 + Quarterly provisional filings',
    vatDeadline:
      'Monthly (General Taxpayer) or Quarterly (Small-Scale) by the 15th of the following month',
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    isoCode: 'TH',
    flag: '🇹🇭',
    region: 'Asia',
    capitalHub: 'Bangkok · Eastern Economic Corridor (EEC) · Chiang Mai',
    currency: 'THB (฿)',
    image: LOCAL_IMAGES.thailand,
    governingAuthority:
      'Department of Business Development (Krom Phatthana Thurakit Kan Kha, DBD) & Board of Investment (BOI)',
    taxAuthority: 'Revenue Department of Thailand (Krom Sanphakon)',
    headlineCorporateTax: '20% Standard (0% up to 8 Yrs under Board of Investment)',
    vatOrGst: 'VAT 7% Standard (Threshold THB 1.8M)',
    standardTimeline: '7 – 14 Business Days (4 – 8 Wks for BOI)',
    foreignOwnership:
      '100% via Board of Investment Promotion or Foreign Business License (49% default for restricted services)',
    minDirectors: '1 Director (Any nationality)',
    residentDirectorRule:
      'No Thai resident director required; Work Permit needed to sign locally in Thailand',
    auditThreshold:
      'Mandatory annual CPA audit for ALL registered Thai companies',
    indiaDtaaStatus:
      'Active India–Thailand DTAA (10% Royalties · 15%–25% Dividends)',
    subdivisionLabel: 'Thai Regions & Economic Corridors',
    summary:
      'Southeast Asia’s premier automotive, food-tech, and tourism hub. Foreign software, digital platforms, and high-value manufacturers can obtain Board of Investment promotion for 100% foreign ownership and up to 8-year corporate tax holidays.',
    caAdvisoryNote:
      'Under Thailand’s Foreign Business Act (FBA), majority-foreign ownership in most service and trading businesses requires either a Foreign Business License (FBL) or Board of Investment promotion. Never use informal nominee shareholders—structure cleanly via Board of Investment, Foreign Business License, or applicable treaty routes.',
    entities: [
      {
        name: 'Private Limited Company (Borisat Chamkat)',
        shortCode: 'Co., Ltd.',
        category: 'Company',
        minShareholders: '2 Promoters / Shareholders',
        minDirectors: '1 Director',
        minCapital:
          'THB 2M per foreign work permit (THB 1M–3M+ for BOI; THB 3M for Foreign Business License)',
        liability: 'Limited to unpaid amount on shares subscribed',
        bestFor:
          'Tech hubs, manufacturing, hospitality, and regional commercial subsidiaries',
        keyNotes:
          'Board of Investment promotion unlocks 100% foreign equity, corporate tax holidays, and fast-track visas.',
      },
      {
        name: 'Public Limited Company (Borisat Mahachon Chamkat)',
        shortCode: 'Public PLC',
        category: 'Company',
        minShareholders: '15+ Founding Promoters',
        minDirectors: '5+ Directors (at least half residing in Thailand)',
        minCapital: 'No statutory floor (Stock Exchange listing rules apply)',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Large domestic conglomerates and Stock Exchange of Thailand issuers',
        keyNotes:
          'Permitted to offer shares and debentures publicly under Securities and Exchange Commission supervision.',
      },
      {
        name: 'Registered Limited Partnership (Hang Hun Suan Chamkat) / Ordinary Partnership (Hang Hun Suan Saman)',
        shortCode: 'Partnership',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners',
        minDirectors: '1 Managing Partner (Unlimited liability)',
        minCapital: 'No statutory minimum capital',
        liability:
          'Unlimited for General Partners; capped at contribution for Limited Partners',
        bestFor:
          'Thai domestic trading businesses, contractors, and family-owned SMEs',
        keyNotes:
          'Registered Limited Partnerships hold separate juristic person status under the business registry.',
      },
      {
        name: 'Sole Proprietorship',
        shortCode: 'Sole Prop.',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-operated',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited personal liability of the owner',
        bestFor:
          'Thai resident freelancers, local retail outlets, and small service businesses',
        keyNotes:
          'Generally restricted to Thai citizens (or eligible treaty nationals); taxed under personal income rates.',
      },
      {
        name: 'Foreign Branch Office',
        shortCode: 'TH Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Resident Branch Manager',
        minCapital: 'Minimum THB 3M inward remittance under Foreign Business License',
        liability: 'Direct legal and financial liability of the foreign parent',
        bestFor:
          'Foreign companies executing specific commercial contracts or infrastructure projects in Thailand',
        keyNotes:
          'Requires a Foreign Business License for restricted activities; taxed on Thailand-sourced profits.',
      },
      {
        name: 'Representative Office / Regional Office',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Resident Manager',
        minCapital: 'THB 2M – 3M inward remittance schedule',
        liability: 'Direct liability of the foreign parent corporation',
        bestFor:
          'Sourcing goods, quality inspection, and regional subsidiary coordination',
        keyNotes:
          'Strictly non-revenue generating; 100% foreign-owned without requiring a Foreign Business License.',
      },
      {
        name: 'International Business Center (IBC)',
        shortCode: 'IBC HQ',
        category: 'Special & Non-Profit',
        minShareholders: 'Thai-incorporated Private Limited Company serving group affiliates',
        minDirectors: '1+ Directors (min 10 skilled staff; 5 for treasury)',
        minCapital: 'THB 10M minimum paid-up capital + THB 60M annual local spend',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Multinational ASEAN headquarters, shared services, and group treasury centers',
        keyNotes:
          'Provides reduced 3%–8% Corporate Income Tax on qualifying regional HQ service income and 15% flat expat tax.',
      },
    ],
    subdivisions: [
      {
        name: 'Bangkok Metropolitan Region',
        hubCity: 'Bangkok',
        stateTax: '20% CIT (0% under BOI) · 7% VAT',
        filingFee: 'THB 5,500 Flat Registry Registration Fee',
        processingTime: '7 – 12 Business Days',
        annualObligation:
          'Annual CPA Audit, Electronic Financial Filing, Half-Year & Annual Corporate Tax Returns',
        regulatoryHighlight:
          'Commercial, fintech, retail, and digital/software headquarters center.',
        idealFor:
          'Digital platforms, fintech, enterprise sales, and regional headquarters.',
      },
      {
        name: 'Eastern Economic Corridor (EEC)',
        hubCity: 'Chonburi, Rayong & Chachoengsao',
        stateTax:
          'Up to 50% Additional CIT Reduction Post-Tax Holiday · 17% Flat Expat Personal Tax',
        filingFee: 'THB 5,500 Registry Fee + Investment Promotion Application',
        processingTime: '4 – 8 Weeks (Investment Promotion)',
        annualObligation:
          'Annual CPA Audit, Investment Compliance Report & Monthly VAT / Withholding Tax',
        regulatoryHighlight:
          'Thailand’s flagship EV, robotics, aviation, and smart-electronics industrial corridor.',
        idealFor:
          'EV manufacturing, industrial robotics, electronics, and smart logistics.',
      },
      {
        name: 'Chiang Mai & Phuket Hubs',
        hubCity: 'Chiang Mai & Phuket',
        stateTax: '20% CIT (Investment incentives for digital/wellness) · 7% VAT',
        filingFee: 'THB 5,500 Registry Fee',
        processingTime: '7 – 14 Business Days',
        annualObligation:
          'Annual CPA Audit, Monthly Withholding Tax & Monthly Value Added Tax',
        regulatoryHighlight:
          'Growing software engineering (Chiang Mai) and international hospitality/wellness investment centers.',
        idealFor:
          'Software studios, hospitality management, and international tourism ventures.',
      },
    ],
    annualReturnDeadline:
      'AGM within 4 months of FY end; Audited accounts filed within 1 month of AGM',
    taxReturnDeadline:
      'Annual PND 50 within 150 days of FY end + Mid-Year PND 51 within 2 months of mid-year',
    vatDeadline:
      'Monthly PP 30 VAT & Withholding Tax filings by the 15th (23rd e-filing) of the next month',
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    isoCode: 'ID',
    flag: '🇮🇩',
    region: 'Asia',
    capitalHub: 'Jakarta · Bali · Surabaya · Batam FTZ',
    currency: 'IDR (Rp)',
    image: LOCAL_IMAGES.indonesia,
    governingAuthority:
      'Ministry of Law (Kementerian Hukum) & Ministry of Investment (BKPM · Risk-Based Online Single Submission, OSS-RBA)',
    taxAuthority: 'Directorate General of Taxes (Direktorat Jenderal Pajak, DJP)',
    headlineCorporateTax: '22% Standard (11% SME on first Rp 4.8B)',
    vatOrGst: 'VAT 11% Effective (General Goods/Services) · 12% Luxury Goods',
    standardTimeline: '2 – 4 Weeks',
    foreignOwnership:
      'Up to 100% via Foreign-Owned LLC (Positive Investment List)',
    minDirectors: '1 Director + 1 Commissioner (2 Shareholders min)',
    residentDirectorRule:
      'Resident Director (Limited Stay Permit (KITAS) holder or Indonesian national) needed for tax ID & banking operations',
    auditThreshold:
      'Mandatory if Assets/Turnover ≥ IDR 50B, public/financial sector, or shareholder-mandated',
    indiaDtaaStatus:
      'Active India–Indonesia DTAA (10% Dividends, Interest & Royalties)',
    subdivisionLabel: 'Indonesian Provinces & FTZs',
    summary:
      'ASEAN’s largest consumer market (280M+ population) opened wide under the Positive Investment List. Establish a Foreign-Owned Limited Liability Company via the Risk-Based Online Licensing system across Jakarta, Bali, and Batam.',
    caAdvisoryNote:
      'Under Ministry of Investment Regulation No. 5 of 2025, a Foreign-Owned LLC requires minimum paid-up capital of IDR 2.5 billion per company (reduced from IDR 10 billion) alongside a total investment plan exceeding IDR 10 billion per 5-digit Standard Business Classification Code (KBLI) (excluding land & buildings)—and must submit mandatory quarterly Investment Activity Reports even during pre-revenue phases.',
    entities: [
      {
        name: 'Foreign-Owned Limited Liability Company (Perseroan Terbatas Penanaman Modal Asing, PT PMA)',
        shortCode: 'PT PMA',
        category: 'Company',
        minShareholders: '2 Shareholders (Individual or Foreign Corp)',
        minDirectors: '1 Director + 1 Board Commissioner',
        minCapital:
          'IDR 2.5 Billion (~$155k) minimum paid-up capital + > IDR 10B investment plan',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Full commercial operations, tech platforms, manufacturing, and hospitality in Indonesia',
        keyNotes:
          'Grants Business Identification Number (Nomor Induk Berusaha, NIB), import rights, and Investor Stay Permit eligibility.',
      },
      {
        name: 'Local Limited Liability Company (Perseroan Terbatas, PT)',
        shortCode: 'PT',
        category: 'Company',
        minShareholders: '2 Indonesian Citizens or Local Entities',
        minDirectors: '1 Director + 1 Board Commissioner',
        minCapital: 'Flexible (IDR 50M+ recommended for standard tier)',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Domestic Indonesian enterprises and sectors reserved for 100% local ownership',
        keyNotes:
          'Lower capital floor than Foreign-Owned LLCs; eligible for small-business tax incentives.',
      },
      {
        name: 'Public Limited Company (Perseroan Terbatas Terbuka, PT Tbk)',
        shortCode: 'PT Tbk',
        category: 'Company',
        minShareholders: '300+ Shareholders (for Stock Exchange public status)',
        minDirectors: '2+ Directors + 2+ Commissioners (incl. Independent)',
        minCapital: 'IDR 3 Billion minimum paid-up capital',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Large corporations and Indonesia Stock Exchange public listings',
        keyNotes:
          'Eligible for a 3% corporate tax rate reduction when ≥40% shares trade publicly.',
      },
      {
        name: 'Individual Micro/Small Company (Perseroan Perorangan)',
        shortCode: 'Single-Member Co.',
        category: 'Partnership & Sole',
        minShareholders: '1 Indonesian Citizen Founder',
        minDirectors: 'Founder serves as sole Director',
        minCapital: 'No statutory minimum (Micro/Small thresholds apply)',
        liability: 'Limited to company assets',
        bestFor:
          'Local Indonesian solo founders and micro/small digital businesses',
        keyNotes:
          'Incorporated online via a simple Ministry of Law declaration without a notary deed.',
      },
      {
        name: 'Limited Partnership (Commanditaire Vennootschap, CV) / General Partnership (Firma)',
        shortCode: 'CV / Firma',
        category: 'Partnership & Sole',
        minShareholders: '2+ Indonesian Citizens',
        minDirectors: '1 Active Managing Partner + 1 Silent Partner',
        minCapital: 'No statutory minimum capital',
        liability:
          'Unlimited for Active Partner; limited to contribution for Silent Partner',
        bestFor:
          'Local trading firms, contractors, and family-run domestic businesses',
        keyNotes:
          'Restricted to Indonesian nationals; simpler accounting than full corporations.',
      },
      {
        name: 'Foreign Company Representative Office (Kantor Perwakilan Perusahaan Asing, KPPA / KP3A)',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Chief Representative (Residing in Indonesia)',
        minCapital: 'No minimum capital requirement',
        liability: 'Direct legal liability of the foreign parent corporation',
        bestFor:
          'Market research, supplier coordination, and exploring Indonesia before full LLC investment',
        keyNotes:
          'Cannot invoice local customers or generate revenue inside Indonesia.',
      },
      {
        name: 'Foreign Construction Representative Office (BUJKA)',
        shortCode: 'Sector Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Qualified Large Foreign Engineering/Energy Parent',
        minDirectors: '1 Chief Representative',
        minCapital: 'Sector-specific qualification & local JV requirement',
        liability: 'Direct liability of the foreign parent corporation',
        bestFor:
          'Large infrastructure EPC contractors bidding on Indonesian projects in joint operation',
        keyNotes:
          'Permitted to execute high-value construction contracts through a Joint Operation with a local firm.',
      },
    ],
    subdivisions: [
      {
        name: 'Jakarta Capital Region',
        hubCity: 'Jakarta (SCBD & Mega Kuningan)',
        stateTax: '22% National CIT · 11% Effective VAT (12% Luxury Goods)',
        filingFee: 'Notary Deed + Risk-Based Business License Processing',
        processingTime: '2 – 3 Weeks',
        annualObligation:
          'Quarterly Investment Reports, Monthly Tax/VAT & Annual Corporate Tax Return',
        regulatoryHighlight:
          'Indonesia’s financial, enterprise tech, unicorn startup, and regulatory capital.',
        idealFor:
          'Fintech, SaaS, FMCG distribution, and Indonesian headquarters.',
      },
      {
        name: 'Bali Province',
        hubCity: 'Denpasar, Badung & Ubud',
        stateTax: '22% CIT · 10% Local Hospitality Tax',
        filingFee: 'Notary Deed + Risk-Based Business License Processing',
        processingTime: '2 – 4 Weeks',
        annualObligation:
          'Quarterly Investment Reports, Monthly Tax Returns & Annual Corporate Return',
        regulatoryHighlight:
          'Premier international hospitality, boutique real estate, wellness, and remote digital hub.',
        idealFor:
          'Hospitality management, villa development, creative agencies, and wellness brands.',
      },
      {
        name: 'Batam & Bintan Free Trade Zone (Riau Islands)',
        hubCity: 'Batam (45 mins from Singapore)',
        stateTax: '0% Import Duty & VAT Exemptions on Export Manufacturing',
        filingFee: 'Notary Deed + Batam Free Trade Zone Licensing',
        processingTime: '3 – 5 Weeks',
        annualObligation:
          'Quarterly Investment Reports, Free Zone Customs Reporting & Annual Return',
        regulatoryHighlight:
          'Strategic Singapore+1 manufacturing, data-center, and ship-building Free Trade Zone.',
        idealFor:
          'Export manufacturing, hyperscale data centers, and electronics assembly.',
      },
    ],
    annualReturnDeadline:
      'Quarterly Investment Activity Reports due 10th of Apr, Jul, Oct, Jan',
    taxReturnDeadline: 'Annual Corporate Tax Return due by April 30',
    vatDeadline:
      'Monthly VAT & Withholding Tax filings by the 20th / end of the following month',
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    isoCode: 'VN',
    flag: '🇻🇳',
    region: 'Asia',
    capitalHub: 'Ho Chi Minh City · Hanoi · Da Nang',
    currency: 'VND (₫)',
    image: LOCAL_IMAGES.vietnam,
    governingAuthority:
      'Department of Planning and Investment (So Ke hoach va Dau tu, DPI)',
    taxAuthority: 'General Department of Taxation (Tong cuc Thue, GDT)',
    headlineCorporateTax: '20% Standard · 15%/17% SME Tiers · 10% Tech Incentives',
    vatOrGst: 'VAT 10% Standard (8% Reduced Rate through Dec 2026)',
    standardTimeline: '4 – 6 Weeks (Investment & Enterprise Certificates)',
    foreignOwnership:
      '100% Foreign Ownership Permitted in IT, Consulting & Manufacturing',
    minDirectors: '1 Legal Representative residing in Vietnam',
    residentDirectorRule:
      'At least 1 Legal Representative must reside in Vietnam (or authorize proxy during absence)',
    auditThreshold:
      'Mandatory annual independent CPA audit for ALL Foreign-Invested Enterprises',
    indiaDtaaStatus:
      'Active India–Vietnam DTAA (10% Dividends, Interest & Royalties)',
    subdivisionLabel: 'Vietnamese Municipalities',
    summary:
      'One of Asia’s fastest-growing manufacturing and software engineering hubs. Foreign investors obtain an Investment Registration Certificate (Giay Chung nhan Dang ky Dau tu, IRC) and Enterprise Registration Certificate (Giay Chung nhan Dang ky Doanh nghiep, ERC) with tiered SME tax rates under Corporate Income Tax Law No. 67/2025/QH15 and tax holidays for software production and industrial parks.',
    caAdvisoryNote:
      'Subscribed charter capital MUST be remitted into the Vietnamese company’s Direct Investment Capital Account (DICA) strictly within 90 days of Enterprise Registration Certificate issuance. Under Corporate Income Tax Law No. 67/2025/QH15, qualifying independent small enterprises pay 15% (revenue ≤ VND 3B) or 17% (VND 3B–50B), while software production companies can qualify for a 10% rate for 15 years (including 4 years at 0% and 9 years at 5%).',
    entities: [
      {
        name: 'Single-Member Limited Liability Company (Cong ty TNHH Mot Thanh vien)',
        shortCode: 'Single LLC',
        category: 'Company',
        minShareholders: '1 Owner (Foreign Individual or Parent Corp)',
        minDirectors: '1 Resident Legal Representative',
        minCapital:
          'No statutory floor for most sectors (must cover 12-mo runway; paid within 90 days)',
        liability: 'Limited to charter capital committed',
        bestFor:
          '100% wholly foreign-owned software centers, export factories, and subsidiaries',
        keyNotes:
          'Streamlined single-owner governance; cannot issue public shares.',
      },
      {
        name: 'Multi-Member Limited Liability Company (Cong ty TNHH Hai Thanh vien tro len)',
        shortCode: 'Multi LLC',
        category: 'Company',
        minShareholders: '2 – 50 Members (Foreign or Local)',
        minDirectors: 'Members’ Council + 1 Resident Legal Representative',
        minCapital: 'Paid-in within 90 days of enterprise certificate issuance',
        liability: 'Limited to each member’s contributed capital',
        bestFor:
          'Co-founded subsidiaries, foreign-local joint ventures, and SME groups',
        keyNotes:
          'Capital transfer requires right-of-first-refusal offer to existing members.',
      },
      {
        name: 'Joint-Stock Company (Cong ty Co phan, CTCP)',
        shortCode: 'JSC',
        category: 'Company',
        minShareholders: '3+ Founding Shareholders (No upper cap)',
        minDirectors: 'Board of Management + Resident Legal Representative',
        minCapital: 'Paid-in within 90 days of enterprise registration',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Venture-backed startups, multi-investor projects, and Vietnam stock exchange listings',
        keyNotes:
          'Only structure permitted to issue multiple share classes, bonds, and employee stock options.',
      },
      {
        name: 'Partnership Company (Cong ty Hop danh)',
        shortCode: 'Partnership',
        category: 'Partnership & Sole',
        minShareholders: '2+ Individual Unlimited Partners (optional Limited Partners)',
        minDirectors: 'Managed by Unlimited Partners',
        minCapital: 'Agreed in partnership charter',
        liability:
          'Unlimited for General Partners; limited to contribution for Limited Partners',
        bestFor:
          'Licensed professional practices (law, audit, architecture, and advisory firms)',
        keyNotes:
          'General Partners must be natural persons and cannot simultaneously own a Private Enterprise.',
      },
      {
        name: 'Private Enterprise / Sole Proprietorship (Doanh nghiep Tu nhan, DNTN)',
        shortCode: 'Sole Enterprise',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-managed',
        minCapital: 'Declared investment capital by owner',
        liability: 'Unlimited personal liability across all personal assets',
        bestFor:
          'Domestic Vietnamese solo business owners and small family enterprises',
        keyNotes:
          'No separate legal personality; each individual may own only one Private Enterprise.',
      },
      {
        name: 'Foreign Representative Office (Van phong Dai dien)',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent (Operating ≥ 1 Year)',
        minDirectors: '1 Chief Representative',
        minCapital: 'No charter capital requirement',
        liability: 'Direct legal liability of the foreign parent company',
        bestFor:
          'Market exploration, quality control, and supplier liaison across Vietnam',
        keyNotes:
          'Fastest market entry (~3–4 weeks); cannot invoice revenue or execute commercial sales.',
      },
      {
        name: 'Foreign Company Branch (Chi nhanh) & Business Cooperation Contract (Hop dong Hop tac Kinh doanh, BCC)',
        shortCode: 'Branch / BCC',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent (Operating ≥ 5 Years for Branch)',
        minDirectors: '1 Resident Branch Director',
        minCapital: 'Sector-dependent operating allocation',
        liability: 'Direct liability of the foreign parent',
        bestFor:
          'Foreign banks/law firms (Branch) or project revenue-sharing without forming an entity (BCC)',
        keyNotes:
          'Branches are licensed mainly in finance, legal, and specialized trade; Business Cooperation Contracts require an Investment Registration Certificate.',
      },
    ],
    subdivisions: [
      {
        name: 'Ho Chi Minh City',
        hubCity: 'Ho Chi Minh City',
        stateTax:
          '20% CIT (4-yr 0% / 9-yr 5% for qualifying software production)',
        filingFee: 'Planning Department Statutory Fees + Investment & Enterprise Dossier',
        processingTime: '4 – 6 Weeks',
        annualObligation:
          'Annual CPA Audit, Corporate Tax Finalization, Quarterly VAT & Investment Reports',
        regulatoryHighlight:
          'Vietnam’s commercial, startup, fintech, and southern industrial export powerhouse.',
        idealFor:
          'SaaS engineering teams, e-commerce, consumer brands, and regional trading.',
      },
      {
        name: 'Hanoi & Northern Industrial Belt',
        hubCity: 'Hanoi & Hai Phong',
        stateTax:
          '20% CIT · Industrial Zone Tax Holidays (2-yr 0% + 4-yr 10%)',
        filingFee: 'Planning Department Statutory Fees + Investment & Enterprise Dossier',
        processingTime: '4 – 6 Weeks',
        annualObligation: 'Annual CPA Audit, Corporate Tax Finalization & Social Insurance',
        regulatoryHighlight:
          'Northern electronics supply chain, deep-water port, and policy center.',
        idealFor:
          'Electronics manufacturing, telecom R&D, and infrastructure consulting.',
      },
      {
        name: 'Da Nang (Central Vietnam Tech Hub)',
        hubCity: 'Da Nang Hi-Tech Park',
        stateTax: '10% CIT for 15 Yrs in Hi-Tech Park · Land Lease Incentives',
        filingFee: 'Planning Department / Hi-Tech Park Authority Fees',
        processingTime: '4 – 5 Weeks',
        annualObligation: 'Annual CPA Audit, Tax Finalization & Park Compliance',
        regulatoryHighlight:
          'Fast-growing semiconductor design, software outsourcing, and Free Trade Zone pilot city.',
        idealFor: 'IC design, software delivery centers, and high-tech R&D.',
      },
    ],
    annualReturnDeadline:
      'Annual Audited Financial Statements & Statistical Reports due within 90 days of FY end',
    taxReturnDeadline:
      'Annual CIT Finalization within 90 days of FY end (March 31) + Quarterly provisional payments',
    vatDeadline:
      'Quarterly (end of first month after quarter) or Monthly (20th of next month)',
  },
  {
    slug: 'philippines',
    name: 'Philippines',
    isoCode: 'PH',
    flag: '🇵🇭',
    region: 'Asia',
    capitalHub: 'Metro Manila (BGC/Makati) · Cebu · Clark Freeport',
    currency: 'PHP (₱)',
    image: LOCAL_IMAGES.philippines,
    governingAuthority:
      'Securities and Exchange Commission (SEC) & Philippine Economic Zone Authority (PEZA)',
    taxAuthority: 'Bureau of Internal Revenue (BIR)',
    headlineCorporateTax:
      '25% Standard (20% MSME & Enhanced Deductions · 5% Special Corporate Tax)',
    vatOrGst: 'VAT 12% Standard (Threshold PHP 3M · 0% Qualifying Exports)',
    standardTimeline: '3 – 6 Weeks',
    foreignOwnership:
      '100% Foreign Ownership for Export Enterprises (≥70% export) or $200k Domestic',
    minDirectors: '1 (One Person Corp) or 2–15 Directors',
    residentDirectorRule:
      'Resident Corporate Secretary (Filipino citizen) & Resident Treasurer mandatory',
    auditThreshold:
      'Mandatory CPA audit if Total Assets/Liabilities > PHP 3M (SEC Memorandum Circular 4/2026) or Gross Annual Sales > PHP 3M',
    indiaDtaaStatus:
      'Active India–Philippines DTAA (15%–20% Dividends · 15% Royalties)',
    subdivisionLabel: 'Philippine Regions & Ecozones',
    summary:
      'World-leading English-speaking BPO, IT-BPM, and shared services hub. Export-oriented foreign companies qualify for 100% foreign equity with minimal capital plus Economic Zone Income Tax Holidays (4–7 years) and a 5% Special Corporate Income Tax under the CREATE MORE Act.',
    caAdvisoryNote:
      'Domestic-market foreign corporations require USD 200,000 paid-in capital (reducible to USD 100,000 for advanced tech/50+ Filipino employees), whereas Export Market Enterprises (exporting ≥70% of services or goods) can incorporate 100% foreign-owned with nominal capital (e.g. PHP 5,000–50,000).',
    entities: [
      {
        name: 'Domestic Stock Corporation (Subsidiary)',
        shortCode: 'Domestic Corp.',
        category: 'Company',
        minShareholders: '2 – 15 Incorporators (Individual or Corporate)',
        minDirectors:
          '2 – 15 Directors (+ Filipino Corp. Secretary & Resident Treasurer)',
        minCapital:
          'Nominal for ≥70% Export entities; $200,000 for Domestic Market',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'IT-BPM / BPO centers, SaaS delivery teams, shared services, and local sales',
        keyNotes:
          'Eligible for Economic Zone / Board of Investments CREATE MORE tax holidays and 0% VAT on qualifying export services.',
      },
      {
        name: 'One Person Corporation',
        shortCode: 'OPC',
        category: 'Company',
        minShareholders: '1 Single Stockholder (Natural Person, Trust, or Estate)',
        minDirectors: '1 Single Director (+ Nominee & Alternate Nominee)',
        minCapital:
          'No statutory minimum for export/local (Foreign Domestic rules apply)',
        liability: 'Limited to corporate assets (separate juridical entity)',
        bestFor:
          'Solo founders, independent foreign investors, and boutique advisory firms',
        keyNotes:
          'No corporate bylaws required; streamlined annual filings under the Revised Corporation Code.',
      },
      {
        name: 'General & Limited Partnership',
        shortCode: 'Partnership',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners',
        minDirectors: 'Managed by General Partners',
        minCapital: 'PHP 3,000+ requires Commission registration ($200k if foreign domestic)',
        liability:
          'Unlimited for General Partners; limited to contribution for Limited Partners',
        bestFor:
          'Professional partnerships (accounting, law, engineering) and local joint businesses',
        keyNotes:
          'General Professional Partnerships enjoy pass-through income tax exemption.',
      },
      {
        name: 'Sole Proprietorship',
        shortCode: 'Sole Prop.',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-operated',
        minCapital: 'No statutory minimum (Trade Department registration)',
        liability: 'Unlimited personal liability of the proprietor',
        bestFor:
          'Local Filipino entrepreneurs, freelancers, and retail shops',
        keyNotes:
          'Registered via the Department of Trade and Industry (DTI); fastest local setup.',
      },
      {
        name: 'Philippine Branch Office',
        shortCode: 'PH Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Resident Agent in the Philippines',
        minCapital: '$200,000 inward remittance (or export exemption)',
        liability: 'Direct legal and financial liability of the foreign parent',
        bestFor:
          'Multinationals operating a direct commercial extension of their overseas parent',
        keyNotes:
          '15% branch profit remittance tax (exempt for Economic Zone-registered export branches).',
      },
      {
        name: 'Representative Office',
        shortCode: 'Rep. Office',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '1 Resident Agent',
        minCapital: '$30,000 initial inward remittance for operating costs',
        liability: 'Direct liability of the foreign parent corporation',
        bestFor:
          'Quality control, product promotion, and information dissemination',
        keyNotes:
          'Cannot derive income inside the Philippines; exempt from corporate income tax and VAT.',
      },
      {
        name: 'Regional Headquarters / Regional Operating HQ',
        shortCode: 'RHQ / ROHQ',
        category: 'Foreign & Office',
        minShareholders: 'Multinational Parent with Asia-Pacific Affiliates',
        minDirectors: '1 Resident Agent',
        minCapital: '$50,000 annual remittance (RHQ) / $200,000 one-time (ROHQ)',
        liability: 'Direct liability of the foreign parent corporation',
        bestFor:
          'Regional supervision, shared back-office, and APAC affiliate coordination',
        keyNotes:
          'Regional Headquarters is non-revenue & tax-exempt; Regional Operating HQ can bill affiliates and is taxed at the regular 25% rate.',
      },
      {
        name: 'Non-Stock / Non-Profit Corporation',
        shortCode: 'Non-Stock Corp.',
        category: 'Special & Non-Profit',
        minShareholders: '5 – 15 Trustees (No share capital)',
        minDirectors: 'Board of Trustees',
        minCapital: 'PHP 1,000,000 minimum contribution (for Foundations)',
        liability: 'Limited to corporate assets',
        bestFor:
          'Foundations, charitable organizations, NGOs, and industry associations',
        keyNotes:
          'No part of net income is distributable as dividends to trustees or members.',
      },
    ],
    subdivisions: [
      {
        name: 'Metro Manila (Makati & BGC Taguig)',
        hubCity: 'Makati & Bonifacio Global City',
        stateTax:
          '25% National CIT (5% Special Tax / Tax Holiday in IT Parks) · Local Business Permit',
        filingFee: 'Commission Filing + Mayor’s Permit & Revenue Registration',
        processingTime: '3 – 6 Weeks',
        annualObligation:
          'General Information Sheet, Audited Financial Statements, Annual Income Tax, VAT & Mayor’s Renewal',
        regulatoryHighlight:
          'Premier financial, enterprise IT-BPM, and multinational headquarters district.',
        idealFor:
          'Global Capability Centers, BPO/KPO operations, fintech, and regional sales.',
      },
      {
        name: 'Cebu IT Park & Mactan Ecozone',
        hubCity: 'Cebu City',
        stateTax: '25% CIT · Income Tax Holiday (4–7 Yrs) + 5% Special Corporate Tax',
        filingFee: 'Commission Filing + Economic Zone Registration',
        processingTime: '4 – 7 Weeks',
        annualObligation:
          'General Information Sheet, Audited Accounts, Ecozone Reports & Tax Filings',
        regulatoryHighlight:
          'Top Visayas software engineering, voice/non-voice BPM, and light manufacturing center.',
        idealFor:
          'Software engineering centers, customer operations, and export manufacturing.',
      },
      {
        name: 'Clark Freeport Zone (Pampanga)',
        hubCity: 'Clark',
        stateTax: '5% Gross Income Earned Special Tax · Duty-Free Imports',
        filingFee: 'Clark Development Corporation Freeport Lease & Registration Fees',
        processingTime: '4 – 6 Weeks',
        annualObligation: 'Freeport Compliance, Audited Financial Statements & Tax Filings',
        regulatoryHighlight:
          'Dedicated international airport freeport with lower attrition and seamless customs.',
        idealFor:
          'Aviation MRO, logistics, BPO campuses, and export assembly.',
      },
    ],
    annualReturnDeadline:
      'SEC General Information Sheet (GIS) within 30 days of AGM; Audited FS within 120 days of FY end',
    taxReturnDeadline:
      'Annual BIR Income Tax Return (Form 1702) due by April 15 (15th day of 4th month)',
    vatDeadline:
      'Quarterly BIR Form 2550Q within 25 days after quarter end + Monthly withholding tax',
  },

  // =========================================================================
  // AFRICA (Mauritius)
  // =========================================================================
  {
    slug: 'mauritius',
    name: 'Mauritius',
    isoCode: 'MU',
    flag: '🇲🇺',
    region: 'Africa',
    capitalHub: 'Port Louis · Ebene Cybercity',
    currency: 'MUR / USD',
    image: LOCAL_IMAGES.mauritius,
    governingAuthority:
      'Corporate and Business Registration Department (CBRD) & Financial Services Commission (FSC)',
    taxAuthority: 'Mauritius Revenue Authority (MRA)',
    headlineCorporateTax:
      '15% Standard (+ 2% Corporate Climate Responsibility Levy > MUR 50M) · 3% Effective GBC Partial Exemption',
    vatOrGst: 'VAT 15% (0% on Export Services)',
    standardTimeline: '5 – 12 Business Days',
    foreignOwnership: '100% Foreign Ownership Permitted',
    minDirectors: '2 Resident Directors (Global Business) / 1 Resident Director (Domestic)',
    residentDirectorRule:
      'Global Business Company requires 2 Mauritian-resident directors & Commission-licensed Management Company',
    auditThreshold:
      'Mandatory annual IFRS audit for ALL Global Business Companies',
    indiaDtaaStatus:
      'Active India–Mauritius DTAA (5%–15% Dividends · 7.5% Interest · African Treaty Network)',
    subdivisionLabel: 'Mauritian Business Hubs',
    summary:
      'Africa’s premier OECD-whitelisted International Financial Centre, featuring an 80% partial exemption (3% effective tax on qualifying foreign dividends, interest, and fund income), zero capital gains tax, and 45+ global/African double tax treaties.',
    caAdvisoryNote:
      'To qualify for the 3% effective tax rate (80% partial exemption) and Tax Residence Certificate (TRC) under Mauritius’s Global Business Company regime, entities must meet strict Core Income Generating Activities (CIGA) substance—local directors, Mauritian bank account, and minimum local expenditure.',
    entities: [
      {
        name: 'Global Business Company',
        shortCode: 'GBC',
        category: 'Company',
        minShareholders: '1+ (Individual or Foreign Corp)',
        minDirectors: '2 Resident Mauritian Directors (+ Licensed Management Co)',
        minCapital: 'USD 1 minimum',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Africa-focused PE/VC funds, cross-border holding companies, and regional treasury',
        keyNotes:
          'Eligible for Tax Residence Certificate, 45+ DTAAs, and 3% effective tax on qualifying foreign income.',
      },
      {
        name: 'Domestic Private / Public Company',
        shortCode: 'Domestic Co.',
        category: 'Company',
        minShareholders: '1+ (Private up to 50; Public unlimited)',
        minDirectors: '1 Resident Mauritian Director minimum',
        minCapital: 'No statutory minimum',
        liability: 'Limited to unpaid amount on shares',
        bestFor:
          'Local Mauritian IT/BPO operations, hospitality, real estate, and domestic commerce',
        keyNotes:
          '15% corporate tax (+ 2% Corporate Social Responsibility & 2% Climate Responsibility levy if turnover > MUR 50M); 8-year innovation tax holidays available for tech ventures.',
      },
      {
        name: 'Authorized Company',
        shortCode: 'Authorized Co.',
        category: 'Foreign & Office',
        minShareholders: '1+ Foreign Shareholders',
        minDirectors: '1+ Directors (Managed and controlled outside Mauritius)',
        minCapital: 'USD 1 minimum',
        liability: 'Limited to subscribed share capital',
        bestFor:
          'Non-treaty international trading, invoicing, and offshore IP/asset holding',
        keyNotes:
          'Tax non-resident in Mauritius (0% tax on foreign-sourced income); requires local Registered Agent.',
      },
      {
        name: 'Protected Cell Company / Variable Capital Company',
        shortCode: 'PCC / VCC',
        category: 'Special & Non-Profit',
        minShareholders: '1+ (Segregated Asset Cells or Sub-Funds)',
        minDirectors: '2 Resident Mauritian Directors (Commission-licensed)',
        minCapital: 'Aligned to fund/insurance licensing rules',
        liability:
          'Statutory ring-fencing isolating liabilities of each cell/sub-fund',
        bestFor:
          'Multi-strategy investment funds, umbrella PE/VC platforms, and captive insurers',
        keyNotes:
          'Variable Capital Company allows multiple sub-funds and special purpose vehicles under one unified corporate umbrella.',
      },
      {
        name: 'Limited Partnership / Limited Liability Partnership',
        shortCode: 'LP / LLP',
        category: 'Partnership & Sole',
        minShareholders: '2+ Partners (1 General + 1 Limited for LP)',
        minDirectors: 'General Partner or Designated Manager',
        minCapital: 'No statutory minimum capital',
        liability:
          'Limited liability (LLP) or limited for Limited Partners (LP)',
        bestFor:
          'Private equity funds, cross-border joint ventures, and international consulting firms',
        keyNotes:
          'Can elect separate legal personality and hold a Global Business License for treaty access.',
      },
      {
        name: 'Sole Proprietorship',
        shortCode: 'Sole Trader',
        category: 'Partnership & Sole',
        minShareholders: '1 Individual Owner',
        minDirectors: 'Owner-operated',
        minCapital: 'No statutory minimum capital',
        liability: 'Unlimited personal liability of the individual',
        bestFor:
          'Local Mauritian freelancers, consultants, and small local businesses',
        keyNotes:
          'Registered quickly with the Corporate Registry under a Business Registration Number (BRN).',
      },
      {
        name: 'Foreign Company Branch',
        shortCode: 'MU Branch',
        category: 'Foreign & Office',
        minShareholders: 'Foreign Parent Corporation',
        minDirectors: '2 Authorized Resident Agents in Mauritius',
        minCapital: 'Parent balance sheet applies',
        liability: 'Direct legal and financial liability of the foreign parent',
        bestFor:
          'Overseas corporates executing direct contracts or regional operations in Mauritius',
        keyNotes:
          'Registered under the Companies Act within 1 month of establishing a place of business.',
      },
      {
        name: 'Mauritius Trust / Foundation',
        shortCode: 'Trust / Foundation',
        category: 'Special & Non-Profit',
        minShareholders: 'Founder / Settlor + Beneficiaries (No shares)',
        minDirectors: 'Qualified Trustee or Council (1+ Mauritian resident)',
        minCapital: 'No statutory minimum endowment',
        liability: 'Separate legal patrimony / fiduciary ring-fencing',
        bestFor:
          'Family wealth succession, asset protection, charitable philanthropy, and estate planning',
        keyNotes:
          'Modern statutory frameworks under the Trusts Act and Foundations Act.',
      },
    ],
    subdivisions: [
      {
        name: 'Port Louis Financial Centre',
        hubCity: 'Port Louis',
        stateTax:
          '15% CIT (3% Effective Partial Exemption) · 0% Capital Gains & Withholding Tax',
        filingFee: 'Registry Fee + Global Business License (~$1,950/yr)',
        processingTime: '7 – 12 Business Days',
        annualObligation:
          'Audited IFRS Accounts, Annual Tax Return, Quarterly Advance Tax & Substance Verification',
        regulatoryHighlight:
          'Headquarters of African cross-border banking, Stock Exchange of Mauritius, and fund administration.',
        idealFor:
          'Investment funds, Africa holding structures, and international financial services.',
      },
      {
        name: 'Ebene Cybercity & Smart Cities',
        hubCity: 'Ebene (Plaines Wilhems)',
        stateTax: '15% CIT · 8-Year Innovation / Tech Tax Holidays available',
        filingFee: 'Corporate Registry Registration (~MUR 3,000 Domestic)',
        processingTime: '3 – 7 Business Days',
        annualObligation: 'Registry Annual Return, Corporate Income Tax & Quarterly VAT',
        regulatoryHighlight:
          'Bilingual English/French IT, fintech, AI, and global shared services technology park.',
        idealFor:
          'International IT delivery centers serving Africa/Europe, fintech, and BPO.',
      },
    ],
    annualReturnDeadline:
      'Audited Financial Statements within 6 months of FY end + Registry Annual Return',
    taxReturnDeadline:
      'Within 6 months after financial year-end + Quarterly Advance Payment System',
    vatDeadline:
      'Quarterly or Monthly VAT within 20 days after period end (threshold MUR 6M)',
  },
];

export const EXTENDED_JURISDICTIONS: Jurisdiction[] =
  COMPACT_SPECS.map(buildJurisdiction);
