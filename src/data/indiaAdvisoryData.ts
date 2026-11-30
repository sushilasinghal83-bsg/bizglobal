export type AudienceTag = 'Resident' | 'Foreign' | 'Both';

export interface SnapshotFact {
  label: string;
  value: string;
  citation?: string;
}

export interface RegulatorItem {
  name: string;
  abbreviation: string;
  mandate: string;
  audience: AudienceTag;
}

export interface AudienceMatrixRow {
  structure: string;
  governingLaw: string;
  liability: string;
  minMembers: string;
  minDirectors: string;
  minCapital: string;
  residentAllowed: string;
  foreignAllowed: string;
  nriOciPosition: string;
  bestSuitedFor: string;
  audience: AudienceTag;
}

export interface IncorporationStructureGuide {
  id: string;
  title: string;
  governingLaw: string;
  summary: string;
  audience: AudienceTag;
  residentPart?: {
    documents: string[];
    officersAndCredentials: string[];
    stepHeadings: string[];
    governmentFees: string;
    professionalFeeRange: string;
    timelineWorkingDays: string;
  };
  foreignPart?: {
    documents: string[];
    nationalityAndResidencyRules: string[];
    stepHeadings: string[];
    governmentFees: string;
    professionalFeeRange: string;
    timelineWorkingDays: string;
  };
}

export interface PostIncorporationItem {
  item: string;
  audience: AudienceTag;
  timeline: string;
  citation: string;
  details: string;
}

export interface ComplianceTableRow {
  compliance: string;
  applicableTo: AudienceTag;
  frequency: string;
  dueDate: string;
  authority: string;
  penalty: string;
  citation: string;
}

export interface IndividualTaxBlock {
  title: string;
  audience: AudienceTag;
  citation: string;
  points: string[];
}

export interface IndividualTaxSlabRow {
  incomeSlab: string;
  newRegimeRate: string;
  oldRegimeRate: string;
}

export interface FemaTopicItem {
  title: string;
  audience: AudienceTag;
  citation: string;
  summary: string;
  keyPoints: string[];
}

export interface AccountingAuditItem {
  topic: string;
  audience: AudienceTag;
  citation: string;
  rule: string;
  thresholdOrTimeline: string;
}

export interface ExitRouteItem {
  route: string;
  audience: AudienceTag;
  citation: string;
  indicativeTimeline: string;
  stepHeadings: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  citation: string;
  audience: AudienceTag;
}


export const INDIA_SNAPSHOT_FACTS: SnapshotFact[] = [
  {
    label: 'Capital',
    value: 'New Delhi (National Capital Territory of Delhi)',
  },
  {
    label: 'Currency',
    value: 'Indian Rupee (INR) · Reference conversion used for foreign sections: approx. USD 1 = INR 85 (indicative)',
  },
  {
    label: 'Legal System',
    value: 'Common Law framework under the Constitution of India; federal structure with Central and State statutes',
  },
  {
    label: 'Direct Tax Framework',
    value: 'Income-tax Act, 2025 (effective 01-Apr-2026, using unified Tax Year 01-Apr to 31-Mar); Income-tax Act, 1961 applies only to legacy years up to 31-Mar-2026',
    citation: 'Income-tax Act, 2025; CBDT',
  },
];

export const INDIA_REGULATORS: RegulatorItem[] = [
  {
    name: 'Ministry of Corporate Affairs & Registrar of Companies',
    abbreviation: 'MCA / ROC',
    mandate: 'Incorporation, corporate governance, annual filings, and strike-off of Companies and Limited Liability Partnerships (LLPs) under the Companies Act, 2013 and Limited Liability Partnership Act, 2008.',
    audience: 'Both',
  },
  {
    name: 'Central Board of Direct Taxes',
    abbreviation: 'CBDT',
    mandate: 'Administration of direct taxes, corporate and individual tax returns, Tax Deducted at Source (TDS), Tax Collected at Source (TCS), and transfer pricing under the Income-tax Act, 2025.',
    audience: 'Both',
  },
  {
    name: 'Goods and Services Tax Network & Central Board of Indirect Taxes and Customs',
    abbreviation: 'GSTN / CBIC',
    mandate: 'Administration of Goods and Services Tax (GST) registration, returns, e-Invoicing, e-Way Bills, and Customs duties under the Central Goods and Services Tax Act, 2017 and Customs Act, 1962.',
    audience: 'Both',
  },
  {
    name: 'Reserve Bank of India',
    abbreviation: 'RBI',
    mandate: 'Foreign exchange regulation, Foreign Direct Investment (FDI), Overseas Direct Investment (ODI), Liberalised Remittance Scheme (LRS), External Commercial Borrowings (ECB), and Branch/Liaison Office oversight under the Foreign Exchange Management Act, 1999 (FEMA).',
    audience: 'Both',
  },
  {
    name: 'Department for Promotion of Industry and Internal Trade',
    abbreviation: 'DPIIT',
    mandate: 'Formulation of Consolidated FDI Policy, Startup India recognition, and industrial policy coordination under the Ministry of Commerce and Industry.',
    audience: 'Both',
  },
  {
    name: 'Securities and Exchange Board of India',
    abbreviation: 'SEBI',
    mandate: 'Regulation of listed public companies, capital markets, Foreign Portfolio Investors (FPIs), Alternative Investment Funds (AIFs), and takeover codes where relevant under the SEBI Act, 1992.',
    audience: 'Both',
  },
];

export const INDIA_INVESTMENT_CLIMATE: string[] = [
  'India permits 100% foreign equity under the Automatic Route across most manufacturing, technology, Global Capability Centre (GCC), e-commerce marketplace, and professional services sectors, subject to the Consolidated FDI Policy (DPIIT) and Foreign Exchange Management (Non-Debt Instruments) Rules, 2019 (RBI).',
  'Domestic companies benefit from a competitive 22% base corporate tax rate (effective 25.17% including surcharge and Health and Education Cess) under Section 200 of the Income-tax Act, 2025, while foreign company branch profits are taxed at a 35% base rate (plus surcharge and cess).',
  'Incorporation, tax registration, and foreign investment reporting are fully digitalised through the MCA V3 portal, Goods and Services Tax (GST) portal, and RBI Foreign Investment Reporting and Management System (FIRMS) portal.',
  'Note for cross-border investors: Investments from entities or beneficial owners situated in countries sharing a land border with India require prior Government approval under Press Note 3 (2020 Series) (DPIIT).',
];

