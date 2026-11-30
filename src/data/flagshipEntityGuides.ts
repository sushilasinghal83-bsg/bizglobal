export interface EntityGuideDetail {
  timeline: string;
  overviewSteps: string[];
  requiredDocs: string[];
}

/**
 * Per-structure incorporation overview (timeline, step headings only, and required documents)
 * for the 8 flagship jurisdictions: India, USA, UK, UAE, Singapore, Germany, Canada, Australia.
 * Key format: `${countrySlug}::${entityIndex}` matching exact order in FLAGSHIP_JURISDICTIONS.
 */
export const FLAGSHIP_ENTITY_GUIDES: Record<string, EntityGuideDetail> = {
  // =========================================================================
  // INDIA (12 Structures — Indian statutory terms kept as standard)
  // =========================================================================
  'india::0': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Digital Signature (DSC) & Name Reservation (SPICe+ Part A)',
      'Drafting & Electronic Filing of MoA, AoA & SPICe+ Part B',
      'COI, PAN, TAN, DIN & AGILE-PRO-S Tax Allotment',
      'Corporate Bank Account & Form INC-20A Business Commencement',
    ],
    requiredDocs: [
      'PAN, Aadhaar (Indians) or Apostilled Passport (Foreigners) of Directors & Shareholders',
      'Recent Address Proof (< 2 months) & Passport Photographs',
      'Registered Office Lease / Utility Bill & Owner NOC',
      'Subscriber Sheet, DIR-2 Director Consents & Proposed Business Objects',
    ],
  },
  'india::1': {
    timeline: '12 – 18 Business Days (incl. Apostille)',
    overviewSteps: [
      'Apostille / Legalization of Foreign Parent Corporate Records',
      'DSC Issuance & SPICe+ Name Reservation with Parent NOC',
      'Integrated SPICe+ Incorporation & PAN/TAN/GST Allotment',
      'AD Bank Capital Infusion, FIRC & RBI Form FC-GPR Filing',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Charter, Incorporation Certificate & Board Resolution',
      'Passports & Address Proofs of Foreign Directors + Resident Indian Director KYC',
      'Indian Registered Office Proof & Landlord NOC',
      'Valuation Certificate & Bank KYC for FDI Equity Remittance',
    ],
  },
  'india::2': {
    timeline: '7 – 10 Business Days',
    overviewSteps: [
      'Obtain Class 3 DSC for Sole Member & Nominee',
      'Name Reservation via MCA SPICe+ Part A',
      'File SPICe+ Part B with Nominee Consent (Form INC-3)',
      'Bank Account Opening & Form INC-20A Commencement Filing',
    ],
    requiredDocs: [
      'PAN, Aadhaar & Address Proof of Sole Promoter (Indian Citizen)',
      'PAN, Aadhaar & Signed Form INC-3 Consent of Mandatory Nominee',
      'Registered Office Utility Bill & Owner NOC',
      'Passport-size Photographs & Main Business Objects',
    ],
  },
  'india::3': {
    timeline: '12 – 18 Business Days',
    overviewSteps: [
      'Obtain DSCs for 3+ Directors & 7+ Subscribers',
      'Name Reservation & Public Charter (MoA/AoA) Drafting',
      'MCA SPICe+ Incorporation & Certificate of Incorporation',
      'Capital Subscription, Demat ISIN & Form INC-20A Filing',
    ],
    requiredDocs: [
      'KYC (PAN/Passport & Address Proof) of Minimum 7 Shareholders & 3 Directors',
      'Signed DIR-2 Consents & Interest Disclosures (MBP-1)',
      'Registered Office Lease Agreement, Utility Bill & NOC',
      'Authorized & Subscribed Share Capital Structure',
    ],
  },
  'india::4': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Obtain DSC & Designated Partner Identification Number (DPIN)',
      'Name Reservation via RUN-LLP Portal',
      'File Integrated Incorporation Form FiLLiP with MCA',
      'Execute & File LLP Agreement (Form 3) within 30 Days',
    ],
    requiredDocs: [
      'PAN, Aadhaar / Passport & Address Proof of All Partners (min 2)',
      'Registered Office Lease / Utility Bill & Owner NOC',
      'Partner Profit-Sharing Ratio & Capital Contribution Schedule',
      'Stamped LLP Agreement (filed post-incorporation via Form 3)',
    ],
  },
  'india::5': {
    timeline: '15 – 25 Business Days',
    overviewSteps: [
      'Obtain DSCs & Reserve Non-Profit Name via SPICe+',
      'Apply for Central Government Section 8 License (Form INC-12)',
      'File SPICe+ Part B with Charitable MoA & AoA',
      'Apply for Income Tax 12AB, 80G & CSR-1 Registrations',
    ],
    requiredDocs: [
      'KYC & Address Proofs of Founding Directors & Members',
      '3-Year Projected Income & Expenditure Statement',
      'Draft Non-Profit Objects Declaration (INC-14 & INC-15)',
      'Registered Office Proof & Landlord NOC',
    ],
  },
  'india::6': {
    timeline: '4 – 8 Weeks (RBI AD Bank Approval)',
    overviewSteps: [
      'Prepare FNC Application & Parent 5-Year Audited Track Record',
      'Submit RBI Application via Authorized Dealer (AD-I) Bank',
      'Obtain RBI Approval & Unique Identification Number (UIN)',
      'Register Foreign Company with MCA (Form FC-1), PAN & GST',
    ],
    requiredDocs: [
      'Apostilled Parent Charter, Certificate of Incorporation & Board Resolution',
      '5 Years of Audited Financial Statements of Parent (Net Worth ≥ $100k)',
      'Banker’s Confidential Report from Parent’s Overseas Bank',
      'Power of Attorney & KYC of Authorized Indian Representative',
    ],
  },
  'india::7': {
    timeline: '4 – 8 Weeks (RBI AD Bank Approval)',
    overviewSteps: [
      'Compile Form FNC & 3-Year Parent Profitability Proof',
      'Submit Liaison Office Application through AD Category-I Bank',
      'Receive RBI Permission & UIN (Valid 3 Years, Renewable)',
      'MCA Form FC-1 Registration, PAN & Local Police Intimation',
    ],
    requiredDocs: [
      'Apostilled Parent Charter, Certificate of Incorporation & Board Resolution',
      '3 Years of Audited Parent Financials (Net Worth ≥ $50k)',
      'Banker’s Report & Detailed Non-Commercial Activity Note',
      'Authorized Indian Representative KYC & Office Lease',
    ],
  },
  'india::8': {
    timeline: '3 – 5 Weeks',
    overviewSteps: [
      'Verify RBI General Permission & Awarded Project Contract',
      'Submit Project Office Intimation & Open Special INR/FX Bank Account',
      'Register with MCA via Form FC-1 within 30 Days',
      'Complete PAN, TAN, GST & Local Police Registration',
    ],
    requiredDocs: [
      'Executed Indian Project Contract & Funding/Bilateral Clearance Proof',
      'Apostilled Parent Company Incorporation & Charter Documents',
      'Board Resolution & Power of Attorney for Indian Representative',
      'Indian Project Site / Office Address Proof',
    ],
  },
  'india::9': {
    timeline: '4 – 8 Weeks (IFSCA + SEZ Approval)',
    overviewSteps: [
      'Incorporate Indian Entity or Prepare Foreign Branch Dossier',
      'Obtain Provisional Space Allotment Letter in GIFT City SEZ',
      'Apply on IFSCA Single Window IT System (SWIT) & SEZ LoA',
      'Receive IFSCA Authorization, Open IBU Account & Commence',
    ],
    requiredDocs: [
      'Detailed Business Plan, Financial Projections & Group Structure',
      'KYC & Fit-and-Proper Declarations for Directors & Principal Officer',
      'Provisional Lease Letter from GIFT City SEZ Co-Developer',
      'Parent Entity Audited Financials & Regulatory Good Standing',
    ],
  },
  'india::10': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Finalize Firm Name & Draft Stamped Partnership Deed',
      'Execute Deed with Witnesses & Apply for Firm PAN / TAN',
      'Optional Registration with State Registrar of Firms (RoF)',
      'Open Firm Current Account & Obtain GST / Shops Act License',
    ],
    requiredDocs: [
      'PAN, Aadhaar & Address Proof of All Partners (min 2)',
      'Signed & Appropriately Stamped Partnership Deed',
      'Business Premises Rent Agreement / Utility Bill & NOC',
      'Partner Capital Contribution & Profit-Sharing Terms',
    ],
  },
  'india::11': {
    timeline: '2 – 5 Business Days',
    overviewSteps: [
      'Select Trade Name & Verify Individual PAN / Aadhaar',
      'Register Udyam MSME, State Shops & Establishment, or GST',
      'Open Business Current Bank Account in Trade Name',
      'Activate Accounting & Applicable Tax Filings',
    ],
    requiredDocs: [
      'Proprietor’s PAN Card & Aadhaar Card',
      'Business Address Proof (Utility Bill / Rent Agreement + NOC)',
      'Cancelled Personal Cheque or Bank Statement',
      '2 Statutory Registration Proofs (e.g., Udyam + Shops Act / GST)',
    ],
  },

  // =========================================================================
  // UNITED STATES (8 Structures)
  // =========================================================================
  'united-states::0': {
    timeline: '3 – 7 Business Days (+ EIN)',
    overviewSteps: [
      'State Selection, Name Availability Check & Registered Agent Setup',
      'File Certificate of Incorporation with Secretary of State',
      'Adopt Corporate Bylaws, Appoint Officers & Issue Stock (83(b))',
      'Obtain Federal Employer Identification Number (EIN) & US Bank Account',
    ],
    requiredDocs: [
      'Valid Passport & Proof of Residential Address of Directors & 25%+ Owners',
      'Proposed Corporate Name & Authorized Share Capital Structure',
      'US Registered Agent Address in Formation State',
      'Shareholder Cap Table & Corporate Parent Resolution (if Subsidiary)',
    ],
  },
  'united-states::1': {
    timeline: '3 – 7 Business Days (+ EIN)',
    overviewSteps: [
      'Choose State (Wyoming / Delaware / Operating State) & Registered Agent',
      'File Articles of Organization with Secretary of State',
      'Execute Internal LLC Operating Agreement',
      'Obtain IRS Employer Identification Number (Form SS-4) & Bank Account',
    ],
    requiredDocs: [
      'Valid Passport & Address Proof of All Members / Managers',
      'Proposed LLC Name & Principal Business Activity Description',
      'US Registered Agent Street Address',
      'Ownership Percentage Split & Signed Operating Agreement',
    ],
  },
  'united-states::2': {
    timeline: '5 – 10 Business Days (incl. IRS Election)',
    overviewSteps: [
      'Form Domestic Corporation or LLC with Secretary of State',
      'Verify All Shareholders Are Eligible US Citizens or Residents',
      'Obtain Federal Employer Identification Number (EIN)',
      'File S-Corporation Election (IRS Form 2553) within 75 Days',
    ],
    requiredDocs: [
      'Social Security Numbers (SSNs) & Signatures of All US Shareholders',
      'Stamped Articles of Incorporation / Organization',
      'IRS EIN Confirmation Letter (CP 575)',
      'Completed IRS Form 2553 Signed by Every Shareholder',
    ],
  },
  'united-states::3': {
    timeline: '3 – 7 Business Days (+ EIN)',
    overviewSteps: [
      'Define Specific Public Benefit Purpose & Select PBC State',
      'File Public Benefit Certificate of Incorporation',
      'Adopt Mission-Aligned Bylaws & Issue Founder Shares',
      'Secure IRS EIN & Set Up Biennial Benefit Reporting Framework',
    ],
    requiredDocs: [
      'Passports & Address Proofs of Directors and Major Stockholders',
      'Written Public Benefit Charter Statement',
      'US Registered Agent Details & Share Structure',
      'Initial Board & Stockholder Resolutions',
    ],
  },
  'united-states::4': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Verify Partner Roles (General vs Limited) & Reserve Name',
      'File Certificate of Limited Partnership / LLP Registration',
      'Draft Comprehensive Partnership Agreement',
      'Obtain IRS EIN & Register for State Tax Accounts',
    ],
    requiredDocs: [
      'Identity & Tax ID / Passport Copies of All General & Limited Partners',
      'Registered Agent Address in State of Formation',
      'Executed Partnership Agreement & Capital Commitments',
      'Professional Licenses (for Regulated State LLPs)',
    ],
  },
  'united-states::5': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Choose Business Name & File Fictitious Business Name (DBA) if Needed',
      'Obtain Local City / County Business Operating License',
      'Apply for Federal EIN (Optional for Solo No-Staff Owners)',
      'Open Dedicated Business Bank Account',
    ],
    requiredDocs: [
      'Owner’s Government ID & US SSN / ITIN',
      'Local Business Street Address & Activity Description',
      'Fictitious Business Name (DBA) Application Form (if using trade name)',
      'Partnership Agreement (for General Partnerships)',
    ],
  },
  'united-states::6': {
    timeline: '5 – 12 Business Days',
    overviewSteps: [
      'Obtain Certificate of Good Standing from Foreign Home Registry',
      'Appoint US Registered Agent in Target Operating State(s)',
      'File Application for Authority (Foreign Qualification)',
      'Obtain IRS EIN & Configure Form 1120-F Branch Tax Compliance',
    ],
    requiredDocs: [
      'Apostilled Certificate of Good Standing & Charter of Foreign Parent',
      'Parent Board Resolution Authorizing US Branch Registration',
      'US Registered Agent & Principal Office Address',
      'Responsible Party Passport for IRS EIN Application',
    ],
  },
  'united-states::7': {
    timeline: '2 – 4 Weeks (State) · 3 – 6 Months (IRS 501(c))',
    overviewSteps: [
      'Assemble Minimum 3 Independent Board Directors',
      'File Non-Profit Articles of Incorporation with IRS-Compliant Clauses',
      'Adopt Non-Profit Bylaws, Conflict Policy & Obtain IRS EIN',
      'Submit IRS Form 1023 / 1023-EZ for Federal Tax-Exempt Status',
    ],
    requiredDocs: [
      'Names & Addresses of Founding Board of Directors (3+ recommended)',
      'Charitable Mission Statement & 3-Year Program Budget',
      'Non-Profit Bylaws & Conflict of Interest Policy',
      'IRS Form 1023 Application Package & State Charity Registration',
    ],
  },

  // =========================================================================
  // UNITED KINGDOM (8 Structures)
  // =========================================================================
  'united-kingdom::0': {
    timeline: '24 – 48 Hours',
    overviewSteps: [
      'Company Name Check & Standard Industrial Classification (SIC) Selection',
      'Director & PSC Identity Verification under ECCTA',
      'Digital Incorporation Filing (Form IN01) at Companies House',
      'HMRC Corporation Tax Activation & UK Business Bank Setup',
    ],
    requiredDocs: [
      'Valid Passport & Proof of Address for Directors & 25%+ PSCs',
      'UK Registered Office Street Address & Official Corporate Email',
      'Share Capital Breakdown & Model or Bespoke Articles of Association',
      'Foreign Parent Charter & Good Standing (if Corporate Shareholder)',
    ],
  },
  'united-kingdom::1': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Appoint Minimum 2 Directors & Qualified Company Secretary',
      'Allot Minimum £50,000 Share Capital (25% Paid-Up)',
      'Incorporate PLC at Companies House (Form IN01)',
      'Obtain Companies House Trading Certificate (Form SH50)',
    ],
    requiredDocs: [
      'Verified ID & Address Proof of Directors, Secretary & Major Shareholders',
      'Secretary’s Professional Qualification Proof (ICAEW / CGI / Solicitor)',
      'Bank Confirmation of Minimum 25% Paid-Up Capital (£12,500+)',
      'UK Registered Office Address & PLC Articles of Association',
    ],
  },
  'united-kingdom::2': {
    timeline: '24 – 48 Hours',
    overviewSteps: [
      'Appoint Minimum 2 Designated Members & Verify Identities',
      'Select LLP Name & UK Registered Office Address',
      'Submit LLP Incorporation Filing (Form LL IN01) at Companies House',
      'Execute Private LLP Members’ Agreement & Register with HMRC',
    ],
    requiredDocs: [
      'Passports & Proof of Address of All Designated & Ordinary Members',
      'Corporate Member Registry Extracts (if Corporate Members)',
      'UK Registered Office Address & Registered Email',
      'Draft LLP Agreement Governing Profit Split & Governance',
    ],
  },
  'united-kingdom::3': {
    timeline: '5 – 10 Business Days (LP / Scottish LP)',
    overviewSteps: [
      'Designate General Partner(s) & Limited Partner(s)',
      'Draft Partnership Deed & Confirm Principal Place of Business',
      'File Form LP5 (or LP5(s) for Scottish LP) with Companies House',
      'Register Partnership & Partners with HMRC for Self Assessment',
    ],
    requiredDocs: [
      'KYC & Identity Verification for General and Limited Partners',
      'Capital Contribution Schedule for Each Limited Partner',
      'UK Principal Place of Business Address',
      'Signed Limited Partnership Deed',
    ],
  },
  'united-kingdom::4': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Verify UK Right to Work & Choose Business Trading Name',
      'Register Online with HMRC for Self Assessment & Class 4 NIC',
      'Open Dedicated UK Business Bank Account',
      'Set Up Making Tax Digital Bookkeeping Records',
    ],
    requiredDocs: [
      'UK National Insurance Number (NINO) & Government Gateway ID',
      'UK Residential / Business Address & Start Date',
      'Valid Photo ID for Business Bank Onboarding',
    ],
  },
  'united-kingdom::5': {
    timeline: '1 – 2 Weeks',
    overviewSteps: [
      'Establish UK Physical Place of Business & Local Representative',
      'Prepare Certified English Translation of Parent Constitutional Docs',
      'File Overseas Company Registration (Form OS IN01) within 1 Month',
      'Register UK Establishment with HMRC for Corporation Tax & PAYE',
    ],
    requiredDocs: [
      'Certified Parent Certificate of Incorporation & Charter (English)',
      'Latest Audited Parent Financial Statements (if public in home country)',
      'Details of Directors, Secretary & UK Authorized Representative',
      'UK Branch Street Address & Form OS IN01',
    ],
  },
  'united-kingdom::6': {
    timeline: '2 – 5 Business Days (10 – 15 Days for CIC)',
    overviewSteps: [
      'Draft Non-Profit Objects & Guarantor Articles (Asset Lock for CIC)',
      'Verify Identities of Directors & Guarantor Members',
      'File Incorporation (Form IN01 + Form CIC36 for CIC) at Companies House',
      'Apply to Charity Commission / HMRC for Charitable Tax Status if Eligible',
    ],
    requiredDocs: [
      'Identity & Address Proofs of Founding Directors & Guarantors',
      'UK Registered Office Address & Corporate Email',
      'Community Interest Statement (Form CIC36) for CICs',
      'Non-Profit Articles Prohibiting Dividend Distribution',
    ],
  },
  'united-kingdom::7': {
    timeline: '2 – 4 Business Days',
    overviewSteps: [
      'Confirm Group Structuring & Accounts Filing Exemption Eligibility',
      'Draft Bespoke Unlimited Company Articles of Association',
      'Verify Director & PSC Identities & File Form IN01',
      'Activate HMRC Corporation Tax Registration',
    ],
    requiredDocs: [
      'Verified IDs of Directors, Shareholders & PSCs',
      'Parent Group Structure Chart Confirming Qualifying Conditions',
      'Bespoke Articles of Association & UK Registered Office',
    ],
  },

  // =========================================================================
  // UNITED ARAB EMIRATES (8 Structures)
  // =========================================================================
  'united-arab-emirates::0': {
    timeline: '5 – 8 Business Days',
    overviewSteps: [
      'Business Activity Mapping & Trade Name Reservation (DET / DED)',
      'Initial Regulatory Approval & Notarized Memorandum of Association',
      'Commercial Office Lease & Tenancy Registration (Ejari)',
      'Trade License Issuance, Establishment Card & FTA Tax Registration',
    ],
    requiredDocs: [
      'Valid Passports, Photographs & Entry Stamp / Emirates ID of Shareholders & Manager',
      '3 Proposed Trade Names & Activity Codes',
      'Attested Parent Corporate Docs & Board Resolution (if Corporate Owner)',
      'Registered Commercial Lease Contract (Ejari / Tawtheeq)',
    ],
  },
  'united-arab-emirates::1': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Select Free Zone (DMCC, IFZA, SHAMS, etc.) & Qualifying Activities',
      'Submit KYC, Trade Name Reservation & Initial Security Approval',
      'Execute Flexi-Desk / Office Lease & Electronic Memorandum',
      'Receive Free Zone Trade License, Visas & FTA Corporate Tax TRN',
    ],
    requiredDocs: [
      'Valid Passport Copies & Digital Photos of Shareholders & Directors',
      'Proof of Residential Address & 6-Month Bank Statement (Zone-Dependent)',
      'Brief Business Plan / Activity Description',
      'Legalized Parent Company Documents (for Corporate Shareholders)',
    ],
  },
  'united-arab-emirates::2': {
    timeline: '7 – 14 Business Days (Longer if Regulated)',
    overviewSteps: [
      'Structure Selection (Prescribed Company, SPV, Operating, or Regulated)',
      'Name Reservation & Registrar KYC / Nexus Verification (DIFC / ADGM)',
      'Submit Electronic Incorporation Application & Articles of Association',
      'Receive Common-Law Certificate, Commercial License & FTA Tax ID',
    ],
    requiredDocs: [
      'Certified Passports, CVs & Proof of Address of Directors & UBOs',
      'Group Ownership Chart & Source-of-Wealth / Nexus Proof (for SPVs)',
      'DIFC / ADGM Registered Office or Corporate Service Provider Letter',
      'DFSA / FSRA Regulatory Business Plan (only if Financial Services)',
    ],
  },
  'united-arab-emirates::3': {
    timeline: '6 – 12 Weeks',
    overviewSteps: [
      'Secure Securities and Commodities Authority (SCA) & DED Preliminary Approval',
      'Draft Founders’ Agreement, Articles & Share Subscription Prospectus',
      'Deposit Minimum Statutory Capital in UAE Escrow Bank Account',
      'Convene Constitutive General Assembly & Obtain Commercial Registration',
    ],
    requiredDocs: [
      'Founders’ Committee KYC, Attested Corporate Profiles & Feasibility Study',
      'Draft Articles of Association & Capital Valuation Report',
      'UAE Bank Capital Escrow Confirmation (AED 5M PrJSC / AED 30M PJSC)',
      'SCA & Ministry of Economy Approvals',
    ],
  },
  'united-arab-emirates::4': {
    timeline: '4 – 7 Business Days',
    overviewSteps: [
      'Confirm Professional Activity & Appoint UAE Local Service Agent (if Foreign)',
      'Reserve Trade Name & Obtain DED Initial Approval',
      'Notarize Civil Partnership / Local Service Agent Agreement',
      'Finalize Office Lease & Receive Professional Trade License',
    ],
    requiredDocs: [
      'Passports, Visa / Emirates ID & Professional Qualification Degrees of Owners',
      'Local Service Agent Emirates ID & Signed Agency Agreement',
      'Registered Commercial Office Lease (Ejari)',
    ],
  },
  'united-arab-emirates::5': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Verify Partner Eligibility (UAE Nationals for Mainland General Partners)',
      'Reserve Trade Name & Obtain DED Initial Approval',
      'Notarize Partnership Memorandum & Register Commercial Lease',
      'Issue Commercial Trade License & FTA Tax Profile',
    ],
    requiredDocs: [
      'Emirates ID / Passports of All General & Silent Partners',
      'Notarized Partnership Agreement Specifying Capital & Profit Shares',
      'Registered Office Tenancy Contract',
    ],
  },
  'united-arab-emirates::6': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Attest Parent Company Charter & Board Resolution via UAE Embassy & MOFA',
      'Reserve Branch Name & Obtain Ministry of Economy / Free Zone Initial Approval',
      'Appoint Resident Branch Manager & Secure Office Lease',
      'Issue Branch / Representative Office License & FTA Registration',
    ],
    requiredDocs: [
      'MOFA-Attested Parent Certificate of Incorporation, Charter & 2-Year Audits',
      'Attested Parent Board Resolution & Power of Attorney for Branch Manager',
      'Branch Manager Passport & UAE Visa / Emirates ID',
      'Commercial Lease & Bank Guarantee (where required by Mainland Ministry)',
    ],
  },
  'united-arab-emirates::7': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Appoint Licensed Registered Agent (JAFZA, RAK ICC, DIFC, or ADGM)',
      'Complete Enhanced UBO KYC, Source-of-Funds & Name Clearance',
      'Execute Offshore Memorandum / Foundation Charter & By-Laws',
      'Receive Certificate of Incorporation / Foundation Registration',
    ],
    requiredDocs: [
      'Certified Passports, Proof of Address & Bank Reference Letters of Founders/UBOs',
      'Asset Holding Profile & Succession / Council Charter (for Foundations)',
      'Registered Agent Appointment & UAE Registered Address',
    ],
  },

  // =========================================================================
  // SINGAPORE (8 Structures)
  // =========================================================================
  'singapore::0': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'ACRA Name Application & SSIC Activity Code Selection',
      'Appoint Resident Director, Company Secretary & Registered Office',
      'Electronic BizFile+ Incorporation & UEN Issuance',
      'Corporate Bank Onboarding, CorpPass & IRAS Tax Activation',
    ],
    requiredDocs: [
      'Valid Passports, Proof of Address (< 3 months) & Brief CVs of Directors/Shareholders',
      'Signed Director Consent to Act (Form 45) & Shareholding Schedule',
      'Singapore Registered Office Address',
      'Parent Certificate of Incorporation & UBO Chart (if Corporate Shareholder)',
    ],
  },
  'singapore::1': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Reserve Public Company Name on ACRA BizFile+',
      'Appoint Resident Director(s) & Qualified Statutory Company Secretary',
      'Adopt Custom Public Company Constitution & Incorporate via ACRA',
      'Register MAS Prospectus Prior to Any Public Share Offer',
    ],
    requiredDocs: [
      'KYC & Form 45 Consents of All Directors & Qualified Secretary',
      'Custom Public Company Constitution & Capital Structure',
      'Statutory Auditor Appointment Details',
      'Singapore Registered Office Address',
    ],
  },
  'singapore::2': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Appoint MAS-Licensed / Registered Fund Manager & Resident Director',
      'Reserve VCC Name & Draft Umbrella / Sub-Fund Constitution',
      'File VCC Incorporation with ACRA & Register Sub-Funds',
      'Apply for Section 13O / 13U Fund Tax Exemption with MAS',
    ],
    requiredDocs: [
      'MAS Fund Manager Appointment & Regulatory License Confirmation',
      'KYC & Form 45 Consents of Directors & Fund Officers',
      'VCC Constitution & Private Placement Memorandum',
      'Singapore Custodian / Administrator & Registered Office Details',
    ],
  },
  'singapore::3': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Approve LLP Name & Appoint Minimum 2 Partners + Local Manager',
      'Submit Online LLP Registration on ACRA BizFile+',
      'Receive LLP Profile & Unique Entity Number (UEN)',
      'Execute LLP Agreement & Activate IRAS Partner Tax Filing',
    ],
    requiredDocs: [
      'Passports / NRIC & Residential Address Proofs of All Partners & Local Manager',
      'Signed Consent to Act as Local Manager',
      'Singapore Registered Office Street Address',
      'Internal LLP Partnership Agreement',
    ],
  },
  'singapore::4': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Select Partnership Name & Confirm General / Limited Partner Roles',
      'Appoint Local Authorized Manager (if All General Partners Are Foreign)',
      'Register Partnership Electronically on ACRA BizFile+',
      'Open Business Account & Register Partner Tax Profiles',
    ],
    requiredDocs: [
      'ID / Passport Copies & Address Proofs of All Partners',
      'Local Manager Consent (where foreign-owned)',
      'Singapore Business Address & SSIC Activity Codes',
      'Partnership Deed (for Limited Partnerships)',
    ],
  },
  'singapore::5': {
    timeline: '1 – 2 Business Days',
    overviewSteps: [
      'Reserve Business Name on ACRA BizFile+',
      'Verify Singapore Citizen / PR / EntrePass Eligibility (or Local Manager)',
      'Complete Online Registration & Medisave Check (for Locals)',
      'Receive Business Profile & UEN',
    ],
    requiredDocs: [
      'Singpass / NRIC or Passport & Proof of Address of Proprietor',
      'Local Manager KYC (if Proprietor Resides Outside Singapore)',
      'Singapore Principal Business Address',
    ],
  },
  'singapore::6': {
    timeline: '3 – 5 Business Days',
    overviewSteps: [
      'Reserve Branch Name Matching Overseas Parent Corporation',
      'Appoint at Least 1 Ordinarily Resident Authorized Representative',
      'File Foreign Company Registration with ACRA BizFile+',
      'Activate Corporate Bank Account & IRAS Tax Profile',
    ],
    requiredDocs: [
      'Certified Parent Certificate of Incorporation & Constitutional Charter',
      'List of Parent Directors & Memorandum of Appointment for Local Representative',
      'Latest Audited Parent Financial Statements (if required in home country)',
      'Singapore Registered Office Address',
    ],
  },
  'singapore::7': {
    timeline: '1 – 3 Weeks (RO via EnterpriseSG) · 3 – 7 Days (CLG)',
    overviewSteps: [
      'Verify Eligibility (Parent ≥ 3 Years & > $250k Sales for RO; Objects for CLG)',
      'Submit RO Application to Enterprise Singapore or CLG Filing to ACRA',
      'Appoint Chief Representative (RO) or Resident Director & Secretary (CLG)',
      'Receive Approval Letter (RO) or UEN & Apply for Charity Status (CLG)',
    ],
    requiredDocs: [
      'Parent Certificate of Incorporation & Latest Audited Accounts (for RO)',
      'Guarantors’ & Directors’ KYC + Non-Profit Constitution (for CLG)',
      'Singapore Registered Office Address & Activity Scope',
    ],
  },

  // =========================================================================
  // GERMANY (8 Structures — English-first with local terms in brackets once)
  // =========================================================================
  'germany::0': {
    timeline: '3 – 6 Weeks',
    overviewSteps: [
      'Chamber of Industry and Commerce (IHK) Name Clearance & Articles Drafting',
      'Notarial Deed Execution via Civil Law Notary (Notar)',
      'In-Formation Corporate Bank Account & Minimum €12,500 Capital Escrow Deposit',
      'Commercial Register (Handelsregister) Entry, Trade Office & Tax / EU VAT Registration',
    ],
    requiredDocs: [
      'Passports & Residential Address Proofs of Managing Directors & UBOs',
      'Apostilled Parent Registry Extract & Charter (for Corporate Shareholders)',
      'Apostilled Power of Attorney (if Incorporating Remotely)',
      'German Registered Business Address & Bank Capital Deposit Confirmation',
    ],
  },
  'germany::1': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Draft Model Protocol or Custom Articles & Clear Trade Name',
      'Notarize Formation Deed before German Civil Law Notary',
      'Deposit 100% of Subscribed Share Capital (min €1; €1,000+ typical)',
      'Commercial Register Entry, Municipal Trade Office & Tax Registration',
    ],
    requiredDocs: [
      'Valid Passports & Proof of Address of Shareholder(s) & Managing Director',
      'Apostilled Power of Attorney (for Remote Signing)',
      'Bank Confirmation of Full Cash Share Capital Deposit',
      'German Registered Business Address',
    ],
  },
  'germany::2': {
    timeline: '6 – 10 Weeks',
    overviewSteps: [
      'Draft Articles of Association & Appoint Management + 3-Member Supervisory Board',
      'Notarize Incorporation Deed & Complete Statutory Formation Audit',
      'Deposit Minimum €50,000 Share Capital (at least 25% paid-in)',
      'Commercial Register Entry, Trade Registration & Tax / VAT Activation',
    ],
    requiredDocs: [
      'Verified IDs of Founders, Management Board & Supervisory Board Members',
      'Notarized Articles of Association & Formation Audit Report',
      'Bank Confirmation of Paid-In Capital Deposit',
      'German Business Address & Share Register',
    ],
  },
  'germany::3': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Incorporate or Appoint Corporate General Partner Limited Liability Company',
      'Draft Partnership Agreement & Define Limited Partner Liability Sums',
      'Notarize Commercial Register Application for Partnership',
      'Register with Commercial Register, Trade Office & Local Tax Office',
    ],
    requiredDocs: [
      'Commercial Register Extract of General Partner Company',
      'Passports & Address Proofs of All Limited Partners & Managing Directors',
      'Signed Limited Partnership Agreement',
      'German Business Address & Tax Questionnaire',
    ],
  },
  'germany::4': {
    timeline: '1 – 3 Weeks',
    overviewSteps: [
      'Execute Written Partnership Agreement among 2+ Partners',
      'Notarize Commercial Register Application (for Commercial Partnerships)',
      'File Municipal Trade Office Registration',
      'Submit Electronic Tax Registration Questionnaire to Local Tax Office',
    ],
    requiredDocs: [
      'Valid Passports / IDs & Proof of Address of All Partners',
      'Signed Partnership Agreement & Contribution Schedule',
      'German Business Premises Address',
      'Professional Qualifications (for Partnership Companies)',
    ],
  },
  'germany::5': {
    timeline: '1 – 5 Business Days',
    overviewSteps: [
      'Confirm German Residency & Self-Employment Permit (for Non-EU Nationals)',
      'File Trade Registration at Municipal Trade Office (Commercial Traders Only)',
      'Submit Electronic Tax Questionnaire to Local Tax Office',
      'Receive Tax Number & Optional EU VAT ID',
    ],
    requiredDocs: [
      'Valid Passport / ID & German Municipal Address Registration',
      'German Residence / Self-Employment Permit (if Non-EU Citizen)',
      'Professional Degrees / Certifications (for Liberal Professions)',
    ],
  },
  'germany::6': {
    timeline: '3 – 5 Weeks (Autonomous) · 1 – 2 Weeks (Dependent)',
    overviewSteps: [
      'Legalize & Translate Foreign Parent Charter & Registry Extract into German',
      'Appoint Permanent German Branch Representative',
      'Notarize & File Commercial Register Entry (Autonomous Branch)',
      'Complete Municipal Trade Office & Local Tax Office Registration',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Commercial Register Extract & Articles (German Translation)',
      'Parent Board Resolution Establishing German Branch & Representative POA',
      'Passport of Branch Representative & German Office Lease',
    ],
  },
  'germany::7': {
    timeline: '4 – 8 Weeks',
    overviewSteps: [
      'Draft Tax-Exempt Public-Benefit Articles & Pre-Clear with Local Tax Office',
      'Notarize Non-Profit LLC Deed or Hold 7-Member Association Founding Assembly',
      'Register in Commercial Register or Register of Associations',
      'Receive Official Public-Benefit Tax Exemption Notice',
    ],
    requiredDocs: [
      'Draft Articles Compliant with German Fiscal Code Charitable Clauses',
      'Identity Proofs of Founding Members / Directors',
      'Capital Deposit Proof (€25,000 for Non-Profit LLC) or Founding Minutes (Association)',
      'German Registered Address',
    ],
  },

  // =========================================================================
  // CANADA (8 Structures)
  // =========================================================================
  'canada::0': {
    timeline: '2 – 5 Business Days',
    overviewSteps: [
      'Select Non-Resident Friendly Province (ON, BC, AB, QC) & Run Name Search (NUANS)',
      'File Electronic Articles of Incorporation with Provincial Registry',
      'Prepare Minute Book, Bylaws & Individuals with Significant Control (ISC) Register',
      'Register CRA Business Number (BN), GST/HST & Corporate Bank Account',
    ],
    requiredDocs: [
      'Valid Passports & Residential Address Proofs of Directors & 25%+ Shareholders',
      'Provincial Registered Office Street Address (PO Box not accepted)',
      'NUANS / Provincial Name Reservation Report',
      'Parent Company Incorporation Charter (if Foreign Subsidiary)',
    ],
  },
  'canada::1': {
    timeline: '2 – 4 Business Days',
    overviewSteps: [
      'Confirm Minimum 25% Resident Canadian Directors & Run Federal NUANS Search',
      'File Articles of Incorporation with Corporations Canada',
      'Complete Extra-Provincial Registration in Operating Province(s)',
      'Activate CRA Business Number & Federal ISC Ownership Filing',
    ],
    requiredDocs: [
      'Passports / Canadian Residency Proofs of Directors (25% Canadian Resident)',
      'Federal NUANS Name Search Report',
      'Canadian Registered Office Street Address',
      'Shareholder Ownership Schedule & Minute Book Records',
    ],
  },
  'canada::2': {
    timeline: '3 – 6 Business Days',
    overviewSteps: [
      'Confirm Cross-Border Tax Structuring (BC, Alberta, or Nova Scotia)',
      'Reserve ULC Name & Draft Unlimited Liability Articles',
      'File Electronic Incorporation with Provincial Corporate Registry',
      'Obtain CRA Business Number & File US Check-the-Box Election if Applicable',
    ],
    requiredDocs: [
      'Foreign Parent Corporation Charter & Board Resolution',
      'Director Passports & Proof of Address',
      'Provincial Registered & Records Office Address',
      'Cross-Border Tax Structuring Sign-Off',
    ],
  },
  'canada::3': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Verify Provincial Professional Body Approval (Law, CPA, etc.)',
      'Reserve LLP Business Name with Provincial Registry',
      'File Provincial LLP Declaration & Execute Partnership Agreement',
      'Obtain CRA Business Number, GST/HST & Payroll Accounts',
    ],
    requiredDocs: [
      'Professional Licensing Certificates of Partners (where regulated)',
      'IDs & Addresses of Managing Partners',
      'Provincial Business Street Address & LLP Agreement',
    ],
  },
  'canada::4': {
    timeline: '2 – 5 Business Days',
    overviewSteps: [
      'Reserve Partnership Name & Define General vs Limited Partner Terms',
      'File Declaration of Limited / General Partnership with Province',
      'Execute Written Partnership Agreement',
      'Register CRA Business Number & GST/HST Account',
    ],
    requiredDocs: [
      'Identification & Address Details of All General & Limited Partners',
      'Principal Business Address in Registration Province',
      'Signed Partnership Agreement & Capital Schedule',
    ],
  },
  'canada::5': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Confirm Canadian Residency & Conduct Business Name Check',
      'Register Provincial Master Business License / Trade Name',
      'Register for CRA GST/HST (if > C$30k Revenue)',
      'Open Dedicated Canadian Business Account',
    ],
    requiredDocs: [
      'Canadian Government ID & Social Insurance Number (SIN)',
      'Provincial Business Address & Activity Description',
    ],
  },
  'canada::6': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Obtain Foreign Parent Certificate of Good Standing & Name Clearance',
      'Appoint Resident Provincial Agent for Service',
      'File Extra-Provincial Foreign Corporation Registration',
      'Register CRA Non-Resident Business Number & Branch Tax Profile',
    ],
    requiredDocs: [
      'Certified Foreign Parent Certificate of Incorporation & Good Standing',
      'Power of Attorney Appointing Provincial Agent for Service',
      'List of Parent Directors & Canadian Principal Office Address',
    ],
  },
  'canada::7': {
    timeline: '5 – 10 Business Days (Longer for Charity Status)',
    overviewSteps: [
      'Confirm Minimum 3 Directors & Run NUANS Name Search',
      'File Articles under Federal Not-for-Profit Corporations Act (or Provincial Act)',
      'Adopt Member Bylaws & Hold Organizational Board Meeting',
      'Apply to CRA Charities Directorate (Form T2050) if Seeking Charity Status',
    ],
    requiredDocs: [
      'Names & Residential Addresses of Founding Directors (3+)',
      'Statement of Non-Profit Purpose & Member Classes',
      'Canadian Registered Office Address & Bylaws',
    ],
  },

  // =========================================================================
  // AUSTRALIA (8 Structures)
  // =========================================================================
  'australia::0': {
    timeline: '3 – 7 Business Days (+ Director ID)',
    overviewSteps: [
      'Obtain Mandatory ABRS Director IDs & Check ASIC Company Name',
      'Appoint Australian Resident Director & Registered Office',
      'Lodge ASIC Form 201 & Receive Australian Company Number (ACN)',
      'Register ABN, TFN, 10% GST, ATO Public Officer & Bank Account',
    ],
    requiredDocs: [
      'Certified Passports & Secondary Photo IDs for ABRS Director ID',
      'Residential Address Proofs of All Directors & UBOs',
      'Australian Registered Office Address & Resident Director Consent',
      'Foreign Parent Charter & Group Chart (for Subsidiaries)',
    ],
  },
  'australia::1': {
    timeline: '1 – 2 Weeks (+ Director ID)',
    overviewSteps: [
      'Secure Director IDs for 3+ Directors (2 Resident) & 1 Secretary',
      'Draft Custom Public Company Constitution & Reserve Name',
      'Lodge ASIC Incorporation (Form 201) & Appoint Statutory Auditor',
      'Register ABN, TFN, GST & Public Officer with ATO',
    ],
    requiredDocs: [
      'ABRS Director IDs & Signed Consents of 3+ Directors & Company Secretary',
      'Custom Public Company Constitution & Share Capital Allocation',
      'Registered Auditor Consent & Australian Registered Office Address',
    ],
  },
  'australia::2': {
    timeline: '1 – 2 Weeks (+ ACNC Charity Application)',
    overviewSteps: [
      'Obtain Director IDs for 3+ Directors (2 Australian Residents)',
      'Draft Charitable Constitution Prohibiting Profit Distribution',
      'Incorporate Company Limited by Guarantee with ASIC',
      'Register with ACNC & Apply to ATO for Charity / DGR Endorsement',
    ],
    requiredDocs: [
      'Director IDs & Signed Consents of Founding Directors & Members',
      'Non-Profit Constitution with Member Guarantee Clause',
      'Australian Registered Office Address & Charitable Activity Plan',
    ],
  },
  'australia::3': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Draft Partnership Agreement & Select State Registry (for LP / ILP)',
      'Register Business Name & State LP / ILP Certificate',
      'Apply for Partnership ABN, TFN & GST Registration with ATO',
      'Register VC Fund Status (VCLP / ESVCLP) with Innovation Australia if Applicable',
    ],
    requiredDocs: [
      'ID & TFN / Passport Details of All General & Limited Partners',
      'Signed Partnership Deed & Capital Contribution Schedule',
      'Australian Principal Business Address',
    ],
  },
  'australia::4': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Incorporate Corporate Trustee Pty Ltd (Recommended) or Appoint Individual Trustee',
      'Draft & Execute Discretionary / Unit Trust Deed',
      'Pay State Stamp Duty on Trust Deed (where applicable, e.g., NSW / VIC)',
      'Apply for Trust ABN, TFN & Open Dedicated Trust Bank Account',
    ],
    requiredDocs: [
      'KYC of Settlor, Trustee Directors & Named Beneficiaries / Unit Holders',
      'Executed & Stamped Trust Deed with Nominal Settlement Sum',
      'Corporate Trustee ACN (if using Corporate Trustee)',
    ],
  },
  'australia::5': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Confirm Australian Tax Residency & Personal TFN',
      'Apply Online for Australian Business Number (ABN)',
      'Register Business Name with ASIC (if Trading Under Non-Personal Name)',
      'Register for GST (Mandatory if Turnover ≥ A$75,000)',
    ],
    requiredDocs: [
      'Australian Tax File Number (TFN) & Government Photo ID',
      'Australian Residential / Business Address & Activity Description',
    ],
  },
  'australia::6': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Assemble Certified Foreign Parent Charter & Good Standing Certificate',
      'Appoint Australian Resident Local Agent & Registered Office',
      'Lodge ASIC Form 402 & Obtain Australian Registered Body Number (ARBN)',
      'Register Branch ABN, TFN, GST & ATO Public Officer',
    ],
    requiredDocs: [
      'Certified Foreign Parent Certificate of Registration & Constitution',
      'Memorandum of Appointment of Australian Local Agent (Form 418)',
      'List of Parent Directors & Latest Audited Financial Statements',
      'Australian Registered Office Lease / Consent',
    ],
  },
  'australia::7': {
    timeline: '1 – 3 Weeks',
    overviewSteps: [
      'Draft Mining-Only Constitution (NL) or State Association Rules',
      'Obtain Director IDs (NL) or Form 5+ Member Committee (Association)',
      'Lodge Registration with ASIC (NL) or State Fair Trading Office',
      'Obtain ABN, TFN & Relevant Mining / Community Permits',
    ],
    requiredDocs: [
      'Director IDs & Consents (NL) or Founding Committee Details (Association)',
      'Constitution Confined Solely to Mining Purposes (for NL Company)',
      'Australian Registered Office Address',
    ],
  },
};
