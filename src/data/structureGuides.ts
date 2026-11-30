export interface StructureGuide {
  timeline: string;
  stepHeadings: string[];
  requiredDocs: string[];
}

/**
 * Per-country, per-structure incorporation overview guides (indexed in exact order
 * of each country's `entityTypes` array).
 *
 * Non-India countries strictly use English terms for all forms, certificates,
 * taxes, authorities, and statutes (official local names appear in brackets
 * only on first mention in the parent country specification).
 */
export const STRUCTURE_GUIDES: Record<string, StructureGuide[]> = {
  // ===========================================================================
  // 1. INDIA (12 Structures — Indian statutory terminology preserved)
  // ===========================================================================
  india: [
    // 0: Private Limited Company
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'Digital Signature (DSC) & Name Reservation (SPICe+ Part A)',
        'Drafting e-MoA, e-AoA & Director Consent (DIR-2)',
        'Integrated Incorporation Filing (SPICe+ Part B & AGILE-PRO-S)',
        'Certificate of Incorporation, PAN, TAN & DIN Allotment',
        'Current Bank Account Opening & Commencement Filing (INC-20A)',
      ],
      requiredDocs: [
        'PAN, Aadhaar & Passport/ID of all Directors and Shareholders',
        'Recent address proof (bank statement / utility bill < 2 months)',
        'Registered office lease/ownership deed, utility bill & Owner NOC',
        'Proposed business objects and authorized share capital split',
      ],
    },
    // 1: Wholly Owned Subsidiary (Foreign Company)
    {
      timeline: '12 – 18 Business Days',
      stepHeadings: [
        'Apostille / Notarization of Foreign Parent Corporate Documents',
        'Class 3 DSC Issuance & SPICe+ Part A Name Reservation',
        'SPICe+ Part B Filing with Resident Indian Director Appointment',
        'AD Bank Account Opening, Share Subscription Remittance & FIRC',
        'INC-20A Commencement Filing & RBI Form FC-GPR Reporting',
      ],
      requiredDocs: [
        'Apostilled Parent Certificate of Incorporation, Charter & Board Resolution',
        'Apostilled Passport & Address Proof of Foreign Directors',
        'PAN, Aadhaar & KYC of Resident Indian Director',
        'Indian Registered Office lease, utility bill & Owner NOC',
      ],
    },
    // 2: One Person Company
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'DSC Issuance & SPICe+ Part A Name Reservation',
        'Nominee Consent Filing (Form INC-3) & Charter Drafting',
        'Integrated SPICe+ Part B Incorporation Submission',
        'Certificate of Incorporation, PAN, TAN & DIN Issuance',
        'Bank Account Opening & INC-20A Commencement Declaration',
      ],
      requiredDocs: [
        'PAN, Aadhaar & Proof of Indian Citizenship of Sole Founder',
        'PAN, Aadhaar & Signed Consent (INC-3) of Mandatory Nominee',
        'Recent utility bill / bank statement (< 2 months) for Founder & Nominee',
        'Registered office proof, utility bill & Landlord NOC',
      ],
    },
    // 3: Public Limited Company
    {
      timeline: '12 – 18 Business Days',
      stepHeadings: [
        'DSC & DIN Preparation for Minimum 3 Directors & 7 Subscribers',
        'Name Reservation under SPICe+ Part A',
        'MoA, AoA & Integrated SPICe+ Part B Incorporation Filing',
        'Certificate of Incorporation, PAN & TAN Allotment',
        'Capital Infusion, Demat Share Setup & INC-20A Commencement',
      ],
      requiredDocs: [
        'Identity, PAN & Address Proof of all 7+ Subscribers and 3+ Directors',
        'Director Consent Forms (DIR-2) & Declaration of Non-Disqualification',
        'Registered office lease/title deed, utility bill & Owner NOC',
        'Shareholding structure and capital subscription schedule',
      ],
    },
    // 4: Limited Liability Partnership
    {
      timeline: '10 – 15 Business Days',
      stepHeadings: [
        'DSC Issuance & LLP Name Reservation (RUN-LLP)',
        'Incorporation Application Filing (Form FiLLiP)',
        'Certificate of Incorporation, DPIN & PAN/TAN Allotment',
        'LLP Agreement Drafting & Filing (Form 3 within 30 Days)',
        'LLP Current Bank Account Opening & GST Setup (if applicable)',
      ],
      requiredDocs: [
        'PAN, Aadhaar / Passport & Address Proof of all Partners',
        'Consent of Designated Partners (1 Resident in India)',
        'Registered office utility bill, rent agreement & Owner NOC',
        'Agreed profit-sharing ratio and partner contribution details',
      ],
    },
    // 5: Section 8 Company (Non-Profit)
    {
      timeline: '15 – 25 Business Days',
      stepHeadings: [
        'DSC Procurement & Charitable Name Reservation',
        'Central Government Section 8 License Application (Form INC-12)',
        'SPICe+ Incorporation Filing with Non-Profit MoA & AoA',
        'Certificate of Incorporation, PAN, TAN & Darpan Registration',
        'Income Tax 12AB & 80G Exemption Applications',
      ],
      requiredDocs: [
        'PAN, Aadhaar & Address Proof of all Promoters and Directors',
        'Detailed 3-year projected Income & Expenditure Statement',
        'Statement of Charitable Objects & Declaration (INC-14 / INC-15)',
        'Registered office proof, utility bill & Owner NOC',
      ],
    },
    // 6: Branch Office (Foreign Company)
    {
      timeline: '30 – 45 Business Days (RBI Approval)',
      stepHeadings: [
        'Eligibility Audit (5-Year Profit Track Record & USD 100k Net Worth)',
        'RBI Form FNC Filing via Authorized Dealer (AD) Category-I Bank',
        'RBI Approval Letter & Unique Identification Number (UIN) Issuance',
        'MCA Form FC-1 Registration with RoC Delhi within 30 Days',
        'PAN, TAN, GST Registration & Local Bank Account Activation',
      ],
      requiredDocs: [
        'Apostilled Parent Charter, Certificate of Incorporation & Board Resolution',
        'Last 5 years Audited Financial Statements of Parent Company',
        'Bankers’ Report from Overseas Parent’s Bank & Authorized Rep KYC',
        'Indian Office lease agreement and proposed scope of Indian activities',
      ],
    },
    // 7: Liaison Office (Representative Office)
    {
      timeline: '30 – 45 Business Days (RBI Approval)',
      stepHeadings: [
        'Eligibility Verification (3-Year Profit Track Record & USD 50k Net Worth)',
        'RBI Form FNC Submission through AD Category-I Bank',
        'RBI Approval & Unique Identification Number (UIN) Grant',
        'RoC Registration via MCA Form FC-1 within 30 Days',
        'PAN Allotment, Liaison Bank Account & Annual AAC Setup',
      ],
      requiredDocs: [
        'Apostilled Parent Incorporation Charter & Board Resolution',
        'Last 3 years Audited Financial Statements of Foreign Parent',
        'Overseas Banker’s Confidential Report & Local Rep Passport/PAN',
        'Declaration confirming non-commercial liaison-only scope',
      ],
    },
    // 8: Project Office (Foreign Company)
    {
      timeline: '20 – 35 Business Days',
      stepHeadings: [
        'Verification of Contract Award & RBI General Permission Criteria',
        'Project Office Intimation to RBI via AD Category-I Bank',
        'MCA Form FC-1 Registration with RoC Delhi within 30 Days',
        'Temporary Project Bank Account Opening & PAN/TAN/GST Setup',
        'Local Police Verification & Project Compliance Tracking',
      ],
      requiredDocs: [
        'Executed Copy of Indian Turnkey / EPC Project Contract',
        'Proof of Project Funding (Bilateral Agency / Inward Remittance / Indian FI)',
        'Apostilled Parent Charter, Board Resolution & Authorized Rep KYC',
        'Project site / office address proof in India',
      ],
    },
    // 9: GIFT City IFSC Entity / Unit
    {
      timeline: '25 – 45 Business Days',
      stepHeadings: [
        'GIFT SEZ Office Allotment Letter & Provisional Space Lease',
        'Entity Incorporation with MCA (or Foreign Branch Registration)',
        'Single-Window IFSCA Authorization & SEZ Letter of Approval (LoA)',
        'IFSC Banking Unit (IBU) Foreign Currency Account Opening',
        'PAN, Customs Bond Execution & Tax Holiday (Sec 80LA) Setup',
      ],
      requiredDocs: [
        'Detailed Business Plan & 5-Year Financial Projections for IFSCA',
        'KYC, Net Worth & Fit-and-Proper Declarations of Promoters/Directors',
        'GIFT City SEZ Provisional Office Allotment & Lease Deed',
        'Parent Corporate Charter & Audited Accounts (if foreign group)',
      ],
    },
    // 10: Partnership Firm (General)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Partnership Name Finalization & Partner Terms Alignment',
        'Drafting & Stamping of Partnership Deed',
        'Application to State Registrar of Firms (Optional but Recommended)',
        'Firm PAN & TAN Application with Income Tax Department',
        'Current Bank Account Opening & GST / Udyam Registration',
      ],
      requiredDocs: [
        'PAN, Aadhaar & Address Proof of all Partners',
        'Executed & Stamp-Duty Paid Partnership Deed',
        'Business address rent agreement, utility bill & Owner NOC',
        'Capital contribution and profit-sharing schedule',
      ],
    },
    // 11: Sole Proprietorship
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Trade Name Selection & Business Activity Classification',
        'Udyam MSME / State Shops & Establishments Registration',
        'GST Registration (if above threshold or inter-state supply)',
        'Proprietorship Current Bank Account Opening',
      ],
      requiredDocs: [
        'Proprietor PAN Card and Aadhaar Card',
        'Passport-size Photograph & Bank Statement',
        'Business premises utility bill, lease agreement & Owner NOC',
      ],
    },
  ],

  // ===========================================================================
  // 2. UNITED STATES (8 Structures)
  // ===========================================================================
  'united-states': [
    // 0: C-Corporation
    {
      timeline: '3 – 7 Business Days (+ 1–2 Wks for Foreign EIN)',
      stepHeadings: [
        'State Selection & Corporate Name Availability Check',
        'Registered Agent Appointment & Certificate of Incorporation Filing',
        'Bylaws Adoption, Board Consent & Founder Stock Issuance',
        'Federal Employer Identification Number Application',
        'U.S. Corporate Bank Account & State Tax Registration',
      ],
      requiredDocs: [
        'Valid Passport & Residential Address Proof of Directors and 25%+ Owners',
        'Proposed Corporate Name, Authorized Share Structure & Business Scope',
        'Registered Agent Street Address in the Formation State',
        'Parent Charter & Board Resolution (if owned by an overseas company)',
      ],
    },
    // 1: Limited Liability Company
    {
      timeline: '2 – 5 Business Days (+ 1–2 Wks for Foreign EIN)',
      stepHeadings: [
        'State Selection & Trade Name Clearance',
        'Registered Agent Appointment & Articles of Organization Filing',
        'Operating Agreement Execution & Membership Allocation',
        'Federal Employer Identification Number Registration',
        'Business Banking & Sales Tax / Foreign Qualification Setup',
      ],
      requiredDocs: [
        'Valid Passport & Proof of Address of all Members and Managers',
        'Membership Ownership Percentages & Management Structure',
        'Registered Agent Address in the Formation State',
        'Foreign Parent Incorporation Extract (if corporate member)',
      ],
    },
    // 2: S-Corporation
    {
      timeline: '5 – 10 Business Days (+ Tax Election Filing)',
      stepHeadings: [
        'Eligibility Verification (U.S. Citizen / Resident Shareholders Only)',
        'State Corporation Formation & Bylaws Adoption',
        'Federal Employer Identification Number Issuance',
        'Small Business Corporation Election Filing (within 75 Days)',
        'Payroll Setup for Reasonable Owner Compensation',
      ],
      requiredDocs: [
        'Social Security Numbers & U.S. Residency Proof of all Shareholders',
        'Certificate of Incorporation & Single-Class Stock Ledger',
        'Signed Unanimous Shareholder Election Consent',
        'Registered Office Address & Officer Roster',
      ],
    },
    // 3: Public Benefit Corporation
    {
      timeline: '4 – 8 Business Days',
      stepHeadings: [
        'Public Benefit Purpose Drafting & State Name Clearance',
        'Certificate of Public Benefit Incorporation Filing',
        'Governance Bylaws & Impact Reporting Framework Adoption',
        'Federal Employer Identification Number Registration',
        'Corporate Banking & State Qualification Setup',
      ],
      requiredDocs: [
        'Passport / ID & Address Proof of Directors and Founders',
        'Defined Statutory Public Benefit Statement for Charter',
        'Registered Agent Details & Share Capital Schedule',
      ],
    },
    // 4: Limited Partnership & Limited Liability Partnership
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Partnership Name Check & Registered Agent Appointment',
        'Certificate of Limited Partnership / LLP Registration Filing',
        'Partnership Agreement Execution (General & Limited Rights)',
        'Federal Employer Identification Number Issuance',
        'Partnership Bank Account & State Tax Registration',
      ],
      requiredDocs: [
        'Passport / ID & Address Proof of General and Limited Partners',
        'Executed Limited Partnership or LLP Agreement',
        'Professional Licensing Credentials (for licensed LLPs)',
        'Registered Office Address in Formation State',
      ],
    },
    // 5: General Partnership & Sole Proprietorship
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Trade Name (Doing Business As) County or State Search',
        'Fictitious Business Name Filing & Local Business Permit',
        'Optional Federal Employer Identification Number Application',
        'State Sales Tax Permit & Business Bank Account Opening',
      ],
      requiredDocs: [
        'Government Photo ID & U.S. Tax ID (SSN / ITIN) of Owner(s)',
        'Local Business Street Address & Activity Description',
        'Simple Partnership Agreement (for General Partnerships)',
      ],
    },
    // 6: Foreign Corporation Branch (State Qualification)
    {
      timeline: '5 – 12 Business Days',
      stepHeadings: [
        'Home-Country Certificate of Good Standing Legalization',
        'Registered Agent Appointment in Target U.S. State(s)',
        'Application for Authority / Foreign Qualification Filing',
        'Federal Employer Identification Number Registration',
        'State Tax, Payroll & U.S. Commercial Bank Setup',
      ],
      requiredDocs: [
        'Certified / Apostilled Parent Certificate of Good Standing (< 90 days)',
        'Parent Articles of Incorporation & Board Resolution',
        'Passport & Details of Authorized U.S. Officers',
        'U.S. Registered Agent & Operating Office Address',
      ],
    },
    // 7: Non-Profit Corporation
    {
      timeline: '2 – 4 Weeks (State) + 3 – 6 Months (Federal Tax Exemption)',
      stepHeadings: [
        'Charitable Purpose Drafting & State Name Clearance',
        'Articles of Non-Profit Incorporation Filing',
        'Board of Directors Appointment & Conflict-of-Interest Bylaws',
        'Federal Employer Identification Number Registration',
        'Federal Tax-Exempt Status & State Charity Solicitations Filing',
      ],
      requiredDocs: [
        'IDs & Biographies of Minimum 3 Independent Board Directors',
        'Charitable Mission Statement & 3-Year Operating Budget',
        'Non-Profit Bylaws with IRS Dissolution Clause',
        'Registered Agent Address in Incorporation State',
      ],
    },
  ],

  // ===========================================================================
  // 3. UNITED KINGDOM (8 Structures)
  // ===========================================================================
  'united-kingdom': [
    // 0: Private Company Limited by Shares
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Name Clearance & Industrial Activity Code Selection',
        'Director & Beneficial Owner Identity Verification',
        'Electronic Incorporation Filing with Companies House',
        'Certificate of Incorporation & Articles Issuance',
        'Tax Authority Activation, VAT Registration & UK Banking',
      ],
      requiredDocs: [
        'Valid Passport & Proof of Residential Address of Directors & 25%+ Owners',
        'UK Registered Office Street Address & Corporate Email Address',
        'Share Capital Allocation & Activity Classification Codes',
        'Parent Charter & Good Standing Certificate (if corporate shareholder)',
      ],
    },
    // 1: Public Limited Company
    {
      timeline: '5 – 10 Business Days (incl. Trading Certificate)',
      stepHeadings: [
        'Name Clearance & Appointment of 2 Directors + Qualified Secretary',
        'Incorporation Filing with Minimum £50,000 Allotted Capital',
        'Deposit of Minimum 25% Paid-Up Share Capital (£12,500)',
        'Application for Companies House Trading Certificate',
        'Tax Registration, Statutory Auditor Appointment & Banking',
      ],
      requiredDocs: [
        'Verified Identity & Address Proof of Directors, Secretary & 25%+ Owners',
        'Qualification Credentials of Company Secretary',
        'Bank Confirmation of Paid-Up Share Capital (£12,500 minimum)',
        'Bespoke Public Company Articles of Association',
      ],
    },
    // 2: Limited Liability Partnership
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Name Availability Check & UK Registered Office Setup',
        'Identity Verification for Minimum 2 Designated Members',
        'Electronic LLP Incorporation Filing with Companies House',
        'Internal LLP Members’ Agreement Execution',
        'Tax Authority Partnership & Member Self-Assessment Registration',
      ],
      requiredDocs: [
        'Passports & Proof of Address of all Individual/Corporate Members',
        'UK Registered Office Address & Registered Email',
        'Draft or Executed LLP Agreement defining profit shares',
      ],
    },
    // 3: General & Limited Partnership (incl. Scottish LP)
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Partnership Structure & Deed Drafting',
        'Registration Filing with Companies House (for Limited Partnerships)',
        'Beneficial Ownership Disclosure (for Scottish Limited Partnerships)',
        'Tax Authority Partnership Registration & Unique Tax Reference',
      ],
      requiredDocs: [
        'IDs & Address Proof of General Partner and Limited Partners',
        'Signed Partnership Agreement & Capital Contribution Schedule',
        'Principal Place of Business Address in the UK',
      ],
    },
    // 4: Sole Trader
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Trading Name Verification',
        'Self-Assessment Tax Registration with HM Revenue and Customs',
        'National Insurance & Optional Value Added Tax Enrollment',
        'UK Business Bank Account Setup',
      ],
      requiredDocs: [
        'UK National Insurance Number & Government Photo ID',
        'UK Residential / Business Address Proof',
        'Description of Trade and Start Date',
      ],
    },
    // 5: UK Establishment (Overseas Branch)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Appointment of UK Authorized Representative & Physical Address',
        'Certified Translation of Overseas Parent Constitutional Documents',
        'Overseas Company Registration Filing within 1 Month of Opening',
        'UK Tax Authority Corporation Tax & Payroll Activation',
      ],
      requiredDocs: [
        'Certified Copy of Foreign Parent Charter & Certificate of Incorporation',
        'Latest Audited Financial Statements of Parent Company',
        'Passport & Address Proof of Directors and UK Representative',
        'UK Physical Establishment Street Address',
      ],
    },
    // 6: Company Limited by Guarantee / CIC
    {
      timeline: '2 – 7 Business Days (10 – 15 Days for CIC)',
      stepHeadings: [
        'Name Check & Community Interest / Non-Profit Objects Drafting',
        'Identity Verification of Directors & Guarantor Members',
        'Incorporation Filing (plus Community Interest Regulator Review for CIC)',
        'Charity Commission Registration (if charitable revenue > £5,000)',
      ],
      requiredDocs: [
        'Verified IDs & Address Proof of Directors and Guarantors',
        'Bespoke Non-Profit Articles with Asset-Lock Clause (for CIC)',
        'Community Interest Statement (for Community Interest Companies)',
        'UK Registered Office Address',
      ],
    },
    // 7: Private Unlimited Company
    {
      timeline: '2 – 4 Business Days',
      stepHeadings: [
        'Corporate Group Eligibility & Privacy Structure Review',
        'Identity Verification of Directors & Shareholders',
        'Bespoke Unlimited Articles Drafting & Companies House Filing',
        'Tax Authority Corporate Tax & Group Relief Setup',
      ],
      requiredDocs: [
        'Passports & Address Proof of Directors and Beneficial Owners',
        'Bespoke Articles confirming Unlimited Liability Status',
        'Parent Corporate Structure Chart & UK Registered Office',
      ],
    },
  ],

  // ===========================================================================
  // 4. UNITED ARAB EMIRATES (8 Structures)
  // ===========================================================================
  'united-arab-emirates': [
    // 0: UAE Mainland Limited Liability Company
    {
      timeline: '5 – 8 Business Days',
      stepHeadings: [
        'Commercial Activity Selection & Trade Name Reservation',
        'Initial Regulatory & Security Approval',
        'Memorandum of Association Notarization & Commercial Lease Registration',
        'Mainland Trade License & Chamber of Commerce Issuance',
        'Immigration Card, Residency Visa, Corporate Tax & UAE Banking',
      ],
      requiredDocs: [
        'Valid Passports & Digital Photographs of Shareholders and General Manager',
        'UAE Entry Stamp / Visit Visa or Emirates ID (if resident)',
        'Registered Commercial Office Lease Contract in the Emirate',
        'Attested Parent Charter & Board Resolution (if corporate shareholder)',
      ],
    },
    // 1: Free Zone Company
    {
      timeline: '4 – 10 Business Days',
      stepHeadings: [
        'Free Zone Selection & Activity Code Mapping',
        'Trade Name Reservation & Remote Shareholder KYC Approval',
        'Flexi-Desk / Office Lease & Constitutional Documents Execution',
        'Trade License, Certificate of Incorporation & Share Certificate',
        'Establishment Card, Investor Visa, Corporate Tax & Bank Onboarding',
      ],
      requiredDocs: [
        'Valid Passports, Photographs & Residential Address Proof of Founders',
        '3 Proposed Trade Names & Brief Business Activity Summary',
        'Attested Parent Company Charter & Board Resolution (if corporate owner)',
        'Ultimate Beneficial Ownership Declaration Form',
      ],
    },
    // 2: Common Law Financial Centre Entity (DIFC / ADGM)
    {
      timeline: '7 – 14 Business Days (Longer for Regulated Finance)',
      stepHeadings: [
        'Entity Tier Selection (Holding Vehicle, Commercial, or Regulated)',
        'Name Reservation & Detailed Business Plan / Regulatory Review',
        'Articles of Association, Lease / Registered Agent & UBO Filing',
        'Certificate of Incorporation & Commercial License Issuance',
        'Federal Tax Authority Registration & Multi-Currency Banking',
      ],
      requiredDocs: [
        'Passports, CVs & Proof of Address of Directors and Beneficial Owners',
        'Business Plan, Source-of-Wealth & Group Ownership Chart',
        'DIFC / ADGM Office Lease or Licensed Corporate Service Provider Consent',
        'Financial Regulator Approval (only for financial services activities)',
      ],
    },
    // 3: Public & Private Joint-Stock Company
    {
      timeline: '6 – 12 Weeks',
      stepHeadings: [
        'Founders’ Committee Feasibility Study & Capital Sizing',
        'Initial Approval from Emirate Department & Securities Authority',
        'Escrow Deposit of Subscribed Share Capital',
        'Constituent General Assembly & Notarized Articles Execution',
        'Commercial Register Entry, Trade License & Tax Registration',
      ],
      requiredDocs: [
        'Feasibility Study & Audited Valuation of In-Kind Assets (if any)',
        'Passports / Corporate Charters of all Founding Shareholders',
        'Bank Escrow Capital Deposit Certificate',
        'Board of Directors Fit-and-Proper Clearances',
      ],
    },
    // 4: Civil Company & Sole Establishment (Mainland)
    {
      timeline: '4 – 7 Business Days',
      stepHeadings: [
        'Professional Activity Qualification & Trade Name Reservation',
        'Local Service Agent Agreement Execution (for Foreign Owners)',
        'Initial Approval & Notarized Civil Works Agreement',
        'Commercial Lease Registration & Professional License Issuance',
        'Corporate Tax Registration & Local Bank Account Setup',
      ],
      requiredDocs: [
        'Passport, Visa/ID & Professional Degree Certificates of Owner(s)',
        'Local Service Agent Emirati ID & Signed Agency Agreement',
        'Registered Office Lease Contract in the Emirate',
      ],
    },
    // 5: General & Simple Limited Partnership
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Activity Selection & Trade Name Reservation',
        'Partnership Contract Drafting & Public Notarization',
        'Commercial Premises Lease Registration',
        'Department of Economy Commercial License Issuance',
        'Federal Tax Authority Registration & Banking',
      ],
      requiredDocs: [
        'Emirates IDs / Passports of General and Silent Partners',
        'Notarized Partnership Agreement detailing profit/loss ratios',
        'Registered Office Lease Contract',
      ],
    },
    // 6: Foreign Company Branch & Representative Office
    {
      timeline: '10 – 18 Business Days',
      stepHeadings: [
        'Attestation of Overseas Parent Corporate & Financial Documents',
        'Ministry of Economy & Emirate / Free Zone Initial Approval',
        'Appointment of UAE Resident Branch Manager & Office Lease',
        'Branch / Representative Trade License Issuance',
        'Corporate Tax Registration (for Branch) & Local Banking',
      ],
      requiredDocs: [
        'UAE Embassy & Foreign Affairs Attested Parent Charter & Resolution',
        'Last 2 Years Audited Financial Statements of Foreign Parent',
        'Power of Attorney & Passport of Appointed UAE Manager',
        'UAE Office Lease Agreement',
      ],
    },
    // 7: Offshore Holding Company & Foundation
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Appointment of Licensed Registered Agent',
        'Name Reservation & Enhanced Shareholder / Founder KYC',
        'Charter / Memorandum & Bylaws Execution',
        'Certificate of Incorporation / Foundation Charter Issuance',
        'Asset Transfer & International Banking Setup',
      ],
      requiredDocs: [
        'Certified Passports, Proof of Address & Bank Reference Letters',
        'Source-of-Funds & Wealth Documentation',
        'Foundation Charter, Guardian Details & Beneficiary Rules (for Foundations)',
      ],
    },
  ],

  // ===========================================================================
  // 5. SINGAPORE (8 Structures)
  // ===========================================================================
  singapore: [
    // 0: Private Limited Company
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Company Name Application & Activity Code Selection',
        'Resident Director, Company Secretary & Constitution Setup',
        'Electronic Incorporation & Unique Entity Number Issuance',
        'Corporate Digital Identity & Multi-Currency Banking',
        'Employment Pass & Goods and Services Tax Setup (if applicable)',
      ],
      requiredDocs: [
        'Passports & Proof of Residential Address (< 3 months) of Directors & Owners',
        'Signed Director Consent to Act & Company Constitution',
        'Singapore Registered Office Address & Resident Director KYC',
        'Parent Certificate of Incorporation & UBO Chart (if corporate owner)',
      ],
    },
    // 1: Public Company Limited by Shares
    {
      timeline: '5 – 10 Business Days (Longer for Public Offering)',
      stepHeadings: [
        'Name Clearance & Bespoke Public Constitution Drafting',
        'Appointment of Resident Director & Qualified Company Secretary',
        'Electronic Registration with the Corporate Regulatory Authority',
        'Statutory Auditor Appointment & Share Registry Setup',
        'Monetary Authority Prospectus Registration (prior to public offer)',
      ],
      requiredDocs: [
        'Passports, Residential Proof & Consents of all Directors and Secretary',
        'Custom Public Company Constitution & Share Capital Plan',
        'Singapore Registered Office & Auditor Consent Letter',
      ],
    },
    // 2: Variable Capital Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Appointment of Licensed Singapore Fund Manager',
        'Name Reservation & Umbrella / Standalone Constitution Drafting',
        'Electronic Registration & Sub-Fund Ring-Fencing Setup',
        'Fund Tax Incentive Application with Monetary Authority',
        'Custodian, Fund Administrator & Banking Onboarding',
      ],
      requiredDocs: [
        'Licensed Fund Manager Declaration & Regulatory Credentials',
        'Passports, CVs & Fit-and-Proper Declarations of Directors',
        'Variable Capital Company Constitution & Private Placement Memorandum',
        'Singapore Registered Office & Company Secretary Details',
      ],
    },
    // 3: Limited Liability Partnership
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'LLP Name Reservation & Business Activity Classification',
        'Appointment of Local Ordinarily Resident Manager',
        'Electronic LLP Registration & Unique Entity Number Allotment',
        'Internal LLP Partnership Agreement Execution',
        'Corporate Bank Account & Tax Registration',
      ],
      requiredDocs: [
        'Passports / National IDs & Address Proof of all Partners and Manager',
        'Signed Manager Consent & Declaration of Compliance',
        'Singapore Registered Business Address',
      ],
    },
    // 4: Limited Partnership & General Partnership
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Business Name Reservation',
        'Appointment of Local Manager (if all General Partners reside abroad)',
        'Online Partnership Registration & Business Profile Issuance',
        'Partnership Agreement Execution & Banking Setup',
      ],
      requiredDocs: [
        'Identity & Address Proof of General and Limited Partners',
        'Singapore Business Address & Local Manager Consent (if foreign)',
        'Signed Partnership Agreement',
      ],
    },
    // 5: Sole Proprietorship
    {
      timeline: '1 Business Day',
      stepHeadings: [
        'Business Name Approval',
        'Online Registration on the Business Filing Portal',
        'Issuance of Business Profile & Unique Entity Number',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Singapore National ID / Foreign Passport & Address Proof',
        'Local Authorized Representative Consent (if foreign resident)',
        'Singapore Business Address',
      ],
    },
    // 6: Foreign Company Branch Office
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Branch Name Reservation Matching Foreign Parent Name',
        'Appointment of Ordinarily Resident Authorized Representative',
        'Electronic Branch Registration with Certified Parent Charter',
        'Issuance of Registration Confirmation & Unique Entity Number',
        'Corporate Bank Account & Tax Authority Activation',
      ],
      requiredDocs: [
        'Certified Copy of Foreign Parent Certificate of Incorporation & Charter',
        'List of Parent Directors & Latest Audited Financial Statements',
        'Resident Authorized Representative Consent & Local Office Address',
      ],
    },
    // 7: Representative Office & Company Limited by Guarantee
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Eligibility Review (Parent Age ≥ 3 Years for Rep. Office; Objects for CLG)',
        'Application to Enterprise Singapore (Rep. Office) or Corporate Registry (CLG)',
        'Appointment of Chief Representative or Resident Directors',
        'Issuance of Approval Letter / Incorporation Certificate & Banking',
      ],
      requiredDocs: [
        'Parent Certificate of Incorporation & Latest Audited Accounts (Rep. Office)',
        'Passports & CVs of Chief Representative or CLG Directors/Guarantors',
        'Non-Profit Constitution & Charitable Objects Statement (for CLG)',
      ],
    },
  ],

  // ===========================================================================
  // 6. GERMANY (8 Structures — pure English in guides; local names in brackets
  //    on first mention in Germany's main spec & entity titles)
  // ===========================================================================
  germany: [
    // 0: Limited Liability Company (GmbH)
    {
      timeline: '3 – 6 Weeks (Notary & Bank Capital Deposit)',
      stepHeadings: [
        'Chamber of Industry and Commerce Name Clearance & Articles Drafting',
        'Notarial Execution of Incorporation Deed (In-Person or Apostilled POA)',
        'Corporate Bank Account Opening & Share Capital Deposit (€12,500 min)',
        'Commercial Register Entry & Municipal Trade Office Registration',
        'Tax Office Registration, European VAT Number & Transparency Register',
      ],
      requiredDocs: [
        'Notarized & Apostilled Parent Registry Extract & Charter (if corporate owner)',
        'Valid Passports & Address Proof of Managing Directors and 25%+ Owners',
        'Apostilled Power of Attorney (for remote notarization)',
        'German Registered Business Address (Commercial Lease or Virtual Office)',
      ],
    },
    // 1: Entrepreneurial Limited Liability Company (UG)
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Name Clearance & Model Protocol / Articles Preparation',
        'Notarial Execution of Formation Deed',
        'Full Deposit of Subscribed Capital (100% Paid-In Required)',
        'Commercial Register Entry & Municipal Trade Registration',
        'Tax Registration Questionnaire & Transparency Register Filing',
      ],
      requiredDocs: [
        'Valid Passports & Proof of Address of Founders and Managing Director',
        'German Business Street Address Confirmation',
        'Bank Confirmation of 100% Paid-In Share Capital',
      ],
    },
    // 2: Joint-Stock Corporation (AG)
    {
      timeline: '6 – 10 Weeks',
      stepHeadings: [
        'Bespoke Articles of Association & Supervisory Board Selection',
        'Notarial Deed of Formation & Management Board Appointment',
        'Formation Report & Independent Formation Audit (if contributions in kind)',
        'Deposit of Minimum €50,000 Share Capital & Commercial Register Filing',
        'Municipal Trade Registration, Tax IDs & Transparency Register',
      ],
      requiredDocs: [
        'Passports & Address Proof of Founders, Management & 3 Supervisory Members',
        'Notarized Formation Report & Bank Capital Deposit Confirmation',
        'German Registered Office Lease & Parent Registry Extracts',
      ],
    },
    // 3: Limited Partnership with Corporate General Partner (GmbH & Co. KG)
    {
      timeline: '4 – 7 Weeks',
      stepHeadings: [
        'Incorporation of the Managing Limited Liability Company General Partner',
        'Drafting of Partnership Agreement with Limited Partners',
        'Notarized Application to the Commercial Register',
        'Municipal Trade Registration & Tax Office Enrollment',
        'Transparency Register Filing & Corporate Bank Account',
      ],
      requiredDocs: [
        'Commercial Register Extract of the Corporate General Partner',
        'Passports & Address Proof of all Limited Partners and Managing Directors',
        'Signed Limited Partnership Agreement & Capital Contribution Schedule',
        'German Business Address Confirmation',
      ],
    },
    // 4: General & Limited Partnership (OHG / KG)
    {
      timeline: '2 – 3 Weeks',
      stepHeadings: [
        'Partnership Name Check & Partnership Agreement Drafting',
        'Notarized Signature Certification for Commercial Register Filing',
        'Commercial Register Entry & Municipal Trade Registration',
        'Tax Office Registration & Value Added Tax Activation',
      ],
      requiredDocs: [
        'Passports & Address Proof of all General and Limited Partners',
        'Executed Partnership Agreement specifying capital shares',
        'German Business Address Proof',
      ],
    },
    // 5: Sole Proprietorship & Freelancer
    {
      timeline: '1 – 2 Weeks',
      stepHeadings: [
        'Classification Check (Commercial Trade vs Liberal Profession)',
        'Municipal Trade Registration (Commercial Trades Only)',
        'Electronic Tax Registration Questionnaire Submission',
        'Tax Number & Value Added Tax Number Activation',
      ],
      requiredDocs: [
        'Valid Passport, German Residence Permit & Local Address Registration',
        'Professional Qualifications (for Liberal Profession classification)',
        'German Business Address Proof',
      ],
    },
    // 6: Autonomous & Dependent Foreign Branch Office
    {
      timeline: '3 – 6 Weeks (Autonomous) · 1 – 2 Weeks (Dependent)',
      stepHeadings: [
        'Certified Translation & Apostille of Foreign Parent Registry Records',
        'Notarized Commercial Register Filing (for Autonomous Branches)',
        'Municipal Trade Registration at Local Trade Office',
        'Tax Office Questionnaire, VAT ID & Local Bank Onboarding',
      ],
      requiredDocs: [
        'Apostilled & Translated Parent Commercial Register Extract & Articles',
        'Board Resolution Approving German Branch & Representative Appointment',
        'Passport & Address Proof of Permanent Branch Representative',
        'German Commercial Office Lease',
      ],
    },
    // 7: Non-Profit Limited Company & Registered Association
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Drafting Public-Benefit Articles & Preliminary Tax Office Review',
        'Notarial Execution (Non-Profit LLC) or Founding Assembly (7+ Members)',
        'Capital Deposit (for Non-Profit LLC) & Court Register Entry',
        'Formal Public-Benefit Tax Exemption Certificate from Tax Office',
      ],
      requiredDocs: [
        'Public-Benefit Charter / Statutes compliant with German Fiscal Code',
        'Passports & Address Proof of Founders / Executive Board',
        'Founding Minutes (for Registered Associations) & German Address Proof',
      ],
    },
  ],

  // ===========================================================================
  // 7. CANADA (8 Structures)
  // ===========================================================================
  canada: [
    // 0: Provincial Corporation
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Province Selection & Automated Name Search Report',
        'Electronic Articles of Incorporation Filing',
        'Corporate Minute Book, Bylaws & Beneficial Control Register',
        'Federal Business Number, Sales Tax & Payroll Activation',
        'Canadian Corporate Bank Account Setup',
      ],
      requiredDocs: [
        'Passports & Residential Address Proof of Directors and 25%+ Owners',
        'Proposed Corporate Name (2–3 options) & Activity Description',
        'Registered Street Address in the Incorporation Province',
        'Foreign Parent Charter & Ownership Chart (if subsidiary)',
      ],
    },
    // 1: Federal Corporation
    {
      timeline: '2 – 4 Business Days (+ Extra-Provincial Registration)',
      stepHeadings: [
        'Nationwide Name Search & Resident Director Verification (25% Min)',
        'Electronic Federal Articles of Incorporation Filing',
        'Extra-Provincial Registration in Operating Province(s)',
        'Beneficial Ownership Register & Minute Book Issuance',
        'Federal Business Number, Tax Accounts & Banking',
      ],
      requiredDocs: [
        'Passports & Proof of Canadian Residency for Resident Director(s)',
        'IDs & Address Proof of all Shareholders and Directors',
        'Canadian Registered Office Street Address',
      ],
    },
    // 2: Unlimited Liability Corporation
    {
      timeline: '3 – 6 Business Days',
      stepHeadings: [
        'Cross-Border Tax Review & Province Selection (BC, Alberta, or Nova Scotia)',
        'Name Clearance & Unlimited Liability Articles Filing',
        'Minute Book, Resolutions & Tax Classification Election',
        'Federal Business Number, Sales Tax & Corporate Banking',
      ],
      requiredDocs: [
        'Foreign Parent Incorporation Charter & Board Resolution',
        'Passports & Address Proof of Directors and Beneficial Owners',
        'Registered Office Street Address in BC, Alberta, or Nova Scotia',
      ],
    },
    // 3: Limited Liability Partnership
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Professional Governing Body Eligibility Clearance',
        'Partnership Name Search & Provincial LLP Registration',
        'Partnership Agreement Execution',
        'Federal Business Number & Sales Tax Account Setup',
      ],
      requiredDocs: [
        'Professional Licensing Confirmation from Provincial Regulatory Body',
        'IDs & Address Proof of all Partners',
        'Executed LLP Agreement & Provincial Business Address',
      ],
    },
    // 4: General & Limited Partnership
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Business Name Search & Partnership Agreement Drafting',
        'Provincial Declaration of Partnership Filing',
        'Federal Business Number & Sales Tax Registration',
        'Partnership Bank Account Opening',
      ],
      requiredDocs: [
        'IDs & Address Proof of General and Limited Partners',
        'Signed Partnership Agreement & Capital Contribution Terms',
        'Principal Place of Business Address in Canada',
      ],
    },
    // 5: Sole Proprietorship
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Business Name Availability Check',
        'Provincial Master Business License / Trade Name Registration',
        'Federal Business Number & Sales Tax Registration (if > C$30k)',
        'Business Bank Account Setup',
      ],
      requiredDocs: [
        'Canadian Government Photo ID & Social Insurance Number',
        'Provincial Business & Residential Address',
      ],
    },
    // 6: Extra-Provincial Foreign Branch Office
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Foreign Parent Good Standing & Corporate Charter Verification',
        'Appointment of Provincial Agent for Service',
        'Extra-Provincial License Filing in Target Province(s)',
        'Non-Resident Business Number, Corporate Tax & Sales Tax Setup',
      ],
      requiredDocs: [
        'Certified Parent Certificate of Incorporation & Good Standing',
        'Parent Articles & Board Resolution Authorizing Canadian Branch',
        'Signed Consent of Provincial Agent for Service & Local Address',
      ],
    },
    // 7: Not-for-Profit Corporation & Cooperative
    {
      timeline: '5 – 12 Business Days (+ Charity Registration if applicable)',
      stepHeadings: [
        'Name Clearance & Public-Benefit / Member Purpose Drafting',
        'Articles of Non-Profit or Cooperative Incorporation Filing',
        'Board Election, Bylaws Adoption & Member Register Setup',
        'Federal Business Number & Registered Charity Application (if applicable)',
      ],
      requiredDocs: [
        'IDs & Address Proof of Minimum 3 Founding Directors',
        'Statement of Non-Profit Activities & Draft Bylaws',
        'Registered Canadian Office Street Address',
      ],
    },
  ],

  // ===========================================================================
  // 8. AUSTRALIA (8 Structures)
  // ===========================================================================
  australia: [
    // 0: Proprietary Limited Company
    {
      timeline: '3 – 7 Business Days (+ Director ID Processing)',
      stepHeadings: [
        'Director Identification Number Issuance for All Proposed Directors',
        'Name Availability Check & Resident Director / Constitution Setup',
        'Electronic Company Registration & Australian Company Number Issuance',
        'Australian Business Number, Tax File Number, GST & Public Officer Filing',
        'Corporate Bank Account & Single Touch Payroll Activation',
      ],
      requiredDocs: [
        'Certified Passports & Secondary Photo IDs for Director ID Applications',
        'Residential Address Proof of Directors, Secretary & 25%+ Owners',
        'Australian Registered Office Street Address & Resident Director Consent',
        'Parent Certificate of Incorporation & Group Chart (if subsidiary)',
      ],
    },
    // 1: Public Company Limited by Shares
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Director Identification Numbers for Minimum 3 Directors (2 Resident)',
        'Bespoke Public Company Constitution & Secretary Appointment',
        'Electronic Registration & Australian Company Number Issuance',
        'Statutory Auditor Appointment (within 1 Month) & Tax Registrations',
        'Corporate Bank Account & Governance Compliance Setup',
      ],
      requiredDocs: [
        'Verified IDs, Director IDs & Signed Consents of 3+ Directors & Secretary',
        'Custom Public Company Constitution & Share Capital Schedule',
        'Australian Registered Office & Auditor Consent',
      ],
    },
    // 2: Company Limited by Guarantee
    {
      timeline: '5 – 12 Business Days (+ Charity Registration)',
      stepHeadings: [
        'Director ID Issuance for Minimum 3 Directors (2 Resident)',
        'Charitable / Non-Profit Constitution Drafting (No Dividend Clause)',
        'Company Registration with the Securities and Investments Commission',
        'Australian Business Number & Charities Commission Registration',
      ],
      requiredDocs: [
        'Director IDs, IDs & Consents of 3+ Directors and Guarantor Members',
        'Non-Profit Constitution with Winding-Up Charitable Clause',
        'Australian Registered Office Address',
      ],
    },
    // 3: General & Incorporated Limited Partnership
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Partnership Agreement Drafting & Venture Program Review (for ILP)',
        'State Fair Trading / Partnership Registration (for LP / ILP)',
        'Australian Business Number & Tax File Number Registration',
        'Partnership Bank Account & GST Setup',
      ],
      requiredDocs: [
        'Identity & Address Proof of General and Limited Partners',
        'Executed Partnership Deed & Capital Commitments',
        'Australian Business Address & Resident Contact Details',
      ],
    },
    // 4: Discretionary (Family) & Unit Trust
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Corporate Trustee Incorporation (Recommended) & Beneficiaries Mapping',
        'Trust Deed Drafting, Execution & State Stamp Duty Assessment',
        'Trust Australian Business Number & Tax File Number Registration',
        'Trust Bank Account Opening & Settlement Sum Deposit',
      ],
      requiredDocs: [
        'Details & IDs of Settlor, Trustee Directors & Primary Beneficiaries',
        'Executed & Stamped Discretionary or Unit Trust Deed',
        'Corporate Trustee Registration Details (if using a company trustee)',
      ],
    },
    // 5: Sole Trader
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Australian Business Number Online Registration',
        'Business Name Registration (if trading under a separate name)',
        'Goods and Services Tax Enrollment (if turnover ≥ A$75,000)',
        'Dedicated Business Bank Account Opening',
      ],
      requiredDocs: [
        'Australian Tax File Number & Government Photo ID',
        'Australian Residential & Business Street Address',
      ],
    },
    // 6: Registered Foreign Company (Branch)
    {
      timeline: '10 – 15 Business Days',
      stepHeadings: [
        'Certification of Foreign Parent Charter & Incorporation Records',
        'Appointment of Australian Resident Local Agent & Registered Office',
        'Foreign Company Registration & Registered Body Number Issuance',
        'Australian Business Number, Tax File Number & GST Activation',
      ],
      requiredDocs: [
        'Certified Parent Certificate of Incorporation & Constitution (< 3 months)',
        'List of Parent Directors & Latest Audited Financial Statements',
        'Memorandum of Appointment of Australian Local Agent',
        'Australian Registered Office Street Address',
      ],
    },
    // 7: No Liability Company & Incorporated Association
    {
      timeline: '7 – 14 Business Days',
      stepHeadings: [
        'Eligibility Confirmation (Mining Purpose for NL / Community Objects)',
        'Constitution Drafting & Director / Committee Appointments',
        'National Commission (NL) or State Registry (Association) Filing',
        'Tax Registration & Operating Bank Account Setup',
      ],
      requiredDocs: [
        'Director IDs / Committee Member IDs & Signed Consents',
        'Mining-Only Constitution (NL) or Model Rules (Association)',
        'Australian Registered Office Address',
      ],
    },
  ],

  // ===========================================================================
  // 9. NETHERLANDS (8 Structures — pure English in guides)
  // ===========================================================================
  netherlands: [
    // 0: Private Limited Liability Company
    {
      timeline: '7 – 15 Business Days',
      stepHeadings: [
        'Trade Name Check & Civil Law Notary KYC Onboarding',
        'Notarial Deed of Incorporation Execution (In-Person or Apostilled POA)',
        'Chamber of Commerce Trade Register & Beneficial Owner Filing',
        'Dutch Tax Registration, Corporate Tax ID & European VAT Number',
        'Corporate Bank Account Opening & Import VAT Deferment Setup',
      ],
      requiredDocs: [
        'Legalized Passports & Address Proof (< 3 months) of Directors & 25%+ Owners',
        'Apostilled Parent Registry Extract & Charter (if corporate shareholder)',
        'Legalized Power of Attorney (for remote notarization)',
        'Dutch Commercial Registered Office Lease Agreement',
      ],
    },
    // 1: Public Limited Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Articles Drafting & Minimum €45,000 Share Capital Deposit',
        'Bank Capital Statement & Notarial Deed of Incorporation',
        'Chamber of Commerce Registration & Beneficial Owner Filing',
        'Dutch Tax and Customs Administration Enrollment & Banking',
      ],
      requiredDocs: [
        'Bank Statement confirming Deposit of €45,000 Paid-Up Capital',
        'Legalized Passports & Proof of Address of Board Members and Founders',
        'Draft Public Company Articles & Dutch Office Lease',
      ],
    },
    // 2: General Partnership
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Partnership Name Verification & Partnership Agreement Drafting',
        'Direct Trade Register Appointment at the Chamber of Commerce',
        'Beneficial Ownership Disclosure & Tax Authority Number Issuance',
        'Business Bank Account Setup',
      ],
      requiredDocs: [
        'Valid IDs & Proof of Address of all General Partners',
        'Signed General Partnership Agreement',
        'Dutch Business Street Address Lease or Consent',
      ],
    },
    // 3: Limited Partnership
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Partnership Agreement Defining Active and Silent Partner Roles',
        'Trade Register Filing at the Chamber of Commerce',
        'Beneficial Ownership Filing & Tax Number Assignment',
        'Partnership Bank Account Onboarding',
      ],
      requiredDocs: [
        'Valid IDs & Address Proof of General and Silent Partners',
        'Executed Limited Partnership Agreement & Capital Schedule',
        'Dutch Business Premises Proof',
      ],
    },
    // 4: Sole Proprietorship
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Trade Name Check & Online Pre-Registration',
        'In-Person Identity Verification at the Chamber of Commerce',
        'Automatic Issuance of Value Added Tax & Income Tax Numbers',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Valid Passport / ID & Dutch Citizen Service Number',
        'Dutch Residential or Business Street Address',
      ],
    },
    // 5: Foreign Branch Office
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Legalization & Translation of Foreign Parent Registry Extract',
        'Appointment of Authorized Branch Representative',
        'Direct Chamber of Commerce Registration (No Notary Required)',
        'Dutch Tax, Value Added Tax & Payroll Account Activation',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent Commercial Register Extract (< 1 month)',
        'Parent Articles of Association & Board Resolution',
        'Passport & Address Proof of Branch Representative & Dutch Office Lease',
      ],
    },
    // 6: Cooperative Association
    {
      timeline: '10 – 15 Business Days',
      stepHeadings: [
        'Member Structure & Liability Regime Drafting',
        'Notarial Deed of Incorporation Execution by Minimum 2 Members',
        'Chamber of Commerce & Beneficial Ownership Registration',
        'Tax Registration & Corporate Bank Account Opening',
      ],
      requiredDocs: [
        'Legalized IDs / Corporate Extracts of all Founding Members',
        'Draft Cooperative Articles defining profit allocation & liability',
        'Dutch Registered Office Lease',
      ],
    },
    // 7: Foundation
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Charitable or Holding Objective Drafting & Board Selection',
        'Notarial Deed of Foundation Execution',
        'Chamber of Commerce & Beneficial Owner Register Filing',
        'Public-Benefit Tax Status Application (if charitable) & Banking',
      ],
      requiredDocs: [
        'Legalized Passports & Address Proof of Founders and Board Members',
        'Statement of Foundation Objectives & Governance Bylaws',
        'Dutch Registered Address Confirmation',
      ],
    },
  ],

  // ===========================================================================
  // 10. ESTONIA (7 Structures — pure English in guides)
  // ===========================================================================
  estonia: [
    // 0: Private Limited Company
    {
      timeline: '1 – 3 Business Days (Digital) · 1 – 2 Weeks (POA)',
      stepHeadings: [
        'Name Clearance & Local Contact Person / Address Appointment',
        'Electronic Articles of Association & Incorporation Filing',
        'Business Register Entry & Registry Code Issuance',
        'Value Added Tax Number (if applicable) & EU Business Banking',
      ],
      requiredDocs: [
        'e-Residency Digital Card OR Notarized & Apostilled Power of Attorney',
        'Passports & Residential Proof of Founders and Management Board',
        'Licensed Estonian Contact Person & Registered Office Agreement',
        'Parent Registry Extract (if corporate shareholder)',
      ],
    },
    // 1: Public Limited Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Appointment of Management Board & 3-Member Supervisory Board',
        'Central Securities Depository Share Registration & €25,000 Capital Deposit',
        'Notarized Incorporation Deed & Business Register Filing',
        'Tax Registration, Auditor Appointment & Corporate Banking',
      ],
      requiredDocs: [
        'Passports & Consents of Management Board and Supervisory Board',
        'Bank Confirmation of €25,000 Paid-In Share Capital',
        'Securities Depository Share Confirmation & Estonian Registered Address',
      ],
    },
    // 2: General Partnership
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Name Check & Partnership Agreement Execution',
        'Digital or Notarized Business Register Submission',
        'Registry Code Issuance & Tax Portal Activation',
        'Business Bank Account Setup',
      ],
      requiredDocs: [
        'Digital IDs / Passports of all General Partners',
        'Signed Partnership Agreement & Estonian Address Proof',
      ],
    },
    // 3: Limited Partnership
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Partnership Agreement Specifying General & Limited Contributions',
        'Electronic or Notarized Business Register Filing',
        'Registry Code & Beneficial Ownership Entry',
        'Tax Registration & Banking Onboarding',
      ],
      requiredDocs: [
        'Digital IDs / Passports of General and Limited Partners',
        'Executed Limited Partnership Agreement & Capital Schedule',
        'Estonian Registered Office & Contact Person Consent',
      ],
    },
    // 4: Sole Proprietor
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Business Name Availability Check',
        'Online Business Register Petition via Estonian Digital ID',
        'Automatic Tax and Customs Board Enrollment',
        'Dedicated Business Bank Account Opening',
      ],
      requiredDocs: [
        'Estonian ID Card / Residence Permit & Personal ID Code',
        'Estonian Business Street Address',
      ],
    },
    // 5: Foreign Company Branch
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Apostille & Translation of Foreign Parent Corporate Charter',
        'Appointment of EU/EEA Resident Branch Manager',
        'Notarized or Digital Filing with the Estonian Business Register',
        'Tax, Payroll & Value Added Tax Registration',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent Registry Extract & Articles of Association',
        'Board Resolution Approving Branch & Manager Appointment',
        'Passport & Residence Details of Branch Manager & Estonian Address',
      ],
    },
    // 6: Non-Profit Association / Commercial Association
    {
      timeline: '3 – 7 Business Days',
      stepHeadings: [
        'Founding Resolution & Articles of Association Drafting',
        'Electronic or Notarized Submission to Business Register',
        'Entry in Non-Profit / Commercial Associations Register',
        'Public-Benefit Tax Exemption Application (if charitable)',
      ],
      requiredDocs: [
        'IDs & Consents of Founders (2+ Non-Profit / 5+ Cooperative) & Board',
        'Signed Founding Agreement & Articles of Association',
        'Estonian Registered Address Confirmation',
      ],
    },
  ],

  // ===========================================================================
  // 11. RUSSIA (8 Structures — pure English in guides)
  // ===========================================================================
  russia: [
    // 0: Limited Liability Company
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Charter Drafting, Legal Address Confirmation & Name Selection',
        'Notarization of State Registration Application & Translated Parent KYC',
        'Federal Tax Service Submission & Unified State Register Entry',
        'Tax Registration, Statistical Codes & Official Company Seal',
        'Corporate Bank Account Opening & Charter Capital Deposit (within 4 Months)',
      ],
      requiredDocs: [
        'Apostilled & Russian-Translated Parent Registry Extract & Charter',
        'Passports & Notarized Translations of Founders and General Director',
        'Landlord Guarantee Letter & Title Proof for Registered Legal Address',
        'Signed Incorporation Resolution & Company Charter',
      ],
    },
    // 1: Non-Public Joint-Stock Company
    {
      timeline: '3 – 5 Weeks (incl. Share Issue Registration)',
      stepHeadings: [
        'Founders’ Resolution, Charter Drafting & Licensed Registrar Selection',
        'Federal Tax Service State Registration Filing',
        'Primary Share Issue Registration with the Central Bank',
        'Shareholder Register Handover & Corporate Bank Account Opening',
      ],
      requiredDocs: [
        'Notarized Passports / Corporate Extracts of all Founders',
        'Share Issue Decision, Company Charter & Registrar Agreement',
        'Registered Legal Address Guarantee Letter',
      ],
    },
    // 2: Public Joint-Stock Company
    {
      timeline: '6 – 12 Weeks',
      stepHeadings: [
        'Formation as Joint-Stock Company & Minimum RUB 100,000 Capital Setup',
        'Corporate Governance Board (5+ Members) & Licensed Registrar Setup',
        'Securities Prospectus Registration with the Central Bank',
        'Exchange Listing Agreement & Public Status Registry Update',
      ],
      requiredDocs: [
        'Audited Financial Statements & Securities Prospectus',
        'Charter, Board Roster & Registrar Contract',
        'Founders’ Corporate & Identity Documentation',
      ],
    },
    // 3: General & Limited Partnership
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Founding Partnership Contract Execution',
        'Notarized State Registration Application Filing',
        'Entry in Unified State Register & Tax Enrollment',
        'Corporate Bank Account Opening',
      ],
      requiredDocs: [
        'Corporate Extracts / Individual Entrepreneur IDs of General Partners',
        'Executed Partnership Contract & Capital Schedule',
        'Registered Legal Address Guarantee Letter',
      ],
    },
    // 4: Individual Entrepreneur
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Economic Activity Code Selection & Tax Regime Election',
        'Electronic or Tax Office Registration Application',
        'Unified State Register of Individual Entrepreneurs Certificate',
        'Business Bank Account & Cash Register Setup (if retail)',
      ],
      requiredDocs: [
        'Russian Passport or Foreign Passport with Temporary/Permanent Residence Permit',
        'Individual Tax Identification Number & Residential Address Proof',
      ],
    },
    // 5: Accredited Branch Office of Foreign Company
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Apostille & Certified Russian Translation of Parent Documents',
        'Chamber of Commerce Foreign Headcount Verification',
        'Accreditation Filing with Federal Tax Service Inspectorate No. 47',
        'Entry in State Register of Accredited Branches & Tax Registration',
        'Official Seal Creation & Multi-Currency Bank Account Opening',
      ],
      requiredDocs: [
        'Apostilled Parent Charter, Registry Extract & Tax Residency Certificate',
        'Board Resolution Establishing Branch & Notarized Power of Attorney for Head',
        'Branch Regulations & Russian Office Lease Guarantee Letter',
      ],
    },
    // 6: Accredited Representative Office
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Apostille & Certified Translation of Foreign Parent Dossier',
        'Chamber of Commerce Expat Staff Quota Certification',
        'Accreditation Submission to Federal Tax Service Inspectorate No. 47',
        'Accreditation Certificate, Tax ID & Non-Commercial Bank Account',
      ],
      requiredDocs: [
        'Apostilled Parent Registry Extract, Charter & Home Tax Certificate',
        'Representative Office Regulations & Board Resolution',
        'Notarized Power of Attorney for Head & Office Lease Confirmation',
      ],
    },
    // 7: Non-Commercial Organization / Foundation
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Non-Commercial Charter Drafting & Founder Resolution',
        'Legal Review & Registration Filing with the Ministry of Justice',
        'Federal Tax Service Registry Entry & Tax ID Allotment',
        'Official Seal & Non-Profit Bank Account Opening',
      ],
      requiredDocs: [
        'Passports / Corporate Records of Founders and Executive Head',
        'Non-Commercial Charter Specifying Public / Social Objectives',
        'Registered Address Guarantee Letter & Title Deed Copy',
      ],
    },
  ],

  // ===========================================================================
  // 12. HONG KONG (7 Structures — pure English in guides)
  // ===========================================================================
  'hong-kong': [
    // 0: Private Company Limited by Shares
    {
      timeline: '1 – 4 Business Days',
      stepHeadings: [
        'Company Name Availability Search',
        'Appointment of Licensed Company Secretary & Local Registered Office',
        'Electronic Incorporation & Business Registration Certificate Filing',
        'Significant Controllers Register & Corporate Kit Issuance',
        'Multi-Currency Corporate Bank Account Onboarding',
      ],
      requiredDocs: [
        'Valid Passports & Proof of Residential Address (< 3 months) of Directors & Owners',
        'Signed Incorporation Form & Articles of Association',
        'Licensed Company Secretary & Hong Kong Registered Address Consent',
        'Parent Incorporation Charter & Ownership Chart (if corporate owner)',
      ],
    },
    // 1: Public Company Limited by Shares
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Clearance & Bespoke Public Articles Drafting',
        'Appointment of Minimum 2 Natural Person Directors & Company Secretary',
        'Incorporation & Business Registration Filing with Companies Registry',
        'Statutory Auditor Appointment & Share Registry Setup',
      ],
      requiredDocs: [
        'Passports & Address Proof of Minimum 2 Directors & 25%+ Owners',
        'Custom Public Company Articles of Association',
        'Licensed Company Secretary & Hong Kong Registered Office Details',
      ],
    },
    // 2: Limited Partnership Fund / General Partnership
    {
      timeline: '5 – 10 Business Days (LPF) · 2 – 3 Days (GP)',
      stepHeadings: [
        'Appointment of General Partner, Investment Manager & Responsible Person',
        'Limited Partnership Agreement Drafting',
        'Companies Registry Filing via Hong Kong Solicitor (for LPF) or Tax Dept (GP)',
        'Certificate of Registration, Business Registration & Fund Banking',
      ],
      requiredDocs: [
        'IDs / Corporate Charters of General Partner, Investment Manager & Auditor',
        'Executed Limited Partnership Agreement',
        'Hong Kong Registered Office Address & AML Responsible Person Details',
      ],
    },
    // 3: Sole Proprietorship
    {
      timeline: '1 – 2 Business Days',
      stepHeadings: [
        'Business Name Verification',
        'Business Registration Application with Inland Revenue Department',
        'Issuance of Business Registration Certificate',
        'Local Business Bank Account Opening',
      ],
      requiredDocs: [
        'Hong Kong Identity Card or Passport & Proof of Address',
        'Hong Kong Business Street Address & Activity Scope',
      ],
    },
    // 4: Registered Non-Hong Kong Company (Branch)
    {
      timeline: '10 – 14 Business Days',
      stepHeadings: [
        'Certified Translation of Foreign Parent Constitutional Documents',
        'Appointment of Hong Kong Authorized Representative',
        'Part 16 Registration Filing within 1 Month of Opening Place of Business',
        'Certificate of Registration, Business Registration & Banking',
      ],
      requiredDocs: [
        'Certified Foreign Parent Certificate of Incorporation & Charter',
        'Latest Published Audited Financial Statements of Parent Company',
        'Authorized Representative ID & Hong Kong Principal Business Address',
      ],
    },
    // 5: Representative Office
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Parent Corporate Resolution Defining Non-Revenue Liaison Scope',
        'Business Registration Application with Inland Revenue Department',
        'Issuance of Business Registration Certificate',
        'Local Expense-Only Bank Account Setup',
      ],
      requiredDocs: [
        'Parent Certificate of Incorporation & Board Resolution',
        'Passport & Address Proof of Chief Representative',
        'Hong Kong Office Lease Agreement',
      ],
    },
    // 6: Company Limited by Guarantee
    {
      timeline: '2 – 4 Weeks (+ 4 – 6 Months for Tax-Exempt Charity Status)',
      stepHeadings: [
        'Name Check & Non-Profit Articles of Association Drafting',
        'Incorporation Filing with Minimum 2 Directors & Company Secretary',
        'Certificate of Incorporation & Significant Controllers Register',
        'Section 88 Charitable Tax Exemption Application (if applicable)',
      ],
      requiredDocs: [
        'Passports & Address Proof of 2+ Directors and Guarantor Members',
        'Non-Profit Articles Prohibiting Dividend Distribution',
        '12-Month Activity Plan & Budget (for Charity Tax Exemption)',
      ],
    },
  ],

  // ===========================================================================
  // 13. CHINA (7 Structures — pure English in guides)
  // ===========================================================================
  china: [
    // 0: Wholly Foreign-Owned Enterprise
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Name Pre-Approval & Negative List Business Scope Verification',
        'Apostille & Chinese Translation of Foreign Investor Documents',
        'Online Business License & Foreign Investment Information Filing',
        'Official Company Seal Engraving & Public Security Recording',
        'Tax Activation, Foreign Exchange Registration & Bank Accounts',
      ],
      requiredDocs: [
        'Apostilled Parent Incorporation Certificate & Registry Extract (< 6 months)',
        'Passports of Legal Representative, Executive Director & Supervisor',
        'Commercial Office Lease Contract & Landlord Ownership Certificate',
        'Articles of Association & 5-Year Registered Capital Schedule',
      ],
    },
    // 1: Foreign-Invested Joint Venture
    {
      timeline: '5 – 8 Weeks',
      stepHeadings: [
        'Joint Venture Contract & Articles Negotiation with Local Partner',
        'Name Reservation & Industry Access Approval',
        'Market Regulation Business License Issuance',
        'Official Seals Engraving, Tax Filing & Foreign Exchange Setup',
        'Capital Account Opening & Initial Contribution Schedule',
      ],
      requiredDocs: [
        'Apostilled Foreign Partner Corporate Docs & Chinese Partner Business License',
        'Executed Joint Venture Contract & Articles of Association',
        'Passports / IDs of Board Members and Legal Representative',
        'Commercial Lease Contract & Property Certificate',
      ],
    },
    // 2: Company Limited by Shares (Joint-Stock)
    {
      timeline: '6 – 10 Weeks',
      stepHeadings: [
        'Promoters’ Agreement & Full Capital Contribution Verification',
        'Inaugural Shareholders’ Meeting & Board of Directors Election',
        'Market Regulation Registration & Business License Issuance',
        'Official Seals, Tax Registration & Corporate Banking',
      ],
      requiredDocs: [
        'Identity / Corporate Certificates of All Promoters (Half Domiciled in China)',
        'Capital Verification Report Confirming 100% Paid-In Capital',
        'Articles of Association, Board Resolutions & Commercial Lease',
      ],
    },
    // 3: Foreign-Invested Partnership Enterprise
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Partnership Agreement Drafting & Name Reservation',
        'Apostille of Foreign Partners’ Identity / Corporate Records',
        'Market Regulation Registration & Foreign Investment Report',
        'Official Seals, Tax Enrollment & Foreign Exchange Banking',
      ],
      requiredDocs: [
        'Apostilled Passports / Corporate Certificates of Foreign Partners',
        'Signed Partnership Agreement & Capital Contribution Commitments',
        'Commercial Lease Agreement & Managing Partner ID',
      ],
    },
    // 4: Domestic Private LLC / Individual Household Business
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Online Name Verification & Business Scope Selection',
        'Digital Filing on Local Market Regulation Portal',
        'Business License Issuance & Official Seal Engraving',
        'Tax Authority Activation & Domestic Bank Account Opening',
      ],
      requiredDocs: [
        'Chinese Resident IDs of Shareholders / Operator & Legal Representative',
        'Company Articles (for LLC) & Registered Business Premises Lease',
      ],
    },
    // 5: Representative Office
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Verification of Foreign Parent Existence (Minimum 2 Years)',
        'Apostille of Parent Charter, Good Standing & Bank Credit Letter',
        'Market Regulation Registration Certificate Issuance',
        'Official Seals, Tax Registration & Expense Bank Account Setup',
      ],
      requiredDocs: [
        'Apostilled Parent Incorporation Certificate (≥ 2 years old) & Charter',
        'Apostilled Bank Reference Letter & Appointment Letter for Chief Rep',
        'Passport & Resume of Chief Representative & Approved Commercial Lease',
      ],
    },
    // 6: Foreign Company Branch (Financial / Specialized)
    {
      timeline: '8 – 16 Weeks (Sector Regulator Dependent)',
      stepHeadings: [
        'Pre-Approval from Sector Regulator (Banking / Insurance / Energy)',
        'Allocation of Statutory Operating Funds',
        'Market Regulation Business License Issuance',
        'Official Seals, Tax Enrollment & Foreign Exchange Compliance',
      ],
      requiredDocs: [
        'Sector Regulator Preliminary Approval Letter',
        'Apostilled Parent Charter & 3 Years Audited Financial Statements',
        'Branch Head Appointment Letter & Qualified Commercial Lease',
      ],
    },
  ],

  // ===========================================================================
  // 14. THAILAND (7 Structures — pure English in guides)
  // ===========================================================================
  thailand: [
    // 0: Private Limited Company
    {
      timeline: '7 – 14 Business Days (4 – 8 Weeks with Investment Board)',
      stepHeadings: [
        'Company Name Reservation with Department of Business Development',
        'Memorandum of Association Filing & Statutory Shareholders’ Meeting',
        'Company Registration & Certificate of Incorporation Issuance',
        'Corporate Tax ID, Value Added Tax & Social Security Registration',
        'Board of Investment Promotion (if eligible) & Corporate Banking',
      ],
      requiredDocs: [
        'Passports / National IDs of Minimum 2 Promoters and Directors',
        'Registered Office Lease Agreement, House Registration & Owner Consent',
        'Shareholding Breakdown & Initial Paid-Up Capital Confirmation (min 25%)',
        'Project Application Dossier (for Investment Board Promotion)',
      ],
    },
    // 1: Public Limited Company
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Name Reservation & Memorandum Signing by 15+ Founding Promoters',
        'Share Subscription & Statutory General Meeting',
        'Board Election (5+ Directors, Half Resident) & Public Registry Filing',
        'Tax Registration, Auditor Appointment & Corporate Banking',
      ],
      requiredDocs: [
        'IDs & Addresses of 15+ Promoters and 5+ Directors',
        'Public Memorandum, Articles of Association & Capital Deposit Proof',
        'Registered Office Lease & Consent Documents',
      ],
    },
    // 2: Limited Partnership / Ordinary Partnership
    {
      timeline: '5 – 7 Business Days',
      stepHeadings: [
        'Partnership Name Reservation',
        'Partnership Agreement Execution & Capital Contribution Record',
        'Department of Business Development Registration',
        'Tax Identification & Local Bank Account Opening',
      ],
      requiredDocs: [
        'IDs / Passports of all General and Limited Partners',
        'Registered Office Lease & Landlord Consent Letter',
        'Partnership Capital & Management Terms',
      ],
    },
    // 3: Sole Proprietorship
    {
      timeline: '2 – 5 Business Days',
      stepHeadings: [
        'Commercial Name Verification',
        'Commercial Registration at Local District or Municipal Office',
        'Tax Identification & Value Added Tax Setup (if > THB 1.8M)',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Thai National ID (or Treaty National Eligibility) & House Registration',
        'Business Premises Lease & Location Map',
      ],
    },
    // 4: Foreign Branch Office
    {
      timeline: '2 – 4 Months (Foreign Business License Review)',
      stepHeadings: [
        'Foreign Business License Application & Technology Transfer Plan',
        'Notarization of Foreign Parent Corporate Charter & Accounts',
        'License Issuance & Minimum Capital Inward Remittance Schedule',
        'Tax ID, Value Added Tax Registration & Branch Banking',
      ],
      requiredDocs: [
        'Notarized Foreign Parent Incorporation Certificate & Charter',
        'Power of Attorney Appointing Resident Branch Manager',
        'Detailed Business Plan & Proof of Minimum THB 3M Capital Commitment',
      ],
    },
    // 5: Representative Office / Regional Office
    {
      timeline: '3 – 6 Weeks',
      stepHeadings: [
        'Confirmation of Non-Revenue Scope under Foreign Business Rules',
        'Entity Registration Number Application with Business Development Dept',
        'Appointment of Resident Manager & Minimum Inward Remittance',
        'Tax ID (Non-Taxable) & Operating Expense Bank Account Opening',
      ],
      requiredDocs: [
        'Notarized Foreign Parent Certificate of Incorporation & Charter',
        'Appointment Letter & Passport of Resident Manager',
        'Thai Office Lease Agreement & Declaration of Permitted Non-Trading Scope',
      ],
    },
    // 6: International Business Center
    {
      timeline: '6 – 10 Weeks',
      stepHeadings: [
        'Incorporation of Thai Private Limited Company (THB 10M Paid-Up)',
        'International Business Center Tax Incentive Application to Revenue Dept',
        'Investment Board Promotion for Non-Tax & Expat Visa Privileges',
        'Staffing Verification (10+ Skilled Staff) & Treasury Bank Setup',
      ],
      requiredDocs: [
        'Company Registration Certificate & Proof of THB 10M Paid-Up Capital',
        'List of Domestic & Overseas Associated Enterprises & Service Contracts',
        '5-Year Operating Plan Demonstrating THB 60M Annual Local Spend',
      ],
    },
  ],

  // ===========================================================================
  // 15. INDONESIA (7 Structures — pure English in guides)
  // ===========================================================================
  indonesia: [
    // 0: Foreign-Owned Limited Liability Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Business Classification Mapping & Positive Investment List Check',
        'Company Name Reservation & Notarial Deed of Establishment',
        'Ministry of Law Legal Entity Ratification',
        'Taxpayer Identification & Risk-Based Business Identification Number',
        'Corporate Bank Account Opening, Capital Infusion & Investor Visa',
      ],
      requiredDocs: [
        'Passports of Foreign Directors, Commissioners & Individual Shareholders',
        'Legalized Parent Charter & Articles (if corporate shareholder)',
        'Commercial Office Lease / Virtual Office Letter in Commercial Zone',
        'Capital Declaration Confirming IDR 2.5B Paid-Up & > IDR 10B Plan',
      ],
    },
    // 1: Domestic Limited Liability Company
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Name Reservation & Business Activity Code Classification',
        'Notarial Deed of Establishment Execution',
        'Ministry of Law Ratification & Taxpayer ID Issuance',
        'Online Business Identification Number & Commercial License',
      ],
      requiredDocs: [
        'Indonesian National IDs & Personal Tax Numbers of 2+ Founders',
        'Details of Director and Board Commissioner',
        'Commercial Business Address Proof',
      ],
    },
    // 2: Public Limited Company
    {
      timeline: '3 – 6 Months (Public Listing Readiness)',
      stepHeadings: [
        'Capital Structuring (IDR 3B+ Paid-Up) & Independent Governance Board',
        'Extraordinary General Meeting & Amended Public Articles Ratification',
        'Financial Services Authority Registration Statement & Prospectus',
        'Indonesia Stock Exchange Listing & Public Share Distribution',
      ],
      requiredDocs: [
        'Audited Financial Statements & Legal Due Diligence Report',
        'Notarized Amended Public Articles & Independent Commissioner Roster',
        'Underwriter Agreement & Public Offering Prospectus',
      ],
    },
    // 3: Individual Micro or Small Company
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Micro / Small Enterprise Eligibility Check',
        'Direct Electronic Establishment Statement with Ministry of Law',
        'Instant Registration Certificate & Taxpayer Identification Number',
        'Online Business Identification Number Issuance',
      ],
      requiredDocs: [
        'Indonesian National ID & Personal Tax Number of Sole Founder',
        'Indonesian Business Address & Business Activity Code',
      ],
    },
    // 4: Limited / General Partnership
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Partnership Name Check & Active/Silent Partner Agreement',
        'Notarial Partnership Deed Execution',
        'Ministry of Law Business Entity Registration',
        'Taxpayer ID & Business Identification Number Issuance',
      ],
      requiredDocs: [
        'Indonesian National IDs & Tax Numbers of Active and Silent Partners',
        'Commercial Address Proof & Business Scope',
      ],
    },
    // 5: Foreign Company Representative Office
    {
      timeline: '2 – 3 Weeks',
      stepHeadings: [
        'Legalization of Foreign Parent Appointment & Intent Letters',
        'Submission on the Online Single Submission Licensing Portal',
        'Representative Office Business Identification Number Issuance',
        'Taxpayer ID (Withholding Only) & Local Expense Bank Account',
      ],
      requiredDocs: [
        'Legalized Parent Articles of Association & Certificate of Incorporation',
        'Letter of Appointment, Letter of Intent & Letter of Statement from Parent',
        'Passport of Chief Representative & Office Building Lease in Capital City',
      ],
    },
    // 6: Foreign Construction Representative Office
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Large-Scale Contractor Qualification & Equivalence Assessment',
        'Business Entity Certification & Construction Representative License',
        'Online Licensing Registration & Taxpayer ID Issuance',
        'Joint Operation Agreement Execution with Local Qualified Partner',
      ],
      requiredDocs: [
        'Apostilled Foreign Parent Construction License & Large-Project Portfolio',
        'Audited Financial Statements & Net Worth Proof of Parent Company',
        'Chief Representative Passport, Lease & Local Joint Operation Deed',
      ],
    },
  ],

  // ===========================================================================
  // 16. VIETNAM (7 Structures — pure English in guides)
  // ===========================================================================
  vietnam: [
    // 0: Single-Member Limited Liability Company
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Investor KYC Legalization & Commercial Office Lease Signing',
        'Investment Registration Certificate Application',
        'Enterprise Registration Certificate & Tax Code Issuance',
        'Official Seal Engraving & Direct Investment Capital Account Opening',
        'Charter Capital Remittance (Strict 90-Day Statutory Window)',
      ],
      requiredDocs: [
        'Consularized / Apostilled Parent Incorporation Charter & Audited Accounts',
        'Bank Balance Confirmation Evidencing Financial Capacity',
        'Passport & Vietnam Residential Proof of Legal Representative',
        'Commercial Office Lease Agreement & Landlord Land-Use Title',
      ],
    },
    // 1: Multi-Member Limited Liability Company
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Member Capital Allocation & Charter Drafting',
        'Investment Registration Certificate Filing (for Foreign Members)',
        'Enterprise Registration Certificate & Members’ Council Setup',
        'Company Seal, Electronic Tax Token & Capital Account Opening',
        'Full Charter Capital Contribution within 90 Days',
      ],
      requiredDocs: [
        'Legalized Passports / Corporate Extracts of all 2 – 50 Members',
        'Bank Balance Proof for Each Foreign Investor',
        'Signed Company Charter & Commercial Office Lease',
      ],
    },
    // 2: Joint-Stock Company
    {
      timeline: '4 – 7 Weeks',
      stepHeadings: [
        'Founding Shareholders’ Agreement (Minimum 3 Founders) & Charter',
        'Investment Registration Certificate Filing (if Foreign Equity)',
        'Enterprise Registration Certificate & Board of Management Setup',
        'Shareholder Register, Official Seal & Investment Capital Account',
        'Subscription Capital Remittance within 90 Days',
      ],
      requiredDocs: [
        'Legalized Passports / Corporate Certificates of 3+ Founding Shareholders',
        'Financial Capacity Proof & Detailed Investment Proposal',
        'Commercial Lease Contract & Legal Representative Passport',
      ],
    },
    // 3: Partnership Company
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Professional Practice Qualification Verification',
        'Partnership Charter Drafting & Enterprise Registration Filing',
        'Enterprise Registration Certificate & Official Seal Issuance',
        'Tax Portal Activation & Business Bank Account Opening',
      ],
      requiredDocs: [
        'IDs & Vietnamese Practicing Certificates of Unlimited Partners',
        'Signed Partnership Charter & Registered Office Lease',
      ],
    },
    // 4: Private Enterprise (Sole Proprietorship)
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Business Name Check & Investment Capital Declaration',
        'Enterprise Registration Filing at Local Business Registration Office',
        'Enterprise Registration Certificate & Tax Code Issuance',
        'Official Seal & Business Bank Account Setup',
      ],
      requiredDocs: [
        'Valid ID / Passport of Sole Individual Owner',
        'Business Premises Address Proof & Activity Classification',
      ],
    },
    // 5: Foreign Representative Office
    {
      timeline: '3 – 4 Weeks',
      stepHeadings: [
        'Verification of Foreign Parent Operating History (Minimum 1 Year)',
        'Consular Legalization of Parent Charter & Latest Audited Accounts',
        'Representative Office License Filing with Industry and Trade Dept',
        'Official Seal, Personal Income Tax Code & Expense Bank Account',
      ],
      requiredDocs: [
        'Legalized Parent Business License (≥ 1 year old) & Audited Accounts',
        'Appointment Letter & Passport of Chief Representative',
        'Commercial Office Lease Contract & Landlord Building Permit',
      ],
    },
    // 6: Foreign Company Branch & Business Cooperation Contract
    {
      timeline: '5 – 8 Weeks',
      stepHeadings: [
        'Sector Eligibility Verification (5-Year Parent History for Branch)',
        'Branch License Filing with Industry & Trade Ministry (or Investment Cert for BCC)',
        'Tax Registration, Seal Engraving & Bank Account Activation',
        'Local Accounting & Statutory Audit Setup',
      ],
      requiredDocs: [
        'Legalized Parent Incorporation Certificate (≥ 5 years) & Audited Financials',
        'Executed Business Cooperation Contract (for BCC) or Branch Charter',
        'Branch Director Appointment Letter & Commercial Office Lease',
      ],
    },
  ],

  // ===========================================================================
  // 17. PHILIPPINES (8 Structures — pure English in guides)
  // ===========================================================================
  philippines: [
    // 0: Domestic Stock Corporation (Subsidiary)
    {
      timeline: '3 – 6 Weeks',
      stepHeadings: [
        'Corporate Name Reservation & Export vs Domestic Capital Sizing',
        'Online Incorporation Filing with Securities and Exchange Commission',
        'Appointment of Filipino Corporate Secretary & Resident Treasurer',
        'Village Clearance, Mayor’s Business Permit & Tax Bureau Registration',
        'Social Security, Health, Housing Fund Enrollment & Bank Account',
      ],
      requiredDocs: [
        'Passports & Tax IDs of 2 – 15 Incorporators and Directors',
        'Apostilled Parent Charter & Board Resolution (if foreign subsidiary)',
        'Inward Remittance Certificate (if $200k domestic capital applies)',
        'Commercial Office Lease Contract & Local Officers’ IDs',
      ],
    },
    // 1: One Person Corporation
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Name Reservation & Designation of Nominee + Alternate Nominee',
        'Articles of Incorporation Filing (No Bylaws Required)',
        'Certificate of Incorporation & Corporate Secretary / Treasurer Filing',
        'Local Mayor’s Permit, Tax Bureau Registration & Corporate Banking',
      ],
      requiredDocs: [
        'Passport & Address Proof of Single Stockholder',
        'Written Consent & IDs of Nominee and Alternate Nominee',
        'Commercial Office Lease & Local Officer Identification',
      ],
    },
    // 2: General & Limited Partnership
    {
      timeline: '2 – 4 Weeks',
      stepHeadings: [
        'Partnership Name Verification',
        'Notarized Articles of Partnership Filing with Securities Commission',
        'Village Clearance & City Mayor’s Business Permit',
        'Bureau of Internal Revenue Registration & Official Invoices',
      ],
      requiredDocs: [
        'Government IDs / Passports & Tax IDs of all Partners',
        'Notarized Articles of Partnership & Capital Contribution List',
        'Commercial Office Lease Agreement',
      ],
    },
    // 3: Sole Proprietorship
    {
      timeline: '1 – 2 Weeks',
      stepHeadings: [
        'Business Name Registration with Department of Trade and Industry',
        'Village Clearance & City Mayor’s Business Permit',
        'Bureau of Internal Revenue Certificate of Registration',
        'Official Receipts / Invoices Printing & Banking',
      ],
      requiredDocs: [
        'Valid Philippine Government ID & Tax Identification Number',
        'Business Premises Lease Contract or Ownership Title',
      ],
    },
    // 4: Philippine Branch Office
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Apostille of Foreign Parent Charter & Audited Financial Statements',
        'Resident Agent Appointment & Inward Capital Remittance Bank Certificate',
        'License to Do Business Filing with Securities and Exchange Commission',
        'Local Business Permit, Tax Registration & Economic Zone Filing (if applicable)',
      ],
      requiredDocs: [
        'Apostilled Parent Charter, Board Resolution & Latest Audited Financials',
        'Bank Certificate of Inward Remittance ($200k or Export Exemption)',
        'Resident Agent Acceptance & Philippine Office Lease',
      ],
    },
    // 5: Representative Office
    {
      timeline: '4 – 6 Weeks',
      stepHeadings: [
        'Apostille of Foreign Parent Corporate & Financial Dossier',
        'Initial USD 30,000 Operating Cost Inward Remittance Certificate',
        'Securities and Exchange Commission License Issuance',
        'Local Permit, Tax-Exempt Revenue Registration & Expense Bank Account',
      ],
      requiredDocs: [
        'Apostilled Parent Certificate of Incorporation, Bylaws & Audited Accounts',
        'Bank Certificate of USD 30,000 Inward Remittance',
        'Resident Agent Consent & Commercial Office Lease',
      ],
    },
    // 6: Regional Headquarters / Regional Operating Headquarters
    {
      timeline: '4 – 8 Weeks',
      stepHeadings: [
        'Board of Investments Endorsement Confirming Asia-Pacific Affiliates',
        'Capital Inward Remittance ($50k Annual RHQ / $200k One-Time ROHQ)',
        'Securities and Exchange Commission License Issuance',
        'Local Permits, Tax Registration & Payroll Agency Enrollment',
      ],
      requiredDocs: [
        'Apostilled Certification of Parent’s Affiliates in the Asia-Pacific Region',
        'Parent Charter, Board Resolution & Remittance Bank Certificate',
        'Resident Agent Consent & Philippine Commercial Lease',
      ],
    },
    // 7: Non-Stock / Non-Profit Corporation
    {
      timeline: '3 – 6 Weeks',
      stepHeadings: [
        'Name Clearance & Non-Stock Articles + Bylaws Drafting',
        'Securities Commission Filing (with PHP 1M Bank Proof for Foundations)',
        'Local Business Permit Exemption / Clearance',
        'Bureau of Internal Revenue Non-Stock Tax Registration',
      ],
      requiredDocs: [
        'IDs & Tax Numbers of 5 – 15 Founding Trustees',
        'Non-Stock Articles, Bylaws & Mode of Operation Statement',
        'Bank Certificate of Contribution (for Foundations) & Office Lease',
      ],
    },
  ],

  // ===========================================================================
  // 18. MAURITIUS (8 Structures — pure English in guides)
  // ===========================================================================
  mauritius: [
    // 0: Global Business Company
    {
      timeline: '7 – 12 Business Days',
      stepHeadings: [
        'Appointment of Licensed Management Company & 2 Resident Directors',
        'Name Reservation & Business Plan Submission to Financial Commission',
        'Company Incorporation & Global Business License Issuance',
        'Mauritian Multi-Currency Bank Account Opening',
        'Tax Residence Certificate & Revenue Authority Activation',
      ],
      requiredDocs: [
        'Certified Passports, Proof of Address (< 3 months) & CVs of Owners/Directors',
        'Detailed Business Plan, 3-Year Projections & Source-of-Funds Proof',
        'Bank / Professional Reference Letters for Individual Promoters',
        'Certified Parent Corporate Charter & UBO Chart (if corporate owner)',
      ],
    },
    // 1: Domestic Private / Public Company
    {
      timeline: '3 – 5 Business Days',
      stepHeadings: [
        'Name Reservation with Corporate and Business Registration Department',
        'Appointment of Minimum 1 Resident Mauritian Director',
        'Electronic Incorporation & Business Registration Number Issuance',
        'Revenue Authority Tax / VAT Enrollment & Local Banking',
      ],
      requiredDocs: [
        'Passports / National IDs & Address Proof of Directors and Shareholders',
        'Signed Director Consent & Company Constitution (optional)',
        'Mauritian Registered Office Street Address',
      ],
    },
    // 2: Authorized Company
    {
      timeline: '5 – 8 Business Days',
      stepHeadings: [
        'Appointment of Licensed Local Registered Agent',
        'Confirmation of Central Management & Control Outside Mauritius',
        'Incorporation & Financial Commission Authorization Filing',
        'International Bank Account Onboarding',
      ],
      requiredDocs: [
        'Certified Passports, Proof of Address & Reference Letters of Owners',
        'Business Activity Summary Confirming Non-Mauritius Operations',
        'Registered Agent Consent & Shareholder KYC Package',
      ],
    },
    // 3: Protected Cell Company / Variable Capital Company
    {
      timeline: '3 – 6 Weeks',
      stepHeadings: [
        'Fund / Cell Structure Design & Licensed Management Company Appointment',
        'Constitution Drafting with Statutory Cell Ring-Fencing Clauses',
        'Incorporation & Financial Commission Authorization',
        'Sub-Fund / Cell Approval, Administrator & Custodian Banking',
      ],
      requiredDocs: [
        'Private Placement Memorandum / Offering Document & Structure Diagram',
        'KYC, CVs & Fit-and-Proper Forms for 2+ Resident Directors & Fund Manager',
        'Licensed Management Company & Auditor Consents',
      ],
    },
    // 4: Limited Partnership / Limited Liability Partnership
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Name Reservation & Partnership Agreement Execution',
        'Registration with Corporate Registry (plus Financial Commission if GBL)',
        'Certificate of Registration & Business Registration Number',
        'Tax Registration & Partnership Bank Account Opening',
      ],
      requiredDocs: [
        'Certified IDs / Corporate Charters of General and Limited Partners',
        'Executed Partnership Agreement & Registered Office Confirmation',
        'Licensed Management Company Consent (if applying for Global License)',
      ],
    },
    // 5: Sole Proprietorship
    {
      timeline: '1 – 3 Business Days',
      stepHeadings: [
        'Business Name Check',
        'Direct Filing for Business Registration Number',
        'Local Municipal Trade Fee & Revenue Authority Setup',
        'Business Bank Account Opening',
      ],
      requiredDocs: [
        'Mauritian National ID or Occupation Permit & Passport',
        'Proof of Business Address in Mauritius',
      ],
    },
    // 6: Foreign Company Branch
    {
      timeline: '7 – 10 Business Days',
      stepHeadings: [
        'Certification of Foreign Parent Charter & Incorporation Certificate',
        'Appointment of 2 Resident Authorized Agents in Mauritius',
        'Foreign Company Registration within 1 Month of Opening Place of Business',
        'Tax Identification & Local Corporate Bank Account Setup',
      ],
      requiredDocs: [
        'Certified Parent Incorporation Certificate, Charter & Director List',
        'Memorandum Appointing 2 Mauritian Resident Authorized Agents',
        'Mauritian Principal Place of Business Address',
      ],
    },
    // 7: Mauritius Trust / Foundation
    {
      timeline: '5 – 10 Business Days',
      stepHeadings: [
        'Succession / Asset Protection Charter or Trust Deed Drafting',
        'Appointment of Qualified Trustee or Resident Council Member',
        'Foundation Registration with Corporate Registry (Trusts remain private)',
        'Bank & Investment Custody Account Onboarding',
      ],
      requiredDocs: [
        'Certified Passports, Proof of Address & Source-of-Wealth of Settlor/Founder',
        'Executed Trust Deed or Foundation Charter & Beneficiary Schedule',
        'Qualified Trustee / Licensed Secretary Consent',
      ],
    },
  ],
};