export const AUDIENCE_MATRIX_ROWS: AudienceMatrixRow[] = [
  {
    structure: 'Private Limited Company',
    governingLaw: 'Companies Act, 2013, s.2(68) & s.3; MCA',
    liability: 'Limited to unpaid share capital',
    minMembers: '2 (Max 200)',
    minDirectors: '2 (at least 1 director resident in India for 182+ days in the financial year; s.149(3))',
    minCapital: 'No statutory minimum (INR 1,00,000 indicative practical capital)',
    residentAllowed: 'Yes',
    foreignAllowed: 'Yes — Automatic Route in most sectors up to 100%; Government Approval Route in restricted sectors and Press Note 3 countries (FEMA Non-Debt Instruments Rules, 2019)',
    nriOciPosition: 'Allowed on both repatriable (FDI) and non-repatriable (Schedule IV, deemed domestic) basis',
    bestSuitedFor: 'Venture-funded startups, Indian SMEs, operating subsidiaries, and technology companies',
    audience: 'Both',
  },
  {
    structure: 'Public Limited Company',
    governingLaw: 'Companies Act, 2013, s.2(71) & s.3; MCA / SEBI (if listed)',
    liability: 'Limited to unpaid share capital',
    minMembers: '7 (No maximum)',
    minDirectors: '3 (at least 1 director resident in India for 182+ days; s.149(3))',
    minCapital: 'No statutory minimum',
    residentAllowed: 'Yes',
    foreignAllowed: 'Yes — Automatic or Approval Route subject to sectoral FDI caps and SEBI rules if listed',
    nriOciPosition: 'Allowed via FDI, Portfolio Investment Scheme (PIS), or non-repatriable routes',
    bestSuitedFor: 'Large capital-intensive enterprises, IPO-bound businesses, and regulated financial institutions',
    audience: 'Both',
  },
  {
    structure: 'One Person Company (OPC)',
    governingLaw: 'Companies Act, 2013, s.2(62) & Companies (Incorporation) Rules, 2014, Rule 3; MCA',
    liability: 'Limited to unpaid share capital',
    minMembers: '1 natural person + 1 mandatory nominee',
    minDirectors: '1 (Max 15; resident-director rule s.149(3) applies)',
    minCapital: 'No statutory minimum',
    residentAllowed: 'Yes — natural person who is an Indian citizen',
    foreignAllowed: 'No — foreign nationals and foreign bodies corporate cannot incorporate an OPC',
    nriOciPosition: 'NRI holding Indian citizenship allowed (whether resident in India for 120+ days or not, per 2021 amendment); foreign-citizen OCI not allowed',
    bestSuitedFor: 'Solo Indian founders and NRI Indian citizens seeking corporate limited liability',
    audience: 'Both',
  },
  {
    structure: 'Limited Liability Partnership (LLP)',
    governingLaw: 'Limited Liability Partnership Act, 2008, s.3 & s.7; MCA',
    liability: 'Limited to agreed partner contribution',
    minMembers: '2 partners (No maximum)',
    minDirectors: '2 Designated Partners (at least 1 resident in India for 120+ days in the financial year; LLP Act, s.7)',
    minCapital: 'No statutory minimum',
    residentAllowed: 'Yes',
    foreignAllowed: 'Yes — Automatic Route only in sectors permitting 100% FDI with no FDI-linked performance conditions (FEMA NDI Rules, 2019)',
    nriOciPosition: 'Allowed on repatriable basis (subject to LLP FDI conditions) and non-repatriable basis under Schedule IV',
    bestSuitedFor: 'Professional firms, advisory practices, family investment vehicles, and low-compliance service entities',
    audience: 'Both',
  },
  {
    structure: 'Section 8 Company (Not-for-Profit)',
    governingLaw: 'Companies Act, 2013, s.8; MCA (Central Government Licence)',
    liability: 'Limited by shares or guarantee',
    minMembers: '2 (Private) / 7 (Public)',
    minDirectors: '2 (Private) / 3 (Public); at least 1 Indian resident director (182+ days)',
    minCapital: 'No statutory minimum',
    residentAllowed: 'Yes',
    foreignAllowed: 'Yes as subscribers/directors; foreign grants require registration or prior permission under Foreign Contribution (Regulation) Act, 2010 (FCRA; MHA)',
    nriOciPosition: 'Indian-citizen NRI permitted; foreign-citizen OCI contributions treated as foreign source under FCRA',
    bestSuitedFor: 'Charitable foundations, research bodies, industry chambers, and CSR implementation vehicles',
    audience: 'Both',
  },
  {
    structure: 'Producer Company',
    governingLaw: 'Companies Act, 2013, Chapter XXIA (ss.378A–378ZU); MCA',
    liability: 'Limited to unpaid share capital',
    minMembers: '10 individual primary producers or 2 producer institutions (or combination)',
    minDirectors: '5 (Max 15; resident-director rule applies)',
    minCapital: 'No statutory minimum (verify with the regulator for state scheme norms)',
    residentAllowed: 'Yes — primary agricultural/handloom/artisan producers in India',
    foreignAllowed: 'No — membership is restricted to primary producers and producer institutions',
    nriOciPosition: 'Generally not eligible unless qualifying as an Indian primary producer',
    bestSuitedFor: 'Farmer Producer Organisations (FPOs), agribusiness collectives, and dairy/artisan cooperatives',
    audience: 'Resident',
  },
  {
    structure: 'Nidhi Company',
    governingLaw: 'Companies Act, 2013, s.406 & Nidhi Rules, 2014 (as amended 2022); MCA',
    liability: 'Limited by shares (Public Company)',
    minMembers: '7 at incorporation (must reach 200 members before NDH-4 approval)',
    minDirectors: '3 (at least 1 Indian resident director)',
    minCapital: 'Minimum paid-up equity share capital INR 10,00,000; Net Owned Funds INR 20,00,000 within 120 days (verify current Nidhi Rules with MCA)',
    residentAllowed: 'Yes — strictly for domestic members only',
    foreignAllowed: 'No — FDI prohibited; cannot accept deposits from or lend to non-residents',
    nriOciPosition: 'Not eligible to become members or deposit holders',
    bestSuitedFor: 'Domestic mutual benefit thrift and member-only lending societies',
    audience: 'Resident',
  },
  {
    structure: 'Partnership Firm',
    governingLaw: 'Indian Partnership Act, 1932; State Registrar of Firms',
    liability: 'Unlimited — joint and several personal liability of partners',
    minMembers: '2 (Max 50 under Companies Act, 2013, s.464 & Rule 10)',
    minDirectors: 'Not applicable (managed by partners)',
    minCapital: 'No statutory minimum',
    residentAllowed: 'Yes',
    foreignAllowed: 'Restricted — prior RBI approval required for foreign nationals/entities (FEMA NDI Rules, 2019)',
    nriOciPosition: 'Allowed only on non-repatriable basis under Schedule IV (except agricultural/plantation/real estate); repatriable investment requires prior RBI approval',
    bestSuitedFor: 'Traditional domestic trading businesses and small family firms',
    audience: 'Both',
  },
  {
    structure: 'Sole Proprietorship (including Udyam Registration)',
    governingLaw: 'No separate incorporation Act; governed by PAN, GST, Shops & Establishment Act, and MSMED Act, 2006 (Udyam Registration)',
    liability: 'Unlimited personal liability of proprietor',
    minMembers: '1 individual proprietor',
    minDirectors: 'Not applicable',
    minCapital: 'No statutory minimum',
    residentAllowed: 'Yes',
    foreignAllowed: 'No — prior RBI approval required; not a permitted FDI vehicle for foreign nationals',
    nriOciPosition: 'Allowed only on non-repatriable basis under Schedule IV (excluding restricted sectors); Udyam Registration requires Indian Aadhaar/PAN (verify with MSME Ministry)',
    bestSuitedFor: 'Resident freelancers, micro-traders, local service providers, and solo consultants',
    audience: 'Resident',
  },
  {
    structure: 'Wholly Owned Subsidiary (WOS)',
    governingLaw: 'Companies Act, 2013, s.2(87) & FEMA (Non-Debt Instruments) Rules, 2019; MCA & RBI',
    liability: 'Limited to unpaid share capital (separate Indian legal entity)',
    minMembers: '2 shareholders (foreign parent holds 99.99% + 1 nominee holds 1 share beneficially for parent)',
    minDirectors: '2 (at least 1 director resident in India for 182+ days; s.149(3))',
    minCapital: 'No statutory minimum (subject to sectoral minimum capitalisation if any)',
    residentAllowed: 'Applicable when an Indian holding company sets up a domestic WOS',
    foreignAllowed: 'Yes — 100% foreign ownership under Automatic Route in most sectors; Approval Route where sectoral cap <100% or Press Note 3 applies',
    nriOciPosition: 'Allowed to hold 100% via foreign corporate vehicle or directly subject to FDI/NRI rules',
    bestSuitedFor: 'Foreign corporates establishing full commercial operations, R&D centres, GCCs, or manufacturing in India',
    audience: 'Foreign',
  },
  {
    structure: 'Joint Venture (JV)',
    governingLaw: 'Companies Act, 2013 / LLP Act, 2008 & FEMA (Non-Debt Instruments) Rules, 2019; MCA & RBI',
    liability: 'Limited (when incorporated as Private/Public Company or LLP)',
    minMembers: '2 (Indian partner + Foreign or Domestic partner)',
    minDirectors: '2 (Company) / 2 Designated Partners (LLP), with mandatory Indian resident director/partner',
    minCapital: 'No statutory minimum (commercial terms set in Joint Venture Agreement & Articles)',
    residentAllowed: 'Yes',
    foreignAllowed: 'Yes — Automatic or Approval Route based on sectoral FDI cap (mandatory in capped sectors like defence, insurance, or multi-brand retail)',
    nriOciPosition: 'Allowed to partner with Indian residents on repatriable or non-repatriable terms',
    bestSuitedFor: 'Strategic market entry, local distribution partnerships, and sectors with foreign equity caps',
    audience: 'Both',
  },
  {
    structure: 'Branch Office (BO)',
    governingLaw: 'FEMA (Establishment in India of a Branch Office or a Liaison Office or a Project Office) Regulations, 2016 & Companies Act, 2013, s.380; RBI (via AD Category-I Bank) & MCA',
    liability: 'Unlimited — extension of foreign parent company',
    minMembers: 'Foreign body corporate (5-year profitable track record + Net Worth >= USD 100,000)',
    minDirectors: 'Authorised Representative in India (resident for service of notices under s.380)',
    minCapital: 'No Indian share capital; parent net worth >= USD 100,000 required',
    residentAllowed: 'Not applicable (for foreign companies only)',
    foreignAllowed: 'Yes — Approval via Authorised Dealer Category-I (AD Category-I) Bank (or RBI for specified sectors/countries); permitted activities strictly defined (export/import, R&D, software, technical support; retail/manufacturing prohibited except in SEZ)',
    nriOciPosition: 'Available only through an eligible foreign corporate entity',
    bestSuitedFor: 'Foreign corporates conducting export/import, IT/technical support, or R&D without incorporating a subsidiary',
    audience: 'Foreign',
  },
  {
    structure: 'Liaison Office (LO)',
    governingLaw: 'FEMA (Establishment in India of a BO/LO/PO) Regulations, 2016 & Companies Act, 2013, s.380; RBI (via AD Category-I Bank) & MCA',
    liability: 'Unlimited — extension of foreign parent company',
    minMembers: 'Foreign body corporate (3-year profitable track record + Net Worth >= USD 50,000)',
    minDirectors: 'Authorised Representative in India (under s.380)',
    minCapital: 'No share capital; expenses funded 100% by inward remittances from head office; parent net worth >= USD 50,000',
    residentAllowed: 'Not applicable (for foreign companies only)',
    foreignAllowed: 'Yes — Approval via AD Category-I Bank / RBI; strictly non-commercial (communication channel, market exploration, promoting import/export; zero revenue allowed in India); initially valid 3 years',
    nriOciPosition: 'Available only through an eligible foreign corporate entity',
    bestSuitedFor: 'Foreign companies exploring the Indian market, vendor coordination, and brand representation without revenue',
    audience: 'Foreign',
  },
  {
    structure: 'Project Office (PO)',
    governingLaw: 'FEMA (Establishment in India of a BO/LO/PO) Regulations, 2016 & Companies Act, 2013, s.380; RBI & MCA',
    liability: 'Unlimited — extension of foreign parent company',
    minMembers: 'Foreign company holding a signed contract to execute a specific project in India',
    minDirectors: 'Authorised Representative in India (under s.380)',
    minCapital: 'No share capital; project funded via inward remittance, bilateral/multilateral agency, or cleared Indian funding',
    residentAllowed: 'Not applicable (for foreign companies only)',
    foreignAllowed: 'Yes — General Permission (Automatic via AD Category-I Bank) if contract and funding conditions are met; RBI approval for specified sectors/countries',
    nriOciPosition: 'Available only through a foreign corporate contractor',
    bestSuitedFor: 'Foreign EPC, infrastructure, energy, and turnkey contractors executing time-bound Indian projects',
    audience: 'Foreign',
  },
  {
    structure: 'SEZ / GIFT City (IFSC) Unit',
    governingLaw: 'Special Economic Zones Act, 2005 (SEZ); International Financial Services Centres Authority Act, 2019 (IFSCA) & FEMA (IFSC) Regulations; Development Commissioner / IFSCA',
    liability: 'Depends on underlying vehicle (Company, LLP, or Foreign Branch)',
    minMembers: 'As per underlying vehicle (Company / LLP / Foreign Branch)',
    minDirectors: 'As per underlying vehicle + IFSCA/SEZ fit-and-proper principal officer requirements',
    minCapital: 'Varies by IFSCA financial activity (e.g., Fund Management, Banking, FinTech, Leasing — verify with IFSCA)',
    residentAllowed: 'Yes — subject to SEZ/IFSCA eligibility and FEMA ODI rules for IFSC investment',
    foreignAllowed: 'Yes — GIFT City IFSC units are treated as "Persons Resident Outside India" under FEMA, allowing free currency convertibility and tax holidays (verify current tax holiday provisions under Income-tax Act, 2025 with regulator)',
    nriOciPosition: 'Permitted to establish or invest in GIFT City IFSC entities and funds under IFSCA norms',
    bestSuitedFor: 'Cross-border fund managers, global treasury centres, aircraft/ship leasing, FinTech, and export-oriented units',
    audience: 'Both',
  },
  {
    structure: 'Trust / Society',
    governingLaw: 'Indian Trusts Act, 1882 (Private Trusts); State Public Trusts Acts / Societies Registration Act, 1860; Sub-Registrar / Registrar of Societies / Charity Commissioner',
    liability: 'Trustees/governing members bear fiduciary duty; limited protection compared to Section 8 Company',
    minMembers: 'Trust: 1 Settlor + 2 Trustees; Society: 7 members (state-level) / 8 across states (national)',
    minDirectors: 'Board of Trustees / Managing Committee (state rules vary)',
    minCapital: 'Nominal initial settlement corpus (e.g., INR 1,000–INR 10,000 indicative)',
    residentAllowed: 'Yes',
    foreignAllowed: 'Restricted for public charitable trusts/societies; foreign contributions require FCRA registration/prior permission; foreign settlers/trustees trigger FEMA and tax residency scrutiny',
    nriOciPosition: 'NRI/OCI permitted as beneficiaries or trustees subject to state charity laws, FEMA, and FCRA classification',
    bestSuitedFor: 'Domestic charities, educational institutions, private family estate planning (Private Trusts), and cultural associations',
    audience: 'Both',
  },
];

