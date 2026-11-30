import type { ComplianceItem } from './types';

export interface EntityOverviewSpec {
  timeline: string;
  stepHeadings: string[];
  requiredDocs: string[];
}

/**
 * Tailored incorporation overview (timeline, concise step headings, and required documents)
 * indexed by country slug and entity order within that country's entityTypes array.
 * For all non-India jurisdictions, English names are used throughout (local names appear
 * in brackets only on first mention on the country page).
 */
export const ENTITY_OVERVIEWS_BY_COUNTRY: Record<string, EntityOverviewSpec[]> = {
  // =========================================================================
  // 1. INDIA (12 structures — Indian statutory terms kept natively)
  // =========================================================================
  india: [
    // 0. Private Limited Company
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'Digital Signature (DSC) & Name Reservation (SPICe+ Part A)',
        'Drafting Electronic MoA, AoA & Director Consents',
        'Integrated Incorporation Filing (SPICe+ Part B & AGILE-PRO-S)',
        'Certificate of Incorporation, PAN, TAN & Bank Account',
        'Capital Infusion & Commencement Filing (Form INC-20A)',
      ],
      requiredDocs: [
        'PAN, Aadhaar (or Passport for foreign nationals) & address proof of Directors/Shareholders',
        'Passport-size photographs & Director Consent (DIR-2)',
        'Registered office lease/utility bill (< 2 months) & Owner NOC',
        'Authorized capital split & main business object clauses',
      ],
    },
    // 1. Wholly Owned Subsidiary (Foreign Company)
    {
      timeline: '12 – 18 Business Days',
      stepHeadings: [
        'Apostille / Notarization of Foreign Parent Corporate Records',
        'DSC Issuance & Name Reservation (SPICe+ Part A)',
        'SPICe+ Part B Incorporation with Resident Indian Director',
        'FDI Capital Remittance & Bank FIRC / KYC Certificate',
        'Commencement Filing (INC-20A) & RBI Form FC-GPR Reporting',
      ],
      requiredDocs: [
        'Apostilled Parent Certificate of Incorporation, Charter & Board Resolution',
        'Apostilled Passports & address proofs of foreign directors/authorized signatories',
        'PAN, Aadhaar & address proof of 1 Resident Indian Director',
        'Indian registered office utility bill, lease & Owner NOC',
      ],
    },
    // 2. One Person Company
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'DSC Issuance & Unique Name Approval (SPICe+ Part A)',
        'Nominee Consent Execution (Form INC-3)',
        'SPICe+ Part B Filing with e-MoA & e-AoA',
        'Certificate of Incorporation, PAN & TAN Allotment',
        'Current Bank Account & Commencement Filing (INC-20A)',
      ],
      requiredDocs: [
        'PAN, Aadhaar & bank/utility address proof of the sole Indian citizen promoter',
        'Identity, address proof & signed INC-3 consent of the mandatory Nominee',
        'Registered office proof (rent agreement, utility bill & Owner NOC)',
        'Declaration of business objects & initial paid-up capital',
      ],
    },
    // 3. Public Limited Company
    {
      timeline: '12 – 18 Business Days',
      stepHeadings: [
        'DSC & DIN Application for Minimum 3 Directors',
        'Name Reservation (SPICe+ Part A) for Public Limited Suffix',
        'Execution of MoA, AoA & Subscriber Declarations (7+ Members)',
        'RoC SPICe+ Part B Incorporation & COI Issuance',
        'Capital Deposit, Bank Account & Form INC-20A Commencement',
      ],
      requiredDocs: [
        'PAN, ID & address proofs of minimum 7 shareholders and 3 directors',
        'Signed DIR-2 consents & INC-9 declarations from all subscribers',
        'Registered office lease, latest utility bill & Owner NOC',
        'Capital structure schedule & board charter',
      ],
    },
    // 4. Limited Liability Partnership
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'DSC Issuance for Designated Partners',
        'Name Reservation via RUN-LLP Portal',
        'LLP Incorporation Filing (Form FiLLiP) & DPIN Allotment',
        'Certificate of Incorporation, PAN & TAN Issuance',
        'Execution & Filing of LLP Agreement (Form 3 within 30 Days)',
      ],
      requiredDocs: [
        'PAN, Aadhaar/Passport & address proof of minimum 2 Partners (1 Resident)',
        'Registered office utility bill, lease & Owner NOC',
        'Agreed profit-sharing ratio & partner contribution schedule',
        'Stamped LLP Agreement executed post-incorporation',
      ],
    },
    // 5. Section 8 Company (Non-Profit)
    {
      timeline: '15 – 25 Business Days',
      stepHeadings: [
        'DSC Issuance & Charitable Name Reservation',
        'Drafting Non-Profit MoA (INC-13), AoA & 3-Year Projections',
        'Central Government Section 8 License Application (Form INC-12)',
        'SPICe+ Incorporation Filing & Certificate of Incorporation',
        'Post-Setup 12AB, 80G & CSR-1 / NGO Darpan Registrations',
      ],
      requiredDocs: [
        'PAN, ID & address proofs of all founding directors/subscribers',
        '3-year projected income & expenditure statement and charitable object brief',
        'Declarations in Form INC-14 (CA/CS) and Form INC-15 (Promoters)',
        'Registered office proof & Owner NOC',
      ],
    },
    // 6. Branch Office (Foreign Company)
    {
      timeline: '30 – 45 Business Days',
      stepHeadings: [
        'Eligibility Audit (5-Yr Profit Track Record & USD 100k Net Worth)',
        'RBI Application (Form FNC) via Authorized Dealer (AD) Bank',
        'Unique Identification Number (UIN) & AD Bank Approval',
        'RoC Registration (Form FC-1 within 30 Days)',
        'PAN, TAN, GST, Police Verification & Bank Account Activation',
      ],
      requiredDocs: [
        'Apostilled Parent Charter, COI & last 5 years audited financial statements',
        'Banker’s confidential report from foreign parent’s home bank',
        'Board Resolution & Power of Attorney for Indian Authorized Representative',
        'Indian office lease & detailed permissible activity profile',
      ],
    },
    // 7. Liaison Office (Representative Office)
    {
      timeline: '30 – 45 Business Days',
      stepHeadings: [
        'Eligibility Verification (3-Yr Profit Record & USD 50k Net Worth)',
        'Submission of Form FNC through AD Category-I Bank',
        'RBI UIN Issuance & 3-Year Liaison Permission',
        'RoC Registration (Form FC-1 within 30 Days)',
        'Non-Commercial Bank Account & Tax Registration (PAN/TAN)',
      ],
      requiredDocs: [
        'Apostilled Parent Incorporation Charter & last 3 years audited financials',
        'Parent company banker’s report & Form FNC declarations',
        'Power of Attorney & KYC of Indian Authorized Representative',
        'Office lease & non-revenue liaison activity undertaking',
      ],
    },
    // 8. Project Office (Foreign Company)
    {
      timeline: '20 – 35 Business Days',
      stepHeadings: [
        'Verification of Indian Project Contract & Funding Route',
        'AD Bank Notification / RBI Form FNC Submission',
        'Opening Dedicated Non-Interest Bearing Project Bank Account',
        'RoC Foreign Entity Registration (Form FC-1 within 30 Days)',
        'PAN, TAN, GST & Local Labour Registrations',
      ],
      requiredDocs: [
        'Executed Indian project/turnkey contract & funding clearance proof',
        'Apostilled Parent COI, Charter & Board Resolution',
        'KYC & Power of Attorney for local Project Head',
        'Project site / office address proof in India',
      ],
    },
    // 9. GIFT City IFSC Entity / Unit
    {
      timeline: '25 – 45 Business Days',
      stepHeadings: [
        'Provisional Office Space Allotment in GIFT SEZ',
        'Entity Incorporation with MCA / Foreign Branch Filing',
        'SEZ Development Commissioner Letter of Approval (LoA)',
        'IFSCA Single-Window Regulatory Authorization (SWIT Portal)',
        'IFSC Banking Unit (IBU) Account & Non-Resident Tax Setup',
      ],
      requiredDocs: [
        'Detailed business plan & 5-year financial/export projections',
        'Provisional lease agreement with GIFT City co-developer',
        'Promoter/Parent KYC, audited accounts & net-worth certificates',
        'Key Managerial Personnel (Principal Officer) qualification dossiers',
      ],
    },
    // 10. Partnership Firm (General)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Selection & Drafting of Partnership Deed',
        'Stamp Duty Execution & Partner Signatures',
        'Application to State Registrar of Firms (RoF — Form 1)',
        'Firm PAN & TAN Application',
        'Current Bank Account & GST / Udyam Registration',
      ],
      requiredDocs: [
        'Stamped & notarized Partnership Deed signed by all partners',
        'PAN, Aadhaar & address proofs of all partners',
        'Principal place of business lease, utility bill & Owner NOC',
        'Partner capital contribution & profit-sharing schedule',
      ],
    },
    // 11. Sole Proprietorship
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Trade Name Selection & Business Activity Mapping',
        'Udyam MSME / State Shops & Establishments Registration',
        'GST Registration (if crossing threshold or inter-state)',
        'Current Bank Account Opening in Trade Name',
        'Local Professional Tax / Municipal Trade License (if applicable)',
      ],
      requiredDocs: [
        'Proprietor’s PAN Card & Aadhaar Card',
        'Business address utility bill, rent agreement & Owner NOC',
        'Cancelled personal cheque & passport-size photograph',
        'Any two statutory business proofs for bank onboarding (Udyam / GST / Shop Act)',
      ],
    },
  ],

  // =========================================================================
  // 2. UNITED STATES (8 structures)
  // =========================================================================
  'united-states': [
    // 0. C-Corporation
    {
      timeline: '3 – 7 Business Days (+ EIN)',
      stepHeadings: [
        'State Selection & Corporate Name Availability Check',
        'Registered Agent Appointment & Certificate of Incorporation Filing',
        'Corporate Bylaws, Board Resolutions & Stock Issuance',
        'Federal Employer Identification Number (EIN) Application',
        'U.S. Business Bank Account & State Tax Registration',
      ],
      requiredDocs: [
        'Valid Passport & residential address proof of Directors and 25%+ Owners',
        'Proposed corporate name, authorized share structure & par value',
        'Registered Agent street address in the state of formation',
        'Parent Charter & Board Resolution (if owned by a foreign corporation)',
      ],
    },
    // 1. Limited Liability Company
    {
      timeline: '2 – 5 Business Days (+ EIN)',
      stepHeadings: [
        'State Selection & LLC Name Clearance',
        'Registered Agent Appointment & Articles of Organization Filing',
        'Drafting & Execution of LLC Operating Agreement',
        'Federal Employer Identification Number (Form SS-4)',
        'U.S. Business Banking & Economic Nexus Sales Tax Review',
      ],
      requiredDocs: [
        'Passport & residential address proof of all Members / Managers',
        'Proposed LLC name & principal business activity description',
        'Ownership percentage schedule & management type (Member vs Manager)',
        'Registered Agent address in the formation state',
      ],
    },
    // 2. S-Corporation
    {
      timeline: '5 – 10 Business Days (+ IRS Election)',
      stepHeadings: [
        'State Corporation Formation & Name Clearance',
        'Bylaws Adoption & Single-Class Stock Issuance',
        'Employer Identification Number Registration',
        'Small Business Corporation Tax Election (IRS Form 2553)',
        'Payroll Setup & Reasonable Officer Compensation Plan',
      ],
      requiredDocs: [
        'U.S. Social Security Number (SSN) & residency proof of all shareholders',
        'Certificate of Incorporation & single-class share ledger',
        'Signed shareholder consents on IRS Form 2553 (within 75 days)',
        'Registered Agent & U.S. business address details',
      ],
    },
    // 3. Public Benefit Corporation
    {
      timeline: '4 – 8 Business Days (+ EIN)',
      stepHeadings: [
        'Definition of Statutory Public Benefit Purpose',
        'Name Clearance & Public Benefit Certificate of Incorporation',
        'Adoption of Benefit Bylaws & Stock Issuance',
        'Federal Employer Identification Number Registration',
        'Banking Setup & Annual Public Benefit Reporting Framework',
      ],
      requiredDocs: [
        'Passport / ID & address proofs of founders and directors',
        'Written public benefit mission statement for the corporate charter',
        'Authorized share structure & Registered Agent details',
        'Parent corporate records (if institutional or foreign-owned)',
      ],
    },
    // 4. Limited Partnership & Limited Liability Partnership
    {
      timeline: '4 – 7 Business Days',
      stepHeadings: [
        'Name Availability Check & Registered Agent Appointment',
        'Certificate of Limited Partnership / LLP Registration Filing',
        'Drafting Comprehensive Partnership Agreement',
        'Federal Employer Identification Number Issuance',
        'Partner Capital Accounts & State Tax Registration',
      ],
      requiredDocs: [
        'ID / Passport & address proofs of all General and Limited Partners',
        'Executed Partnership Agreement specifying capital & distribution waterfall',
        'Professional license credentials (if forming a regulated LLP)',
        'Formation state Registered Agent details',
      ],
    },
    // 5. General Partnership & Sole Proprietorship
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Fictitious Trade Name Filing ("Doing Business As", DBA)',
        'Local City / County Business Operating License',
        'Employer Identification Number (optional for solo; required for GP)',
        'State Sales Tax Permit (if selling taxable goods)',
        'Dedicated Business Bank Account Opening',
      ],
      requiredDocs: [
        'Owner / Partner U.S. Tax ID (SSN or Individual Taxpayer Identification Number)',
        'Government photo ID & local U.S. business street address',
        'County trade name registration form & partnership agreement (if GP)',
        'Local zoning or professional permit (where applicable)',
      ],
    },
    // 6. Foreign Corporation Branch
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Home-Country Certificate of Good Standing Retrieval',
        'U.S. Registered Agent Appointment in Operating State(s)',
        'Application for Foreign Qualification (Certificate of Authority)',
        'Federal Employer Identification Number Registration',
        'U.S. Banking, Branch Tax Treaty Review & State Tax Accounts',
      ],
      requiredDocs: [
        'Recent Certificate of Good Standing & Certified Charter of foreign parent',
        'Board Resolution authorizing U.S. state qualification',
        'Details of parent officers, directors & U.S. principal office',
        'Registered Agent consent in each operating state',
      ],
    },
    // 7. Non-Profit Corporation
    {
      timeline: '3 – 6 Months (State + IRS 501(c) Approval)',
      stepHeadings: [
        'State Non-Profit Articles of Incorporation Filing',
        'Appointment of Independent Board & Bylaws Adoption',
        'Federal Employer Identification Number Registration',
        'Federal Tax-Exempt Application (IRS Form 1023 or 1023-EZ)',
        'State Charitable Solicitation & Tax Exemption Registration',
      ],
      requiredDocs: [
        'ID & bios of at least 3 unrelated founding board directors',
        'Charitable mission narrative, conflict-of-interest policy & 3-year budget',
        'State-stamped Non-Profit Articles with IRS dissolution clause',
        'Registered Agent & U.S. office address',
      ],
    },
  ],

  // =========================================================================
  // 3. UNITED KINGDOM (8 structures)
  // =========================================================================
  'united-kingdom': [
    // 0. Private Company Limited by Shares
    {
      timeline: '24 – 48 Hours',
      stepHeadings: [
        'Company Name Clearance & Standard Industrial Classification Selection',
        'Director & Significant Controller Identity Verification',
        'Digital Incorporation Filing (Form IN01) at Companies House',
        'Certificate of Incorporation, Articles & Share Certificates',
        'HM Revenue & Customs Tax, Value Added Tax & Banking Setup',
      ],
      requiredDocs: [
        'Valid Passport & residential address proof for all Directors & 25%+ Owners',
        'UK Registered Office street address & registered corporate email',
        'Share capital split & Standard Industrial Classification activity codes',
        'Parent Certificate of Incorporation (if corporate shareholder)',
      ],
    },
    // 1. Public Limited Company
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Clearance with "Public Limited Company" Suffix',
        'Appointment of 2+ Directors & Qualified Company Secretary',
        'Incorporation Filing (Form IN01) with £50,000 Allotted Capital',
        '25% Share Capital Deposit & Trading Certificate Application (Form SH50)',
        'Tax Registration & Corporate Banking Onboarding',
      ],
      requiredDocs: [
        'Verified ID & address proofs of all directors, secretary & major shareholders',
        'Company Secretary professional qualification credentials',
        'Bank confirmation showing minimum £12,500 (25%) paid-up capital',
        'Bespoke Public Limited Company Articles of Association',
      ],
    },
    // 2. Limited Liability Partnership
    {
      timeline: '24 – 48 Hours',
      stepHeadings: [
        'Name Clearance & Appointment of 2+ Designated Members',
        'Identity Verification for All Members & Significant Controllers',
        'Electronic Incorporation Filing (Form LL IN01)',
        'Drafting Private Limited Liability Partnership Agreement',
        'Tax Registration for Partnership & Member Self-Assessment',
      ],
      requiredDocs: [
        'Passport & residential proof of at least 2 Designated Members',
        'UK Registered Office address & registered email address',
        'Signed Limited Liability Partnership Agreement (profit-sharing & voting)',
        'Parent corporate registry extract (if corporate member)',
      ],
    },
    // 3. General & Limited Partnership
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Selection of General & Limited Partners',
        'Drafting Partnership Deed & Capital Contribution Terms',
        'Companies House Registration (Form LP5 for Limited Partnerships)',
        'Tax Registration with HM Revenue & Customs',
        'Partnership Bank Account Opening',
      ],
      requiredDocs: [
        'ID & address proofs of all General and Limited Partners',
        'Executed Partnership Deed defining liability & profit allocation',
        'UK principal place of business address (Scottish address for Scottish LP)',
        'Anti-Money Laundering verification via Authorized Corporate Service Provider',
      ],
    },
    // 4. Sole Trader
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Trading Name Selection & Activity Scope',
        'Registration for Self Assessment with HM Revenue & Customs',
        'National Insurance Enrollment & Value Added Tax Check',
        'Dedicated Business Bank Account Opening',
        'Making Tax Digital Bookkeeping Setup',
      ],
      requiredDocs: [
        'UK National Insurance Number & Government Photo ID',
        'UK residential and trading address proof',
        'Right-to-work / UK residency status verification',
        'Sector-specific local permits or insurance (if applicable)',
      ],
    },
    // 5. UK Establishment (Overseas Branch)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Establishing a Physical UK Place of Business',
        'Appointment of UK Authorized Service Representative',
        'Filing Overseas Registration Form (Form OS IN01 within 1 Month)',
        'HM Revenue & Customs Corporation Tax & Payroll Setup',
        'UK Branch Banking & Accounting Configuration',
      ],
      requiredDocs: [
        'Certified copy of foreign parent Charter & Certificate of Incorporation',
        'Latest audited financial statements of the foreign parent (translated to English)',
        'Passport & address proof of UK Authorized Representative & parent directors',
        'UK physical branch lease or office address details',
      ],
    },
    // 6. Company Limited by Guarantee / CIC
    {
      timeline: '2 – 7 Business Days (2 Weeks for Community Interest Co.)',
      stepHeadings: [
        'Name Clearance & Non-Profit Object Drafting',
        'Bespoke Guarantee Articles & Asset-Lock Provisions',
        'Incorporation Filing (Form IN01 + Form CIC36 if Community Interest)',
        'Charity Commission Registration (if charitable revenue > £5,000)',
        'Tax Exemption Registration & Non-Profit Banking',
      ],
      requiredDocs: [
        'Verified ID & address proofs of all Directors and Guarantor Members',
        'Written Community Interest Statement (for Community Interest Companies)',
        'Non-profit Articles of Association with dividend restriction',
        'UK Registered Office address & governing board resolution',
      ],
    },
    // 7. Private Unlimited Company
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Group Structuring & Accounts-Privacy Eligibility Check',
        'Drafting Bespoke Unlimited Company Articles',
        'Identity Verification for Directors & Controllers',
        'Incorporation Filing (Form IN01) at Companies House',
        'HM Revenue & Customs Tax Setup & Group Treasury Banking',
      ],
      requiredDocs: [
        'Verified ID & address proofs of all directors and shareholders',
        'Group ownership diagram confirming privacy exemption eligibility',
        'Custom Unlimited Company Articles of Association',
        'UK Registered Office street address',
      ],
    },
  ],

  // =========================================================================
  // 4. UNITED ARAB EMIRATES (8 structures)
  // =========================================================================
  'united-arab-emirates': [
    // 0. UAE Mainland LLC
    {
      timeline: '5 – 8 Business Days',
      stepHeadings: [
        'Commercial Activity Mapping & Trade Name Reservation',
        'Initial Regulatory Approval from Emirate Economic Department',
        'Notarized Memorandum of Association & Office Lease Registration',
        'Mainland Trade License Issuance & Establishment Card',
        'Residency Visa, Corporate Tax Registration & UAE Bank Account',
      ],
      requiredDocs: [
        'Valid Passport copies & digital photos of all Shareholders & Manager',
        'UAE entry stamp, visit visa, or Emirates Identity Card (if resident)',
        'Registered commercial office lease (Tenancy Registration Certificate)',
        'Attested parent corporate charter & board resolution (for corporate owners)',
      ],
    },
    // 1. Free Zone Company
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Free Zone Selection & Activity Code Mapping',
        'Trade Name Reservation & Security Pre-Approval',
        'Shareholder Charter Execution & Flexi-Desk / Office Lease',
        'Free Zone Trade License & Certificate of Incorporation',
        'Visa Quota, Federal Tax Authority Corporate Tax & Banking',
      ],
      requiredDocs: [
        'Passport copies, proof of address & digital photos of Shareholders/Directors',
        'Brief business plan & source-of-funds declaration for Free Zone KYC',
        '3 proposed trade names & selected activity codes',
        'Attested parent incorporation documents (if foreign corporate parent)',
      ],
    },
    // 2. Common Law Financial Centre Entity (DIFC / ADGM)
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Entity Classification (Holding SPV, Operating, or Regulated)',
        'Name Reservation & Registrar Portal Application',
        'Articles of Association, Data Protection & Office Nexus Setup',
        'Commercial License & Certificate of Incorporation Issuance',
        'Corporate Tax Registration & Institutional UAE Banking',
      ],
      requiredDocs: [
        'Certified Passports, CVs & address proofs of Directors & 25%+ Owners',
        'Detailed corporate group chart & nexus evidence (for SPVs/Prescribed Cos.)',
        'Office lease or registered corporate service provider address letter',
        'Regulatory business plan (if applying for DFSA / FSRA financial license)',
      ],
    },
    // 3. Public & Private Joint-Stock Company
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Founders Committee Charter & Feasibility Study',
        'Securities Authority & Emirate Economic Department Initial Approval',
        'Minimum Share Capital Escrow Deposit (AED 5M / AED 30M)',
        'Founders General Assembly & Notarized Articles',
        'Commercial Register Entry, License & Corporate Tax Registration',
      ],
      requiredDocs: [
        'Feasibility study & audited financials of institutional founders',
        'Bank certificate confirming subscribed & paid-in share capital',
        'IDs & legal clearance of minimum 3–11 Board Directors',
        'Notarized Articles of Association compliant with Commercial Companies Law',
      ],
    },
    // 4. Civil Company & Sole Establishment
    {
      timeline: '5 – 8 Business Days',
      stepHeadings: [
        'Professional Qualification & Activity Verification',
        'Trade Name Reservation & Initial Approval',
        'Appointment of UAE Local Service Agent (No Equity Share)',
        'Notarized Civil Agreement & Office Tenancy Registration',
        'Professional Trade License & Tax Registration',
      ],
      requiredDocs: [
        'Attested professional degrees / practicing certificates of partners',
        'Passport copies & visa / Emirates ID of owner(s) and Local Service Agent',
        'Notarized Local Service Agent agreement & commercial office lease',
        'External ministry approval (for medical, legal, or engineering practices)',
      ],
    },
    // 5. General & Simple Limited Partnership
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'Partner Eligibility Verification & Name Reservation',
        'Drafting & Notarizing Partnership Contract',
        'Commercial Office Lease Registration',
        'Economic Department Commercial Registration & Trade License',
        'Federal Tax Authority Registration & Corporate Banking',
      ],
      requiredDocs: [
        'Emirates ID & Family Book of UAE National General Partners (Mainland)',
        'Passports & address proofs of Limited / Silent Partners',
        'Notarized Partnership Agreement defining capital & liability',
        'Registered office lease certificate',
      ],
    },
    // 6. Foreign Company Branch & Representative Office
    {
      timeline: '10 – 18 Business Days',
      stepHeadings: [
        'Activity Clearance & Ministry of Economy Pre-Approval',
        'Parent Corporate Document Legalization & Embassy Attestation',
        'Appointment of Resident Branch / Representative Manager',
        'Office Lease & Trade License Issuance',
        'Immigration File, Corporate Tax Registration & Local Bank Account',
      ],
      requiredDocs: [
        'UAE Embassy & Foreign Affairs attested Parent COI, Charter & 2-yr audited accounts',
        'Attested Board Resolution & Power of Attorney for Resident Manager',
        'Passport & CV of appointed Resident Manager',
        'Commercial office tenancy contract (plus bank guarantee where required)',
      ],
    },
    // 7. Offshore Holding Company & Foundation
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Registered Agent Engagement & Jurisdiction Selection',
        'KYC / Source-of-Wealth Due Diligence Clearance',
        'Name Reservation & Drafting Charter / Foundation Bylaws',
        'Registrar Filing & Certificate of Incorporation / Establishment',
        'Asset Title Transfer & Offshore / Private Banking Setup',
      ],
      requiredDocs: [
        'Certified Passports, bank reference letters & proof of address of Founders/UBOs',
        'Source-of-wealth statement & asset schedule (e.g., property / shares)',
        'Foundation Charter, Bylaws & Council Member consents (for Foundations)',
        'Registered Agent agreement in the chosen UAE zone',
      ],
    },
  ],

  // =========================================================================
  // 5. SINGAPORE (8 structures)
  // =========================================================================
  singapore: [
    // 0. Private Limited Company
    {
      timeline: '2 – 4 Business Days',
      stepHeadings: [
        'Name Reservation & Business Activity Classification',
        'Appointment of Resident Director, Secretary & Registered Office',
        'Digital Incorporation & Unique Entity Number Issuance',
        'Corporate Portal Activation & Statutory Registers Setup',
        'Multi-Currency Bank Account & Employment Pass / GST (if needed)',
      ],
      requiredDocs: [
        'Passport & residential address proof (< 3 months) of all Directors & Shareholders',
        'Brief professional CV for KYC & corporate banking review',
        'Signed Consent to Act as Director (Form 45) & Company Constitution',
        'Parent Certificate of Incorporation & UBO chart (if corporate owner)',
      ],
    },
    // 1. Public Company Limited by Shares
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Approval with "Limited" Suffix',
        'Board & Qualified Company Secretary Appointment',
        'Drafting Public Constitution & Share Capital Filing',
        'Registrar Incorporation & Unique Entity Number Issuance',
        'Monetary Authority Prospectus Filing (prior to public offer)',
      ],
      requiredDocs: [
        'Passports, address proofs & signed consents of all Directors and Secretary',
        'Bespoke Public Company Constitution',
        'Shareholding & capital subscription schedule',
        'Auditor appointment consent (mandatory within 3 months)',
      ],
    },
    // 2. Variable Capital Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Engagement of Monetary Authority Licensed Fund Manager',
        'Name Reservation & Variable Capital Constitution Drafting',
        'Incorporation Filing with Corporate Registry',
        'Sub-Fund Registration & Fund Tax Incentive Application (Sec 13O / 13U)',
        'Custodian, Fund Administrator & Prime Brokerage Onboarding',
      ],
      requiredDocs: [
        'Fund Manager license details & signed consent declarations',
        'KYC dossiers of Directors (min 1 Resident + 1 Fund Manager Director)',
        'Variable Capital Company Constitution & Private Placement Memorandum',
        'Registered Singapore office address & AML/CFT compliance manual',
      ],
    },
    // 3. Limited Liability Partnership
    {
      timeline: '2 – 4 Business Days',
      stepHeadings: [
        'Name Reservation & Activity Code Selection',
        'Appointment of Local Resident Manager & 2+ Partners',
        'Electronic Filing with Corporate Registry',
        'Drafting Private Partnership Agreement',
        'Corporate Bank Account & Tax Profile Setup',
      ],
      requiredDocs: [
        'Passport & address proof of all Partners & Local Resident Manager',
        'Signed Manager consent & declaration of compliance',
        'Singapore registered office street address',
        'Parent corporate extract (if a partner is a body corporate)',
      ],
    },
    // 4. Limited Partnership & General Partnership
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Name Clearance & Partner Role Designation',
        'Appointment of Local Manager (if all partners reside abroad)',
        'Online Registration & Unique Entity Number Allotment',
        'Execution of Partnership Agreement',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Identity / Passport & residential proof of all General & Limited Partners',
        'Local Resident Manager ID & signed consent (if foreign partners)',
        'Singapore business street address',
        'Executed partnership deed (especially for investment Limited Partnerships)',
      ],
    },
    // 5. Sole Proprietorship
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Business Name Reservation',
        'Online Registration via Corporate Registry Portal',
        'Central Provident Fund Medisave Check (for Citizens/PRs)',
        'Local Business Bank Account Opening',
        'Goods & Services Tax Registration (if turnover > S$1M)',
      ],
      requiredDocs: [
        'Singapore National Identity Card / Resident Pass (or Local Manager KYC if foreign)',
        'Singapore business address proof',
        'Principal business activity codes',
        'Sector licenses (if operating regulated retail/F&B/agency activities)',
      ],
    },
    // 6. Foreign Company Branch Office
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Name Reservation Matching Foreign Parent Name',
        'Appointment of Ordinarily Resident Authorized Representative',
        'Filing Foreign Company Registration with Corporate Registry',
        'Notice of Registration & Unique Entity Number Issuance',
        'Corporate Bank Account & Tax Registration',
      ],
      requiredDocs: [
        'Certified copy of Foreign Parent Certificate of Incorporation & Constitution',
        'List of Parent Directors & Memorandum of Appointment for Local Representative',
        'Passport & address proof of Local Authorized Representative',
        'Latest audited parent accounts & Singapore registered office address',
      ],
    },
    // 7. Representative Office & Company Limited by Guarantee
    {
      timeline: '5 – 14 Business Days',
      stepHeadings: [
        'Eligibility Check (3-Yr Parent Track Record for Rep. Office; Objects for CLG)',
        'Application to Enterprise Singapore (RO) or Corporate Registry (CLG)',
        'Appointment of Chief Representative / Resident Directors',
        'Approval Letter / Certificate of Incorporation Issuance',
        'Bank Account & Charity Status Registration (if non-profit CLG)',
      ],
      requiredDocs: [
        'Parent COI & 3 years audited accounts (Sales > US$250k for Rep. Office)',
        'Passport & CV of Chief Representative or Guarantor Directors',
        'Draft Guarantee Constitution & non-profit mission brief (for CLG)',
        'Singapore office address proof',
      ],
    },
  ],

  // =========================================================================
  // 6. GERMANY (8 structures — English-first with local terms only on first mention)
  // =========================================================================
  germany: [
    // 0. Limited Liability Company (GmbH)
    {
      timeline: '3 – 5 Weeks',
      stepHeadings: [
        'Chamber of Industry and Commerce Name Clearance & Bilingual Articles',
        'Notarial Execution of Incorporation Deed (In-Person or Apostilled POA)',
        'Corporate Escrow Account & Minimum €12,500 Share Capital Deposit',
        'Commercial Register Entry & Municipal Trade Office Registration',
        'Tax Registration Questionnaire, EU VAT ID & Transparency Register',
      ],
      requiredDocs: [
        'Valid Passports & residential proofs of Managing Directors and 25%+ Owners',
        'Notarized & apostilled Parent Commercial Register Extract & Charter (if corporate)',
        'Apostilled Power of Attorney (if incorporating remotely)',
        'German registered business street address & bank capital deposit slip',
      ],
    },
    // 1. Entrepreneurial Company (UG)
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Name Clearance & Model Protocol / Articles Preparation',
        'Notarial Execution before German Civil Law Notary',
        'Full Paid-In Share Capital Deposit (Min €1; €1,000+ Recommended)',
        'Commercial Register Entry & Municipal Trade Registration',
        'Tax Number, EU VAT ID & Transparency Register Filing',
      ],
      requiredDocs: [
        'Valid Passports & address proofs of all Shareholders & Managing Director',
        'Apostilled Power of Attorney (for remote formation)',
        'Bank confirmation showing 100% paid-in initial share capital',
        'German registered commercial office address',
      ],
    },
    // 2. Stock Corporation (AG)
    {
      timeline: '5 – 8 Weeks',
      stepHeadings: [
        'Drafting Articles & Appointment of Management and 3-Member Supervisory Board',
        'Notarial Formation Deed & Formation Audit Report',
        'Deposit of Minimum €50,000 Share Capital (25%+ Cash Paid-In)',
        'Commercial Register Registration & Trade Office Filing',
        'Tax Office Registration, Securities Setup & Transparency Register',
      ],
      requiredDocs: [
        'Notarized Articles of Association & Formation Audit Report',
        'ID & acceptance declarations of Management Board & Supervisory Board members',
        'Bank deposit confirmation for subscribed share capital',
        'German registered office lease & parent corporate extracts',
      ],
    },
    // 3. Limited Partnership with Corporate General Partner (GmbH & Co. KG)
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Formation or Appointment of Corporate General Partner LLC',
        'Drafting & Executing Limited Partnership Agreement',
        'Notarized Commercial Register Application for Partnership',
        'Municipal Trade Registration & Capital Contribution Confirmation',
        'Tax Office Partnership Assessment & Transparency Register',
      ],
      requiredDocs: [
        'Commercial Register extract of the Corporate General Partner',
        'Executed Limited Partnership Agreement specifying liability sums',
        'Passports & address proofs of all Limited Partners & Managing Directors',
        'German registered business address proof',
      ],
    },
    // 4. General & Limited Commercial Partnership (OHG / KG)
    {
      timeline: '2 – 3 Weeks',
      stepHeadings: [
        'Trade Name Clearance & Drafting Partnership Agreement',
        'Notarized Application to the Commercial Register',
        'Municipal Trade Office Registration',
        'Tax Office Registration & VAT ID Issuance',
        'Partnership Bank Account Opening',
      ],
      requiredDocs: [
        'Valid IDs / Passports & residential proofs of all Partners',
        'Signed Partnership Agreement detailing capital & representation rights',
        'Notarized Commercial Register signature certifications',
        'German commercial address proof',
      ],
    },
    // 5. Sole Proprietorship & Registered Freelancer
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Activity Classification (Commercial Trade vs. Liberal Profession)',
        'Municipal Trade Office Registration (Commercial Traders Only)',
        'Electronic Tax Registration Questionnaire Submission',
        'Tax Number & EU VAT ID Allocation',
        'Business Bank Account & Chamber / Professional Guild Enrollment',
      ],
      requiredDocs: [
        'German residency permit / EU ID & Municipal Registration Certificate',
        'Professional qualification degree / license (for liberal professions)',
        'German business address proof',
        'Estimated first-year revenue and profit forecast for Tax Office',
      ],
    },
    // 6. Foreign Branch Office (Zweigniederlassung)
    {
      timeline: '3 – 5 Weeks (Autonomous) / 1 Week (Dependent)',
      stepHeadings: [
        'Determining Autonomous vs. Dependent Branch Classification',
        'Legalization & Certified German Translation of Parent Records',
        'Notarized Commercial Register Filing (Autonomous Branches)',
        'Municipal Trade Office Registration',
        'Tax Office Registration, VAT ID & Local Bank Account',
      ],
      requiredDocs: [
        'Apostilled Parent Registry Extract, Charter & Good Standing Certificate (German translation)',
        'Board Resolution establishing the German branch & appointing Branch Manager',
        'Passport & specimen signature of Permanent Branch Representative',
        'German office lease agreement',
      ],
    },
    // 7. Non-Profit LLC (gGmbH) & Registered Association (e.V.)
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Drafting Charitable Articles Aligned to German Fiscal Code',
        'Preliminary Public-Benefit Review by Local Tax Office',
        'Notarization & Capital Deposit (gGmbH) or 7-Member Founding Assembly (e.V.)',
        'Commercial Register or Association Register Entry',
        'Tax-Exempt Public-Benefit Confirmation & Banking Setup',
      ],
      requiredDocs: [
        'Draft Articles/Statutes strictly stating non-profit objects & asset lock',
        'Passports & address proofs of founders / Executive Board members',
        'Founding minutes (min 7 members for Association) or capital deposit slip (gGmbH)',
        'German registered headquarters address',
      ],
    },
  ],

  // =========================================================================
  // 7. CANADA (8 structures)
  // =========================================================================
  canada: [
    // 0. Provincial Corporation
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Province Selection & Automated Name Search Reservation',
        'Electronic Filing of Articles of Incorporation',
        'Corporate Minute Book, Bylaws & Beneficial Control Register',
        'Canada Revenue Agency Business Number & Tax Program Accounts',
        'Canadian Business Banking & Extra-Provincial Filings (if needed)',
      ],
      requiredDocs: [
        'Passport & residential address proof of all Directors & 25%+ Shareholders',
        'Proposed corporate name (or numbered company election) & business activity',
        'Physical registered office street address in the chosen province',
        'Parent corporate charter & group ownership chart (if subsidiary)',
      ],
    },
    // 1. Federal Corporation
    {
      timeline: '2 – 4 Business Days',
      stepHeadings: [
        'Nationwide Automated Name Search Report',
        'Verification of 25% Resident Canadian Director Requirement',
        'Online Incorporation Filing with Corporations Canada',
        'Extra-Provincial Registration in Operating Province(s)',
        'Business Number, Tax Accounts & Beneficial Control Filing',
      ],
      requiredDocs: [
        'Passports & address proofs of all Directors (including Resident Canadian proof)',
        'Automated Name Search report & share class structure',
        'Canadian registered office street address',
        'Individuals with Significant Control (25%+ Owners) identity records',
      ],
    },
    // 2. Unlimited Liability Corporation
    {
      timeline: '3 – 6 Business Days',
      stepHeadings: [
        'Cross-Border Tax Structuring (BC, Alberta, or Nova Scotia)',
        'Name Reservation & Unlimited Liability Articles Drafting',
        'Provincial Registry Incorporation Filing',
        'Corporate Minute Book & U.S. Entity Classification Election (if applicable)',
        'Canada Revenue Agency Business Number & Banking Setup',
      ],
      requiredDocs: [
        'Parent corporation charter, good standing & authorizing board resolution',
        'Passport & address proof of all Directors',
        'Provincial registered office street address',
        'Custom Articles reflecting unlimited shareholder liability provisions',
      ],
    },
    // 3. Limited Liability Partnership
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Professional Governing Body Eligibility Clearance',
        'Partnership Name Reservation',
        'Provincial Limited Liability Partnership Declaration Filing',
        'Execution of Partnership Agreement & Malpractice Insurance Proof',
        'Business Number & Goods & Services / Harmonized Sales Tax Accounts',
      ],
      requiredDocs: [
        'Active provincial professional practicing licenses of Partners (where required)',
        'Proof of mandatory professional liability insurance coverage',
        'Executed Partnership Agreement & Partners’ ID / address proofs',
        'Provincial principal office street address',
      ],
    },
    // 4. General & Limited Partnership
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Business Name Search & Reservation',
        'Drafting Partnership Agreement (General vs. Limited Roles)',
        'Provincial Declaration of Partnership Filing',
        'Canada Revenue Agency Business Number & Sales Tax Setup',
        'Partnership Bank Account Opening',
      ],
      requiredDocs: [
        'ID / Passport & address proofs of all General and Limited Partners',
        'Signed Partnership Agreement detailing capital & profit shares',
        'Provincial principal place of business address',
        'Corporate registry extract (if General Partner is a corporation)',
      ],
    },
    // 5. Sole Proprietorship
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Trade Name Search & Provincial Business Name Registration',
        'Municipal Business License Check',
        'Goods & Services / Harmonized Sales Tax Registration (if > C$30k)',
        'Dedicated Canadian Business Bank Account',
        'Provincial Workers’ Compensation / Payroll Enrollment (if hiring)',
      ],
      requiredDocs: [
        'Canadian Government Photo ID & Social Insurance Number',
        'Provincial residential and operating street address',
        'Proposed trade name & business activity description',
        'Local municipal zoning or trade permit (if applicable)',
      ],
    },
    // 6. Extra-Provincial Foreign Branch Office
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Clearance in Target Canadian Province(s)',
        'Appointment of Provincial Agent for Service',
        'Extra-Provincial License / Registration Filing',
        'Canada Revenue Agency Non-Resident Business Number & Payroll Setup',
        'Canadian Branch Banking & Treaty Branch Tax Assessment',
      ],
      requiredDocs: [
        'Certified Foreign Parent Certificate of Incorporation & Certificate of Status',
        'Signed Consent & ID of Provincial Agent for Service',
        'List of foreign parent directors, officers & head office address',
        'Canadian branch street address',
      ],
    },
    // 7. Not-for-Profit Corporation & Cooperative
    {
      timeline: '5 – 12 Business Days (+ Charity Review if Applicable)',
      stepHeadings: [
        'Name Clearance & Statement of Non-Profit / Cooperative Purpose',
        'Articles of Incorporation Filing (Federal or Provincial)',
        'Board Adoption of Bylaws & Membership Classes',
        'Business Number & Registered Charity Application (if charitable)',
        'Non-Profit Banking & Governance Register Setup',
      ],
      requiredDocs: [
        'ID & address proofs of minimum 3 founding Directors',
        'Written statement of charitable/member objects & dissolution clause',
        'Canadian registered office street address',
        'Draft bylaws & 2-year operational budget (for charity status)',
      ],
    },
  ],

  // =========================================================================
  // 8. AUSTRALIA (8 structures)
  // =========================================================================
  australia: [
    // 0. Proprietary Limited Company
    {
      timeline: '3 – 7 Business Days (+ Director ID)',
      stepHeadings: [
        'Mandatory Director Identification Number Application (All Directors)',
        'Company Name Clearance & Resident Director Appointment',
        'Electronic Incorporation Filing (Form 201) & Company Number Issuance',
        'Australian Business Number, Tax File Number, GST & Public Officer',
        'Corporate Bank Account & Single Touch Payroll Setup',
      ],
      requiredDocs: [
        'Certified Passport & secondary photo ID for Director Identification Number',
        'Residential address proofs of all Directors & Ultimate Beneficial Owners',
        'Signed Director, Public Officer & Shareholder Consents + Registered Office',
        'Foreign Parent Certificate of Incorporation & ownership chart (if subsidiary)',
      ],
    },
    // 1. Public Company Limited by Shares
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Director Identification Numbers for 3+ Directors (2 Resident)',
        'Appointment of Qualified Company Secretary & Registered Auditor',
        'Bespoke Public Company Constitution Drafting',
        'Securities Commission Filing (Form 201) & Company Number Issuance',
        'Tax Registrations, Public Register & Capital Raising Compliance',
      ],
      requiredDocs: [
        'Director IDs & certified identity proofs for minimum 3 Directors & 1 Secretary',
        'Signed Public Company Constitution & share capital schedule',
        'Consent from Registered Company Auditor',
        'Australian registered office & principal place of business addresses',
      ],
    },
    // 2. Company Limited by Guarantee
    {
      timeline: '7 – 14 Business Days (+ Charity Registration)',
      stepHeadings: [
        'Director IDs for Minimum 3 Directors (2 Australian Residents)',
        'Drafting Non-Profit Guarantee Constitution',
        'Incorporation Filing (Form 201) with Securities Commission',
        'Charities Commission Registration & Tax Exemption Endorsement',
        'Australian Business Number & Non-Profit Banking Setup',
      ],
      requiredDocs: [
        'Director IDs & certified IDs of 3+ Directors and founding Guarantor Members',
        'Non-profit Constitution specifying guarantee amount & charitable objects',
        'Australian registered office street address',
        'Charitable activity plan for Charities Commission review',
      ],
    },
    // 3. General & Incorporated Limited Partnership
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Drafting Partnership Deed (General or Venture Capital Fund)',
        'State Fair Trading / Registry Filing (for Incorporated Limited Partnership)',
        'Australian Business Number & Tax File Number Application',
        'Venture Capital Registration (if electing VCLP / ESVCLP status)',
        'Partnership Bank Account & GST Setup',
      ],
      requiredDocs: [
        'ID & address proofs of all General and Limited Partners',
        'Executed Partnership Deed & capital commitment schedule',
        'Australian principal office address',
        'Investment plan & fund manager credentials (for venture capital funds)',
      ],
    },
    // 4. Discretionary (Family) & Unit Trust
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Formation of Corporate Trustee (Recommended) or Individual Trustee',
        'Drafting & Execution of Formal Trust Deed',
        'State Stamp Duty Assessment on Trust Deed (where applicable)',
        'Trust Australian Business Number & Tax File Number Registration',
        'Dedicated Trust Bank Account & Nominal Settlement Deposit',
      ],
      requiredDocs: [
        'Executed Trust Deed specifying Settlor, Trustee & Beneficiaries / Unit Holders',
        'ID & address proofs of Trustee Directors and Settlor',
        'Nominal settlement sum record (e.g., A$10)',
        'Unit Register & unit certificates (for Unit Trusts)',
      ],
    },
    // 5. Sole Trader
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Individual Tax File Number Verification',
        'Online Australian Business Number Application',
        'Business Name Registration (if trading under a brand name)',
        'Goods & Services Tax Enrollment (mandatory ≥ A$75,000 turnover)',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Australian Tax File Number & Government Photo ID (Passport / Driver License)',
        'Australian residential and business street address',
        'Proposed business activity & trading name',
        'State trade licenses (if operating regulated services)',
      ],
    },
    // 6. Registered Foreign Company (Branch)
    {
      timeline: '10 – 15 Business Days',
      stepHeadings: [
        'Name Reservation & Appointment of Australian Resident Local Agent',
        'Certification of Parent Charter & Good Standing Records',
        'Filing Foreign Company Application (Form 402) with Securities Commission',
        'Australian Registered Body Number Issuance',
        'Tax Office ABN/GST Registration, Public Officer & Banking',
      ],
      requiredDocs: [
        'Certified Foreign Parent Certificate of Incorporation & Constitution (< 3 months)',
        'Memorandum of Appointment of Resident Local Agent (Form 418)',
        'List of parent directors & Australian registered office lease',
        'Certified ID of Australian Resident Local Agent & Public Officer',
      ],
    },
    // 7. No Liability Company & Incorporated Association
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Mining-Only Object Verification (NL) or 5-Member Committee Formation (Assoc.)',
        'Drafting Statutory Constitution / Model Rules',
        'Filing with Securities Commission (NL) or State Consumer Affairs (Assoc.)',
        'Registration Certificate & Australian Business Number Setup',
        'Banking & Sector / Charity Tax Endorsement',
      ],
      requiredDocs: [
        'Director IDs of 3+ Directors (NL) or IDs of 5+ Committee Members (Association)',
        'Mining-exclusive Constitution (NL) or Association Rules & meeting minutes',
        'Australian registered street address',
        'Annual financial projection & governance declarations',
      ],
    },
  ],

  // =========================================================================
  // 9. NETHERLANDS (8 structures — English-first)
  // =========================================================================
  netherlands: [
    // 0. Private Limited Liability Company (B.V.)
    {
      timeline: '7 – 15 Business Days',
      stepHeadings: [
        'KYC Due Diligence & Bilingual Deed of Incorporation Drafting',
        'Notarial Execution before Dutch Civil Law Notary (or Remote POA)',
        'Netherlands Chamber of Commerce & Beneficial Owner Registration',
        'Dutch Tax Administration Corporate Tax & VAT Number Issuance',
        'EU Corporate Bank Account & Article 23 Import VAT Permit (if importing)',
      ],
      requiredDocs: [
        'Certified Passports & proof of address of Managing Directors & 25%+ Owners',
        'Apostilled Parent Registry Extract & Charter (for corporate shareholders)',
        'Legalized Power of Attorney (if incorporating remotely without travel)',
        'Dutch registered office lease or compliant virtual office contract',
      ],
    },
    // 1. Public Limited Company (N.V.)
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Drafting Public Articles & Governance Board Structure',
        'Bank Escrow Deposit of Minimum €45,000 Share Capital',
        'Notarial Deed Execution with Bank Capital Statement',
        'Chamber of Commerce & Ultimate Beneficial Owner Registration',
        'Tax Administration Registration & Share Registry Setup',
      ],
      requiredDocs: [
        'Bank statement confirming minimum €45,000 paid-in capital',
        'Certified IDs & address proofs of all Directors & major Founders',
        'Apostilled parent corporate records (if corporate founders)',
        'Dutch registered business street address',
      ],
    },
    // 2. General Partnership (V.O.F.)
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Trade Name Check & Partnership Agreement Drafting',
        'Chamber of Commerce Registration Appointment (No Notary Required)',
        'Commercial Register Number & Beneficial Owner Filing',
        'Automatic Dutch Tax Administration VAT ID Assignment',
        'Partnership Bank Account Setup',
      ],
      requiredDocs: [
        'Valid Passports / EU IDs & residential proofs of all Partners',
        'Signed General Partnership Agreement (recommended for capital & exit terms)',
        'Dutch commercial address lease / consent letter',
        'Business activity description for Chamber registration',
      ],
    },
    // 3. Limited Partnership (C.V.)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Defining Managing (General) vs. Silent (Limited) Partners',
        'Drafting Limited Partnership Agreement',
        'Chamber of Commerce Registration & Beneficial Owner Disclosure',
        'Dutch Tax Administration Registration & VAT Review',
        'Bank Account Opening & Partner Contribution Setup',
      ],
      requiredDocs: [
        'Valid IDs / Passports of Managing Partner(s) and Silent Partner(s)',
        'Executed Limited Partnership Agreement specifying silent capital contributions',
        'Dutch business street address proof',
        'Corporate extract (if General Partner is a legal entity)',
      ],
    },
    // 4. Sole Proprietorship (Eenmanszaak)
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Citizen Service Number & Residency Verification',
        'Online Pre-Registration & Chamber of Commerce Visit',
        'Trade Register Number Assignment',
        'Automatic Dutch VAT Identification Number Issuance',
        'Business Bank Account & Accounting Setup',
      ],
      requiredDocs: [
        'Valid Passport / EU ID & Dutch residency permit (if non-EU)',
        'Dutch Municipal Registration & Citizen Service Number',
        'Dutch business address proof',
        'Description of freelance or commercial services',
      ],
    },
    // 5. Foreign Branch Office
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Apostille & Translation of Foreign Parent Corporate Extract',
        'Appointment of Authorized Dutch Branch Representative',
        'Direct Chamber of Commerce Branch Filing (Form 6 — No Notary)',
        'Dutch Tax Administration Corporate Tax, VAT & Payroll Setup',
        'EU Business Banking & Customs Registration (if trading)',
      ],
      requiredDocs: [
        'Recent apostilled Foreign Parent Registry Extract & Articles of Association',
        'Board Resolution opening Dutch branch & authorizing Branch Manager',
        'Passport & address proof of Branch Representative',
        'Dutch physical office lease agreement',
      ],
    },
    // 6. Cooperative Association (Coöperatie)
    {
      timeline: '2 – 3 Weeks',
      stepHeadings: [
        'Alignment of Minimum 2 Founding Members & Liability Exclusion',
        'Notarial Deed of Incorporation before Dutch Civil Law Notary',
        'Chamber of Commerce & Beneficial Owner Registration',
        'Dutch Tax Administration Corporate Tax & VAT Registration',
        'Member Capital Accounts & Banking Onboarding',
      ],
      requiredDocs: [
        'Apostilled corporate extracts & IDs of at least 2 founding members',
        'Draft Articles specifying member profit allocation & limited/excluded liability',
        'Legalized Powers of Attorney for remote notarial signing',
        'Dutch registered office address',
      ],
    },
    // 7. Foundation (Stichting)
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Defining Non-Profit, Charitable, or Share-Trust Purpose',
        'Drafting Foundation Articles & Board Appointment',
        'Notarial Deed Execution before Dutch Civil Law Notary',
        'Chamber of Commerce & Beneficial Owner Registration',
        'Public Benefit Tax Exemption Application (if charitable) & Banking',
      ],
      requiredDocs: [
        'Certified Passports & residential proofs of all Founding Board Members',
        'Written Foundation purpose statement & asset/share administration terms',
        'Legalized Powers of Attorney (for remote execution)',
        'Dutch registered headquarters address',
      ],
    },
  ],

  // =========================================================================
  // 10. ESTONIA (7 structures — English-first)
  // =========================================================================
  estonia: [
    // 0. Private Limited Company (OÜ)
    {
      timeline: '1 – 3 Business Days (Digital) / 5 – 10 Days (POA)',
      stepHeadings: [
        'Name Check & Appointment of Legal Address and Local Contact Person',
        'Digital Filing via Business Register Portal (e-Residency) or Notarial POA',
        'State Fee Payment (€265) & Certificate of Registration',
        'Beneficial Ownership Disclosure & EU Banking / EMI Onboarding',
        'Value Added Tax & Employment Register Setup (when triggered)',
      ],
      requiredDocs: [
        'Estonian e-Residency Smart Card OR apostilled Power of Attorney & Passport',
        'Estonian legal address & licensed Local Contact Person consent',
        'Shareholding structure, capital amount (min €0.01) & primary activity code',
        'Parent corporate extract (if corporate founder)',
      ],
    },
    // 1. Public Limited Company (AS)
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Appointment of Management Board, 3-Member Supervisory Board & Auditor',
        'Opening Start-Up Bank Account & Depositing €25,000 Share Capital',
        'Registration of Shares with Central Securities Depository',
        'Notarial Incorporation Deed & Business Register Entry',
        'Tax & Customs Board VAT Registration & Banking Activation',
      ],
      requiredDocs: [
        'Bank certificate verifying €25,000 paid-in share capital',
        'Central Securities Depository share registration confirmation',
        'Notarized IDs & consents of Management Board, Supervisory Board & Auditor',
        'Estonian legal street address proof',
      ],
    },
    // 2. General Partnership (TÜ)
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Name Clearance & Execution of Partnership Agreement',
        'Electronic or Notarized Application to Estonian Business Register',
        'Registration Certificate & Registry Code Issuance',
        'Tax & Customs Board Registration',
        'Business Bank Account Setup',
      ],
      requiredDocs: [
        'e-Residency / Estonian ID or notarized Passports of minimum 2 Partners',
        'Signed General Partnership Agreement',
        'Estonian registered address & Local Contact Person (if non-resident)',
        'Primary business activity classification code',
      ],
    },
    // 3. Limited Partnership (UÜ)
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Designation of General Partner & Limited Partner Contribution',
        'Drafting & Signing Limited Partnership Agreement',
        'Filing with Estonian Business Register',
        'Registry Code Issuance & Beneficial Owner Filing',
        'Banking & Investment Fund Regulatory Notification (if applicable)',
      ],
      requiredDocs: [
        'IDs / e-Residency cards or apostilled corporate extracts of Partners',
        'Signed Limited Partnership Agreement stating Limited Partner contribution',
        'Estonian legal address & Local Contact Person consent',
        'Activity description & fund prospectus (if venture capital vehicle)',
      ],
    },
    // 4. Sole Proprietor (FIE)
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Trade Name Check & Business Activity Selection',
        'Digital Application in Estonian Business Register',
        'Registry Code Issuance & Tax Board Notification',
        'Advance Social Tax & VAT Threshold Review',
        'Dedicated Business Bank Account Opening',
      ],
      requiredDocs: [
        'Estonian ID card, e-Residency card, or notarized Passport',
        'Estonian residential or registered business address',
        'Selected business activity code',
        'Special sector permit (if operating regulated activity)',
      ],
    },
    // 5. Foreign Company Branch (Filiaal)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Legalization & Translation of Foreign Parent Registry Extract',
        'Appointment of EU/EEA Resident Branch Manager',
        'Notarized Application to Estonian Business Register',
        'Branch Registry Code Issuance',
        'Tax & Customs Board Registration & Local Banking',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent Registry Extract & Articles of Association',
        'Parent resolution establishing the branch & appointing Branch Manager',
        'ID & residency confirmation of EU/EEA Branch Manager',
        'Estonian registered office address',
      ],
    },
    // 6. Non-Profit Association (MTÜ) / Commercial Association
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Founding Resolution & Articles Drafting (2+ or 5+ Members)',
        'Appointment of Management Board',
        'Electronic or Notarized Business Register Filing',
        'Registry Entry & Beneficial Ownership Recording',
        'Public-Benefit Tax Exemption Application (if charitable)',
      ],
      requiredDocs: [
        'Signed Memorandum of Association & Articles of Association',
        'IDs / e-Residency of founding members & Management Board',
        'Estonian legal address & contact person details',
        'Capital deposit confirmation (min €2,500 for Commercial Associations)',
      ],
    },
  ],

  // =========================================================================
  // 11. RUSSIA (8 structures — English-first)
  // =========================================================================
  russia: [
    // 0. Limited Liability Company (OOO)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Corporate Name, Legal Address & Charter Preparation',
        'Notarization of State Registration Application (Form R11001)',
        'Filing with Federal Tax Service & Unified State Register Entry',
        'Tax ID Issuance, Corporate Seal & Charter Capital Deposit (within 4 Months)',
        'Corporate Bank Account & Tax Regime Election (General vs. Simplified)',
      ],
      requiredDocs: [
        'Notarized & Russian-translated Passports of Founders & General Director',
        'Apostilled Parent Registry Extract & Charter (for foreign corporate owners)',
        'Landlord Guarantee Letter & ownership proof for Russian legal address',
        'Approved Company Charter, Founder Resolution & Form R11001',
      ],
    },
    // 1. Non-Public Joint-Stock Company (AO)
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Founding Resolution, Charter & Licensed Share Registrar Engagement',
        'Notarized Application to Federal Tax Service',
        'Unified State Register Incorporation & Tax ID Issuance',
        'Primary Share Issue Registration with Central Bank of Russia',
        'Corporate Banking & Share Register Transfer to Licensed Registrar',
      ],
      requiredDocs: [
        'Founding Agreement, Charter & notarized registration application',
        'Translated & apostilled founder passports / parent corporate extracts',
        'Legal address guarantee letter & licensed share registrar contract',
        'Central Bank share emission dossier',
      ],
    },
    // 2. Public Joint-Stock Company (PAO)
    {
      timeline: '6 – 12 Weeks',
      stepHeadings: [
        'Formation of Non-Public JSC & Minimum RUB 100k Capital',
        'Appointment of 5+ Member Board & Licensed Share Registrar',
        'Central Bank Prospectus Registration & Public Status Approval',
        'Charter Amendment & Unified State Register Public Listing Entry',
        'Mandatory Audit, Disclosure Portal & Stock Exchange Onboarding',
      ],
      requiredDocs: [
        'Prospectus & audited financial statements for Central Bank review',
        'Share Registrar agreement & Stock Exchange listing agreement',
        'Board of Directors & General Director identity/compliance dossiers',
        'Updated Public Charter & legal address documentation',
      ],
    },
    // 3. General & Limited Partnership
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Execution of Founding Partnership Agreement (Commercial Partners)',
        'Notarization of Registration Application',
        'Unified State Register Entry via Federal Tax Service',
        'Tax & Statistical Code Issuance',
        'Bank Account Opening & Partner Capital Contributions',
      ],
      requiredDocs: [
        'Signed Founding Partnership Agreement defining capital & liability',
        'Corporate extracts / Entrepreneur certificates of all General Partners',
        'Notarized registration application & Russian legal address guarantee',
        'Translated passports of authorized representatives',
      ],
    },
    // 4. Individual Entrepreneur (IP)
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Russian Residency Permit & Activity Code Selection',
        'Submission of Entrepreneur Registration Application (Form R21001)',
        'Unified Register Entry & Tax Registration Certificate',
        'Election of Simplified Tax System (6% Revenue / 15% Profit) or Patent',
        'Dedicated Business Bank Account Opening',
      ],
      requiredDocs: [
        'Passport with notarized Russian translation & Temporary/Permanent Residence Permit',
        'Russian Tax Identification Number (if previously assigned)',
        'Residential registration address proof in Russia',
        'Completed Form R21001 & tax regime notification',
      ],
    },
    // 5. Accredited Foreign Branch Office (Filial)
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Legalization & Certified Translation of Parent Corporate Dossier',
        'Foreign Staff Headcount Certification with Chamber of Commerce',
        'Accreditation Filing with Federal Tax Service Inspectorate No. 47',
        'Entry into State Register of Accredited Branches & Tax ID Issuance',
        'Branch Seal, Bank Account & Work Permit Filings',
      ],
      requiredDocs: [
        'Apostilled Parent COI, Charter, Registry Extract & Tax Residency Certificate (< 12 mos)',
        'Parent Board Resolution, Branch Regulations & Power of Attorney for Branch Head',
        'Chamber of Commerce foreign employee headcount confirmation',
        'Russian office lease agreement',
      ],
    },
    // 6. Accredited Representative Office (Predstavitelstvo)
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Apostille & Russian Translation of Parent Incorporation Documents',
        'Chamber of Commerce Certification of Foreign Staff Quota',
        'Accreditation Submission to Federal Tax Service Inspectorate No. 47',
        'Accreditation Certificate & Tax Registration',
        'Non-Commercial Operating Bank Account Opening',
      ],
      requiredDocs: [
        'Apostilled Parent COI, Registry Extract, Charter & Tax Residency Proof',
        'Board Resolution, Rep Office Regulations & notarized Power of Attorney',
        'Chamber of Commerce foreign staff certification',
        'Russian commercial office lease & non-commercial activity scope',
      ],
    },
    // 7. Non-Commercial Organization (NKO) / Foundation
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Drafting Non-Profit Charter & Founding Protocol',
        'Legal Review & Registration Filing with Ministry of Justice',
        'Entry into Unified State Register via Federal Tax Service',
        'Tax Registration & Statistical Code Assignment',
        'Non-Profit Bank Account & Annual Justice Reporting Setup',
      ],
      requiredDocs: [
        'Founding Resolution, Non-Profit Charter & Ministry of Justice application',
        'Translated IDs & address proofs of all founding individuals / entities',
        'Russian legal address guarantee letter',
        'Description of charitable, educational, or industry-association objectives',
      ],
    },
  ],

  // =========================================================================
  // 12. HONG KONG (7 structures)
  // =========================================================================
  'hong-kong': [
    // 0. Private Company Limited by Shares
    {
      timeline: '2 – 4 Business Days',
      stepHeadings: [
        'Company Name Availability Search at Companies Registry',
        'Appointment of Licensed Company Secretary & Registered Office',
        'Electronic Incorporation Filing (Form NNC1) & Business Registration',
        'Certificate of Incorporation & Business Registration Certificate',
        'Significant Controllers Register & Corporate Bank Account',
      ],
      requiredDocs: [
        'Valid Passports & residential address proofs (< 3 months) of Directors & Owners',
        'Signed Incorporation Form (Form NNC1) & Articles of Association',
        'Hong Kong Registered Office address & licensed Company Secretary consent',
        'Parent COI & UBO chart (if owned by a foreign corporation)',
      ],
    },
    // 1. Public Company Limited by Shares
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Clearance & Appointment of 2+ Natural Person Directors',
        'Drafting Public Company Articles & Secretary Appointment',
        'Incorporation Filing (Form NNC1) & Business Registration',
        'Certificate of Incorporation & Public Governance Registers',
        'Auditor Appointment & Corporate Banking Setup',
      ],
      requiredDocs: [
        'Passports & address proofs of minimum 2 Individual Directors & Founders',
        'Bespoke Public Company Articles of Association',
        'Licensed Company Secretary & Hong Kong Registered Office details',
        'Share capital subscription & governance structure schedule',
      ],
    },
    // 2. Limited Partnership Fund / General Partnership
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Appointment of General Partner, Investment Manager & Responsible Person',
        'Drafting Limited Partnership Agreement',
        'Companies Registry Filing (Form LPF1) & Business Registration',
        'Certificate of Registration Issuance',
        'Fund Bank Account, Auditor Appointment & Tax Exemption Setup',
      ],
      requiredDocs: [
        'IDs / corporate extracts of General Partner, Investment Manager & Limited Partners',
        'Signed Limited Partnership Agreement & anti-money-laundering Responsible Person consent',
        'Hong Kong registered office address',
        'Investment strategy summary (for Limited Partnership Funds)',
      ],
    },
    // 3. Sole Proprietorship
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Business Name Verification',
        'Application for Business Registration Certificate (Form 1(a))',
        'Inland Revenue Department Registration & Fee Payment',
        'Dedicated Business Bank Account Opening',
        'Mandatory Provident Fund & Sector Permits (if applicable)',
      ],
      requiredDocs: [
        'Hong Kong Identity Card or Passport & valid visa status',
        'Hong Kong residential and business street address proof',
        'Completed Business Registration application & business nature description',
        'Industry license (if operating regulated local services)',
      ],
    },
    // 4. Registered Non-Hong Kong Company (Branch)
    {
      timeline: '10 – 14 Business Days',
      stepHeadings: [
        'Certification of Foreign Parent Charter & Incorporation Records',
        'Appointment of Hong Kong Resident Authorized Representative',
        'Part 16 Registration Filing (Form NN1 within 1 Month)',
        'Certificate of Registration & Business Registration Certificate',
        'Local Bank Account & Inland Revenue Department Tax Setup',
      ],
      requiredDocs: [
        'Certified Foreign Parent COI, Articles & latest audited accounts',
        'Passport & Hong Kong address of Local Authorized Representative',
        'Completed Form NN1 & list of parent directors/secretary',
        'Hong Kong physical principal place of business lease',
      ],
    },
    // 5. Representative Office
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Verification of Strictly Non-Commercial Liaison Scope',
        'Commercial Office Address Arrangement in Hong Kong',
        'Inland Revenue Department Business Registration Application',
        'Business Registration Certificate Issuance',
        'Non-Revenue Operating Bank Account Opening',
      ],
      requiredDocs: [
        'Certified Foreign Parent Certificate of Incorporation & Board Resolution',
        'Passport & address proof of Local Chief Representative',
        'Hong Kong office address lease / service office contract',
        'Declaration confirming non-revenue liaison activities only',
      ],
    },
    // 6. Company Limited by Guarantee
    {
      timeline: '3 – 6 Weeks (+ Charity Exemption Review)',
      stepHeadings: [
        'Name Clearance & Drafting Charitable / Association Articles',
        'Appointment of Minimum 2 Natural Person Directors & Secretary',
        'Incorporation Filing (Form NNC1G) with Companies Registry',
        'Certificate of Incorporation & Business Registration',
        'Section 88 Charitable Tax-Exemption Application (if charity)',
      ],
      requiredDocs: [
        'Passports & address proofs of at least 2 Natural Person Directors & Guarantors',
        'Draft Guarantee Articles stating objects, guarantee cap & non-distribution clause',
        'Hong Kong Registered Office & licensed Company Secretary details',
        '12-month planned charitable activities & budget (for Section 88)',
      ],
    },
  ],

  // =========================================================================
  // 13. CHINA (7 structures — English-first)
  // =========================================================================
  china: [
    // 0. Wholly Foreign-Owned Enterprise (WFOE)
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Name Pre-Approval, Business Scope & Commercial Office Lease',
        'Foreign Investor Document Legalization & Apostille',
        'Market Regulation Filing & Unified Business License Issuance',
        'Official Corporate Seals Engraving (Company, Finance & Legal Rep)',
        'Bank Accounts, Tax/Invoice Activation & Foreign Exchange Registration',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent COI, Charter & Bank Credit Reference Letter',
        'Passports & appointments of Legal Representative, Director & Supervisor',
        'Commercial office lease registered with local real estate bureau',
        'Articles of Association & 5-year paid-in registered capital schedule',
      ],
    },
    // 1. Foreign-Invested Joint Venture
    {
      timeline: '6 – 10 Weeks',
      stepHeadings: [
        'Joint Venture Feasibility Study & Contract Negotiation',
        'Negative List Verification & Name Pre-Approval',
        'Market Regulation Filing & Unified Business License',
        'Corporate Seals Carving & Foreign Exchange Registration',
        'Capital Account, Tax Activation & Joint Governance Launch',
      ],
      requiredDocs: [
        'Signed Joint Venture Contract & bilingual Articles of Association',
        'Apostilled Foreign Investor COI + Chinese Partner Business License',
        'Board of Directors / Executive Director & Legal Rep appointments',
        'Registered commercial premises lease agreement',
      ],
    },
    // 2. Company Limited by Shares (JSC)
    {
      timeline: '6 – 12 Weeks',
      stepHeadings: [
        'Promoter Agreement (At Least Half Domiciled in China)',
        'Full Subscription & Paid-In Capital Verification',
        'Inaugural Shareholders Meeting & 3+ Member Board Election',
        'Market Regulation Registration & Unified Business License',
        'Corporate Seals, Tax Registration & Share Custody Setup',
      ],
      requiredDocs: [
        'Promoters’ Agreement, Articles of Association & Inaugural Meeting Minutes',
        'Certified capital verification report confirming paid-in share capital',
        'IDs / corporate licenses of all Promoters, Board Directors & Supervisors',
        'Commercial headquarters lease agreement',
      ],
    },
    // 3. Foreign-Invested Partnership Enterprise
    {
      timeline: '4 – 7 Weeks',
      stepHeadings: [
        'Drafting Foreign-Invested Partnership Agreement',
        'Apostille of Foreign Partner Corporate / Identity Documents',
        'Direct Market Regulation Registration & Business License',
        'Foreign Exchange Investment Registration & Bank Account',
        'Tax Registration & Partner Pass-Through Tax Setup',
      ],
      requiredDocs: [
        'Executed Partnership Agreement specifying General & Limited Partners',
        'Apostilled Foreign Partner COI / Passports & creditworthiness certificates',
        'Power of Attorney for Managing Partner & domestic service agent',
        'Registered commercial office lease in China',
      ],
    },
    // 4. Domestic Private LLC / Individual Household Business
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Online Name Verification & Business Scope Selection',
        'Digital Filing with Local Market Regulation Bureau',
        'Unified Social Credit Code Business License Issuance',
        'Corporate Seal Engraving & RMB Bank Account',
        'Tax Authority Filing & Electronic Tax Invoice Activation',
      ],
      requiredDocs: [
        'Chinese Resident Identity Cards of all Shareholders / Operator',
        'Commercial or eligible registered business address lease',
        'Company Articles of Association (for Domestic LLC)',
        'Business scope & 5-year registered capital schedule',
      ],
    },
    // 5. Representative Office
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Verification of 2+ Year Foreign Parent Operating History',
        'Apostille of Parent Charter, Good Standing & Bank Reference',
        'Market Regulation Filing & Registration Certificate Issuance',
        'Official Seals Engraving & Chief Representative Card',
        'Expense-Only Bank Account & Tax Registration',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent COI (operating ≥ 2 years) & Good Standing Certificate',
        'Parent bank credit reference letter & Chief Representative appointment letter',
        'Passport, CV & photos of Chief Representative',
        'Commercial office lease in a foreign-qualified Grade-A building',
      ],
    },
    // 6. Foreign Company Branch (Financial / Specialized)
    {
      timeline: '2 – 4 Months',
      stepHeadings: [
        'Sector Regulator Pre-Approval (Banking, Insurance, Aviation, Energy)',
        'Allocation of Operating Working Capital from Foreign Parent',
        'Market Regulation Filing & Branch Business License',
        'Official Branch Seals & Foreign Exchange Registration',
        'Tax Authority Setup & Regulatory Reporting Activation',
      ],
      requiredDocs: [
        'Approval license from relevant Chinese financial or industry regulator',
        'Apostilled Parent Charter, audited financial statements & operating fund proof',
        'Appointment letter & KYC of Branch Head',
        'Commercial premises lease & regulatory compliance manual',
      ],
    },
  ],

  // =========================================================================
  // 14. THAILAND (7 structures — English-first)
  // =========================================================================
  thailand: [
    // 0. Private Limited Company (Standard or BOI)
    {
      timeline: '7 – 14 Business Days (4 – 8 Wks for BOI)',
      stepHeadings: [
        'Corporate Name Reservation & Board of Investment Assessment',
        'Memorandum of Association Filing & Statutory Meeting',
        'Company Registration at Department of Business Development',
        'Corporate Tax ID & Value Added Tax Registration (if applicable)',
        'Corporate Bank Account & Foreign Work Permit / Visa Setup',
      ],
      requiredDocs: [
        'Passports / Thai IDs of minimum 2 Promoters/Shareholders & 1+ Director',
        'Commercial office lease, Landlord Consent & House Registration Copy',
        'Approved corporate name, capital structure & business objectives',
        'BOI business plan & investment schedule (if seeking 100% foreign promotion)',
      ],
    },
    // 1. Public Limited Company
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Reservation of Public Name by 15+ Founding Promoters',
        'Memorandum Registration & Share Subscription Allotment',
        'Statutory Meeting & Election of 5+ Directors (Half Thai Residents)',
        'Public Company Registration at Department of Business Development',
        'Tax Registration, Share Registrar & Securities Commission Filings',
      ],
      requiredDocs: [
        'IDs / Passports of at least 15 Founding Promoters & 5+ Directors',
        'Public Memorandum & Articles of Association + Statutory Meeting Minutes',
        'Bank confirmation of fully paid-up subscribed shares',
        'Registered Thai headquarters lease & consent documents',
      ],
    },
    // 2. Limited Partnership / Ordinary Partnership
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Partnership Name Reservation',
        'Designation of Unlimited Managing Partner & Limited Partners',
        'Registration at Department of Business Development (for Juristic Status)',
        'Tax Identification Number & Value Added Tax Enrollment',
        'Partnership Bank Account Opening',
      ],
      requiredDocs: [
        'Thai IDs / Passports of minimum 2 Partners',
        'Partnership registration form specifying capital & managing powers',
        'Commercial address lease, House Registration copy & owner consent',
        'Foreign Business License (if majority foreign-owned in restricted sector)',
      ],
    },
    // 3. Sole Proprietorship
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Trade Name Verification & Activity Scope',
        'Commercial Registration at Local District / Municipal Office',
        'Personal Tax ID & Value Added Tax Check (if > THB 1.8M)',
        'Local Business Bank Account Opening',
        'Sector Permits (e.g., food, retail, e-commerce)',
      ],
      requiredDocs: [
        'Thai National ID Card (or eligible treaty national credentials)',
        'House Registration book & commercial premises lease/consent',
        'Commercial registration application form & business location map',
        'Local trade license (where applicable)',
      ],
    },
    // 4. Foreign Branch Office
    {
      timeline: '2 – 4 Months (Including Foreign Business License)',
      stepHeadings: [
        'Foreign Business License Application (for Restricted Activities)',
        'Legalization of Parent Charter & Appointment of Resident Branch Manager',
        'Minimum THB 3M Inward Capital Remittance Schedule Commitment',
        'Commercial Registration & Tax / VAT Registration',
        'Corporate Bank Account & Foreign Exchange Inward Proof',
      ],
      requiredDocs: [
        'Notarized Parent Certificate of Incorporation, Charter & 3-yr financials',
        'Notarized Power of Attorney & Passport of Resident Branch Manager',
        'Detailed Foreign Business License technology-transfer & activity dossier',
        'Thai office lease & inward capital remittance schedule',
      ],
    },
    // 5. Representative Office / Regional Office
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Verification of Strictly Non-Revenue Permitted Scope (No FBL Needed)',
        'Legalization of Parent Records & Resident Manager Power of Attorney',
        'Registration Number Application with Department of Business Development',
        'Tax ID & Non-Commercial Operating Bank Account',
        'Inward Operating Capital Remittance (THB 2M–3M Schedule)',
      ],
      requiredDocs: [
        'Notarized Foreign Parent Affidavit, Charter & latest financial statements',
        'Power of Attorney & Passport of appointed Resident Manager',
        'Office lease, location map & non-revenue activity declaration',
        '3-year operating expense remittance plan from overseas parent',
      ],
    },
    // 6. International Business Center
    {
      timeline: '6 – 10 Weeks',
      stepHeadings: [
        'Incorporation of Thai Private Limited Company (THB 10M+ Capital)',
        'Verification of Associated Offshore / Local Affiliates & 10+ Skilled Staff Plan',
        'Application to Revenue Department for IBC Tax Incentive Status',
        'Board of Investment Promotion (for 100% Foreign Ownership & Visas)',
        'Regional Treasury / Shared Services Launch & Tax Reporting Setup',
      ],
      requiredDocs: [
        'Group corporate structure proving active associated enterprises',
        'Paid-up capital confirmation (min THB 10M) & THB 60M annual spend plan',
        'Skilled staffing plan (min 10 employees; 5 for treasury center)',
        'Intercompany service agreements & Revenue Department IBC application',
      ],
    },
  ],

  // =========================================================================
  // 15. INDONESIA (7 structures — English-first)
  // =========================================================================
  indonesia: [
    // 0. Foreign-Owned Limited Liability Company (PT PMA)
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Positive Investment List & 5-Digit Business Activity Code Check',
        'Name Reservation & Notarial Deed of Establishment',
        'Ministry of Law Legalization Decree',
        'Taxpayer ID & Risk-Based Business Identification Number',
        'Corporate Bank Account, Capital Infusion & Investor Stay Permit',
      ],
      requiredDocs: [
        'Passports & address proofs of minimum 2 Shareholders, 1 Director & 1 Commissioner',
        'Parent Certificate of Incorporation & Charter (if foreign corporate shareholder)',
        'Commercial office lease / virtual office contract & spatial zoning proof',
        'Capital commitment statement (IDR 2.5B paid-up + > IDR 10B investment plan)',
      ],
    },
    // 1. Local Limited Liability Company (PT)
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Company Name Reservation (3 Indonesian Words)',
        'Execution of Notarial Deed of Establishment',
        'Ministry of Law Approval Decree',
        'Taxpayer ID & Business Identification Number via Online Portal',
        'Bank Account Opening & Local Licensing',
      ],
      requiredDocs: [
        'Indonesian Identity Cards & Taxpayer IDs of 2+ Founders, Director & Commissioner',
        'Commercial office lease & domicile verification',
        'Selected 5-digit business activity codes & share capital split',
        'Signed founder capital declaration',
      ],
    },
    // 2. Public Limited Company (PT Tbk)
    {
      timeline: '3 – 6 Months',
      stepHeadings: [
        'Articles Amendment to Public Company Standards & Minimum IDR 3B Capital',
        'Appointment of Independent Commissioners & Audit Committee',
        'Financial Services Authority Registration Statement & Prospectus',
        'Indonesia Stock Exchange Listing Approval',
        'Public Share Allotment & Ministry of Law Recording',
      ],
      requiredDocs: [
        'Audited financial statements & legal due diligence opinion',
        'Underwriter prospectus & Financial Services Authority registration dossier',
        'Amended public Articles of Association & governance charter',
        'Board of Directors & Commissioners fit-and-proper records',
      ],
    },
    // 3. Individual Micro/Small Company
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Eligibility Check (Indonesian Citizen & Micro/Small Capital Criteria)',
        'Online Statement of Establishment Filing with Ministry of Law',
        'Electronic Incorporation Certificate Issuance (No Notary Needed)',
        'Taxpayer ID & Business Identification Number Issuance',
        'Local Business Bank Account Opening',
      ],
      requiredDocs: [
        'Founder’s Indonesian National Identity Card & personal Taxpayer ID',
        'Local business street address & activity classification codes',
        'Declared initial capital within micro/small business thresholds',
        'Electronic founder declaration form',
      ],
    },
    // 4. Limited / General Partnership (CV / Firma)
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'Name Verification via Ministry of Law Business Entity Portal',
        'Notarial Partnership Deed Execution',
        'Ministry of Law Registration Certificate',
        'Taxpayer ID & Business Identification Number',
        'Partnership Bank Account Setup',
      ],
      requiredDocs: [
        'Indonesian Identity Cards & Taxpayer IDs of Active & Silent Partners',
        'Notarial Partnership Deed specifying capital & management authority',
        'Commercial domicile lease proof',
        'Selected business activity classification codes',
      ],
    },
    // 5. Foreign Representative Office (KPPA / KP3A)
    {
      timeline: '2 – 3 Weeks',
      stepHeadings: [
        'Parent Appointment Letter & Letter of Intent Legalization',
        'Online Single Submission Representative Office Application',
        'Business Identification Number & Representative License Issuance',
        'Taxpayer Identification Number Registration',
        'Operating Bank Account & Chief Representative Stay Permit',
      ],
      requiredDocs: [
        'Apostilled Parent Articles, Letter of Appointment & Letter of Intent',
        'Passport & CV of Chief Representative residing in Indonesia',
        'Commercial office lease in a provincial capital office tower',
        'Declaration of strictly non-revenue liaison activities',
      ],
    },
    // 6. Foreign Construction Representative Office (BUJKA)
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Large-Scale Foreign Contractor Qualification Assessment',
        'Online Portal Application & Business Entity Certificate',
        'Joint Operation Agreement with Qualified Local Large Contractor',
        'Representative License & Taxpayer ID Issuance',
        'Project Bank Account & Technical Personnel Permits',
      ],
      requiredDocs: [
        'Apostilled Parent Charter, Large-Grade Contractor License & 3-yr audited accounts',
        'Executed Joint Operation framework with licensed Indonesian Grade-B contractor',
        'Appointment letter & credentials of Chief Representative',
        'Commercial office lease & Indonesian engineering staffing plan',
      ],
    },
  ],

  // =========================================================================
  // 16. VIETNAM (7 structures — English-first)
  // =========================================================================
  vietnam: [
    // 0. Single-Member Limited Liability Company
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Investment Policy Check & Commercial Office Lease Signing',
        'Investment Registration Certificate Application',
        'Enterprise Registration Certificate & Tax Code Issuance',
        'Company Seal Carving & Direct Investment Capital Bank Account',
        'Capital Remittance (Within 90 Days), Business License Fee & E-Invoices',
      ],
      requiredDocs: [
        'Legalized Parent COI, Charter & 2-year audited financials (or investor bank balance)',
        'Passport & Vietnam residency confirmation of Legal Representative',
        'Signed commercial office lease & landlord ownership certificate',
        'Investment project proposal & draft Company Charter',
      ],
    },
    // 1. Multi-Member Limited Liability Company
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Members’ Equity Split & Commercial Lease Execution',
        'Investment Registration Certificate Filing (for Foreign Investors)',
        'Enterprise Registration Certificate & Tax Code Issuance',
        'Official Seal & Direct Investment Capital Account Setup',
        'Full Capital Contribution (Within 90 Days) & Initial Tax Setup',
      ],
      requiredDocs: [
        'Legalized corporate extracts / passports of all 2–50 Members',
        'Bank balance confirmation covering committed charter capital',
        'Draft Company Charter & Members’ Council appointment resolution',
        'Commercial premises lease & landlord title deed copy',
      ],
    },
    // 2. Joint-Stock Company (JSC)
    {
      timeline: '4 – 7 Weeks',
      stepHeadings: [
        'Alignment of Minimum 3 Founding Shareholders & Share Classes',
        'Investment Registration Certificate Filing (if Foreign-Invested)',
        'Enterprise Registration Certificate & Shareholder Register Creation',
        'Company Seal & Direct Investment Capital Bank Account',
        'Share Capital Payment (Within 90 Days) & Tax / E-Invoice Setup',
      ],
      requiredDocs: [
        'Legalized IDs / corporate charters of minimum 3 Founding Shareholders',
        'Financial capacity proof (bank statements / audited accounts)',
        'Joint-Stock Company Charter & Board of Management resolution',
        'Commercial office lease & Legal Representative passport',
      ],
    },
    // 3. Partnership Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Verification of 2+ Individual General Partners & Professional Licenses',
        'Drafting Partnership Charter',
        'Enterprise Registration Filing with Planning & Investment Department',
        'Company Seal & Tax Identification Code',
        'Bank Account & Initial Tax Declaration',
      ],
      requiredDocs: [
        'IDs / Passports & practicing certificates of all General Partners',
        'Signed Partnership Charter defining unlimited vs. limited partner terms',
        'Registered office lease agreement',
        'Investment Registration Certificate (if foreign partners participate)',
      ],
    },
    // 4. Private Enterprise (Sole Proprietorship)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Check & Business Line Registration',
        'Enterprise Registration Application Filing',
        'Enterprise Registration Certificate & Tax Code Issuance',
        'Official Seal & Business Bank Account Opening',
        'Business License Fee Payment & Electronic Invoice Setup',
      ],
      requiredDocs: [
        'Owner’s National Identity Card or Passport',
        'Declared investment capital & business activity codes',
        'Business location lease or ownership proof',
        'Signed registration application form',
      ],
    },
    // 5. Foreign Representative Office
    {
      timeline: '3 – 4 Weeks',
      stepHeadings: [
        'Verification of 1+ Year Foreign Parent Operational History',
        'Consular Legalization & Vietnamese Translation of Parent Records',
        'License Filing with Department of Industry and Trade',
        'Representative Office License & Official Seal Issuance',
        'Tax Code, Expense Bank Account & Chief Representative Work Permit',
      ],
      requiredDocs: [
        'Legalized Parent COI (operating ≥ 1 year) & latest audited financial statements',
        'Appointment letter, Passport & CV of Chief Representative',
        'Commercial office lease & landlord title proof',
        'Application confirming non-commercial liaison scope',
      ],
    },
    // 6. Foreign Company Branch & Business Cooperation Contract
    {
      timeline: '5 – 8 Weeks',
      stepHeadings: [
        'Eligibility Check (5+ Yr Parent for Branch; Contract Terms for BCC)',
        'Application to Ministry of Industry and Trade / Investment Authority',
        'Branch License or Investment Registration Certificate Issuance',
        'Official Seal, Tax Code & Bank Account Opening',
        'Accounting Setup & Sector Regulatory Filings',
      ],
      requiredDocs: [
        'Legalized Parent COI (≥ 5 years for Branch) & latest audited accounts',
        'Signed Business Cooperation Contract (for BCC) or Branch Charter',
        'Appointment letter & KYC of Resident Branch Director',
        'Commercial office lease & sector authorization letters',
      ],
    },
  ],

  // =========================================================================
  // 17. PHILIPPINES (8 structures)
  // =========================================================================
  philippines: [
    // 0. Domestic Stock Corporation
    {
      timeline: '3 – 6 Weeks',
      stepHeadings: [
        'Name Reservation & Export vs. Domestic Equity Structuring',
        'Securities & Exchange Commission Electronic Incorporation Filing',
        'Inward Capital Remittance & Bank Certificate (if Foreign Domestic)',
        'Local Neighborhood District Clearance (Barangay Clearance) & City Mayor’s Business Permit',
        'Bureau of Internal Revenue Registration, Receipts & Social Agencies',
      ],
      requiredDocs: [
        'Passports, Tax IDs & proofs of address of Incorporators & Directors',
        'Filipino Corporate Secretary & Resident Treasurer identification & consents',
        'Articles of Incorporation, Bylaws & commercial office lease',
        'Apostilled parent board resolution & capital remittance proof (if foreign)',
      ],
    },
    // 1. One Person Corporation
    {
      timeline: '2 – 5 Weeks',
      stepHeadings: [
        'Name Reservation with "OPC" Suffix',
        'Nomination of Statutory Nominee & Alternate Nominee',
        'Electronic Filing of Articles of Incorporation (No Bylaws Required)',
        'Local District Clearance & City Mayor’s Business Permit',
        'Bureau of Internal Revenue Tax Registration & Corporate Banking',
      ],
      requiredDocs: [
        'Passport / ID & Tax ID of the Single Stockholder/Director',
        'Signed written consents of Nominee & Alternate Nominee',
        'Resident Treasurer appointment & surety bond (if self-appointed)',
        'Commercial office lease & export/capital qualification records',
      ],
    },
    // 2. General & Limited Partnership
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Name Verification via Securities & Exchange Commission Portal',
        'Drafting & Notarizing Articles of Partnership',
        'Commission Registration (Required if Capital ≥ PHP 3,000)',
        'Local Mayor’s Business Permit & Clearance',
        'Bureau of Internal Revenue Registration & Books of Account',
      ],
      requiredDocs: [
        'Notarized Articles of Partnership signed by all Partners',
        'IDs & Tax Identification Numbers of all General & Limited Partners',
        'Professional licenses (for General Professional Partnerships)',
        'Commercial premises lease agreement',
      ],
    },
    // 3. Sole Proprietorship
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Business Name Registration with Department of Trade and Industry',
        'Local Neighborhood District Clearance',
        'City / Municipal Mayor’s Business Permit',
        'Bureau of Internal Revenue Certificate of Registration & Invoices',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Valid Philippine Government Photo ID & Tax Identification Number',
        'Department of Trade and Industry Business Name Certificate',
        'Commercial lease or property proof for business location',
        'Local community tax certificate & fire/sanitary clearances',
      ],
    },
    // 4. Philippine Branch Office
    {
      timeline: '4 – 7 Weeks',
      stepHeadings: [
        'Name Clearance & Appointment of Philippine Resident Agent',
        'Apostille of Parent Charter, Good Standing & Audited Financials',
        'Securities & Exchange Commission License to Do Business Filing',
        'Inward Remittance ($200k Domestic or Export Exemption) & Security Deposit',
        'Local Mayor’s Permit, Tax Registration & Corporate Banking',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent COI, Bylaws & latest audited financial statements',
        'Apostilled Board Resolution opening Branch & appointing Resident Agent',
        'Inward remittance bank certificate (and statutory securities deposit within 60 days)',
        'Philippine commercial office lease & Resident Agent KYC',
      ],
    },
    // 5. Representative Office
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Verification of Non-Revenue Liaison Scope & Resident Agent',
        'Apostille of Foreign Parent Corporate & Audited Records',
        'Inward Remittance of Initial US$30,000 Operating Fund',
        'Securities & Exchange Commission License Issuance',
        'Local Mayor’s Permit & Tax-Exempt Revenue Registration',
      ],
      requiredDocs: [
        'Apostilled Parent Charter, COI & latest audited financial statements',
        'Board Resolution establishing Rep Office & appointing Resident Agent',
        'Bank certificate showing US$30,000 inward operating remittance',
        'Philippine commercial office lease',
      ],
    },
    // 6. Regional Headquarters / Regional Operating HQ
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Verification of Active Asia-Pacific Affiliates & Parent Track Record',
        'Securities & Exchange Commission Application with Endorsement',
        'Inward Remittance ($50k Annual for RHQ / $200k One-Time for ROHQ)',
        'Commission License & Local Mayor’s Permit Issuance',
        'Bureau of Internal Revenue Registration & Expat Visa Processing',
      ],
      requiredDocs: [
        'Apostilled Parent COI, Charter & certification of APAC affiliates/branches',
        'Board Resolution & Resident Agent appointment dossier',
        'Bank certification of mandatory USD inward capital remittance',
        'Commercial office lease in Metro Manila / Cebu / Ecozone',
      ],
    },
    // 7. Non-Stock / Non-Profit Corporation
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Name Reservation & Formation of 5–15 Member Board of Trustees',
        'Articles of Incorporation & Bylaws Filing with Commission',
        'Bank Certificate of Contribution (PHP 1M+ if Foundation)',
        'Local Permits & Bureau of Internal Revenue Tax Exemption Ruling',
        'Non-Profit Banking & Donee Institution Accreditation (if charitable)',
      ],
      requiredDocs: [
        'IDs & Tax IDs of 5–15 Founding Trustees (majority Philippine residents)',
        'Articles of Incorporation with non-distribution & dissolution clauses',
        'Bank deposit certificate & Modus Operandi (for Foundations)',
        'Registered Philippine headquarters lease',
      ],
    },
  ],

  // =========================================================================
  // 18. MAURITIUS (8 structures)
  // =========================================================================
  mauritius: [
    // 0. Global Business Company
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Engagement of Licensed Management Company & Name Reservation',
        'KYC / Source-of-Wealth Due Diligence & Substance Planning',
        'Company Incorporation & Global Business License Filing',
        'Certificate of Incorporation & Financial Services Commission License',
        'Mauritian Bank Account & Tax Residence Certificate Application',
      ],
      requiredDocs: [
        'Certified Passports, bank references & address proofs of all Owners & Directors',
        'Detailed business plan, 3-year projections & CIGA substance outline',
        'Consents of 2 Mauritian Resident Directors & Licensed Management Company',
        'Parent COI & UBO chart (if corporate shareholder)',
      ],
    },
    // 1. Domestic Private / Public Company
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Company Name Reservation with Corporate Registry',
        'Appointment of Minimum 1 Mauritian Resident Director',
        'Electronic Incorporation Filing & Business Registration Card',
        'Mauritius Revenue Authority Tax & VAT Account Activation',
        'Local Corporate Bank Account & Sector Permits (if needed)',
      ],
      requiredDocs: [
        'Passports / Mauritian IDs & address proofs of Shareholders & Directors',
        'Signed Director & Shareholder Consents + Registered Office proof',
        'Company Constitution (if not adopting statutory model rules)',
        'Parent corporate extract (if owned by a foreign corporation)',
      ],
    },
    // 2. Authorized Company
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Appointment of Licensed Mauritian Registered Agent',
        'Verification of Central Management & Control Outside Mauritius',
        'Incorporation & Authorized Company License Filing',
        'Certificate of Incorporation & Commission Authorization',
        'International Multi-Currency Bank Account Setup',
      ],
      requiredDocs: [
        'Certified Passports, address proofs & CVs of Foreign Directors & UBOs',
        'Written business profile confirming non-Mauritius revenue & management',
        'Registered Agent consent & Mauritian registered office address',
        'Source-of-funds declaration & parent corporate records (if applicable)',
      ],
    },
    // 3. Protected Cell Company / Variable Capital Company
    {
      timeline: '3 – 6 Weeks',
      stepHeadings: [
        'Fund / Cell Structuring & Management Company Engagement',
        'Drafting Umbrella Constitution & Private Placement Memorandum',
        'Incorporation & Financial Services Commission Authorization',
        'Registration of Individual Ring-Fenced Cells / Sub-Funds',
        'Fund Administrator, Custodian & Banking Onboarding',
      ],
      requiredDocs: [
        'Private Placement Memorandum, Fund Constitution & Investment Management Agreement',
        'Fit-and-proper KYC dossiers of 2+ Resident Directors & Fund Managers',
        'Compliance & Anti-Money Laundering Manual',
        'Auditor & Administrator engagement letters',
      ],
    },
    // 4. Limited Partnership / Limited Liability Partnership
    {
      timeline: '5 – 12 Business Days',
      stepHeadings: [
        'Name Reservation & Election of Separate Legal Personality',
        'Drafting Partnership Agreement (General & Limited Partners)',
        'Registration with Corporate Registry (& Commission if Global Business)',
        'Certificate of Registration & Business Registration Number',
        'Partnership Bank Account & Tax Filing Registration',
      ],
      requiredDocs: [
        'Certified Passports / corporate extracts of all General & Limited Partners',
        'Signed Partnership Agreement specifying liability & governance',
        'Consent of Registered Agent / Designated Manager in Mauritius',
        'Registered Mauritian office street address',
      ],
    },
    // 5. Sole Proprietorship
    {
      timeline: '2 – 4 Business Days',
      stepHeadings: [
        'Trade Name Check & Business Activity Selection',
        'Registration with Corporate & Business Registration Department',
        'Business Registration Card & Number Issuance',
        'Mauritius Revenue Authority Taxpayer Registration',
        'Local Business Bank Account Opening',
      ],
      requiredDocs: [
        'Mauritian National ID Card (or valid Occupation Permit for foreign residents)',
        'Proof of Mauritian residential & operating business address',
        'Description of commercial / consulting activities',
        'Local municipal / trade permits (where applicable)',
      ],
    },
    // 6. Foreign Company Branch
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Name Clearance & Appointment of 2 Authorized Mauritian Resident Agents',
        'Certification of Foreign Parent Charter & Incorporation Certificate',
        'Registration Filing under Companies Act (Within 1 Month of Opening)',
        'Certificate of Registration & Business Registration Card',
        'Revenue Authority Tax Registration & Local Bank Account',
      ],
      requiredDocs: [
        'Certified Foreign Parent COI, Constitution & list of parent directors',
        'Memorandum appointing 2 Authorized Agents resident in Mauritius',
        'Passports / IDs of both Authorized Agents',
        'Mauritian physical business address lease',
      ],
    },
    // 7. Mauritius Trust / Foundation
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Selection of Qualified Trustee (Trust) or Council & Secretary (Foundation)',
        'Drafting Trust Deed or Foundation Charter & Articles',
        'Settlor / Founder KYC & Source-of-Wealth Verification',
        'Corporate Registry Filing (Mandatory for Foundations)',
        'Endowment Transfer & Private Banking Account Setup',
      ],
      requiredDocs: [
        'Certified Passports, bank references & source-of-wealth proofs of Settlor/Founder',
        'Signed Trust Deed or Foundation Charter specifying Beneficiaries/Objects',
        'Qualified Mauritian Trustee or Council & Licensed Secretary consents',
        'Schedule of initial assets / endowment to be settled',
      ],
    },
  ],
};