export const INCORPORATION_STRUCTURES: IncorporationStructureGuide[] = [
  {
    id: 'pvt-wos-jv',
    title: 'Private Limited Company, Wholly Owned Subsidiary (WOS) & Joint Venture (JV)',
    governingLaw: 'Companies Act, 2013, ss.3, 7 & 149; Companies (Incorporation) Rules, 2014; MCA & RBI',
    summary:
      'India’s primary corporate vehicle for domestic businesses, startups, and 100% foreign-owned subsidiaries. Incorporated digitally via the MCA V3 integrated e-Form SPICe+.',
    audience: 'Both',
    residentPart: {
      documents: [
        'Permanent Account Number (PAN) card of all Indian subscribers and directors.',
        'Aadhaar card, Voter ID, Passport, or Driving Licence as identity proof.',
        'Recent bank statement, electricity bill, mobile bill, or telephone bill (not older than 2 months) as residential address proof.',
        'Passport-sized colour photographs and active email/mobile credentials.',
        'Registered office proof: utility bill (electricity/water/gas/internet not older than 2 months), No Objection Certificate (NOC) from the property owner, and rent/lease agreement or ownership deed.',
      ],
      officersAndCredentials: [
        'Minimum 2 shareholders and 2 directors (same individuals may hold both roles).',
        'Class 3 Digital Signature Certificate (DSC) for all subscribers and proposed directors.',
        'Director Identification Number (DIN) — up to 3 new DINs allotted automatically inside e-Form SPICe+ (existing DIN holders quote their DIN).',
      ],
      stepHeadings: [
        'Step 1: Obtain Class 3 Digital Signature Certificates (DSC)',
        'Step 2: Name Reservation via e-Form SPICe+ Part A',
        'Step 3: Draft electronic Memorandum of Association (e-MoA, INC-33) and electronic Articles of Association (e-AoA, INC-34)',
        'Step 4: File Integrated Incorporation e-Form SPICe+ Part B with e-Form AGILE-PRO-S (covering PAN, Tax Deduction and Collection Account Number (TAN), Employees’ Provident Fund Organisation (EPFO), Employees’ State Insurance Corporation (ESIC), Goods and Services Tax (GST), Professional Tax where applicable, and Bank Account preference)',
        'Step 5: Issue of Certificate of Incorporation (COI) with Corporate Identity Number (CIN), PAN, and TAN by the Central Registration Centre (CRC), MCA',
        'Step 6: Open Corporate Bank Account, Deposit Subscription Money, and Complete Shops & Establishment / Udyam Registration (if eligible)',
      ],
      governmentFees:
        'MCA filing fee is INR 0 for authorised capital up to INR 15,00,000 (excluding SPICe+ Part A name fee INR 1,000 and PAN/TAN fees); State stamp duty on MoA/AoA varies significantly by State — INR 1,500 to INR 25,000+ (indicative; verify with the regulator for state-specific stamp schedules).',
      professionalFeeRange: 'INR 12,000 – INR 35,000 (indicative, depending on capital and drafting complexity)',
      timelineWorkingDays: '7 – 12 working days (indicative, subject to MCA V3 processing and name approval)',
    },
    foreignPart: {
      documents: [
        'Valid Passport of all foreign national directors and subscribers (notarised and apostilled under the Hague Convention, or notarised and consularised by the Indian Embassy if from a non-Hague country).',
        'Overseas residential address proof (utility bill, bank statement, or driving licence not older than 2 months — notarised and apostilled/consularised).',
        'Certified English translation by an official translator for any non-English document.',
        'For a foreign parent company (WOS/JV): Certificate of Incorporation, charter documents (Memorandum/Articles/By-laws), Board Resolution approving investment in India and authorising a signatory, and List of Directors/Ultimate Beneficial Owners — duly notarised and apostilled/consularised.',
        'Indian registered office proof (utility bill not older than 2 months, owner NOC, and lease agreement).',
        'For Non-Resident Indian (NRI) / Overseas Citizen of India (OCI) individuals: Passport, OCI card (where applicable), PAN (if held), and overseas address proof (apostilled/consularised or attested by Indian Mission).',
      ],
      nationalityAndResidencyRules: [
        'Mandatory Resident Director Rule: At least 1 director must have stayed in India for 182 days or more during the financial year (Companies Act, 2013, s.149(3)).',
        'Foreign nationals may serve as directors and obtain a Director Identification Number (DIN) via e-Form SPICe+ or e-Form DIR-3; security clearance from the Ministry of Home Affairs (MHA) is required for nationals of countries sharing a land border with India (Companies (Appointment and Qualification of Directors) Amendment Rules, 2022).',
        'A foreign corporate body can hold 99.99% equity directly, with 1 share held by a nominee (individual or affiliate) signing a Beneficial Interest Declaration (Form MGT-4, MGT-5, and e-Form MGT-6).',
      ],
      stepHeadings: [
        'Step 1: Foreign Direct Investment (FDI) Route, Sectoral Cap, and Press Note 3 Eligibility Check',
        'Step 2: Apostille / Consularisation of Overseas KYC, Parent Company Charter, and Board Resolution',
        'Step 3: Procure Class 3 Digital Signature Certificates (DSC) and Name Reservation (SPICe+ Part A)',
        'Step 4: File Integrated Incorporation e-Form SPICe+ Part B, e-Form AGILE-PRO-S, Physical/Electronic MoA & AoA (for foreign subscribers), and Form INC-9',
        'Step 5: Obtain Certificate of Incorporation (COI), PAN, and TAN from MCA',
        'Step 6: Open Indian Corporate Bank Account with an Authorised Dealer Category-I (AD Category-I) Bank',
        'Step 7: Receive Foreign Inward Remittance of Share Subscription Capital and Obtain Foreign Inward Remittance Certificate (FIRC) / electronic Foreign Inward Remittance Advice (e-FIRA) and Know Your Customer (KYC) Report',
        'Step 8: Allot Shares (within 60 days of receipt), Obtain Valuation Certificate (where applicable), and File Form Foreign Currency-Gross Provisional Return (FC-GPR) on RBI FIRMS Portal (within 30 days of allotment)',
        'Step 9: Foreigners Regional Registration Office (FRRO) Registration (applicable only if foreign executives relocate to India on an Employment/Business Visa exceeding 180 days)',
      ],
      governmentFees:
        'MCA fee INR 0 up to INR 15,00,000 authorised capital + Name reservation INR 1,000 + State stamp duty INR 2,000 – INR 30,000+ (approx. USD 35 – USD 365; indicative, varies by state and capital). Apostille/consularisation fees payable in home country.',
      professionalFeeRange:
        'INR 75,000 – INR 2,25,000 (approx. USD 880 – USD 2,650; indicative, inclusive of incorporation, nominee resident director coordination excluded, and FC-GPR filing)',
      timelineWorkingDays:
        '15 – 25 working days after receipt of apostilled/consularised documents (indicative; Government Approval / Press Note 3 routes take 8–16+ weeks)',
    },
  },
  {
    id: 'llp',
    title: 'Limited Liability Partnership (LLP)',
    governingLaw: 'Limited Liability Partnership Act, 2008; LLP Rules, 2009; MCA & RBI',
    summary:
      'Flexible hybrid structure combining limited liability with partnership governance and lower statutory compliance than a company.',
    audience: 'Both',
    residentPart: {
      documents: [
        'PAN card and Aadhaar / Passport / Voter ID of all partners and designated partners.',
        'Residential address proof (bank statement/utility bill not older than 2 months) and photographs.',
        'Registered office utility bill (not older than 2 months), owner NOC, and rent/lease agreement.',
      ],
      officersAndCredentials: [
        'Minimum 2 partners and 2 Designated Partners (individuals).',
        'Designated Partner Identification Number (DPIN) allotted via e-Form FiLLiP (up to 5 DPINs for new applicants).',
        'Class 3 Digital Signature Certificate (DSC) for designated partners.',
      ],
      stepHeadings: [
        'Step 1: Obtain Digital Signature Certificates (DSC)',
        'Step 2: Name Reservation via Reserve Unique Name – LLP (RUN-LLP) or Integrated e-Form FiLLiP',
        'Step 3: File Form for Incorporation of Limited Liability Partnership (e-Form FiLLiP) with PAN/TAN integration',
        'Step 4: Receive Certificate of Incorporation (COI) with LLP Identification Number (LLPIN)',
        'Step 5: Execute and File LLP Agreement in LLP Form 3 (within 30 days of incorporation, stamped per State Stamp Act)',
        'Step 6: Open LLP Bank Account and Register for GST / Shops & Establishment / Udyam (as applicable)',
      ],
      governmentFees:
        'RUN-LLP INR 200 + FiLLiP filing fee INR 500 to INR 5,000 based on contribution slab + State stamp duty on LLP Agreement (indicative; verify with the regulator).',
      professionalFeeRange: 'INR 10,000 – INR 28,000 (indicative)',
      timelineWorkingDays: '8 – 14 working days (indicative)',
    },
    foreignPart: {
      documents: [
        'Apostilled / notarised / consularised Passport and overseas address proof of foreign individual partners.',
        'Certified English translations where applicable.',
        'For a foreign corporate partner: apostilled Certificate of Incorporation, charter documents, and Board Resolution appointing an authorised individual nominee.',
        'Indian registered office proof, owner NOC, and lease agreement.',
      ],
      nationalityAndResidencyRules: [
        'FDI in an LLP is permitted under the Automatic Route strictly in sectors where 100% FDI is allowed and there are no FDI-linked performance conditions (FEMA NDI Rules, 2019).',
        'At least 1 Designated Partner must be resident in India for 120 days or more during the financial year (LLP Act, 2008, s.7).',
        'LLPs with FDI are prohibited from availing External Commercial Borrowings (ECB) and cannot make downstream investments in sectors with performance conditions.',
      ],
      stepHeadings: [
        'Step 1: Verify Sectoral FDI Eligibility (100% Automatic Route, Zero Performance Conditions)',
        'Step 2: Apostille / Consularise Foreign Partner KYC and Corporate Resolutions',
        'Step 3: Obtain DSC and Reserve LLP Name via RUN-LLP / e-Form FiLLiP',
        'Step 4: File e-Form FiLLiP and Obtain Certificate of Incorporation (LLPIN, PAN, TAN)',
        'Step 5: Execute Stamped LLP Agreement and File LLP Form 3 (within 30 days)',
        'Step 6: Open AD Category-I Bank Account, Receive Capital Contribution, Obtain FIRC/e-FIRA, and File Form FDI-LLP(I) on RBI FIRMS Portal (within 30 days of receipt)',
      ],
      governmentFees:
        'INR 1,500 – INR 10,000+ including MCA fee and State stamp duty on LLP Agreement (approx. USD 18 – USD 120; indicative).',
      professionalFeeRange: 'INR 65,000 – INR 1,75,000 (approx. USD 765 – USD 2,060; indicative)',
      timelineWorkingDays: '15 – 25 working days after receipt of apostilled documents (indicative)',
    },
  },
  {
    id: 'opc-public-sec8',
    title: 'One Person Company (OPC), Public Limited & Section 8 Company',
    governingLaw: 'Companies Act, 2013, ss.2(62), 2(71), 8 & Companies (Incorporation) Rules, 2014; MCA',
    summary:
      'Specialised corporate forms for solo Indian/NRI founders (OPC), large capital-raising enterprises (Public Limited), and charitable organisations (Section 8).',
    audience: 'Both',
    residentPart: {
      documents: [
        'PAN, Aadhaar/identity proof, address proof (not older than 2 months), and photographs of all subscribers, directors, and OPC nominee (with signed consent in Form INC-3).',
        'Registered office proof (utility bill, NOC from owner, lease/title deed).',
        'For Section 8 Company: 3-year projected income and expenditure statement, declaration in Form INC-14 (by a Practising Chartered Accountant/Company Secretary/Advocate) and Form INC-15.',
      ],
      officersAndCredentials: [
        'OPC: 1 Indian-citizen shareholder + 1 Indian-citizen nominee + minimum 1 director (resident rule applies).',
        'Public Limited: Minimum 7 shareholders and 3 directors (at least 1 resident director).',
        'Section 8: Minimum 2 directors (Private) or 3 directors (Public); mandatory Central Government Licence (e-Form INC-12 integrated in SPICe+).',
      ],
      stepHeadings: [
        'Step 1: DSC Procurement and Name Reservation (SPICe+ Part A)',
        'Step 2: Draft e-MoA / e-AoA (or Form INC-13 for Section 8) and Nominee Consent (INC-3 for OPC)',
        'Step 3: File Integrated e-Form SPICe+ Part B with AGILE-PRO-S (and Section 8 Licence Application where applicable)',
        'Step 4: Receive Certificate of Incorporation (COI), PAN, TAN (and Section 8 Licence)',
        'Step 5: Open Bank Account; Section 8 entities apply separately for Income-tax Act, 2025 charitable registration (legacy 12AB / 80G equivalents — verify exact form numbers under Income-tax Rules, 2026 with regulator) and CSR-1',
      ],
      governmentFees:
        'MCA fee INR 0 up to INR 15,00,000 authorised capital (excluding name reservation INR 1,000 and Section 8 licence/stamp fees); State stamp duty varies by state (indicative; verify with the regulator).',
      professionalFeeRange: 'OPC: INR 10,000 – INR 25,000 | Public/Section 8: INR 25,000 – INR 65,000 (indicative)',
      timelineWorkingDays: 'OPC: 7 – 12 working days | Public / Section 8: 12 – 20 working days (indicative)',
    },
    foreignPart: {
      documents: [
        'OPC (NRI Indian Citizens only): Valid Indian Passport, overseas address proof (notarised/apostilled or Indian Embassy attested), PAN, and Indian-citizen Nominee KYC (Form INC-3). Foreign nationals and foreign-citizen OCIs are not permitted to form an OPC.',
        'Public Limited / Section 8 with Foreign Subscribers/Directors: Apostilled/consularised passport, overseas address proof, parent resolutions, and certified English translations.',
      ],
      nationalityAndResidencyRules: [
        'OPC: Only a natural person who is an Indian citizen (whether resident in India for 120+ days or an NRI) may incorporate an OPC and act as nominee (Companies (Incorporation) Second Amendment Rules, 2021).',
        'Public Limited: Foreign investment permitted under FDI Automatic/Approval Route; minimum 3 directors including at least 1 resident director (182+ days).',
        'Section 8: Any foreign grant or contribution requires prior permission or registration under the Foreign Contribution (Regulation) Act, 2010 (FCRA) from the Ministry of Home Affairs (MHA).',
      ],
      stepHeadings: [
        'Step 1: Verify Eligibility (Indian Citizenship for OPC; FDI Route for Public; FCRA Compliance Plan for Section 8)',
        'Step 2: Apostille / Consularise Overseas Documents and Obtain DSC',
        'Step 3: Name Reservation (SPICe+ Part A) and Integrated SPICe+ Part B Filing',
        'Step 4: Receive COI, PAN, and TAN from MCA',
        'Step 5: Open Bank Account, Complete FDI Remittance & FC-GPR (for Public Limited foreign equity) or FCRA Bank Account (SBI Main Branch, New Delhi) for Section 8 foreign grants',
      ],
      governmentFees:
        'INR 2,500 – INR 35,000+ depending on entity type, capital, and State stamp duty (approx. USD 30 – USD 415; indicative).',
      professionalFeeRange:
        'NRI OPC: INR 25,000 – INR 50,000 (approx. USD 295 – USD 590) | Foreign Public / Section 8: INR 95,000 – INR 2,50,000 (approx. USD 1,120 – USD 2,940; indicative)',
      timelineWorkingDays: '15 – 25 working days post apostilled documentation (indicative)',
    },
  },
  {
    id: 'bo-lo-po',
    title: 'Branch Office (BO), Liaison Office (LO) & Project Office (PO)',
    governingLaw: 'FEMA (Establishment in India of a BO/LO/PO) Regulations, 2016; Companies Act, 2013, s.380; RBI & MCA',
    summary:
      'Unincorporated Indian presence of a foreign body corporate, established through an Authorised Dealer Category-I (AD Category-I) Bank and registered with the Registrar of Companies (ROC), Delhi.',
    audience: 'Foreign',
    foreignPart: {
      documents: [
        'Form FNC (Application for establishment of BO/LO/PO in India) with prescribed annexures.',
        'Apostilled / consularised Certificate of Incorporation and Memorandum & Articles of Association of the foreign parent company (with certified English translation).',
        'Audited Balance Sheets of the foreign parent for the last 5 financial years (Branch Office — Net Worth >= USD 100,000) or last 3 financial years (Liaison Office — Net Worth >= USD 50,000), or Letter of Comfort from parent/group company if net worth criteria are met at group level.',
        'Banker’s Report from the foreign parent’s home-country banker confirming banking relationship and standing.',
        'Board Resolution approving Indian office setup and Power of Attorney appointing the Authorised Representative in India.',
        'For Project Office: Executed Indian project contract and proof of permitted funding arrangement.',
      ],
      nationalityAndResidencyRules: [
        'Available exclusively to bodies corporate incorporated outside India (not available to resident Indians or foreign individuals).',
        'Requires at least 1 person resident in India authorised to accept service of process and notices on behalf of the foreign company (Companies Act, 2013, s.380).',
        'Prior RBI approval (in consultation with Government of India) is mandatory if the applicant is from specified countries (e.g., Pakistan, Bangladesh, Sri Lanka, Afghanistan, Iran, China, Hong Kong, or Macau) or operates in defence, telecom, private security, or information & broadcasting.',
      ],
      stepHeadings: [
        'Step 1: Eligibility Assessment (Track Record, Net Worth, Permitted Activities, and AD Bank vs RBI Approval Route)',
        'Step 2: Apostille / Consularise Parent Charter, Audited Financials, Banker’s Report, and Power of Attorney',
        'Step 3: Submit Form FNC through the Designated AD Category-I Bank in India',
        'Step 4: Receive Unique Identification Number (UIN) from RBI and Approval Letter from AD Category-I Bank',
        'Step 5: Register Foreign Company Place of Business with ROC Delhi via e-Form FC-1 (within 30 days of establishment)',
        'Step 6: Obtain PAN, TAN, GST (for BO/PO), Importer-Exporter Code (IEC, if BO imports/exports), and Open Indian Bank Account',
        'Step 7: Submit Intimation to Director General of Police (DGP) (if applicable for specified nationalities/routes) and Register Foreign Expats with FRRO (where applicable)',
      ],
      governmentFees:
        'MCA e-Form FC-1 fee INR 6,000 + AD Bank processing charges INR 25,000 – INR 75,000 (approx. USD 365 – USD 955; indicative, varies by bank).',
      professionalFeeRange: 'INR 1,50,000 – INR 3,50,000 (approx. USD 1,765 – USD 4,120; indicative)',
      timelineWorkingDays:
        '25 – 45 working days under AD Bank route (indicative); 12 – 20+ weeks if prior RBI/Government approval is required',
    },
  },
  {
    id: 'partnership-proprietorship',
    title: 'Partnership Firm & Sole Proprietorship (including Udyam)',
    governingLaw: 'Indian Partnership Act, 1932; MSMED Act, 2006; State Shops & Establishment Acts',
    summary:
      'Unincorporated domestic business structures suited to Indian residents seeking rapid setup and minimal statutory governance, carrying unlimited personal liability.',
    audience: 'Resident',
    residentPart: {
      documents: [
        'PAN card and Aadhaar card of the proprietor or all partners.',
        'Passport-sized photographs and residential address proof.',
        'Business premises proof: utility bill, rent agreement, and owner NOC.',
        'For Partnership Firm: Signed and stamped Partnership Deed specifying profit-sharing ratio, capital, and partner duties.',
      ],
      officersAndCredentials: [
        'Sole Proprietorship: 1 resident Indian individual (no DIN/DSC required for basic registration; DSC optional for GST/ITR).',
        'Partnership Firm: Minimum 2 partners (maximum 50); Managing Partner(s) designated in the Partnership Deed.',
      ],
      stepHeadings: [
        'Step 1: Draft and Execute Stamped Partnership Deed (for Partnership Firm) and Apply for Firm PAN & TAN',
        'Step 2: Optional Registration of Partnership Firm with State Registrar of Firms (recommended to enforce third-party contractual rights under Indian Partnership Act, 1932, s.69)',
        'Step 3: Obtain Udyam Registration (Micro, Small and Medium Enterprises portal, free of cost) using Aadhaar and PAN',
        'Step 4: Obtain Shops & Establishment Registration (State Labour Department) and Goods and Services Tax (GST) Registration (if turnover exceeds threshold or inter-state supply)',
        'Step 5: Open Current Bank Account in Trade / Firm Name',
      ],
      governmentFees:
        'Udyam Registration: INR 0 | Partnership Deed Stamp Duty & Registrar of Firms fee: INR 1,000 – INR 10,000 (indicative, varies by State; verify with the regulator).',
      professionalFeeRange: 'Sole Proprietorship: INR 3,000 – INR 10,000 | Partnership Firm: INR 8,000 – INR 22,000 (indicative)',
      timelineWorkingDays: '3 – 10 working days (indicative; State Registrar of Firms certificate may take 15 – 30 working days)',
    },
  },
];

export const POST_INCORPORATION_ITEMS: PostIncorporationItem[] = [
  {
    item: 'Declaration of Commencement of Business (e-Form INC-20A)',
    audience: 'Both',
    timeline: 'Within 180 days of incorporation',
    citation: 'Companies Act, 2013, s.10A; MCA',
    details:
      'Mandatory for all companies with share capital after depositing subscription money in the corporate bank account. Business operations and borrowing cannot commence until filed.',
  },
  {
    item: 'Appointment of First Statutory Auditor (e-Form ADT-1)',
    audience: 'Both',
    timeline: 'Board appointment within 30 days of incorporation; ADT-1 within 15 days of first Annual General Meeting (AGM)',
    citation: 'Companies Act, 2013, s.139(6) & s.139(1); MCA',
    details:
      'Board appoints first Chartered Accountant auditor within 30 days; regular 5-year appointment ratified at first AGM and intimated in e-Form ADT-1.',
  },
  {
    item: 'Goods and Services Tax (GST) Registration',
    audience: 'Both',
    timeline: 'Within 30 days of crossing threshold or prior to taxable inter-state / e-commerce supply',
    citation: 'CGST Act, 2017, ss.22 & 24; GSTN',
    details:
      'Mandatory if aggregate turnover exceeds INR 40,00,000 (goods in most states) or INR 20,00,000 (services / special category states INR 10,00,000), or immediately for inter-state taxable supply, Reverse Charge Mechanism (RCM) liability, or non-resident taxable persons.',
  },
  {
    item: 'Importer-Exporter Code (IEC)',
    audience: 'Both',
    timeline: 'Prior to first import/export of goods or claiming export benefits; annual online confirmation between 01-Apr and 30-Jun',
    citation: 'Foreign Trade (Development and Regulation) Act, 1992; DGFT',
    details:
      '10-digit PAN-linked code issued by the Directorate General of Foreign Trade (DGFT). Also register Authorised Dealer (AD) Code at Indian customs ports (ICEGATE).',
  },
  {
    item: 'Professional Tax (PT) Registration',
    audience: 'Both',
    timeline: 'Within 30 days of incorporation / hiring employees (varies by State)',
    citation: 'Respective State Professional Tax Acts (e.g., Maharashtra, Karnataka, West Bengal, Tamil Nadu, Gujarat)',
    details:
      'State-level employer enrolment (PTEC) and employee deduction registration (PTRC) in states levying Professional Tax; verify applicability in your state.',
  },
  {
    item: 'Labour & Social Security Registrations (EPFO, ESIC, Shops & Establishment)',
    audience: 'Both',
    timeline: 'EPFO/ESIC allotted via SPICe+ AGILE-PRO-S (compliance triggered on crossing headcount thresholds); Shops & Establishment within 30 days of commencing premises',
    citation: 'Code on Social Security, 2020 (effective 21-Nov-2025; Central Rules May 2026); State Shops & Establishment Acts',
    details:
      'EPFO mandatory at 20+ employees (revised statutory wage ceiling INR 25,000/month effective 17-Sep-2026); ESIC mandatory at 10+ employees (wage ceiling INR 21,000/month). Verify state-specific Labour Code notifications.',
  },
];

export const TAX_COMPLIANCE_ROWS: ComplianceTableRow[] = [
  {
    compliance: 'Corporate Income Tax — Domestic Company (Concessional 22% Regime & Standard 25%/30%)',
    applicableTo: 'Both',
    frequency: 'Annual (per Tax Year: 01-Apr to 31-Mar)',
    dueDate: 'Advance tax quarterly; Return due 31-Oct (audit/company) or 30-Nov (transfer pricing)',
    authority: 'CBDT (Income-tax Department)',
    penalty: 'Interest for deferment/default + late fee up to INR 5,000 + penalty 50%–200% of tax for under-reporting/misreporting',
    citation: 'Income-tax Act, 2025, s.200 (22% base; effective 25.17% incl. 10% surcharge & 4% cess) & standard Finance Act rates (25% if turnover <= INR 400 crore, else 30% + surcharge & cess)',
  },
  {
    compliance: 'Corporate Income Tax — New Manufacturing Domestic Company (15% Concessional Regime)',
    applicableTo: 'Both',
    frequency: 'Annual (Tax Year)',
    dueDate: 'Same as domestic company (verify eligibility & sunset conditions with the regulator)',
    authority: 'CBDT',
    penalty: 'Disallowance of concessional rate; taxation under normal/s.200 rate plus interest',
    citation: 'Income-tax Act, 2025, s.201 (legacy s.115BAB commenced manufacturing sunset was 31-Mar-2024; applies to already-eligible entities — verify any fresh extension with the regulator)',
  },
  {
    compliance: 'Corporate Income Tax — Foreign Company (Branch / Project Office / PE in India)',
    applicableTo: 'Foreign',
    frequency: 'Annual (Tax Year)',
    dueDate: 'Advance tax quarterly; Return due 31-Oct / 30-Nov (if transfer pricing applies)',
    authority: 'CBDT',
    penalty: 'Interest + late fee up to INR 5,000 + 50%–200% under-reporting/misreporting penalty',
    citation: 'Income-tax Act, 2025 & Finance Act rates: 35% base rate (reduced from 40% effective 01-Apr-2024) + surcharge (2% if income > INR 1 crore; 5% if > INR 10 crore) + 4% cess (subject to DTAA relief)',
  },
  {
    compliance: 'Income Tax — Limited Liability Partnership (LLP) & Partnership Firm',
    applicableTo: 'Both',
    frequency: 'Annual (Tax Year)',
    dueDate: 'Return due 31-Jul (non-audit), 31-Oct (tax audit), or 30-Nov (transfer pricing)',
    authority: 'CBDT',
    penalty: 'Interest + late fee up to INR 5,000 + loss carry-forward disallowance',
    citation: 'Income-tax Act, 2025 & Finance Act rates: Flat 30% + 12% surcharge (income > INR 1 crore) + 4% cess; Alternate Minimum Tax (AMT) at 18.5% where specified deductions are claimed',
  },
  {
    compliance: 'Advance Tax Instalments',
    applicableTo: 'Both',
    frequency: 'Quarterly (if estimated net tax liability >= INR 10,000)',
    dueDate: '15-Jun (15%), 15-Sep (45%), 15-Dec (75%), 15-Mar (100%)',
    authority: 'CBDT',
    penalty: 'Simple interest at 1% per month for deferment and shortfall (Income-tax Act, 2025 interest provisions)',
    citation: 'Income-tax Act, 2025 (Advance Tax Chapter); CBDT',
  },
  {
    compliance: 'Income Tax Return (ITR) Filing (Companies, LLPs, Foreign Companies)',
    applicableTo: 'Both',
    frequency: 'Annual (per Tax Year)',
    dueDate: '31-Jul (non-audit) | 31-Oct (companies & tax audit cases) | 30-Nov (Transfer Pricing cases); Belated/Revised up to 31-Dec (verify exact 2026 Rules)',
    authority: 'CBDT',
    penalty: 'Late fee INR 5,000 (INR 1,000 if total income <= INR 5,00,000), interest at 1% p.m., and disallowance of business/capital loss carry-forward',
    citation: 'Income-tax Act, 2025, s.263; CBDT',
  },
  {
    compliance: 'Tax Audit Report (by Practising Chartered Accountant)',
    applicableTo: 'Both',
    frequency: 'Annual (if business turnover > INR 1 crore, or > INR 10 crore where cash receipts & payments <= 5%; profession receipts > INR 50,00,000)',
    dueDate: '30-Sep (1 month prior to ITR due date)',
    authority: 'CBDT',
    penalty: '0.5% of total sales/turnover/gross receipts subject to maximum INR 1,50,000',
    citation: 'Income-tax Act, 2025 (Tax Audit provisions; legacy s.44AB — verify new form number under Income-tax Rules, 2026 with regulator)',
  },
  {
    compliance: 'Minimum Alternate Tax (MAT) / Alternate Minimum Tax (AMT)',
    applicableTo: 'Both',
    frequency: 'Annual (where opting out of s.200/s.201 regimes or claiming specified deductions)',
    dueDate: 'With annual Income Tax Return; CA certification due 1 month prior to ITR due date',
    authority: 'CBDT',
    penalty: 'Interest on short tax payment + penalty for non-furnishing of CA report',
    citation: 'Income-tax Act, 2025 (MAT 15% of book profits for companies not under s.200/s.201; 9% for IFSC units; AMT 18.5% for LLPs/non-corporates claiming chapter deductions — verify exact section mapping with regulator)',
  },
  {
    compliance: 'Tax Deducted at Source (TDS) & Tax Collected at Source (TCS) Payment & Quarterly Returns',
    applicableTo: 'Both',
    frequency: 'Monthly payment; Quarterly statements (24Q, 26Q, 27Q for non-residents, 27EQ for TCS — verify updated form codes under 2026 Rules)',
    dueDate: 'Payment: 7th of following month (30-Apr for March) | Returns: 31-Jul (Q1), 31-Oct (Q2), 31-Jan (Q3), 31-May (Q4)',
    authority: 'CBDT (TRACES)',
    penalty: 'Interest 1%–1.5% p.m. + late fee INR 200/day (capped at TDS/TCS amount) + penalty INR 10,000 to INR 1,00,000 + 30%/100% expense disallowance',
    citation: 'Income-tax Act, 2025, s.393 (consolidated TDS/TCS); CBDT',
  },
  {
    compliance: 'Transfer Pricing Report (Form 3CEB / Arm’s Length Documentation & Master File / CbCR)',
    applicableTo: 'Foreign',
    frequency: 'Annual (applicable to all international transactions with Associated Enterprises and specified domestic transactions)',
    dueDate: '31-Oct (Report) | 30-Nov (ITR & Master File) | 12 months from parent reporting year end (CbCR, threshold INR 6,400 crore consolidated group revenue)',
    authority: 'CBDT',
    penalty: 'INR 1,00,000 for non-filing of report + 2% of transaction value for non-maintenance/non-reporting of documentation',
    citation: 'Income-tax Act, 2025, Chapter X (ss.161–173; s.161 Arm’s Length Price; verify updated Form 3CEB code under Income-tax Rules, 2026 with regulator)',
  },
  {
    compliance: 'Equalisation Levy (Digital Economy Tax)',
    applicableTo: 'Foreign',
    frequency: 'Abolished — No longer applicable for Tax Year 2026-27 onwards',
    dueDate: 'Not applicable (2% E-Commerce Levy repealed from 01-Aug-2024; 6% Online Advertising Levy repealed from 01-Apr-2025)',
    authority: 'CBDT',
    penalty: 'Applies only to legacy default/arrears prior to repeal dates',
    citation: 'Finance (No. 2) Act, 2024 & Finance Act, 2025; CBDT (evaluate Permanent Establishment, Royalty & FTS under Income-tax Act, 2025 & DTAA instead)',
  },
  {
    compliance: 'Goods and Services Tax — Outward Supplies (GSTR-1) & Summary Return (GSTR-3B)',
    applicableTo: 'Both',
    frequency: 'Monthly (or Quarterly under QRMP scheme if aggregate turnover <= INR 5 crore)',
    dueDate: 'GSTR-1: 11th of next month (QRMP: 13th after quarter) | GSTR-3B: 20th of next month (QRMP: 22nd/24th by state)',
    authority: 'GSTN / CBIC',
    penalty: 'Late fee INR 50/day (INR 20/day for Nil returns; capped by turnover slab) + 18% p.a. interest on net tax paid in cash',
    citation: 'CGST Act, 2017, ss.37, 39 & 47; GSTN',
  },
  {
    compliance: 'GST Annual Return (GSTR-9) & Reconciliation Statement (GSTR-9C)',
    applicableTo: 'Both',
    frequency: 'Annual (GSTR-9 mandatory if turnover > INR 2 crore; GSTR-9C self-certified reconciliation mandatory if turnover > INR 5 crore)',
    dueDate: '31-Dec following the end of the financial year',
    authority: 'GSTN / CBIC',
    penalty: 'Late fee INR 50 to INR 200/day depending on turnover slab (capped at 0.04%–0.50% of state turnover)',
    citation: 'CGST Act, 2017, s.44 & CGST Rules, Rule 80; GSTN',
  },
  {
    compliance: 'GST Composition Scheme, Reverse Charge Mechanism (RCM), e-Invoicing & e-Way Bill',
    applicableTo: 'Both',
    frequency: 'Continuous / Transactional (Composition quarterly CMP-08 by 18th + annual GSTR-4 by 30-Jun)',
    dueDate: 'e-Invoice mandatory if AATO > INR 5 crore (30-day IRP reporting window for AATO >= INR 10 crore) | e-Way Bill mandatory before goods movement > INR 50,000 | RCM paid in GSTR-3B',
    authority: 'GSTN / CBIC',
    penalty: 'Invalid invoice & buyer ITC block (e-Invoice default); 100% tax or INR 10,000 minimum penalty + goods detention (e-Way Bill default)',
    citation: 'CGST Act, 2017, ss.9(3), 10, 68 & CGST Rules, Rules 48(4) & 138; CBIC Notifications (verify state intra-state e-Way limits with regulator)',
  },
  {
    compliance: 'Payroll — Provident Fund (EPFO), Employees’ State Insurance (ESIC), Professional Tax & Four Labour Codes',
    applicableTo: 'Both',
    frequency: 'Monthly remittances & returns; Annual unified labour returns',
    dueDate: 'EPFO & ESIC: 15th of following month | Professional Tax: varies by State (usually 10th–30th of next month)',
    authority: 'EPFO / ESIC / State Labour & Commercial Tax Departments',
    penalty: '12% p.a. interest + graduated statutory damages (up to 25%–100% of arrears) + prosecution for persistent default',
    citation: 'Code on Wages, 2019; Code on Social Security, 2020; IR Code, 2020; OSHWC Code, 2020 (effective 21-Nov-2025; Central Rules May 2026; EPFO wage ceiling INR 25,000/month effective 17-Sep-2026; ESI ceiling INR 21,000/month — verify state-level code notifications with regulator)',
  },
  {
    compliance: 'Customs Compliance (Bill of Entry, Shipping Bill, IGST & Duty Drawback)',
    applicableTo: 'Both',
    frequency: 'Per import/export consignment (where applicable)',
    dueDate: 'Bill of Entry prior to or by end of day following vessel/aircraft arrival; Duty within 1 day of assessment',
    authority: 'Central Board of Indirect Taxes and Customs (CBIC / ICEGATE)',
    penalty: 'Late fee INR 5,000–INR 10,000/day for delayed Bill of Entry + 15% p.a. interest + confiscation/penalty up to 100% of duty for misdeclaration',
    citation: 'Customs Act, 1962, ss.46, 47 & 112; CBIC',
  },
];