/**
 * Full bespoke Tax & Statutory Compliance Calendars (with exact due dates) for the
 * 10 extended countries. All local-language form/tax/authority names are translated
 * into English, keeping official local names in brackets only on first mention.
 */
export const EXTENDED_COMPLIANCE_ITEMS: Record<string, ComplianceItem[]> = {
  netherlands: [
    {
      obligation: 'Corporate Income Tax Return (Vennootschapsbelasting, VPB)',
      authority: 'Dutch Tax Administration',
      frequency: 'Annual',
      statutoryDeadline: 'Within 5 months of FY end (extendable up to 11 months via tax advisor)',
      applicability: 'All Dutch companies and branches (19% up to €200,000 · 25.8% above)',
      penaltyNote: 'Late filing fines up to €5,514 plus statutory tax interest (~9%–10% p.a.).',
    },
    {
      obligation: 'Value Added Tax Return (Omzetbelasting, BTW) & EU Sales Listing (ICP)',
      authority: 'Dutch Tax Administration',
      frequency: 'Quarterly (or Monthly)',
      statutoryDeadline: 'Last day of the month following each calendar quarter / month',
      applicability: 'All VAT-registered businesses (21% standard · 9% reduced · 0% intra-EU/exports)',
      penaltyNote: '€68 late filing fine plus 3%–10% late payment surcharge on unpaid VAT.',
    },
    {
      obligation: 'Annual Financial Statements Publication',
      authority: 'Netherlands Chamber of Commerce',
      frequency: 'Annual',
      statutoryDeadline: 'Prepared within 5 months (+5 mo extension); filed within 12 months of FY end',
      applicability: 'All Dutch Private Limited and Public Limited Companies (digital XBRL filing)',
      penaltyNote: 'Economic offense penalties and potential personal director liability upon insolvency.',
    },
    {
      obligation: 'Wage Tax & Social Security Return (Loonheffing)',
      authority: 'Dutch Tax Administration',
      frequency: 'Monthly',
      statutoryDeadline: 'Last day of the following month (both filing and payment)',
      applicability: 'All entities employing staff or paying mandatory managing-director salary',
      penaltyNote: 'Late submission fines plus strict director personal liability for unpaid wage taxes.',
    },
    {
      obligation: 'Dividend Withholding Tax Return (Dividendbelasting)',
      authority: 'Dutch Tax Administration',
      frequency: 'Event-Driven',
      statutoryDeadline: 'Within 1 month after dividends are made available for distribution',
      applicability: '15% statutory rate (0% under EU / treaty or Participation Exemption relief)',
      penaltyNote: 'Assessments and surcharges up to 10% for late filing or omitted exemption claims.',
    },
    {
      obligation: 'Ultimate Beneficial Owner Register & Transfer Pricing File',
      authority: 'Netherlands Chamber of Commerce & Tax Administration',
      frequency: 'Ongoing / Annual',
      statutoryDeadline: 'UBO updates within 7 days of change; TP documentation contemporaneous with tax filing',
      applicability: 'All Dutch legal entities (25%+ owners) and cross-border group companies',
      penaltyNote: 'Administrative fines up to €25,750 for UBO breaches and TP profit adjustments.',
    },
    {
      obligation: 'India Parent Overseas Direct Investment Annual Performance Report',
      authority: 'Reserve Bank of India (via AD Bank)',
      frequency: 'Annual (If Indian-Owned)',
      statutoryDeadline: 'December 31 each year based on audited Dutch accounts',
      applicability: 'Indian companies or residents holding equity in a Dutch subsidiary',
      penaltyNote: 'Late Submission Fee under FEMA Overseas Investment Rules.',
    },
  ],
  estonia: [
    {
      obligation: 'Income & Social Tax Declaration (Form TSD)',
      authority: 'Estonian Tax and Customs Board',
      frequency: 'Monthly (When Taxable Events Occur)',
      statutoryDeadline: '10th day of the following month (filing and tax payment)',
      applicability: 'Triggered when paying salaries, dividends (22% distributed profit tax), or fringe benefits',
      penaltyNote: '0.06% daily late payment interest plus administrative non-filing penalties.',
    },
    {
      obligation: 'Value Added Tax Return (Form KMD) & Intra-Community Supply Report (Form VD)',
      authority: 'Estonian Tax and Customs Board',
      frequency: 'Monthly',
      statutoryDeadline: '20th day of the following month (24% standard VAT)',
      applicability: 'Mandatory once annual taxable turnover exceeds €40,000 (or voluntary)',
      penaltyNote: 'Daily statutory interest (0.06%/day) and penalties up to €3,200 for delayed returns.',
    },
    {
      obligation: 'Annual Financial Report',
      authority: 'Estonian Business Register',
      frequency: 'Annual',
      statutoryDeadline: 'Within 6 months after financial year-end (June 30 for Dec 31 FY)',
      applicability: 'Mandatory for ALL Estonian companies—including dormant and zero-activity companies',
      penaltyNote: 'Immediate automated fines and compulsory deletion from the Business Register.',
    },
    {
      obligation: 'Statutory Financial Audit or Review',
      authority: 'Estonian Sworn Auditor / Business Register',
      frequency: 'Annual (Threshold-Based)',
      statutoryDeadline: 'Completed prior to Annual Financial Report submission (June 30)',
      applicability: 'Audit if 2 of 3: Revenue > €5M, Assets > €2.5M, Staff > 50 (Review: > €2M / €1M / 24)',
      penaltyNote: 'Annual report rejected by Business Register without required auditor opinion.',
    },
    {
      obligation: 'Employment Register (Töötamise register) & Beneficial Ownership Updates',
      authority: 'Estonian Tax Board & Business Register',
      frequency: 'Event-Driven',
      statutoryDeadline: 'Employees registered BEFORE first workday; UBO updates within 30 days',
      applicability: 'All Estonian employers and entities with 25%+ ultimate beneficial owners',
      penaltyNote: 'Fines up to €3,200 for unregistered workers or inaccurate beneficial owner records.',
    },
    {
      obligation: 'India Parent Overseas Direct Investment Annual Performance Report',
      authority: 'Reserve Bank of India (via AD Bank)',
      frequency: 'Annual (If Indian-Owned)',
      statutoryDeadline: 'December 31 each year',
      applicability: 'Indian residents or companies holding shares in an Estonian company',
      penaltyNote: 'Late Submission Fee under Indian FEMA rules.',
    },
  ],
  russia: [
    {
      obligation: 'Corporate Profit Tax Return (Nalog na Pribyl)',
      authority: 'Federal Tax Service of Russia',
      frequency: 'Quarterly & Annual',
      statutoryDeadline: 'Quarterly advances by 25th (payment 28th); Annual return by March 25 (payment March 28)',
      applicability: 'All Russian companies under General Tax System (25% standard · 5% Accredited IT)',
      penaltyNote: '5%–30% unpaid tax penalty plus daily Central Bank key-rate linked interest.',
    },
    {
      obligation: 'Value Added Tax Return (Nalog na Dobavlennuyu Stoimost, NDS)',
      authority: 'Federal Tax Service of Russia',
      frequency: 'Quarterly (Electronic Only)',
      statutoryDeadline: 'Filing by 25th of month after quarter; payment in 3 equal monthly installments (28th)',
      applicability: 'All General Tax System entities (20% standard · 10% essential · 0% exports)',
      penaltyNote: 'Bank account blocking within 20 working days of missed return plus 5%–30% fines.',
    },
    {
      obligation: 'Annual Statutory Financial Statements',
      authority: 'Federal Tax Service (State Financial Statements Resource)',
      frequency: 'Annual',
      statutoryDeadline: 'March 31 of the following year (audit report within 10 days of signing, max Dec 31)',
      applicability: 'All Russian legal entities (mandatory audit if Revenue > RUB 800M or Assets > RUB 400M)',
      penaltyNote: 'Administrative fines on company and General Director plus audit non-submission penalties.',
    },
    {
      obligation: 'Payroll Income Tax (Form 6-NDFL) & Insurance Contributions (Form RSV)',
      authority: 'Federal Tax Service & Social Fund of Russia',
      frequency: 'Monthly Notifications / Quarterly Returns',
      statutoryDeadline: 'Unified Tax Notifications twice monthly; Quarterly Forms 6-NDFL & RSV by 25th',
      applicability: 'All employers paying salaries or remuneration in Russia',
      penaltyNote: '20% penalty on unwithheld payroll tax plus bank account freeze for overdue returns.',
    },
    {
      obligation: 'Corporate Property Tax & Statistical Reporting (Rosstat)',
      authority: 'Federal Tax Service & Federal State Statistics Service',
      frequency: 'Annual / Periodic',
      statutoryDeadline: 'Property tax return by February 25 (payment Feb 28); Rosstat schedules monthly/annually',
      applicability: 'Entities holding Russian real estate (property tax) and all registered entities (statistics)',
      penaltyNote: 'Fines up to RUB 70,000 (RUB 150,000 repeat) for missed statistical reports.',
    },
    {
      obligation: 'Currency Control & Cross-Border Contract Registration',
      authority: 'Authorized Russian Commercial Bank & Tax Service',
      frequency: 'Ongoing / Transaction-Based',
      statutoryDeadline: 'Contract registration required for import contracts ≥ RUB 3M or export ≥ RUB 10M',
      applicability: 'All Russian entities executing cross-border trade or loan contracts',
      penaltyNote: 'Heavy currency control fines ranging from 20% to 40% of non-compliant transaction value.',
    },
  ],
  'hong-kong': [
    {
      obligation: 'Profits Tax Return (Forms BIR51 / BIR52)',
      authority: 'Inland Revenue Department',
      frequency: 'Annual',
      statutoryDeadline: '1 month from issue (first return at ~18 mos; Block Extensions to Apr/Aug/Nov via CPA)',
      applicability: 'All Hong Kong companies & branches (8.25% first HK$2M · 16.5% above · 0% offshore)',
      penaltyNote: 'HK$1,200–HK$10,000 fixed fines, estimated assessments, and up to 3x tax-understated penalties.',
    },
    {
      obligation: 'Annual Return (Form NAR1) & Business Registration Renewal',
      authority: 'Companies Registry & Inland Revenue Department',
      frequency: 'Annual',
      statutoryDeadline: 'Form NAR1 within 42 days of incorporation anniversary; BRC annually on expiry date',
      applicability: 'Mandatory for EVERY Hong Kong Private & Public Limited Company',
      penaltyNote: 'Escalating Companies Registry late fees from HK$870 up to HK$3,480 plus court prosecution.',
    },
    {
      obligation: 'Mandatory Annual Statutory CPA Financial Audit',
      authority: 'Hong Kong Practicing CPA & Inland Revenue Department',
      frequency: 'Annual',
      statutoryDeadline: 'Completed annually before Profits Tax Return & Annual General Meeting',
      applicability: 'Mandatory for ALL active Hong Kong incorporated companies regardless of revenue size',
      penaltyNote: 'Profits Tax Return cannot be properly supported and offshore tax exemption claims fail.',
    },
    {
      obligation: 'Employer’s Return of Remuneration and Pensions (Forms BIR56A / IR56B)',
      authority: 'Inland Revenue Department',
      frequency: 'Annual',
      statutoryDeadline: 'Within 1 month from issue date (typically issued April 1 — due early May)',
      applicability: 'All Hong Kong companies (even if Nil employees — Nil return still required)',
      penaltyNote: 'Fine up to HK$10,000 plus court summons for directors.',
    },
    {
      obligation: 'Mandatory Provident Fund (MPF) Contributions',
      authority: 'Mandatory Provident Fund Schemes Authority',
      frequency: 'Monthly',
      statutoryDeadline: '10th day of the following month (5% employer + 5% employee, capped at HK$1,500/mo)',
      applicability: 'All employers with Hong Kong staff aged 18–64 employed ≥ 60 days',
      penaltyNote: '5% statutory surcharge on late contributions plus criminal prosecution risk.',
    },
    {
      obligation: 'Significant Controllers Register (SCR) & FSIE Economic Substance',
      authority: 'Companies Registry & Inland Revenue Department',
      frequency: 'Ongoing / Annual',
      statutoryDeadline: 'Maintained continuously at registered office; updated within 7 days of 25%+ ownership change',
      applicability: 'All Hong Kong companies; FSIE substance applies to entities earning foreign passive income',
      penaltyNote: 'Fine up to HK$25,000 + HK$700/day for SCR breach; loss of offshore passive income exemption.',
    },
  ],
  china: [
    {
      obligation: 'Corporate Income Tax (Qiye Suodeshui) Quarterly & Annual Reconciliation',
      authority: 'State Taxation Administration',
      frequency: 'Quarterly Provisional & Annual',
      statutoryDeadline: 'Quarterly by 15th of Apr, Jul, Oct, Jan; Annual reconciliation by May 31',
      applicability: 'All Chinese companies (25% standard · 15% High-Tech · 5% Small Low-Profit ≤ RMB 3M)',
      penaltyNote: '0.05% daily late payment surcharge (18.25% p.a.) plus 50%–500% evasion penalties.',
    },
    {
      obligation: 'Value Added Tax (Zengzhishui) & Local Surcharges',
      authority: 'State Taxation Administration',
      frequency: 'Monthly (General) / Quarterly (Small-Scale)',
      statutoryDeadline: '15th day of the following month (or quarter end)',
      applicability: 'All commercial entities (13% goods · 6% services · 1%–3% small-scale)',
      penaltyNote: 'Tax credit rating downgrade, official tax invoice lock, and 0.05% daily surcharge.',
    },
    {
      obligation: 'Annual Statutory CPA Audit',
      authority: 'Chinese Licensed CPA Firm & Tax / Commerce Authorities',
      frequency: 'Annual',
      statutoryDeadline: 'Typically completed by April 30 prior to May 31 Annual CIT Reconciliation',
      applicability: 'Mandatory for all Foreign-Invested Enterprises (Wholly Foreign-Owned Enterprises and Joint Ventures)',
      penaltyNote: 'Required prerequisite for foreign exchange profit repatriation and annual inspection.',
    },
    {
      obligation: 'Joint Annual Report & Foreign Investment Information Report',
      authority: 'State Administration for Market Regulation & Ministry of Commerce',
      frequency: 'Annual',
      statutoryDeadline: 'January 1 to June 30 each year (via National Enterprise Credit Publicity System)',
      applicability: 'All domestic and foreign-invested enterprises registered in China',
      penaltyNote: 'Placement on Abnormal Operations List, banking restrictions, and fines up to RMB 500,000.',
    },
    {
      obligation: 'Individual Income Tax (Geren Suodeshui), Social Insurance & Housing Fund',
      authority: 'State Taxation Administration & Local Human Resources Bureau',
      frequency: 'Monthly',
      statutoryDeadline: '15th day of the following month for IIT withholding and social/housing contributions',
      applicability: 'All companies employing local or expatriate personnel in China',
      penaltyNote: 'Late interest surcharges, labor bureau enforcement, and visa renewal blocks.',
    },
    {
      obligation: 'Cross-Border Withholding Tax & Foreign Exchange Profit Repatriation',
      authority: 'Tax Bureau & State Administration of Foreign Exchange',
      frequency: 'Event-Driven',
      statutoryDeadline: 'Tax filing & remittance recordation required prior to outbound dividend/service transfer',
      applicability: '10% standard WHT on dividends/royalties/interest (or lower under DTAA)',
      penaltyNote: 'Commercial banks cannot execute outbound foreign currency wire without tax clearance.',
    },
  ],
  thailand: [
    {
      obligation: 'Annual Corporate Income Tax Return (Form PND 50) & Half-Year Return (Form PND 51)',
      authority: 'Revenue Department of Thailand',
      frequency: 'Semi-Annual & Annual',
      statutoryDeadline: 'Form PND 50 within 150 days of FY end; Form PND 51 within 2 months after first 6 months',
      applicability: 'All Thai companies & branches (20% standard · 0% under BOI promotion)',
      penaltyNote: '1.5% monthly surcharge plus 20% surcharge if mid-year profit estimate is understated by >25%.',
    },
    {
      obligation: 'Monthly Value Added Tax Return (Form PP 30)',
      authority: 'Revenue Department of Thailand',
      frequency: 'Monthly',
      statutoryDeadline: '15th of following month (extended to 23rd for e-Filing)',
      applicability: 'Mandatory once annual revenue exceeds THB 1.8 million (7% standard VAT)',
      penaltyNote: 'Up to 100%–200% penalty on unpaid VAT plus 1.5% monthly surcharge.',
    },
    {
      obligation: 'Monthly Withholding Tax Returns (Forms PND 1, 3, 53 & 54)',
      authority: 'Revenue Department of Thailand',
      frequency: 'Monthly',
      statutoryDeadline: '7th of following month (extended to 15th for e-Filing)',
      applicability: 'All companies paying salaries (PND 1), local vendors (PND 3/53), or foreign services (PND 54)',
      penaltyNote: 'Fixed late filing fine plus 1.5% monthly surcharge on unremitted withholding tax.',
    },
    {
      obligation: 'Annual General Meeting, Statutory CPA Audit & Financial Filing',
      authority: 'Department of Business Development',
      frequency: 'Annual',
      statutoryDeadline: 'AGM within 4 months of FY end; Audited financials filed within 1 month of AGM',
      applicability: 'Mandatory annual CPA audit for EVERY Thai Private & Public Limited Company',
      penaltyNote: 'Joint fines on both the company and directors up to THB 50,000+ for late lodgment.',
    },
    {
      obligation: 'Social Security Fund Contributions',
      authority: 'Social Security Office of Thailand',
      frequency: 'Monthly',
      statutoryDeadline: '15th day of the following month (5% employer + 5% employee, capped at THB 750/mo)',
      applicability: 'All companies with 1 or more employees (required to maintain foreign work permits)',
      penaltyNote: '2% monthly surcharge and disqualification from work permit / visa renewals.',
    },
    {
      obligation: 'Board of Investment Operational & Compliance Reporting',
      authority: 'Board of Investment',
      frequency: 'Semi-Annual / Annual (If BOI-Promoted)',
      statutoryDeadline: 'Operation status reports due February & July; annual tax-exemption verification',
      applicability: 'All BOI-promoted companies enjoying 100% foreign ownership or corporate tax holidays',
      penaltyNote: 'Revocation of BOI tax holidays, import duty exemptions, and fast-track visa privileges.',
    },
  ],
  indonesia: [
    {
      obligation: 'Annual Corporate Income Tax Return (SPT Tahunan Badan)',
      authority: 'Directorate General of Taxes',
      frequency: 'Annual',
      statutoryDeadline: 'April 30 (4 months after financial year-end; extendable by 2 months with notice)',
      applicability: 'All Indonesian companies & branches (22% standard · 11% SME on first IDR 4.8B)',
      penaltyNote: 'IDR 1,000,000 late filing fine plus monthly statutory tax interest.',
    },
    {
      obligation: 'Monthly Corporate Tax Installments (Article 25) & Withholding Taxes (PPh 21/23/26)',
      authority: 'Directorate General of Taxes',
      frequency: 'Monthly',
      statutoryDeadline: 'Payment by 10th/15th of following month; electronic tax return filing by 20th',
      applicability: 'All active entities paying salaries (PPh 21), local vendors (PPh 23), or foreign payments (PPh 26)',
      penaltyNote: 'Monthly interest penalties plus IDR 100,000–500,000 administrative fines per missed return.',
    },
    {
      obligation: 'Monthly Value Added Tax Return (Pajak Pertambahan Nilai, PPN)',
      authority: 'Directorate General of Taxes',
      frequency: 'Monthly',
      statutoryDeadline: 'End of the month following the tax period (11% effective general · 12% luxury goods)',
      applicability: 'Mandatory Taxable Entrepreneurs with annual revenue > IDR 4.8 billion',
      penaltyNote: 'IDR 500,000 late filing fine plus 2% penalty on tax base for improper e-Tax Invoices.',
    },
    {
      obligation: 'Quarterly Investment Activity Report (LKPM)',
      authority: 'Ministry of Investment (Risk-Based Online Licensing Portal)',
      frequency: 'Quarterly',
      statutoryDeadline: '10th day of April, July, October, and January (even during pre-revenue phase)',
      applicability: 'Mandatory for ALL Foreign-Owned LLCs and medium/large domestic firms',
      penaltyNote: 'Administrative warnings escalating to suspension or revocation of Business Identification Number.',
    },
    {
      obligation: 'Mandatory Social Security Contributions (BPJS Health & Employment)',
      authority: 'Indonesian Social Security Agency (BPJS)',
      frequency: 'Monthly',
      statutoryDeadline: 'Health contribution by 10th; Employment contribution by 15th of each month',
      applicability: 'All Indonesian employers (including expatriates working > 6 months)',
      penaltyNote: '2% monthly surcharge and restriction on public licensing services.',
    },
    {
      obligation: 'Annual Statutory Audit & Transfer Pricing Documentation',
      authority: 'Ministry of Trade & Directorate General of Taxes',
      frequency: 'Annual',
      statutoryDeadline: 'Audited financials within 6 months of FY end; Master/Local TP file within 4 months of FY end',
      applicability: 'Audit mandatory if Assets/Turnover ≥ IDR 50B; TP files mandatory above statutory related-party thresholds',
      penaltyNote: 'Tax audit adjustments and administrative sanctions for non-compliant TP files.',
    },
  ],
  vietnam: [
    {
      obligation: 'Annual Corporate Income Tax Finalization (Thue TNDN) & Quarterly Provisional Tax',
      authority: 'General Department of Taxation',
      frequency: 'Quarterly & Annual',
      statutoryDeadline: 'Quarterly payments by 30th of next month; Annual finalization within 90 days of FY end (Mar 31)',
      applicability: 'All Vietnamese enterprises (20% standard · 15%/17% SME tiers · 10% tech incentives)',
      penaltyNote: '0.03% daily late payment interest plus mandatory 80% cumulative 4-quarter provisional threshold.',
    },
    {
      obligation: 'Value Added Tax Return (Thue Gia tri Gia tang, GTGT)',
      authority: 'General Department of Taxation',
      frequency: 'Monthly or Quarterly',
      statutoryDeadline: 'Monthly by 20th of next month; Quarterly (first year or revenue ≤ VND 50B) by end of first month after quarter',
      applicability: 'All active enterprises (10% standard · 8% reduced rate through Dec 2026)',
      penaltyNote: 'Administrative fines up to VND 25 million plus 0.03% daily late payment interest.',
    },
    {
      obligation: 'Annual Business License Fee (Le phi Mon bai)',
      authority: 'General Department of Taxation',
      frequency: 'Annual',
      statutoryDeadline: 'January 30 each year (VND 2M if charter capital ≤ VND 10B; VND 3M if > VND 10B; Year 1 exempt)',
      applicability: 'All operating companies and branches in Vietnam',
      penaltyNote: 'Late payment interest and tax compliance warning flags.',
    },
    {
      obligation: 'Annual Statutory CPA Audit & Financial Statements',
      authority: 'Tax Authority, Statistics Office & Planning Department',
      frequency: 'Annual',
      statutoryDeadline: 'Within 90 days after financial year-end (March 31 for calendar FY)',
      applicability: 'Mandatory independent CPA audit for ALL Foreign-Invested Enterprises in Vietnam',
      penaltyNote: 'Fines up to VND 50 million and inability to remit profits abroad.',
    },
    {
      obligation: 'Personal Income Tax, Compulsory Social Insurance & Foreign Contractor Tax',
      authority: 'Tax Department & Vietnam Social Security',
      frequency: 'Monthly / Quarterly / Per Payment',
      statutoryDeadline: 'PIT by 20th (monthly) or quarter-end; Social Insurance monthly; Foreign Contractor Tax within 10 days',
      applicability: 'All employers and companies paying overseas vendors/software licenses',
      penaltyNote: 'Late interest penalties and disallowance of foreign vendor expenses for CIT.',
    },
    {
      obligation: 'Investment Project Implementation Reports',
      authority: 'Department of Planning and Investment',
      frequency: 'Quarterly & Annual',
      statutoryDeadline: 'Quarterly before 10th of first month after quarter; Annual before March 31',
      applicability: 'All foreign-invested entities holding an Investment Registration Certificate',
      penaltyNote: 'Administrative fines up to VND 50 million and delays in future IRC amendments.',
    },
  ],
  philippines: [
    {
      obligation: 'Annual & Quarterly Corporate Income Tax Returns (BIR Forms 1702 & 1702Q)',
      authority: 'Bureau of Internal Revenue',
      frequency: 'Quarterly & Annual',
      statutoryDeadline: 'Quarterly within 60 days after quarter; Annual by 15th day of 4th month (April 15)',
      applicability: 'All Philippine corporations & branches (25% standard · 20% MSME / EDR · 5% Special Tax)',
      penaltyNote: '25% surcharge (50% for willful neglect), 12% annual interest, and compromise penalties.',
    },
    {
      obligation: 'Quarterly Value Added Tax Return (BIR Form 2550Q)',
      authority: 'Bureau of Internal Revenue',
      frequency: 'Quarterly',
      statutoryDeadline: 'Within 25 days after the close of each taxable quarter (12% standard · 0% qualifying exports)',
      applicability: 'Mandatory if gross annual sales exceed PHP 3,000,000 (otherwise 3% Percentage Tax)',
      penaltyNote: '25% surcharge plus 12% annual interest on unpaid output VAT.',
    },
    {
      obligation: 'Monthly & Quarterly Withholding Taxes (Compensation & Expanded)',
      authority: 'Bureau of Internal Revenue',
      frequency: 'Monthly & Quarterly',
      statutoryDeadline: 'Monthly remittance by 10th (eFPS staggered 11th–15th); Quarterly returns by end of next month',
      applicability: 'All employers and businesses paying rent, professional fees, or local suppliers',
      penaltyNote: 'Disallowance of underlying deductible expenses plus 25% surcharge and interest.',
    },
    {
      obligation: 'SEC General Information Sheet (GIS) & Audited Financial Statements (AFS)',
      authority: 'Securities and Exchange Commission',
      frequency: 'Annual',
      statutoryDeadline: 'GIS within 30 days of Annual Meeting; Audited FS within 120 days of FY end (staggered schedule)',
      applicability: 'All corporations (CPA audit required if Assets/Liabilities > PHP 3M per SEC MC 4/2026)',
      penaltyNote: 'Tiered SEC monetary fines and placement under delinquent or revoked corporate status.',
    },
    {
      obligation: 'Local City Mayor’s Business Permit Renewal & Local Business Tax',
      authority: 'City / Municipal Treasurer’s Office',
      frequency: 'Annual',
      statutoryDeadline: 'January 20 each year (based on prior calendar year gross receipts)',
      applicability: 'Every business with a physical operating office in the Philippines',
      penaltyNote: '25% immediate surcharge plus 2% monthly interest and closure-order risk.',
    },
    {
      obligation: 'Mandatory Employee Statutory Contributions (Social Security, Health & Housing)',
      authority: 'Social Security System (SSS), Philippine Health Insurance Corporation (PhilHealth) & Home Development Mutual Fund (Pag-IBIG)',
      frequency: 'Monthly',
      statutoryDeadline: 'Monthly remittance on staggered employer dates (10th–last day of following month)',
      applicability: 'All Philippine employers with local staff',
      penaltyNote: '2%–3% monthly penalties and criminal liability for officers failing to remit employee deductions.',
    },
  ],
  mauritius: [
    {
      obligation: 'Annual Corporate Income Tax Return & Quarterly Advance Payment System (APS)',
      authority: 'Mauritius Revenue Authority',
      frequency: 'Quarterly (APS) & Annual',
      statutoryDeadline: 'Annual return within 6 months of FY end; Quarterly APS within 3 months of each quarter end',
      applicability: 'All Mauritius companies (15% standard + 2% CSR/CCR > MUR 50M · 3% effective GBC)',
      penaltyNote: 'MUR 2,000/month late filing penalty (up to MUR 20,000) plus 5%–10% late payment penalty.',
    },
    {
      obligation: 'Value Added Tax Return (15% Standard · 0% Export Services)',
      authority: 'Mauritius Revenue Authority',
      frequency: 'Monthly or Quarterly',
      statutoryDeadline: 'Within 20 days after the end of the taxable month or quarter',
      applicability: 'Mandatory if annual taxable turnover exceeds MUR 6,000,000',
      penaltyNote: 'MUR 2,000/month late filing fine plus 5% penalty and 1% monthly interest.',
    },
    {
      obligation: 'Annual Audited Financial Statements & Commission Regulatory Filing',
      authority: 'Financial Services Commission & Corporate Registry',
      frequency: 'Annual',
      statutoryDeadline: 'Within 6 months of financial year-end (IFRS audit mandatory for all Global Business Companies)',
      applicability: 'All Global Business Companies and domestic companies exceeding statutory revenue caps',
      penaltyNote: 'Administrative penalties from the Financial Services Commission and risk of license suspension.',
    },
    {
      obligation: 'Corporate Registry Annual Return & Annual Commission License Fee',
      authority: 'Corporate & Business Registration Dept & Financial Services Commission',
      frequency: 'Annual',
      statutoryDeadline: 'Annual Return within 28 days of Annual Meeting; FSC Annual License Fee due July 1',
      applicability: 'Every active Mauritian company and Global Business / Authorized entity',
      penaltyNote: 'Late renewal surcharges, loss of good standing, and potential strike-off.',
    },
    {
      obligation: 'Monthly Payroll Withholding (PAYE) & National Social Contributions (Contribution Sociale Généralisée, CSG / National Savings Fund)',
      authority: 'Mauritius Revenue Authority',
      frequency: 'Monthly',
      statutoryDeadline: 'End of the following month (electronic return and remittance)',
      applicability: 'All employers paying Mauritian-resident employees or executive directors',
      penaltyNote: '5% late payment penalty plus 0.5%–1% monthly interest.',
    },
    {
      obligation: 'Core Income Generating Activities (CIGA) Substance & Tax Residence Renewal',
      authority: 'Financial Services Commission & Mauritius Revenue Authority',
      frequency: 'Annual',
      statutoryDeadline: 'Verified annually upon Tax Residence Certificate renewal and tax return filing',
      applicability: 'Global Business Companies claiming 80% partial exemption (3% rate) & double tax treaty access',
      penaltyNote: 'Disqualification from 80% partial exemption (full 15% tax applied) and denial of TRC.',
    },
  ],
};