export const INDIVIDUAL_TAX_SLABS: IndividualTaxSlabRow[] = [
  { incomeSlab: 'Up to INR 4,00,000', newRegimeRate: 'Nil', oldRegimeRate: 'Up to INR 2,50,000: Nil | INR 2,50,001 – 4,00,000: 5%' },
  { incomeSlab: 'INR 4,00,001 – INR 8,00,000', newRegimeRate: '5%', oldRegimeRate: 'INR 4,00,001 – 5,00,000: 5% | INR 5,00,001 – 8,00,000: 20%' },
  { incomeSlab: 'INR 8,00,001 – INR 12,00,000', newRegimeRate: '10%', oldRegimeRate: 'INR 8,00,001 – 10,00,000: 20% | Above INR 10,00,000: 30%' },
  { incomeSlab: 'INR 12,00,001 – INR 16,00,000', newRegimeRate: '15%', oldRegimeRate: '30%' },
  { incomeSlab: 'INR 16,00,001 – INR 20,00,000', newRegimeRate: '20%', oldRegimeRate: '30%' },
  { incomeSlab: 'INR 20,00,001 – INR 24,00,000', newRegimeRate: '25%', oldRegimeRate: '30%' },
  { incomeSlab: 'Above INR 24,00,000', newRegimeRate: '30%', oldRegimeRate: '30%' },
];

export const INDIVIDUAL_TAX_BLOCKS: IndividualTaxBlock[] = [
  {
    title: 'Residential Status Tests (ROR vs RNOR vs Non-Resident)',
    audience: 'Both',
    citation: 'Income-tax Act, 2025, s.6; CBDT',
    points: [
      'Resident: Stay in India >= 182 days in the Tax Year, OR >= 60 days in the Tax Year plus >= 365 days in the 4 preceding Tax Years (the 60-day limb extends to 182 days for Indian citizens leaving for employment abroad or Indian citizens/Persons of Indian Origin visiting India, reduced to 120 days if Indian-sourced income exceeds INR 15,00,000).',
      'Deemed Resident: An Indian citizen with Indian-sourced income > INR 15,00,000 who is not liable to tax in any other country is deemed a Resident but Not Ordinarily Resident (RNOR).',
      'Tax Scope: Resident and Ordinarily Resident (ROR) is taxed on worldwide income; RNOR is taxed on Indian-sourced income plus foreign business controlled from India; Non-Resident (NR / NRI) is taxed strictly on income received, accrued, or deemed to accrue in India.',
    ],
  },
  {
    title: 'Tax Regimes, Rebates & Standard Deduction',
    audience: 'Both',
    citation: 'Income-tax Act, 2025, ss.19, 156 & 202; CBDT',
    points: [
      'Default New Tax Regime (s.202): Applies automatically to both Residents and Non-Residents with lower progressive slabs up to 30% (plus surcharge capped at 25% under New Regime and 4% cess) and INR 75,000 standard deduction for salaried/pensioned individuals (s.19).',
      'Resident Rebate (s.156): Resident individuals with total normal-rate taxable income up to INR 12,00,000 pay zero income tax under the New Tax Regime (not available to Non-Residents and excludes special-rate income such as capital gains).',
      'Old Tax Regime (Optional): Available by explicit election for taxpayers claiming deductions (housing loan interest, Chapter VI-A deductions, HRA); surcharge up to 37% on high incomes.',
    ],
  },
  {
    title: 'ITR Forms, Due Dates & Advance Tax',
    audience: 'Both',
    citation: 'Income-tax Act, 2025, s.263; Income-tax Rules, 2026 (verify final form numbering with CBDT)',
    points: [
      'Individual ITR Categories: Resident salaried/simple income (legacy ITR-1), Resident/NRI capital gains or multiple properties or foreign assets (legacy ITR-2), Business/profession income (legacy ITR-3), Resident presumptive business (legacy ITR-4). Verify updated 2026 form designations with the regulator before filing for Tax Year 2026-27.',
      'Standard Due Dates: 31-Jul following the end of the Tax Year for non-audit individuals; 31-Oct if subject to Tax Audit; Belated/Revised return up to 31-Dec.',
      'Advance Tax: Mandatory in 4 instalments (15-Jun, 15-Sep, 15-Dec, 15-Mar) if estimated net tax liability after TDS is >= INR 10,000 (resident senior citizens aged 60+ with no business income are exempt).',
    ],
  },
  {
    title: 'Schedule Foreign Assets (Schedule FA) — Mandatory for Residents (ROR)',
    audience: 'Resident',
    citation: 'Income-tax Act, 2025, s.263 & Black Money (Undisclosed Foreign Income and Assets) and Imposition of Tax Act, 2015, ss.42–43; CBDT',
    points: [
      'Every Resident and Ordinarily Resident (ROR) holding any overseas bank account, foreign ESOP/RSU, foreign shares, overseas real estate, or signing authority outside India must file an ITR and complete Schedule FA — even if total income is below the basic exemption limit.',
      'Non-disclosure attracts a flat penalty of INR 10,00,000 per year (minor bank balance aggregate threshold exemption up to INR 20,00,000 for non-immovable foreign assets per Finance (No. 2) Act, 2024; verify updated threshold with regulator) plus 30% tax and potential prosecution.',
    ],
  },
  {
    title: 'Capital Gains Basics (Residents & NRIs)',
    audience: 'Both',
    citation: 'Income-tax Act, 2025 (Capital Gains Chapter; reflecting Finance (No. 2) Act, 2024 rationalisation); CBDT',
    points: [
      'Holding Periods: Listed Indian equities & equity mutual funds > 12 months = Long-Term Capital Gain (LTCG); unlisted shares, immovable property, and most other assets > 24 months = LTCG.',
      'Headline Rates: Listed equity Short-Term Capital Gain (STCG) at 20%; Listed equity LTCG at 12.5% above INR 1,25,000 annual exemption; Other LTCG generally 12.5% without indexation (resident individuals/HUFs retain optional grandfathering with 20% + indexation for immovable property acquired before 23-Jul-2024).',
      'Foreign / NRI Note: Buyer must deduct TDS on every purchase of Indian immovable property or unlisted shares from a Non-Resident (unlike resident thresholds); NRIs may apply for a Lower / Nil Withholding Tax Certificate from the Assessing Officer.',
    ],
  },
];

export const CORPORATE_COMPLIANCE_ROWS: ComplianceTableRow[] = [
  {
    compliance: 'Filing of Financial Statements (e-Form AOC-4 / AOC-4 CFS / AOC-4 XBRL)',
    applicableTo: 'Both',
    frequency: 'Annual (every company)',
    dueDate: 'Within 30 days of AGM (OPC: within 180 days from 31-Mar, i.e., 27-Sep). Note: FY 2025-26 one-time extension to 31-Dec-2026 per MCA General Circular 05/2026; verify future circulars with MCA',
    authority: 'MCA / ROC',
    penalty: 'Additional fee INR 100/day with no upper cap + adjudication penalty up to INR 10,00,000 (company) and INR 50,000–INR 2,00,000 (officers)',
    citation: 'Companies Act, 2013, s.137; MCA',
  },
  {
    compliance: 'Annual Return (e-Form MGT-7 / e-Form MGT-7A for Small Companies & OPCs)',
    applicableTo: 'Both',
    frequency: 'Annual (every company)',
    dueDate: 'Within 60 days of AGM (Note: FY 2025-26 one-time extension to 31-Jan-2027 per MCA General Circular 05/2026)',
    authority: 'MCA / ROC',
    penalty: 'Additional fee INR 100/day (no upper cap) + adjudication penalty INR 10,000 + INR 100/day (capped at INR 2,00,000 company / INR 50,000 officer)',
    citation: 'Companies Act, 2013, s.92; MCA',
  },
  {
    compliance: 'Director KYC (e-Form DIR-3 KYC / DIR-3 KYC-Web)',
    applicableTo: 'Both',
    frequency: 'Annual (every DIN holder, Indian or Foreign)',
    dueDate: '30-Sep every year (immediate update required upon mobile/email/address change; verify periodic cycle rules with MCA)',
    authority: 'MCA',
    penalty: 'DIN deactivated ("Deactivated due to non-filing of DIR-3 KYC") + INR 5,000 reactivation fee',
    citation: 'Companies (Appointment and Qualification of Directors) Rules, 2014, Rule 12A; MCA',
  },
  {
    compliance: 'Return of Deposits & Exempted Loans (e-Form DPT-3)',
    applicableTo: 'Both',
    frequency: 'Annual (all companies except Government companies)',
    dueDate: '30-Jun every year (for outstanding receipts as at 31-Mar)',
    authority: 'MCA / ROC',
    penalty: 'Additional ROC fee + penalty INR 5,000 + INR 500/day continuing default',
    citation: 'Companies (Acceptance of Deposits) Rules, 2014, Rule 16; MCA',
  },
  {
    compliance: 'Half-Yearly Return for Micro & Small Enterprise (MSME) Dues > 45 Days (e-Form MSME-1)',
    applicableTo: 'Both',
    frequency: 'Half-Yearly (if outstanding payments to registered Micro/Small suppliers exceed 45 days)',
    dueDate: '30-Apr (for Oct–Mar) and 31-Oct (for Apr–Sep)',
    authority: 'MCA / ROC',
    penalty: 'Penalty INR 20,000 + INR 1,000/day (capped at INR 3,00,000); also triggers Income-tax Act expense disallowance on unpaid MSME dues',
    citation: 'Companies Act, 2013, s.405 & Specified Companies (Furnishing of information about payment to micro and small enterprise suppliers) Order, 2019; MCA',
  },
  {
    compliance: 'Board Meetings & Minutes',
    applicableTo: 'Both',
    frequency: 'Minimum 4 meetings per calendar year (max 120-day gap); Small Companies & OPCs: 1 per half-year (min 90-day gap)',
    dueDate: 'First meeting within 30 days of incorporation; minutes entered within 30 days of meeting',
    authority: 'MCA / ROC',
    penalty: 'Penalty INR 25,000 (company) and INR 5,000 (each officer in default) for minutes default',
    citation: 'Companies Act, 2013, ss.173 & 118; Secretarial Standard-1 (SS-1)',
  },
  {
    compliance: 'Annual General Meeting (AGM)',
    applicableTo: 'Both',
    frequency: 'Annual (mandatory for all companies except OPC)',
    dueDate: 'First AGM within 9 months of first FY end (31-Dec); Subsequent AGMs within 6 months of FY end (30-Sep; max 15-month gap)',
    authority: 'MCA / ROC',
    penalty: 'Fine up to INR 1,00,000 + INR 5,000/day continuing default on company and officers',
    citation: 'Companies Act, 2013, ss.96 & 99; Secretarial Standard-2 (SS-2)',
  },
  {
    compliance: 'Statutory Registers & Minutes Books',
    applicableTo: 'Both',
    frequency: 'Continuous maintenance at Registered Office (Register of Members MGT-1, Directors & KMP, Charges, Contracts MBP-4, Loans/Investments)',
    dueDate: 'Updated within 7 days of corporate event / share allotment / transfer',
    authority: 'MCA / ROC',
    penalty: 'Penalty INR 50,000 to INR 3,00,000 on company and every officer in default',
    citation: 'Companies Act, 2013, ss.88, 170, 186 & 189; MCA',
  },
  {
    compliance: 'Significant Beneficial Owner (SBO) Declaration (Form BEN-1 & e-Form BEN-2)',
    applicableTo: 'Both',
    frequency: 'Event-based (whenever an individual indirectly holds >= 10% shares, voting rights, dividend rights, or significant influence/control)',
    dueDate: 'BEN-1 by individual within 30 days of acquiring SBO status; Company files e-Form BEN-2 within 30 days of receiving BEN-1',
    authority: 'MCA / ROC',
    penalty: 'Individual: INR 50,000 + INR 1,000/day (up to INR 2,00,000) | Company: INR 1,00,000 + INR 500/day (up to INR 5,00,000) + NCLT share restriction risk',
    citation: 'Companies Act, 2013, s.90 & Companies (Significant Beneficial Owners) Rules, 2018; MCA',
  },
  {
    compliance: 'Annual Director Disclosures (Form DIR-8 & Form MBP-1)',
    applicableTo: 'Both',
    frequency: 'Annual (at first Board Meeting of each financial year) and upon any change in interest',
    dueDate: 'First Board Meeting of the financial year (01-Apr onwards)',
    authority: 'Internal Board Record (MCA inspection)',
    penalty: 'Vacation of director office (s.167) + fine up to INR 1,00,000',
    citation: 'Companies Act, 2013, ss.164(2) & 184(1); MCA',
  },
  {
    compliance: 'Corporate Social Responsibility (CSR) Spend & e-Form CSR-2',
    applicableTo: 'Both',
    frequency: 'Annual (triggered if preceding FY Net Worth >= INR 500 crore, OR Turnover >= INR 1,000 crore, OR Net Profit >= INR 5 crore)',
    dueDate: 'Minimum 2% of 3-year average net profits spent within FY (unspent transferred within 30 days / 6 months); e-Form CSR-2 filed alongside AOC-4',
    authority: 'MCA / ROC',
    penalty: 'Company: twice the unspent amount (up to INR 1 crore) | Defaulting officers: 1/10th of unspent amount (up to INR 2,00,000)',
    citation: 'Companies Act, 2013, s.135 & Companies (CSR Policy) Rules, 2014; MCA',
  },
  {
    compliance: 'LLP Annual Filings — LLP Form 11 (Annual Return) & LLP Form 8 (Statement of Account & Solvency)',
    applicableTo: 'Both',
    frequency: 'Annual (every LLP, even with Nil operations)',
    dueDate: 'LLP Form 11: 30-May | LLP Form 8: 30-Oct every year',
    authority: 'MCA / ROC',
    penalty: 'Additional fee INR 100/day per form with no upper cap + adjudication penalty up to INR 1,00,000',
    citation: 'Limited Liability Partnership Act, 2008, ss.34 & 35; MCA',
  },
  {
    compliance: 'ROC Additional Fees, Dematerialisation (Private Non-Small Companies) & Strike-Off Risk',
    applicableTo: 'Both',
    frequency: 'Continuous statutory monitoring',
    dueDate: 'Delayed annual filings for 2 consecutive financial years trigger compulsory ROC strike-off proceedings (s.248) and director disqualification (s.164(2) for 5 years). Note: Non-small Private Companies must dematerialise securities (Rule 9B — verify deadline/PAS-6 with MCA)',
    authority: 'MCA / ROC',
    penalty: 'Compulsory company strike-off, bank account freeze, and 5-year director disqualification across all companies',
    citation: 'Companies Act, 2013, ss.164(2), 248 & 403; Companies (Prospectus and Allotment of Securities) Second Amendment Rules, 2023; MCA',
  },
  {
    compliance: 'Secretarial Standards (SS-1 Board Meetings & SS-2 General Meetings)',
    applicableTo: 'Both',
    frequency: 'Mandatory for every Board Meeting and General Meeting of all companies (except OPC for SS-2)',
    dueDate: 'Minimum 7-day Board notice; 21 clear days General Meeting notice; strict attendance & minutes protocols',
    authority: 'Institute of Company Secretaries of India (ICSI) / MCA',
    penalty: 'INR 25,000 (company) and INR 5,000 (every officer in default)',
    citation: 'Companies Act, 2013, s.118(10); ICSI / MCA',
  },
  {
    compliance: 'Anti-Money Laundering (AML) & Know Your Customer (KYC) Compliance',
    applicableTo: 'Both',
    frequency: 'Onboarding & periodic KYC refresh (mandatory for financial institutions, Virtual Digital Asset providers, real estate/precious metal dealers, and corporate banking)',
    dueDate: 'Periodic bank KYC updates; Suspicious Transaction Reports (STR) within 7 days for reporting entities',
    authority: 'Financial Intelligence Unit – India (FIU-IND) / RBI / Banks',
    penalty: 'Account freeze; monetary penalty INR 10,000 to INR 1,00,000 per failure + PMLA attachment/prosecution',
    citation: 'Prevention of Money-Laundering Act, 2002 (PMLA) & RBI Master Direction – KYC',
  },
];

export const FEMA_RESIDENT_ITEMS: FemaTopicItem[] = [
  {
    title: 'Overseas Direct Investment (ODI) Rules',
    audience: 'Resident',
    citation: 'Foreign Exchange Management (Overseas Investment) Rules & Regulations, 2022; RBI',
    summary:
      'Indian companies, LLPs, and registered partnerships may invest in foreign Joint Ventures or Wholly Owned Subsidiaries up to 400% of their audited net worth under the Automatic Route.',
    keyPoints: [
      'Investments in foreign financial services entities require 3-year net profit track record and sectoral regulator NOC (relaxed in GIFT City IFSC).',
      'Mandatory filings via Authorised Dealer (AD) Bank: Form FC (at investment & UIN allotment), Annual Performance Report (APR) by 31-Dec each year, and Foreign Liabilities and Assets (FLA) Return by 15-Jul.',
      'Round-tripping (FDI back into India by a foreign entity with Indian ODI) is permitted subject to a maximum of 2 layers of subsidiaries.',
    ],
  },
  {
    title: 'Liberalised Remittance Scheme (LRS) Limits (Resident Individuals)',
    audience: 'Resident',
    citation: 'RBI Master Direction – Liberalised Remittance Scheme; Income-tax Act, 2025 (TCS provisions)',
    summary:
      'Resident individuals (including minors) may remit up to USD 250,000 per financial year (01-Apr to 31-Mar) for permissible current and capital account transactions.',
    keyPoints: [
      'Covers overseas education, travel, medical expenses, foreign securities (OPI), overseas property, and equity in a foreign operating entity (ODI by individuals cannot enter financial services or have step-down subsidiaries).',
      'Tax Collected at Source (TCS) applies on LRS remittances above INR 10,00,000 per Tax Year (threshold increased from INR 7,00,000 via Finance Act, 2025; verify current TCS rate by purpose — education, medical, travel, or general — with the regulator).',
    ],
  },
  {
    title: 'Form 15CA & Chartered Accountant Certificate Form 15CB for Foreign Remittances',
    audience: 'Resident',
    citation: 'Income-tax Act, 2025 (Foreign Remittance Reporting; legacy s.195(6)) & Income-tax Rules, 2026; CBDT',
    summary:
      'Mandatory tax clearance documentation submitted to the AD Bank prior to remitting taxable payments (royalty, technical fees, dividends, professional services, interest) to a non-resident.',
    keyPoints: [
      'Form 15CB (signed by a Practising Chartered Accountant) is required when the payment is chargeable to tax in India and aggregate remittances exceed INR 5,00,000 in a Tax Year (verify any updated threshold/form codes under Income-tax Rules, 2026 with regulator).',
      'Form 15CA (Parts A, B, C, or D depending on taxability and value) is filed online on the Income-tax portal before bank remittance; 33 specified non-taxable items (Rule 37BB list, e.g., import of goods) are exempt.',
    ],
  },
  {
    title: 'Foreign Asset & Foreign Income Reporting (Schedule FA & Black Money Act)',
    audience: 'Resident',
    citation: 'Income-tax Act, 2025 & Black Money (Undisclosed Foreign Income and Assets) and Imposition of Tax Act, 2015; CBDT',
    summary:
      'Strict statutory disclosure regime requiring Resident and Ordinarily Resident (ROR) taxpayers to declare every overseas financial asset, foreign equity/ESOP, bank account, and property.',
    keyPoints: [
      'Reported on a calendar-year basis in Schedule FA of the Indian Income Tax Return.',
      'Undisclosed foreign income/assets attract 30% flat tax, up to 3x tax penalty (90%), INR 10,00,000 reporting default penalty (subject to small-balance exemption up to INR 20,00,000 for non-immovable foreign assets), and rigorous prosecution risk.',
    ],
  },
  {
    title: 'Import / Export Compliance (IEC, AD Code, EDPMS & IDPMS)',
    audience: 'Resident',
    citation: 'Foreign Exchange Management (Export of Goods & Services) Regulations, 2015 & RBI Master Directions on Export/Import; RBI & DGFT',
    summary:
      'End-to-end foreign trade documentation linking Customs, DGFT, and Authorised Dealer Banks.',
    keyPoints: [
      'Obtain Importer-Exporter Code (IEC) from DGFT and register bank Authorised Dealer (AD) Code at every Indian port of clearance (ICEGATE).',
      'Export proceeds must generally be realised and repatriated within 9 months from export date (tracked via RBI Export Data Processing and Monitoring System — EDPMS); import payments must be settled against Bill of Entry within prescribed timelines (tracked via Import Data Processing and Monitoring System — IDPMS).',
    ],
  },
];

export const FEMA_FOREIGN_ITEMS: FemaTopicItem[] = [
  {
    title: 'Foreign Direct Investment (FDI) Policy — Prohibited Sectors, Routes, Caps & Pricing',
    audience: 'Foreign',
    citation: 'Consolidated FDI Policy (DPIIT) & Foreign Exchange Management (Non-Debt Instruments) Rules, 2019; RBI & DPIIT',
    summary:
      'India follows a largely liberal Automatic Route alongside strictly monitored prohibited and capped sectors.',
    keyPoints: [
      'Prohibited Sectors: Lottery, gambling/betting, chit funds, Nidhi companies, trading in Transferable Development Rights (TDRs), real estate business (excluding township/construction development), tobacco manufacturing, and sectors closed to private investment (atomic energy, core railway operations).',
      'Routes & Press Note 3: Most sectors permit 100% Automatic Route; telecom, insurance, defence (>74%), multi-brand retail, print media, and ALL investments from entities/beneficial owners of land-bordering countries require prior Government approval.',
      'Pricing Guidelines: Fresh share allotment to non-residents cannot be below Fair Market Value (FMV) certified by a Chartered Accountant / SEBI-registered Merchant Banker; exit transfer from non-resident to resident cannot exceed FMV.',
    ],
  },
  {
    title: 'Single Master Form Reporting — FC-GPR, FC-TRS & Annual FLA Return',
    audience: 'Foreign',
    citation: 'Foreign Exchange Management (Mode of Payment and Reporting of Non-Debt Instruments) Regulations, 2019; RBI',
    summary:
      'Strict electronic reporting on RBI’s FIRMS and FLAIR portals with Late Submission Fees (LSF) for delays.',
    keyPoints: [
      'Form FC-GPR (Foreign Currency-Gross Provisional Return): Filed by the Indian investee company on FIRMS within 30 days of allotting equity/CCPS/CCD to a non-resident.',
      'Form FC-TRS (Foreign Currency-Transfer of Shares): Filed on FIRMS within 60 days of transfer of capital instruments or receipt/remittance of consideration (whichever is earlier) between a resident and non-resident.',
      'FLA Return (Foreign Liabilities and Assets Return): Mandatory annual filing by 15-Jul every year on RBI FLAIR portal by every Indian company/LLP having FDI or ODI (verify any annual RBI extension circulars).',
    ],
  },
  {
    title: 'External Commercial Borrowings (ECB) Basics',
    audience: 'Foreign',
    citation: 'RBI Master Direction – External Commercial Borrowings, Trade Credits and Structured Obligations; RBI',
    summary:
      'Foreign-currency or INR-denominated loans raised by eligible Indian entities (FDI-eligible entities) from recognised foreign lenders.',
    keyPoints: [
      'Automatic Route limit: Up to USD 750 million (or equivalent) per financial year per borrower.',
      'Parameters: Minimum Average Maturity Period (MAMP) is generally 3 years (5 years for working capital/general corporate purposes from foreign equity holders; 1 year for specified manufacturing up to USD 50 million); subject to RBI All-in-Cost ceiling and negative end-use list (real estate, capital markets, equity investment prohibited).',
      'Compliance: Obtain Loan Registration Number (LRN) via Form ECB before drawdown and file monthly Form ECB-2 within 7 working days of month-end.',
    ],
  },
  {
    title: 'NRI / OCI Investment Routes & NRE / NRO Banking',
    audience: 'Foreign',
    citation: 'FEMA (Non-Debt Instruments) Rules, 2019, Schedules III & IV; FEMA (Deposit) Regulations, 2016; RBI',
    summary:
      'Dedicated regulatory privileges distinguish Non-Resident Indians (NRIs) and Overseas Citizens of India (OCIs) from foreign nationals.',
    keyPoints: [
      'Repatriable Route (FDI / NRE / FCNR-B): Funded via inward foreign remittance or Non-Resident External (NRE) account; principal and current income freely repatriable; NRE interest is exempt from Indian income tax while NRI status continues.',
      'Non-Repatriable Route (Schedule IV / NRO): Treated on par with domestic Indian investment (excluded from sectoral FDI caps) when funded through Non-Resident Ordinary (NRO) account or inward remittance; NRO interest is taxable (30% + surcharge + cess TDS, reducible under DTAA); NRO balances repatriable up to USD 1,000,000 per financial year after tax payment and CA Form 15CA/15CB.',
    ],
  },
  {
    title: 'Repatriation, Withholding Taxes & DTAA Benefits (TRC, Form 10F, PPT/MLI, GAAR)',
    audience: 'Foreign',
    citation: 'Income-tax Act, 2025 (DTAA, GAAR & Non-Resident Withholding Chapters; legacy ss.90, 95–102 & 115A/195); CBDT & RBI',
    summary:
      'Dividends, royalties, Fees for Technical Services (FTS), and interest are freely repatriable net of Indian withholding taxes.',
    keyPoints: [
      'Domestic Withholding Rates (indicative before treaty): Dividends 20% + surcharge/cess; Royalty & FTS 20% + surcharge/cess; Interest 5%–20% depending on instrument (verify exact section rates under Income-tax Act, 2025 with regulator).',
      'DTAA Relief (e.g., 5%–15% depending on treaty): Non-resident recipient must furnish a valid Tax Residency Certificate (TRC) from home tax authority, electronically filed Form 10F on the Indian Income-tax portal, and a No-Permanent-Establishment / Beneficial Ownership declaration.',
      'Anti-Avoidance Safeguards: Treaty benefits are subject to the Principal Purpose Test (PPT) under the OECD Multilateral Instrument (MLI) and India’s domestic General Anti-Avoidance Rule (GAAR — triggered where tax benefit exceeds INR 3 crore).',
    ],
  },
  {
    title: 'Annual Activity Certificate (AAC) for Liaison & Branch Offices',
    audience: 'Foreign',
    citation: 'FEMA (Establishment in India of a BO/LO/PO) Regulations, 2016, Reg. 6; RBI',
    summary:
      'Mandatory annual assurance certification confirming that a Liaison Office, Branch Office, or Project Office operated strictly within RBI-approved activities.',
    keyPoints: [
      'Signed by a Practising Chartered Accountant and submitted along with audited Indian accounts to the designated AD Category-I Bank and the Director General of Income Tax (International Taxation), New Delhi.',
      'Due on or before 30-Sep every year (for financial year ended 31-Mar).',
    ],
  },
  {
    title: 'Visas (Employment & Business) & FRRO Registration',
    audience: 'Foreign',
    citation: 'Foreigners Act, 1946; Registration of Foreigners Rules, 1992; Ministry of Home Affairs (MHA) / Bureau of Immigration',
    summary:
      'Foreign executives travelling to or relocating to India must hold the correct visa category and comply with immigration registration.',
    keyPoints: [
      'Business Visa (B-Visa): For board meetings, negotiations, exploring business setup, and overseeing operations without drawing an Indian salary.',
      'Employment Visa (E-Visa): Required for foreign nationals employed by an Indian company/subsidiary (subject to minimum gross salary threshold — USD 25,000/year standard benchmark; verify current MHA exemptions/rules with the regulator).',
      'FRRO Registration: Mandatory online registration on the e-FRRO portal within 14 days of arrival in India if the visa is valid for more than 180 days (unless exempted, such as OCI cardholders).',
    ],
  },
];

export const ACCOUNTING_AUDIT_ITEMS: AccountingAuditItem[] = [
  {
    topic: 'Indian Accounting Standards (Ind AS) vs Accounting Standards (AS)',
    audience: 'Both',
    citation: 'Companies (Indian Accounting Standards) Rules, 2015 & Companies (Accounting Standards) Rules, 2021; MCA / ICAI',
    rule: 'Ind AS (converged with IFRS) applies mandatorily to all listed companies, unlisted companies crossing the net worth threshold, and their holding, subsidiary, joint venture, and associate companies. All other companies follow Indian Accounting Standards (AS).',
    thresholdOrTimeline: 'Ind AS mandatory if Net Worth >= INR 250 crore (approx. USD 29.4 million) or listed/in-process of listing; voluntary adoption permitted.',
  },
  {
    topic: 'Statutory Financial Year & Foreign Parent Alignment',
    audience: 'Both',
    citation: 'Companies Act, 2013, s.2(41) & Income-tax Act, 2025 (Tax Year); MCA & CBDT',
    rule: 'All Indian companies and LLPs must follow a uniform financial year from 01-Apr to 31-Mar. For tax purposes, the unified Tax Year is strictly 01-Apr to 31-Mar with zero exceptions.',
    thresholdOrTimeline: 'Foreign Parent Note: An Indian subsidiary/associate of a foreign company following a different consolidation year (e.g., Jan–Dec) may apply to the Central Government (Regional Director, MCA via e-Form RD-1) for a different accounting year under Companies Act, 2013, s.2(41), though Indian tax filings must still follow 01-Apr to 31-Mar.',
  },
  {
    topic: 'Statutory Audit — Companies vs LLPs',
    audience: 'Both',
    citation: 'Companies Act, 2013, s.139; LLP Rules, 2009, Rule 24(8); MCA',
    rule: 'Every company incorporated in India (Private, Public, OPC, Section 8, WOS) — and every Branch/Liaison/Project Office for Indian accounts — requires an annual Statutory Audit by an independent Practising Chartered Accountant regardless of turnover or profit.',
    thresholdOrTimeline: 'Companies: 100% mandatory (no turnover exemption). LLPs: Mandatory only if Annual Turnover > INR 40,00,000 (approx. USD 47,000) OR Partner Contribution > INR 25,00,000 (approx. USD 29,400).',
  },
  {
    topic: 'Tax Audit Thresholds',
    audience: 'Both',
    citation: 'Income-tax Act, 2025 (Tax Audit Chapter; legacy s.44AB — verify exact section number with regulator); CBDT',
    rule: 'Mandatory independent Tax Audit by a Practising Chartered Accountant verifying tax computations, TDS compliance, MSME payment disallowances, and related-party transactions.',
    thresholdOrTimeline: 'Business: Turnover > INR 1 crore (extended to INR 10 crore if aggregate cash receipts <= 5% and cash payments <= 5%). Profession: Gross receipts > INR 50,00,000. Report due 30-Sep.',
  },
  {
    topic: 'Companies (Auditor’s Report) Order, 2020 (CARO 2020)',
    audience: 'Both',
    citation: 'Companies Act, 2013, s.143(11); MCA',
    rule: 'Enhanced 21-clause statutory auditor reporting on fixed assets, inventory, loans/guarantees, statutory dues, fraud, cash losses, and related-party compliance.',
    thresholdOrTimeline: 'Applies to all companies (including foreign companies’ Indian branches) EXCEPT Banking, Insurance, Section 8, OPC, Small Companies, and standalone Private Companies with Paid-up Capital & Reserves <= INR 1 crore, Borrowings <= INR 1 crore, and Revenue <= INR 10 crore.',
  },
  {
    topic: 'Internal Financial Controls over Financial Reporting (ICFR)',
    audience: 'Both',
    citation: 'Companies Act, 2013, s.143(3)(i) & MCA Exemption Notification (13-Jun-2017); MCA',
    rule: 'Statutory auditor must report on the adequacy and operating effectiveness of internal financial controls over financial reporting.',
    thresholdOrTimeline: 'Exempt for OPCs, Small Companies, and Private Companies having Turnover < INR 50 crore AND aggregate borrowings from banks/financial institutions/bodies corporate < INR 25 crore at any point during the financial year.',
  },
  {
    topic: 'Statutory Record Retention Periods & Audit Trail',
    audience: 'Both',
    citation: 'Companies Act, 2013, s.128 & Companies (Accounts) Rules, 2014 (Rule 3 Audit Trail); CGST Act, 2017, s.36; Income-tax Act, 2025',
    rule: 'Books of account must be maintained on accrual basis; accounting software used by companies must have an immutable daily Edit Log / Audit Trail feature and daily server back-ups maintained in India.',
    thresholdOrTimeline: 'Companies Act: 8 financial years immediately preceding the current year | GST: 72 months (6 years) from due date of Annual Return | Income-tax: Minimum 6 to 10 years (longer if assessment/transfer pricing/foreign asset proceedings are pending).',
  },
];

export const EXIT_ROUTES: ExitRouteItem[] = [
  {
    route: 'Fast-Track Company Strike-Off (e-Form STK-2 via C-PACE)',
    audience: 'Both',
    citation: 'Companies Act, 2013, s.248(2) & Companies (Removal of Names of Companies from the Register of Companies) Rules, 2016; MCA / C-PACE',
    indicativeTimeline: '3 – 5 months (indicative)',
    stepHeadings: [
      'Step 1: Verify Eligibility (Nil Assets, Nil Liabilities, Zero Pending Litigations, and Either No Business Since Incorporation or Inactive for 2 Preceding FYs)',
      'Step 2: Complete All Pending Annual MCA Filings (AOC-4, MGT-7) and Close Corporate Bank Account',
      'Step 3: Pass Board Resolution and Special Resolution (75% Shareholders by Paid-up Capital)',
      'Step 4: Obtain CA-Certified Statement of Accounts (not older than 30 days), Indemnity Bond (STK-3), and Director Affidavits (STK-4)',
      'Step 5: File e-Form STK-2 with Centre for Processing Accelerated Corporate Exit (C-PACE) (Government fee INR 10,000)',
      'Step 6: Public Notice Publication (STK-6) for 30 Days and Final Dissolution Gazette Notification (STK-7)',
    ],
  },
  {
    route: 'Voluntary Liquidation (Solvent Companies & Foreign Subsidiaries with Assets)',
    audience: 'Both',
    citation: 'Insolvency and Bankruptcy Code, 2016 (IBC), s.59 & IBBI (Voluntary Liquidation Process) Regulations, 2017; IBBI / NCLT',
    indicativeTimeline: '9 – 18 months (indicative; depends on NCLT bench scheduling and tax refunds)',
    stepHeadings: [
      'Step 1: Board Declaration of Solvency Verified by Affidavit (with Audited Financials for Past 2 Years and Asset Valuation)',
      'Step 2: Special Resolution of Shareholders Appointing a Registered Insolvency Professional (IP) as Liquidator + Creditor Approval (if any debts exist, within 7 days)',
      'Step 3: Intimate ROC (MGT-14) and Insolvency and Bankruptcy Board of India (IBBI) + Publish Public Announcement for Claims (30-Day Window)',
      'Step 4: Realise Assets, Settle Statutory/Creditor Dues, and Distribute Surplus Capital to Resident / Foreign Shareholders (with AD Bank FEMA Repatriation & Form 15CA/15CB)',
      'Step 5: Final Liquidation Audit, Final Report Submission to ROC & IBBI, and Dissolution Petition before National Company Law Tribunal (NCLT)',
      'Step 6: Receipt of NCLT Dissolution Order and Filing with ROC (e-Form INC-28)',
    ],
  },
  {
    route: 'Insolvency & Bankruptcy Code (IBC) Overview (Distressed / Insolvent Entities)',
    audience: 'Both',
    citation: 'Insolvency and Bankruptcy Code, 2016 (IBC), ss.7, 9, 10 & 33; NCLT / IBBI',
    indicativeTimeline: '180 – 330 days statutory CIRP timeline (indicative; litigation may extend)',
    stepHeadings: [
      'Step 1: Default Trigger (Minimum Default Threshold INR 1 crore) — Filing before NCLT by Financial Creditor (s.7), Operational Creditor (s.9), or Corporate Debtor (s.10)',
      'Step 2: NCLT Admission, Moratorium Declaration (s.14), and Appointment of Interim Resolution Professional (IRP)',
      'Step 3: Constitution of Committee of Creditors (CoC) and Invitation for Resolution Plans',
      'Step 4: CoC Approval (66% Voting Share) and NCLT Approval of Resolution Plan — OR Liquidation Order under s.33 if No Plan Succeeds',
    ],
  },
  {
    route: 'LLP Closure / Strike-Off (LLP Form 24)',
    audience: 'Both',
    citation: 'Limited Liability Partnership Act, 2008, s.75 & LLP Rules, 2009, Rule 37; MCA / C-PACE',
    indicativeTimeline: '3 – 6 months (indicative)',
    stepHeadings: [
      'Step 1: Cease Operations for 1 Year or More, Settle All Liabilities, and Close LLP Bank Account',
      'Step 2: File Pending LLP Form 8 & Form 11 up to Cessation Date and File Final Income Tax Return',
      'Step 3: Prepare CA-Certified Statement of Accounts (Nil Assets/Liabilities, not older than 30 days) and Partner Affidavits/Indemnities',
      'Step 4: Submit Application in LLP Form 24 to ROC / C-PACE',
      'Step 5: Public Notice Publication (1 Month) and Final Gazette Notification of Strike-Off',
    ],
  },
  {
    route: 'Branch Office / Liaison Office / Project Office Closure',
    audience: 'Foreign',
    citation: 'FEMA (Establishment in India of a BO/LO/PO) Regulations, 2016, Reg. 8 & Companies Act, 2013, s.380; AD Category-I Bank, RBI & ROC Delhi',
    indicativeTimeline: '4 – 8 months (indicative)',
    stepHeadings: [
      'Step 1: Obtain Foreign Parent Board Resolution Approving Indian Office Closure',
      'Step 2: Complete Final Statutory Audit, Settle Employee/Vendor/Tax Dues, and Obtain Auditor’s Winding-Up Certificate Confirming Nil Liabilities & Valid Source of Surplus Funds',
      'Step 3: Submit Closure Application & Winding-Up Documents to Designated AD Category-I Bank for RBI Closure Approval & Surplus Remittance Permission',
      'Step 4: Repatriate Winding-Up Proceeds (with Form 15CA/15CB where applicable) and Close Indian Bank Account',
      'Step 5: File e-Form FC-2 with ROC Delhi (within 30 days of closure) to Close Foreign Company Registration',
    ],
  },
  {
    route: 'Tax Clearance & FEMA Closure Reporting',
    audience: 'Both',
    citation: 'Income-tax Act, 2025; CGST Act, 2017, s.29; FEMA Regulations; CBDT, GSTN & RBI',
    indicativeTimeline: '2 – 6 months running parallel with corporate exit (indicative)',
    stepHeadings: [
      'Step 1: Cancel Goods and Services Tax (GST) Registration (Form GST REG-16) and File Final Return (GSTR-10 within 3 months of cancellation order)',
      'Step 2: File Final Income Tax Return, Clear Pending Demands/TDS Defaults, and Apply for PAN & TAN Surrender Post-Dissolution',
      'Step 3: Surrender Importer-Exporter Code (IEC), EPFO, ESIC, Professional Tax, and Shops & Establishment Registrations',
      'Step 4: FEMA Closure Reporting — Obtain AD Bank Confirmation of Final Repatriation, File Final Annual FLA Return (for Foreign Equity/ODI), and Surrender RBI UIN (for BO/LO/PO or ODI Disinvestment)',
    ],
  },
];

export const RESIDENT_FAQS: FaqItem[] = [
  {
    id: 'res-1',
    question: 'Should a resident Indian founder start with a Private Limited Company, an LLP, or a Sole Proprietorship?',
    answer:
      'Choose a Private Limited Company if you plan to raise equity funding, issue Employee Stock Option Plans (ESOPs), or scale nationally/globally. Choose an LLP for professional services or low-compliance partnerships where external equity funding is not needed. A Sole Proprietorship suits solo micro-businesses testing initial revenue, though it carries unlimited personal liability.',
    citation: 'Companies Act, 2013; LLP Act, 2008',
    audience: 'Resident',
  },
  {
    id: 'res-2',
    question: 'How does the Income-tax Act, 2025 change compliance for Indian businesses and individuals from 01-Apr-2026?',
    answer:
      'The Income-tax Act, 2025 replaces the dual "Previous Year / Assessment Year" concept with a single unified "Tax Year" (01-Apr to 31-Mar) starting Tax Year 2026-27, consolidates TDS/TCS under Section 393, retains the 22% domestic company option under Section 200, and provides default individual slabs under Section 202 with zero tax up to INR 12,00,000 for resident individuals via Section 156 rebate. Legacy years up to 31-Mar-2026 continue under the Income-tax Act, 1961.',
    citation: 'Income-tax Act, 2025, ss.156, 200, 202 & 393; CBDT',
    audience: 'Resident',
  },
  {
    id: 'res-3',
    question: 'Is a Statutory Audit mandatory even if my Private Limited Company has zero turnover in its first year?',
    answer:
      'Yes. Under Section 139 of the Companies Act, 2013, every Private Limited Company, Public Limited Company, One Person Company, and Section 8 Company must appoint a Practising Chartered Accountant as Statutory Auditor and get its annual financial statements audited regardless of turnover or profit. By contrast, an LLP requires a statutory audit only if turnover exceeds INR 40,00,000 or contribution exceeds INR 25,00,000.',
    citation: 'Companies Act, 2013, s.139; LLP Rules, 2009, Rule 24(8)',
    audience: 'Resident',
  },
  {
    id: 'res-4',
    question: 'When must an Indian resident declare overseas assets or bank accounts in their Income Tax Return?',
    answer:
      'Any Resident and Ordinarily Resident (ROR) holding foreign shares (including employer ESOPs/RSUs), overseas bank accounts, foreign retirement funds, or overseas real estate at any time during the calendar year must file an ITR and report every asset in Schedule FA — even if total Indian income is below the taxable threshold. Non-disclosure attracts heavy penalties under the Black Money Act, 2015.',
    citation: 'Income-tax Act, 2025, s.263; Black Money Act, 2015, ss.42–43',
    audience: 'Resident',
  },
  {
    id: 'res-5',
    question: 'How do the Four Labour Codes and the 2026 EPFO wage ceiling revision affect Indian employers?',
    answer:
      'India operationalised the four Labour Codes on 21-Nov-2025 (Central Rules notified May 2026), introducing a uniform 50% wage definition rule and mandatory appointment letters. Additionally, the mandatory EPFO monthly wage ceiling increased from INR 15,000 to INR 25,000 effective 17-Sep-2026, requiring employers with 20+ staff to update payroll structures and verify state-specific Labour Code rules.',
    citation: 'Code on Social Security, 2020; Ministry of Labour and Employment',
    audience: 'Resident',
  },
];

export const FOREIGN_FAQS: FaqItem[] = [
  {
    id: 'for-1',
    question: 'Can a foreign company own 100% of an Indian subsidiary without an Indian shareholder?',
    answer:
      'Yes, commercially 100% economic ownership is permitted in most sectors under the Automatic Route. Because a Private Limited Company requires at least 2 shareholders under Section 3 of the Companies Act, 2013, the foreign parent typically holds 99.99% directly while a group affiliate or foreign/Indian nominee holds 1 share beneficially on behalf of the parent (with Form MGT-4/MGT-5/MGT-6 beneficial interest declarations filed with MCA).',
    citation: 'Companies Act, 2013, ss.3 & 89; FEMA (Non-Debt Instruments) Rules, 2019',
    audience: 'Foreign',
  },
  {
    id: 'for-2',
    question: 'Do foreign founders need to travel to India to incorporate a Wholly Owned Subsidiary, and how is the resident director rule satisfied?',
    answer:
      'Physical travel to India is not required for incorporation — foreign KYC, charter documents, and resolutions can be notarised and apostilled/consularised overseas and filed digitally on MCA V3. However, at least one director on the Board must be resident in India for 182 days or more during the financial year (Companies Act, 2013, s.149(3)). Foreign companies either appoint an Indian local executive or engage a professional nominee resident director until local leadership is onboarded.',
    citation: 'Companies Act, 2013, s.149(3); MCA',
    audience: 'Foreign',
  },
  {
    id: 'for-3',
    question: 'What is the tax difference between setting up a Wholly Owned Subsidiary (WOS) versus a Branch Office (BO) in India?',
    answer:
      'A Wholly Owned Subsidiary is treated as a domestic Indian company eligible for the 22% base corporate tax rate (effective 25.17% including surcharge and cess) under Section 200 of the Income-tax Act, 2025, with limited liability and full operational scope. A Branch Office is taxed as a foreign company at a 35% base rate (plus surcharge and cess), carries unlimited liability to the parent, requires prior AD Bank/RBI approval, and is restricted to specified permitted activities.',
    citation: 'Income-tax Act, 2025, s.200; FEMA (BO/LO/PO) Regulations, 2016',
    audience: 'Foreign',
  },
  {
    id: 'for-4',
    question: 'How can a foreign parent repatriate profits, dividends, or technical fees from India, and what documents are needed for DTAA relief?',
    answer:
      'Dividends, royalties, Fees for Technical Services (FTS), and interest are freely repatriable through an Authorised Dealer Bank after deducting applicable Indian withholding tax and obtaining Form 15CA/15CB. To claim lower Double Taxation Avoidance Agreement (DTAA) withholding rates, the foreign recipient must provide a valid Tax Residency Certificate (TRC), electronically filed Form 10F, and a No-PE / Beneficial Ownership declaration, subject to Principal Purpose Test (MLI) and GAAR compliance.',
    citation: 'Income-tax Act, 2025; RBI Master Direction – Remittance Facilities',
    audience: 'Foreign',
  },
  {
    id: 'for-5',
    question: 'Can an NRI or OCI incorporate an One Person Company (OPC) or invest without FDI sectoral caps?',
    answer:
      'An NRI holding Indian citizenship is eligible to incorporate an OPC (without needing 120+ days stay in India), whereas a foreign-citizen OCI cannot form an OPC. However, both NRIs and OCIs enjoy a major investment advantage under Schedule IV of the FEMA (Non-Debt Instruments) Rules, 2019: investments made on a non-repatriable basis (via NRO account or inward remittance) are treated as domestic investments exempt from FDI sectoral caps and pricing restrictions (excluding prohibited agricultural/plantation/real estate sectors).',
    citation: 'Companies (Incorporation) Rules, 2014, Rule 3; FEMA (NDI) Rules, 2019, Schedule IV',
    audience: 'Foreign',
  },
];

export const HOW_WE_HELP_RESIDENT: string[] = [
  'Entity selection and incorporation of Private Limited Companies, LLPs, OPCs, Public Limited, Section 8, and Partnership Firms across India.',
  'Direct tax structuring under the Income-tax Act, 2025 (corporate s.200/s.201 elections, startup tax planning, advance tax, and individual ROR/Schedule FA compliance).',
  'End-to-end GST registration, monthly/quarterly GSTR-1/3B filings, e-Invoicing setup, GSTR-9/9C reconciliation, and GST departmental representation.',
  'Statutory Audit, Tax Audit, Internal Audit, Ind AS / AS financial reporting, and Labour Code / EPFO / ESIC payroll compliance.',
  'Outbound expansion advisory: ODI structuring, RBI Form FC / APR / FLA filings, LRS TCS planning, and Form 15CA/15CB certifications.',
];

export const HOW_WE_HELP_FOREIGN: string[] = [
  'India market entry structuring (Wholly Owned Subsidiary vs Joint Venture vs Branch/Liaison/Project Office vs GIFT City IFSC unit) and FDI / Press Note 3 regulatory clearance.',
  'End-to-end remote incorporation, apostille/consularisation guidance, resident director compliance coordination, AD Bank onboarding, and RBI FIRMS reporting (FC-GPR, FC-TRS, FLA).',
  'Cross-border tax advisory: DTAA withholding optimisation, TRC & electronic Form 10F compliance, Transfer Pricing documentation (Chapter X / Form 3CEB), and Permanent Establishment risk review.',
  'Repatriation structuring for dividends, royalties, FTS, interest, and capital exits (Form 15CA/15CB, FMV valuation certificates, and NRI/OCI NRE-NRO tax filings).',
  'Orderly India exit execution: C-PACE strike-off (STK-2), IBC Section 59 voluntary liquidation, Branch/Liaison Office RBI closure, and final tax/FEMA clearances.',
];

export const HOW_WE_HELP_RETAINER: string[] = [
  'Monthly bookkeeping (Ind AS / AS & group parent reporting pack), bank reconciliation, and audit-trail compliant cloud accounting.',
  'Monthly TDS/TCS computation, challan payment, quarterly returns, and GST monthly return filings with ITC reconciliation.',
  'Monthly payroll processing aligned with the Four Labour Codes, EPFO (INR 25,000 ceiling), ESIC, and State Professional Tax.',
  'Full annual MCA/ROC secretarial calendar management (Board/AGM minutes, DIR-3 KYC, DPT-3, MSME-1, AOC-4, MGT-7/7A, BEN-2, or LLP Form 8/11).',
  'Annual Statutory Audit coordination, Tax Audit, Transfer Pricing study, FLA Return, and dedicated Chartered Accountant partner review.',
];
