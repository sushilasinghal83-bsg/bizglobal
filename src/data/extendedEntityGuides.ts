import type { EntityGuideDetail } from './flagshipEntityGuides';
import type { ComplianceItem } from './types';

/**
 * Per-structure incorporation overview (timeline, concise step headings only, and required documents)
 * for the 10 extended jurisdictions: Netherlands, Estonia, Russia, Hong Kong, China, Thailand,
 * Indonesia, Vietnam, Philippines, and Mauritius.
 *
 * Key format: `${countrySlug}::${entityIndex}` matching exact order in extendedJurisdictions.ts.
 * All local-language terms are translated into English, keeping the official local term in brackets
 * only where first introduced on that country's page.
 */
export const EXTENDED_ENTITY_GUIDES: Record<string, EntityGuideDetail> = {
  // =========================================================================
  // NETHERLANDS (8 Structures)
  // =========================================================================
  'netherlands::0': {
    timeline: '7 – 15 Business Days',
    overviewSteps: [
      'Notarial Due Diligence & Draft Deed of Incorporation',
      'Execution Before Dutch Civil Law Notary (or Apostilled POA)',
      'Chamber of Commerce Trade Register & Beneficial Owner Filing',
      'Tax ID, Value Added Tax (BTW) & Corporate Bank Activation',
    ],
    requiredDocs: [
      'Valid Passports & Proof of Address (< 3 months) for Directors & Beneficial Owners',
      'Apostilled Corporate Charter & Registry Extract (for Foreign Parent Shareholders)',
      'Legalized Power of Attorney (if Incorporating Remotely without Visiting Notary)',
      'Dutch Registered Office Lease Agreement & Proposed Activity Description',
    ],
  },
  'netherlands::1': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Share Capital Verification & Bank Capital Confirmation',
      'Notarial Deed of Incorporation & Two-Tier Governance Charter',
      'Chamber of Commerce Trade Register & Beneficial Owner Entry',
      'Corporate Tax, Value Added Tax & Securities Depository Setup',
    ],
    requiredDocs: [
      'Bank Statement Confirming €45,000 Minimum Paid-Up Capital',
      'Passports & Legalized KYC of Managing and Supervisory Board Members',
      'Notarized Parent Corporate Records & Share Class Schedule',
      'Dutch Business Address Proof & Business Plan',
    ],
  },
  'netherlands::2': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Draft & Sign General Partnership Agreement',
      'Book Chamber of Commerce Registration Appointment',
      'Trade Register Enrollment & Business Identification Number',
      'Automatic Dutch Tax Administration & VAT Activation',
    ],
    requiredDocs: [
      'Valid Photo IDs & Citizen Service Numbers (BSN) of All Partners',
      'Signed General Partnership Agreement Defining Profit Splits & Signing Authority',
      'Dutch Business Premises Lease or Municipal Registration Proof',
    ],
  },
  'netherlands::3': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Draft Limited Partnership Deed (General & Silent Partners)',
      'Chamber of Commerce Trade Register Filing',
      'Beneficial Ownership Register Submission',
      'Tax Administration Registration & Partner Tax Setup',
    ],
    requiredDocs: [
      'Identity & Address Verification of All General and Limited Partners',
      'Executed Limited Partnership Agreement Specifying Capital Commitments',
      'Dutch Registered Office Lease & Activity Overview',
    ],
  },
  'netherlands::4': {
    timeline: '2 – 5 Business Days',
    overviewSteps: [
      'Verify Municipal Residency & Trade Name Availability',
      'In-Person Chamber of Commerce Registration Appointment',
      'Receive Chamber Registration Number',
      'Automatic Value Added Tax ID & Income Tax Enrollment',
    ],
    requiredDocs: [
      'Valid Passport or EU ID Card & Dutch Residence Permit (if Non-EU)',
      'Dutch Citizen Service Number & Municipal Address Extract',
      'Business Address Proof & Service Description',
    ],
  },
  'netherlands::5': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Legalize Foreign Parent Charter & Registry Extract',
      'Appoint Authorized Dutch Branch Representative',
      'Direct Chamber of Commerce Branch Filing (No Notary Deed)',
      'Dutch Tax Administration, VAT & Payroll Activation',
    ],
    requiredDocs: [
      'Apostilled Certificate of Incorporation & Recent Good Standing of Foreign Parent',
      'Foreign Parent Board Resolution Approving Dutch Branch & Representative',
      'Passport & Address Proof of Branch Representative',
      'Dutch Commercial Office Lease Agreement',
    ],
  },
  'netherlands::6': {
    timeline: '10 – 15 Business Days',
    overviewSteps: [
      'Draft Cooperative Articles & Member Liability Rules',
      'Notarial Deed Execution Before Dutch Civil Law Notary',
      'Chamber of Commerce Trade Register & Beneficial Owner Entry',
      'Tax Administration & Corporate Banking Setup',
    ],
    requiredDocs: [
      'KYC & Apostilled Corporate Documents for Minimum 2 Founding Members',
      'Board Member Passports, Address Proofs & Legalized POA',
      'Cooperative Membership & Profit Allocation Terms',
      'Dutch Registered Office Agreement',
    ],
  },
  'netherlands::7': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Define Charitable or Holding Objectives & Board Charter',
      'Execute Notarial Deed of Foundation Formation',
      'Chamber of Commerce & Beneficial Owner Registration',
      'Public Benefit Tax Exemption (ANBI) Application (If Charitable)',
    ],
    requiredDocs: [
      'Passports & Proof of Address of All Initial Board Members',
      'Purpose Statement & Asset Administration Policy (if Trust Holding)',
      'Dutch Registered Office Proof & Legalized POA (if Remote)',
    ],
  },

  // =========================================================================
  // ESTONIA (7 Structures)
  // =========================================================================
  'estonia::0': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Name Check, Legal Address & Local Contact Person Appointment',
      'Online Filing via Electronic Business Register (or Notarized POA)',
      'State Fee Payment & Electronic Registry Approval',
      'Business Banking / Fintech Account & VAT Registration (If Needed)',
    ],
    requiredDocs: [
      'Estonian Electronic Residency Card or Notarized & Apostilled Power of Attorney',
      'Passport Copies & Residential Addresses of Shareholders & Board Members',
      'Licensed Estonian Contact Person & Legal Address Consent (if Board Abroad)',
      'Principal Activity Code (EMTAK) & Share Capital Allocation',
    ],
  },
  'estonia::1': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Open Pre-Incorporation Bank Account & Deposit €25,000 Capital',
      'Register Shares with Estonian Central Securities Depository',
      'Notarize Memorandum, Articles & Supervisory Board Appointments',
      'Commercial Register Incorporation & Tax Board Activation',
    ],
    requiredDocs: [
      'Bank Confirmation of €25,000 Paid-Up Share Capital',
      'Passports & Consents of Management Board and 3+ Supervisory Board Members',
      'Depository Share Registration Notice & Audited Asset Valuation (if Non-Cash)',
      'Estonian Legal Address & Contact Person Engagement',
    ],
  },
  'estonia::2': {
    timeline: '2 – 5 Business Days',
    overviewSteps: [
      'Execute General Partnership Agreement Between Partners',
      'Submit Digital or Notarized Application to Commercial Register',
      'Commercial Register Entry & Registry Code Issuance',
      'Tax and Customs Board Activation',
    ],
    requiredDocs: [
      'Valid Photo IDs & Digital Signatures (or Notarized Consents) of All Partners',
      'Signed Partnership Agreement & Principal Business Activity Code',
      'Estonian Registered Office Address',
    ],
  },
  'estonia::3': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Draft Limited Partnership Agreement & Capital Commitments',
      'File Formation Application with Commercial Register',
      'Registry Code Issuance & Beneficial Owner Declaration',
      'Tax Board Registration & Fund/Bank Onboarding',
    ],
    requiredDocs: [
      'KYC Documents for General Partner(s) and Limited Partner(s)',
      'Executed Limited Partnership Agreement Specifying Contribution Caps',
      'Estonian Legal Address & Licensed Contact Person Consent',
    ],
  },
  'estonia::4': {
    timeline: '1 – 2 Business Days',
    overviewSteps: [
      'Select Trade Name & Activity Code',
      'Submit Online Application via Business Register Portal',
      'Commercial Register Confirmation',
      'Tax Board Income & Social Tax Enrollment',
    ],
    requiredDocs: [
      'Estonian ID Card, Residence Permit, or Electronic Residency Card',
      'Estonian Residential or Business Address',
      'Business Activity Description & Proposed Trade Name',
    ],
  },
  'estonia::5': {
    timeline: '1 – 2 Weeks',
    overviewSteps: [
      'Apostille Foreign Parent Charter & Registry Extract',
      'Appoint EU/EEA or Swiss Resident Branch Manager',
      'File Notarized Branch Application with Commercial Register',
      'Tax Board Registration & Local Payroll Setup',
    ],
    requiredDocs: [
      'Apostilled Certificate of Incorporation, Articles & Good Standing of Parent',
      'Parent Resolution Establishing Estonian Branch & Appointing Manager',
      'Identity Verification & Consent of Resident Branch Manager',
      'Estonian Branch Office Address & Certified Estonian Translations',
    ],
  },
  'estonia::6': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Adopt Memorandum of Association & Articles by Founding Members',
      'File Online or Notarized Application to Commercial Register',
      'Registry Code Issuance & Board Registration',
      'Income Tax Incentive List Application (If Charitable)',
    ],
    requiredDocs: [
      'IDs & Signatures of Minimum 2 Founders (Non-Profit) or 5 Founders (Cooperative)',
      'Signed Memorandum of Association & Articles of Association',
      'Estonian Legal Address & Board Member Consents',
    ],
  },

  // =========================================================================
  // RUSSIA (8 Structures)
  // =========================================================================
  'russia::0': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Draft Charter, Select Activity Codes & Secure Legal Address',
      'Notarize Formation Application (Form R11001) & Foreign Parent POA',
      'Federal Tax Service Registration & Registry Extract Issuance',
      'Bank Account Opening, Charter Capital Deposit & Tax Regime Election',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Registry Extract, Charter & Resolution (Translated into Russian)',
      'Notarized Passport & Russian Tax ID of General Director (plus Work Permit if Foreign)',
      'Landlord Guarantee Letter & Ownership Certificate for Registered Office Address',
      'Company Charter & Share Capital Distribution Schedule',
    ],
  },
  'russia::1': {
    timeline: '3 – 5 Weeks',
    overviewSteps: [
      'Draft Joint-Stock Charter & Select Licensed Share Registrar',
      'Register Primary Share Issuance with Central Bank of Russia',
      'Federal Tax Service Incorporation Filing',
      'Shareholder Register Handover & Corporate Bank Onboarding',
    ],
    requiredDocs: [
      'Apostilled Corporate & Personal KYC of Founding Shareholders',
      'Share Issuance Decision & Agreement with Licensed Independent Registrar',
      'Landlord Guarantee Letter for Registered Office Address',
      'General Director Passport, Consent & Russian Tax ID',
    ],
  },
  'russia::2': {
    timeline: '6 – 10 Weeks',
    overviewSteps: [
      'Approve Public Charter & 5-Member Board of Directors',
      'Register Public Share Prospectus with Central Bank of Russia',
      'Federal Tax Service Public Registry Entry',
      'Licensed Registrar Onboarding, Statutory Audit & Disclosure Setup',
    ],
    requiredDocs: [
      'Founders’ KYC, Corporate Resolutions & Minimum RUB 100,000 Capital Plan',
      'Central Bank Share Prospectus & Governance Code Charter',
      'Board of Directors Consents & Licensed Registrar Contract',
      'Registered Office Lease & Ownership Proof',
    ],
  },
  'russia::3': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Execute Partnership Foundation Agreement',
      'Notarize Registration Application by Founding Partners',
      'Federal Tax Service Unified State Register Filing',
      'Bank Account & Tax Reporting Activation',
    ],
    requiredDocs: [
      'Corporate Extracts or Individual Entrepreneur Certificates of General Partners',
      'Signed Foundation Agreement Defining Liability & Profit Allocation',
      'Registered Legal Address Guarantee Letter',
    ],
  },
  'russia::4': {
    timeline: '3 – 5 Business Days',
    overviewSteps: [
      'Select Economic Activity Codes & Tax Regime (General / Simplified)',
      'Submit Electronic or Notarized Application (Form R21001)',
      'Federal Tax Service Registration Entry',
      'Business Bank Account & Cash Register Setup',
    ],
    requiredDocs: [
      'Russian Passport or Foreign Passport with Permanent/Temporary Residence Permit',
      'Russian Individual Tax Identification Number (INN) & Registered Address',
      'Simplified Tax System Notification (if Electing 6% or 15% Regime)',
    ],
  },
  'russia::5': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Certify Foreign Staff Quota with Chamber of Commerce and Industry',
      'Apostille Parent Corporate Records & Branch Regulations',
      'Apply for Branch Accreditation at Federal Tax Service Inspectorate No. 47',
      'Tax Registration, Bank Account & Currency Control Setup',
    ],
    requiredDocs: [
      'Apostilled Parent Charter, Registry Extract, Tax Residency Certificate & Resolution',
      'Branch Regulations & Notarized Power of Attorney for Head of Branch',
      'Certified Russian Translations of All Foreign Documents',
      'Russian Office Lease Guarantee & Chamber Staff Quota Certification',
    ],
  },
  'russia::6': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Certify Foreign Staff Quota with Chamber of Commerce and Industry',
      'Prepare Non-Commercial Representative Office Regulations & POA',
      'Federal Tax Service Inspectorate No. 47 Accreditation Filing',
      'Tax ID Issuance & Non-Commercial Operating Bank Account',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Incorporation, Good Standing & Tax Residency Certificates',
      'Parent Resolution & Power of Attorney Appointing Head of Representative Office',
      'Certified Russian Translations & Representative Office Regulations',
      'Russian Office Lease Guarantee Letter',
    ],
  },
  'russia::7': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Draft Non-Commercial Charter & Founders’ Decision',
      'Submit Charter & Application to Ministry of Justice for Review',
      'Ministry of Justice Approval & Federal Tax Service Registry Entry',
      'Non-Profit Bank Account & Tax Exemption Setup',
    ],
    requiredDocs: [
      'Identity & Corporate KYC Documents of Founding Members / Donors',
      'Non-Commercial Charter Stating Public, Educational, or Research Objects',
      'Registered Office Guarantee Letter & Executive Head Consent',
    ],
  },

  // =========================================================================
  // HONG KONG (7 Structures)
  // =========================================================================
  'hong-kong::0': {
    timeline: '2 – 4 Business Days',
    overviewSteps: [
      'Company Name Search & Appointment of Licensed Company Secretary',
      'Electronic Filing of Incorporation Form (NNC1) & Articles',
      'Certificate of Incorporation & Business Registration Certificate',
      'Significant Controllers Register & Multi-Currency Bank Onboarding',
    ],
    requiredDocs: [
      'Valid Passports & Residential Address Proofs (< 3 months) of Directors & Shareholders',
      'Corporate Charter & Ownership Chart (if Foreign Corporate Shareholder)',
      'Hong Kong Registered Office Address & Licensed Company Secretary Consent',
      'Share Capital Structure & Principal Business Description',
    ],
  },
  'hong-kong::1': {
    timeline: '1 – 2 Weeks',
    overviewSteps: [
      'Name Clearance & Custom Public Articles of Association Drafting',
      'Appoint Minimum 2 Natural Person Directors & Qualified Secretary',
      'Companies Registry Incorporation & Business Registration Issuance',
      'Share Registrar Setup & Prospectus Compliance (If Public Offering)',
    ],
    requiredDocs: [
      'Passports & Address Proofs of Minimum 2 Individual Directors & Founding Shareholders',
      'Bespoke Public Articles of Association & Secretary Qualification Proof',
      'Hong Kong Registered Office Address & Share Capital Schedule',
    ],
  },
  'hong-kong::2': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Draft Limited Partnership Agreement & Appoint General Partner / Manager',
      'Submit Fund Registration Application to Companies Registry (via HK Law Firm)',
      'Certificate of Registration & Business Registration Certificate',
      'Appoint Responsible Person, Custodian & Hong Kong Auditor',
    ],
    requiredDocs: [
      'KYC of General Partner, Investment Manager & 25%+ Beneficial Owners',
      'Executed Limited Partnership Agreement & Hong Kong Principal Place of Business',
      'HK Solicitor Certificate Confirming Compliance (for Limited Partnership Funds)',
    ],
  },
  'hong-kong::3': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Select Business Trade Name & Hong Kong Street Address',
      'Submit Business Registration Application (Form IRBR1(a)) to IRD',
      'Pay Annual Business Registration Fee & Receive Certificate',
      'Open Local Business Account',
    ],
    requiredDocs: [
      'Hong Kong Identity Card (or Passport + Eligible Visa for Non-Residents)',
      'Hong Kong Residential & Commercial Business Address Proof',
      'Description of Business Nature & Commencement Date',
    ],
  },
  'hong-kong::4': {
    timeline: '10 – 15 Business Days',
    overviewSteps: [
      'Certify Foreign Parent Charter, Incorporation & Latest Accounts',
      'Appoint Hong Kong Resident Authorized Representative',
      'File Non-Hong Kong Company Registration (Form NN1) with Companies Registry',
      'Receive Certificate of Registration & Business Registration Certificate',
    ],
    requiredDocs: [
      'Certified Copy of Foreign Parent Charter, Incorporation Certificate & Latest Audited Accounts',
      'Parent Board Resolution & Hong Kong Authorized Representative Consent',
      'Hong Kong Principal Place of Business Address Proof',
    ],
  },
  'hong-kong::5': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Confirm Strictly Non-Commercial Liaison Scope',
      'File Business Registration Application Directly with Inland Revenue Department',
      'Receive Business Registration Certificate',
      'Open Local Expense-Only Bank Account',
    ],
    requiredDocs: [
      'Certified Foreign Parent Incorporation Certificate & Board Resolution',
      'Passport & Address Proof of Local Representative',
      'Hong Kong Office Lease & Non-Revenue Liaison Statement',
    ],
  },
  'hong-kong::6': {
    timeline: '3 – 4 Weeks',
    overviewSteps: [
      'Draft Non-Profit Objects & Articles of Association (Guarantee Model)',
      'File Incorporation Form (NNC1G) with Companies Registry',
      'Receive Certificate of Incorporation & Appoint Licensed Secretary',
      'Apply for Section 88 Charitable Tax Exemption with Inland Revenue (Optional)',
    ],
    requiredDocs: [
      'Passports & Address Proofs of Minimum 2 Natural Person Directors & Guarantors',
      'Draft Articles with Non-Distribution & Dissolution Asset-Lock Clauses',
      '12-Month Charitable Activity Plan & Budget (for Section 88 Tax Exemption)',
    ],
  },

  // =========================================================================
  // CHINA (7 Structures)
  // =========================================================================
  'china::0': {
    timeline: '4 – 8 Weeks',
    overviewSteps: [
      'Name Pre-Approval, Registered Office Lease & Articles Drafting',
      'Market Regulation Filing & Business License Issuance',
      'Official Company Seals Carving & Public Security Bureau Registration',
      'Foreign Exchange Registration, Tax Setup & Capital + Operating Bank Accounts',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Incorporation Certificate & Bank Reference Letter',
      'Passport Copies of Legal Representative, Director, Supervisor & Beneficial Owners',
      'Commercial Office Lease Agreement & Landlord Property Ownership Certificate',
      'Bilingual Articles of Association & 5-Year Capital Contribution Plan',
    ],
  },
  'china::1': {
    timeline: '5 – 8 Weeks',
    overviewSteps: [
      'Execute Joint Venture Contract & Bilingual Articles of Association',
      'Name Approval & Market Regulation / Foreign Investment Filing',
      'Business License Issuance & Official Company Seals Carving',
      'Foreign Exchange Registration, Tax Activation & Joint Bank Accounts',
    ],
    requiredDocs: [
      'Apostilled Foreign Investor Corporate Records + Chinese Partner Business License',
      'Signed Joint Venture Contract, Governance Board Slate & Profit Split',
      'Commercial Office Lease & Landlord Property Certificate',
      'Passports/IDs of Legal Representative, Directors & Supervisors',
    ],
  },
  'china::2': {
    timeline: '6 – 10 Weeks',
    overviewSteps: [
      'Promoters’ Agreement & Full Paid-In Capital Verification',
      'Inaugural Shareholders’ Meeting & 3+ Member Board Election',
      'Market Regulation Registration & Unified Social Credit License',
      'Company Seals, Tax Bureau Enrollment & Corporate Banking',
    ],
    requiredDocs: [
      'Corporate & Personal KYC of All Promoters (Half Domiciled in China)',
      'Capital Verification Report Confirming Full Paid-In Share Capital',
      'Articles of Association, Board Resolutions & Commercial Lease Proof',
    ],
  },
  'china::3': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Execute Foreign-Invested Partnership Agreement',
      'Name Clearance & Market Regulation Registration Filing',
      'Partnership Business License & Official Seals',
      'Tax Registration, Foreign Exchange Filing & Bank Account',
    ],
    requiredDocs: [
      'Apostilled Corporate/Personal KYC of Foreign and Chinese Partners',
      'Signed Partnership Agreement Defining Managing Partner & Capital Commitments',
      'Commercial Office Lease & Property Certificate',
    ],
  },
  'china::4': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Online Name Verification & Business Scope Selection',
      'Market Regulation Electronic Filing',
      'Business License Issuance & Official Seals Carving',
      'Tax Bureau Activation & Domestic Bank Account Opening',
    ],
    requiredDocs: [
      'Chinese National ID Cards of Shareholders / Individual Operator',
      'Articles of Association (for Domestic LLC) & 5-Year Capital Plan',
      'Commercial Lease Agreement & Landlord Property Certificate',
    ],
  },
  'china::5': {
    timeline: '3 – 5 Weeks',
    overviewSteps: [
      'Legalize Foreign Parent Records (2+ Years Operating History)',
      'Market Regulation Filing for Representative Office Registration Certificate',
      'Official Seals Carving & Chief Representative Certificate',
      'Tax Registration (Deemed Expense Basis) & Local Expense Bank Account',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Incorporation Certificate (≥ 2 Years Old) & Bank Credit Letter',
      'Appointment Letter, Passport & Resume of Chief Representative',
      'Commercial Office Lease Approved for Foreign Representative Office Use',
    ],
  },
  'china::6': {
    timeline: '8 – 16 Weeks',
    overviewSteps: [
      'Sector Regulator Pre-Approval (Banking, Insurance, Aviation, or Energy)',
      'Market Regulation Branch Filing & Operating Fund Verification',
      'Branch Business License & Official Seals',
      'Tax Bureau, Foreign Exchange & Sector Compliance Activation',
    ],
    requiredDocs: [
      'Sector Regulator Preliminary License & Audited Foreign Parent Financials',
      'Apostilled Parent Charter, Resolution & Branch Head Appointment',
      'Proof of Allocated Operating Funds & Commercial Lease',
    ],
  },

  // =========================================================================
  // THAILAND (7 Structures)
  // =========================================================================
  'thailand::0': {
    timeline: '7 – 14 Business Days (4 – 8 Wks if BOI)',
    overviewSteps: [
      'Name Reservation & Memorandum of Association Registration',
      'Statutory Meeting & Company Registration Filing (plus BOI/FBL if Foreign)',
      'Corporate Tax ID & Value Added Tax Registration',
      'Corporate Bank Account, Capital Remittance & Work Permit Setup',
    ],
    requiredDocs: [
      'Passport Copies of Minimum 2 Promoters/Shareholders & Director(s)',
      'Signed Memorandum, Articles & Statutory Meeting Minutes',
      'Registered Office Lease, House Registration Book & Landlord Consent',
      'BOI Investment Project Application or Foreign Business License Dossier (if 100% Foreign)',
    ],
  },
  'thailand::1': {
    timeline: '4 – 8 Weeks',
    overviewSteps: [
      'Name Reservation & Memorandum Filing by 15+ Promoters',
      'Share Subscription & Statutory General Meeting',
      'Public Company Registration with Department of Business Development',
      'Securities Regulator Filing (if Public Offering) & Tax Setup',
    ],
    requiredDocs: [
      'IDs/Passports of 15+ Founding Promoters & 5+ Directors (Half Thai Resident)',
      'Public Memorandum, Articles & Statutory Meeting Minutes',
      'Bank Confirmation of Paid-Up Capital & Registered Office Proof',
    ],
  },
  'thailand::2': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Partnership Name Reservation',
      'Draft Partnership Agreement Designating Unlimited Managing Partner',
      'Department of Business Development Registration',
      'Tax ID & VAT Enrollment with Revenue Department',
    ],
    requiredDocs: [
      'IDs/Passports of All Partners & Managing Partner Consent',
      'Partnership Capital Contribution Schedule & Activity Scope',
      'Registered Office Address Lease & Landlord Consent',
    ],
  },
  'thailand::3': {
    timeline: '2 – 5 Business Days',
    overviewSteps: [
      'Confirm Thai Nationality or Treaty Eligibility',
      'Commercial Registration at Local District or Municipal Office',
      'Revenue Department Personal Tax ID & VAT (if > THB 1.8M)',
      'Business Bank Account Setup',
    ],
    requiredDocs: [
      'Thai National ID Card (or Eligible Treaty Passport) & House Registration',
      'Commercial Premises Lease & Owner Consent',
      'Proposed Trade Name & Business Activity Description',
    ],
  },
  'thailand::4': {
    timeline: '2 – 4 Months (incl. Foreign Business License)',
    overviewSteps: [
      'Apply for Foreign Business License (if Restricted Activity)',
      'Remit Minimum THB 3M Inward Operating Capital',
      'Register Foreign Entity with Department of Business Development',
      'Tax ID, VAT Registration & Local Branch Banking',
    ],
    requiredDocs: [
      'Notarized Foreign Parent Incorporation, Charter & Audited Financials',
      'Power of Attorney Appointing Resident Branch Manager in Thailand',
      'Detailed Project Scope, Technology Transfer Plan & Thai Office Lease',
    ],
  },
  'thailand::5': {
    timeline: '3 – 6 Weeks',
    overviewSteps: [
      'Verify Scope Matches 5 Permitted Non-Revenue Liaison Activities',
      'Register Foreign Juristic Person & Receive Registration Number',
      'Schedule Inward Capital Remittance (THB 2M–3M)',
      'Corporate Bank Account, Tax ID & Foreign Staff Work Permits',
    ],
    requiredDocs: [
      'Notarized Foreign Parent Certificate of Incorporation & Affidavit',
      'Power of Attorney & Passport of Resident Representative Office Manager',
      'Thai Commercial Office Lease & Non-Commercial Activity Declaration',
    ],
  },
  'thailand::6': {
    timeline: '6 – 10 Weeks',
    overviewSteps: [
      'Incorporate Thai Private Limited Company (Min THB 10M Paid-Up Capital)',
      'Prepare Group Affiliate Service Plan & THB 60M Local Spend Budget',
      'Submit International Business Center Application to Revenue Department (and BOI)',
      'Activate Reduced 3%–8% Corporate Tax & Expat 15% Flat Tax Status',
    ],
    requiredDocs: [
      'Thai Company Registration Proof & Bank Evidence of THB 10M Paid-Up Capital',
      'Group Structure Chart Showing Qualifying Foreign & Local Affiliates',
      'Staffing Plan (Min 10 Skilled Staff; 5 for Treasury) & Service Agreements',
    ],
  },

  // =========================================================================
  // INDONESIA (7 Structures)
  // =========================================================================
  'indonesia::0': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Activity Code Verification & Company Name Reservation',
      'Notarial Deed of Establishment & Ministry of Law Decree',
      'Corporate Tax ID & Risk-Based Business Identification Number',
      'Corporate Bank Account, Capital Statement & Investor Stay Permit',
    ],
    requiredDocs: [
      'Passports of 2+ Shareholders, 1 Director & 1 Board Commissioner (plus Foreign Parent Charter if Corp)',
      'Indonesian Tax ID of Local/Resident Director (or Stay Permit Plan)',
      'Commercial Virtual/Physical Office Lease & Zoning Conformity Proof',
      '5-Digit Business Activity Codes & > IDR 10B Investment Plan',
    ],
  },
  'indonesia::1': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Name Reservation & Business Activity Code Selection',
      'Notarial Deed of Establishment & Ministry of Law Approval',
      'Corporate Tax ID Issuance via Directorate General of Taxes',
      'Online Risk-Based Business Identification Number & Bank Account',
    ],
    requiredDocs: [
      'Indonesian National IDs (KTP) & Tax IDs (NPWP) of 2+ Shareholders, Director & Commissioner',
      'Commercial Domicile Lease Agreement',
      'Capital Structure & Business Activity Description',
    ],
  },
  'indonesia::2': {
    timeline: '6 – 12 Weeks',
    overviewSteps: [
      'Amend/Draft Public Articles & Appoint Independent Commissioners',
      'Verify Minimum IDR 3B Paid-Up Capital & Audited Financials',
      'Financial Services Authority (OJK) Registration & Ministry of Law Approval',
      'Indonesia Stock Exchange Listing & Securities Depository Onboarding',
    ],
    requiredDocs: [
      'Audited Financial Statements & Legal Due Diligence Report',
      'Shareholder Register & KYC of 2+ Directors and 2+ Commissioners',
      'Public Offering Prospectus & Underwriter Engagement',
    ],
  },
  'indonesia::3': {
    timeline: '2 – 4 Business Days',
    overviewSteps: [
      'Confirm Micro/Small Business Criteria & Indonesian Citizenship',
      'Online Declaration Filing on Ministry of Law Portal (No Notary)',
      'Receive Electronic Incorporation Certificate & Tax ID',
      'Generate Business Identification Number via Online Portal',
    ],
    requiredDocs: [
      'Indonesian National ID Card & Individual Tax Identification Number',
      'Business Address & Micro/Small Business Capital Declaration',
      'Selected Business Activity Codes',
    ],
  },
  'indonesia::4': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Execute Partnership Deed Before Indonesian Notary',
      'Register Partnership with Ministry of Law Business Registry',
      'Obtain Partnership Tax Identification Number',
      'Issue Business Identification Number via Online Licensing Portal',
    ],
    requiredDocs: [
      'Indonesian National IDs & Tax IDs of Active and Silent Partners',
      'Commercial Office Lease Agreement',
      'Agreed Profit-Sharing & Management Responsibilities',
    ],
  },
  'indonesia::5': {
    timeline: '2 – 3 Weeks',
    overviewSteps: [
      'Apostille Foreign Parent Charter & Letter of Appointment',
      'Submit Representative Office Application via Online Licensing Portal',
      'Obtain Business Identification Number & Tax Registration',
      'Open Local Expense Bank Account & Chief Representative Stay Permit',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Incorporation Certificate, Articles & Letter of Intent',
      'Letter of Appointment & Passport of Chief Representative',
      'Commercial Office Lease in Provincial Capital (e.g., Jakarta)',
    ],
  },
  'indonesia::6': {
    timeline: '4 – 8 Weeks',
    overviewSteps: [
      'Verify Large-Qualification Foreign Engineering/Construction Credentials',
      'Obtain Business Entity Certificate & Online Licensing Portal Registration',
      'Execute Joint Operation Agreement with Qualified Local Partner',
      'Tax Registration, Bank Account & Project Licensing',
    ],
    requiredDocs: [
      'Apostilled Parent Charter, Audited Financials & International Project Track Record',
      'Chief Representative Appointment Letter & Qualification Certificates',
      'Local Joint Operation Partner Credentials & Commercial Office Lease',
    ],
  },

  // =========================================================================
  // VIETNAM (7 Structures)
  // =========================================================================
  'vietnam::0': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Legalize Foreign Investor Records & Secure Commercial Lease',
      'Investment Registration Certificate Application with Planning Dept',
      'Enterprise Registration Certificate & Official Company Seal',
      'Direct Investment Capital Account & 90-Day Capital Infusion',
    ],
    requiredDocs: [
      'Consularly Legalized Foreign Parent Charter, Incorporation & 2-Year Audited Accounts (or Bank Balance Proof)',
      'Passport & Vietnam Residential Address of Legal Representative',
      'Commercial Office Lease & Landlord Land-Use Certificate',
      'Investment Project Proposal & Charter Capital Plan',
    ],
  },
  'vietnam::1': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Align Multi-Member Shareholding & Members’ Council Charter',
      'Obtain Investment Registration Certificate',
      'Obtain Enterprise Registration Certificate & Corporate Seal',
      'Direct Investment Capital Account & Initial Tax Registration',
    ],
    requiredDocs: [
      'Legalized Corporate/Personal KYC & Financial Capacity Proof for All 2–50 Members',
      'Signed Company Charter & Members’ Council Resolution',
      'Passport of Resident Legal Representative & Commercial Lease Proof',
    ],
  },
  'vietnam::2': {
    timeline: '5 – 7 Weeks',
    overviewSteps: [
      'Draft Joint-Stock Charter & Share Class Schedule (3+ Founders)',
      'Investment Registration Certificate Filing',
      'Enterprise Registration Certificate & Company Seal Issuance',
      'Capital Account Funding (Within 90 Days) & Shareholder Register',
    ],
    requiredDocs: [
      'Legalized KYC & Financial Proof for Minimum 3 Founding Shareholders',
      'Board of Management Consents & Resident Legal Representative Passport',
      'Commercial Office Lease & Investment Project Dossier',
    ],
  },
  'vietnam::3': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Draft Partnership Charter & Verify Professional Practice Licenses',
      'File Registration Dossier with Business Registration Office',
      'Receive Enterprise Registration Certificate & Company Seal',
      'Tax Portal Activation & Bank Account Opening',
    ],
    requiredDocs: [
      'IDs/Passports & Professional Practicing Certificates of Unlimited Partners',
      'Signed Partnership Charter & Registered Office Lease',
      'Capital Contribution Schedule',
    ],
  },
  'vietnam::4': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Select Business Lines & Declare Investment Capital',
      'Submit Registration Application to Local Business Registration Office',
      'Receive Enterprise Registration Certificate & Tax Code',
      'Activate Electronic Invoices & Business Bank Account',
    ],
    requiredDocs: [
      'Vietnamese Citizen ID Card of Sole Owner',
      'Registered Business Address Proof',
      'Declared Business Activity Codes & Capital Amount',
    ],
  },
  'vietnam::5': {
    timeline: '3 – 4 Weeks',
    overviewSteps: [
      'Verify Foreign Parent ≥ 1 Year Operating History & Legalize Records',
      'File License Application with Department of Industry and Trade',
      'Receive 5-Year Representative Office License & Official Seal',
      'Tax Code Issuance (Payroll Only) & Operating Expense Account',
    ],
    requiredDocs: [
      'Legalized Foreign Parent Incorporation Certificate & Latest Audited Financials',
      'Appointment Letter, Passport & Lease of Chief Representative',
      'Commercial Office Lease Compliant with Fire & Zoning Rules',
    ],
  },
  'vietnam::6': {
    timeline: '6 – 10 Weeks',
    overviewSteps: [
      'Verify 5-Year Parent History (Branch) or Sign Cooperation Contract (BCC)',
      'Ministry of Industry and Trade / Planning Dept Licensing',
      'Receive Branch License or Project Investment Certificate',
      'Tax Registration, Dedicated Capital Account & Local Compliance',
    ],
    requiredDocs: [
      'Legalized Foreign Parent Incorporation (≥ 5 Years for Branch) & Audited Accounts',
      'Signed Business Cooperation Contract (for BCC) or Branch Charter',
      'Resident Branch Director Appointment & Commercial Office Proof',
    ],
  },

  // =========================================================================
  // PHILIPPINES (8 Structures)
  // =========================================================================
  'philippines::0': {
    timeline: '3 – 6 Weeks',
    overviewSteps: [
      'Name Verification & SEC Digital Incorporation (Articles & Bylaws)',
      'Bank Treasurer-in-Trust Account & Capital Remittance (if Domestic)',
      'District Clearance & Municipal Business Permit',
      'Bureau of Internal Revenue Registration & PEZA/BOI Incentives (Optional)',
    ],
    requiredDocs: [
      'Passports & Tax IDs of Incorporators, Directors, Filipino Corporate Secretary & Resident Treasurer',
      'Apostilled Foreign Parent Charter & Board Resolution (if Corporate Shareholder)',
      'Commercial Office Lease Agreement in Metro Manila, Cebu, or Ecozone',
      'Export Eligibility Statement (≥ 70% Export) or $200k Capital Remittance Proof',
    ],
  },
  'philippines::1': {
    timeline: '3 – 5 Weeks',
    overviewSteps: [
      'Name Reservation & Designate Nominee / Alternate Nominee',
      'SEC One Person Corporation Registration (No Bylaws Needed)',
      'District Clearance & Municipal Business Permit',
      'Bureau of Internal Revenue Tax ID, Invoices & Bank Account',
    ],
    requiredDocs: [
      'Passport & Tax ID of Single Stockholder + Written Consents of Nominee & Alternate Nominee',
      'Appointment of Filipino Resident Corporate Secretary & Treasurer',
      'Commercial Office Lease Agreement',
    ],
  },
  'philippines::2': {
    timeline: '3 – 5 Weeks',
    overviewSteps: [
      'Draft & Notarize Articles of Partnership',
      'Register with Securities and Exchange Commission',
      'Secure District Clearance & Municipal Business Permit',
      'Bureau of Internal Revenue Registration & Books of Accounts',
    ],
    requiredDocs: [
      'IDs/Passports & Tax IDs of All General and Limited Partners',
      'Notarized Articles of Partnership & Capital Contribution Proof',
      'Professional Licenses (for General Professional Partnerships) & Office Lease',
    ],
  },
  'philippines::3': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Business Name Registration with Department of Trade and Industry',
      'District Clearance & Municipal Business Permit',
      'Bureau of Internal Revenue Certificate of Registration',
      'Invoice Printing Authority & Business Bank Account',
    ],
    requiredDocs: [
      'Government-Issued Philippine ID & Tax Identification Number',
      'DTI Business Name Certificate & Commercial Lease Contract',
      'Local Fire & Sanitary Clearance',
    ],
  },
  'philippines::4': {
    timeline: '5 – 8 Weeks',
    overviewSteps: [
      'Apostille Foreign Parent Charter, Audited Financials & Resident Agent POA',
      'Remit Assigned Capital ($200k Domestic or Export-Exempt) to Local Bank',
      'Obtain SEC License to Transact Business in the Philippines',
      'Municipal Business Permit, BIR Registration & Securities Deposit',
    ],
    requiredDocs: [
      'Apostilled Foreign Parent Incorporation, Bylaws, Board Resolution & Latest Audited FS',
      'Bank Inward Remittance Certificate for Assigned Capital',
      'Resident Agent Acceptance & Philippine Commercial Lease',
    ],
  },
  'philippines::5': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Apostille Parent Corporate Documents & Non-Revenue Liaison Resolution',
      'Remit Initial $30,000 Operating Funds to Philippine Bank',
      'Obtain SEC License to Operate Representative Office',
      'Municipal Business Permit & BIR Non-Taxable Registration',
    ],
    requiredDocs: [
      'Apostilled Parent Charter, Audited Financials & Board Resolution',
      'Bank Certificate Confirming $30,000 Inward Operating Remittance',
      'Resident Agent Appointment & Commercial Office Lease',
    ],
  },
  'philippines::6': {
    timeline: '6 – 10 Weeks',
    overviewSteps: [
      'Secure Board of Investments Endorsement Confirming APAC Affiliates',
      'Remit Required Initial Capital ($50k RHQ / $200k ROHQ)',
      'Obtain SEC License & Regional Headquarters Registration',
      'Municipal Permit, BIR Registration & Expat Visa Processing',
    ],
    requiredDocs: [
      'Apostilled Parent Charter & Proof of Affiliates Across Asia-Pacific',
      'Bank Inward Remittance Certificate & Resident Agent Consent',
      'BOI Endorsement & Philippine Office Lease',
    ],
  },
  'philippines::7': {
    timeline: '4 – 6 Weeks',
    overviewSteps: [
      'Draft Non-Stock Articles, Bylaws & List of Trustees / Contributors',
      'File Registration with Securities and Exchange Commission',
      'Municipal Permit & BIR Non-Profit Tax Registration',
      'Apply for Tax-Exempt Certification (If Charitable Foundation)',
    ],
    requiredDocs: [
      'IDs & Tax IDs of 5–15 Founding Trustees',
      'Bank Certificate Confirming PHP 1M Contribution (for Foundations)',
      'Statement of Non-Profit Modus Operandi & Office Address Proof',
    ],
  },

  // =========================================================================
  // MAURITIUS (8 Structures)
  // =========================================================================
  'mauritius::0': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Appoint Licensed Management Company & Conduct KYC / Name Reservation',
      'Incorporate Company with Registrar & Apply for Global Business License',
      'Financial Services Commission License Issuance & Local Directors Onboarding',
      'Mauritian Corporate Bank Account, Tax ID & Tax Residence Certificate',
    ],
    requiredDocs: [
      'Certified Passports, Proof of Address (< 3 months) & Bank/Professional References for UBOs',
      '3-Year Business Plan, Projected Financials & Core Income Activity Substance Plan',
      'Certified Foreign Parent Charter & Group Structure Chart (if Corporate Shareholder)',
      'Consents of Minimum 2 Resident Mauritian Directors & Company Secretary',
    ],
  },
  'mauritius::1': {
    timeline: '3 – 7 Business Days',
    overviewSteps: [
      'Name Reservation via Corporate & Business Registration Portal',
      'File Incorporation Forms with Minimum 1 Mauritian Resident Director',
      'Receive Certificate of Incorporation & Business Registration Number',
      'Mauritius Revenue Authority Tax/VAT Setup & Local Bank Account',
    ],
    requiredDocs: [
      'Certified Passports & Address Proofs of Shareholders & Directors',
      'Consent of Minimum 1 Mauritian Resident Director',
      'Mauritius Registered Office Address & Principal Activity Description',
    ],
  },
  'mauritius::2': {
    timeline: '5 – 10 Business Days',
    overviewSteps: [
      'Appoint Licensed Mauritian Registered Agent & Reserve Name',
      'Confirm Central Management & Control Remains Outside Mauritius',
      'Register with Registrar & Obtain FSC Authorization Letter',
      'Open Offshore / Mauritian Multi-Currency Bank Account',
    ],
    requiredDocs: [
      'Certified Passports, Address Proofs & Source-of-Funds of All Foreign UBOs',
      'Business Profile Confirming Foreign-Sourced Activities & Non-Resident Management',
      'Registered Agent Consent & Foreign Director Consents',
    ],
  },
  'mauritius::3': {
    timeline: '2 – 4 Weeks',
    overviewSteps: [
      'Structure Umbrella Charter & Segregated Cell / Sub-Fund Constitution',
      'Incorporate Vehicle & File FSC Global Business / Fund Authorization',
      'Appoint Fund Administrator, Custodian, Auditor & 2 Resident Directors',
      'Open Segregated Cell Bank Accounts & Tax Residence Setup',
    ],
    requiredDocs: [
      'Private Placement Memorandum / Constitution & Sub-Fund Investment Mandates',
      'Full AML/KYC Dossier of Fund Sponsors, Investment Manager & 25%+ UBOs',
      'Agreements with FSC-Licensed Management Company & Local IFRS Auditor',
    ],
  },
  'mauritius::4': {
    timeline: '7 – 12 Business Days',
    overviewSteps: [
      'Draft Limited Partnership or LLP Agreement & Elect Legal Personality',
      'Register with Registrar of Companies (and FSC if Global Business)',
      'Receive Certificate of Registration & Business Registration Number',
      'Tax Registration & Multi-Currency Banking Setup',
    ],
    requiredDocs: [
      'Certified KYC & Source-of-Funds of General/Designated and Limited Partners',
      'Executed Partnership Agreement & Mauritian Registered Office Address',
      'FSC Management Company Mandate (if Holding a Global Business License)',
    ],
  },
  'mauritius::5': {
    timeline: '1 – 3 Business Days',
    overviewSteps: [
      'Verify Mauritian Residency or Investor Occupation Permit',
      'Register Business Name with Corporate & Business Registration Dept',
      'Receive Business Registration Card & Number',
      'Mauritius Revenue Authority Income Tax & VAT Setup (If Applicable)',
    ],
    requiredDocs: [
      'Mauritian National ID Card (or Passport + Valid Occupation Permit)',
      'Proof of Residential & Business Premises Address in Mauritius',
      'Nature of Trade / Consulting Activity',
    ],
  },
  'mauritius::6': {
    timeline: '7 – 14 Business Days',
    overviewSteps: [
      'Certify Foreign Parent Charter, Incorporation & Board Resolution',
      'Appoint 2 Mauritian Resident Authorized Agents',
      'Register Foreign Company Under Companies Act Within 1 Month',
      'Tax Registration with Mauritius Revenue Authority & Local Banking',
    ],
    requiredDocs: [
      'Certified Copy of Foreign Parent Certificate of Incorporation & Constitution',
      'Parent Board Resolution & Consents of 2 Resident Authorized Agents',
      'Mauritius Place of Business Address Proof',
    ],
  },
  'mauritius::7': {
    timeline: '7 – 14 Business Days',
    overviewSteps: [
      'Draft Trust Deed or Foundation Charter Naming Beneficiaries & Purpose',
      'Appoint Qualified Licensed Trustee or Resident Foundation Council',
      'Register Foundation with Registrar (Trusts Remain Private)',
      'Asset Settlement & Private Banking / Custody Onboarding',
    ],
    requiredDocs: [
      'Certified KYC, Proof of Address & Source-of-Wealth of Settlor / Founder',
      'Executed Trust Deed or Foundation Charter & Letter of Wishes',
      'Licensed Mauritian Trustee / Secretary Consent',
    ],
  },
};

/**
 * Tailored statutory tax, indirect tax, payroll, audit, and regulatory compliance calendars
 * with exact due dates and penalties for all 10 extended jurisdictions.
 */
export const EXTENDED_COMPLIANCE_ITEMS: Record<string, ComplianceItem[]> = {
  netherlands: [
    {
      obligation: 'Corporate Income Tax Return (Vennootschapsbelasting)',
      authority: 'Dutch Tax Administration',
      frequency: 'Annual',
      statutoryDeadline: 'Within 5 months of FY end (June 1 for Dec 31 FY; extendable up to 11 months via tax advisor)',
      applicability: 'All Dutch resident companies & branches (19% up to €200k; 25.8% above)',
      penaltyNote: 'Default fine up to €5,514 plus annual statutory tax interest (8%–10% range).',
    },
    {
      obligation: 'Value Added Tax (BTW) & EU Sales Listings (ICP)',
      authority: 'Dutch Tax Administration',
      frequency: 'Quarterly (or Monthly)',
      statutoryDeadline: 'Last day of the month following each calendar quarter (Apr 30, Jul 31, Oct 31, Jan 31)',
      applicability: 'All VAT-registered Dutch businesses (21% standard / 9% reduced / 0% EU B2B exports)',
      penaltyNote: '€68 late filing fine plus 3% late payment penalty (up to €5,514).',
    },
    {
      obligation: 'Annual Financial Statements Filing (SBR Digital)',
      authority: 'Netherlands Chamber of Commerce',
      frequency: 'Annual',
      statutoryDeadline: 'Prepared within 5 months (+5 mo extension); filed within 8 days of adoption (max 12 months post-FY)',
      applicability: 'All Dutch private & public limited companies (micro/small entities file abridged balance sheet)',
      penaltyNote: 'Economic offense fines and heightened personal director liability in bankruptcy.',
    },
    {
      obligation: 'Payroll Wage Tax & Social Security Returns (Loonheffingen)',
      authority: 'Dutch Tax Administration',
      frequency: 'Monthly',
      statutoryDeadline: 'Last day of the month following the wage tax period',
      applicability: 'Entities employing staff or paying customary director salary in the Netherlands',
      penaltyNote: 'Late filing & payment penalties up to 3%–10% plus personal director liability notice.',
    },
    {
      obligation: 'Ultimate Beneficial Owner (UBO) Register & Dividend Withholding Tax',
      authority: 'Chamber of Commerce & Dutch Tax Administration',
      frequency: 'Event-Driven / Within 1 Month of Dividend',
      statutoryDeadline: 'UBO updated within 7 days of change; 15% Dividend Tax return within 1 month of distribution',
      applicability: 'All Dutch entities (0% dividend withholding under Participation Exemption / qualifying DTAAs)',
      penaltyNote: 'Administrative sanctions up to €25,750 for non-disclosure of 25%+ beneficial owners.',
    },
    {
      obligation: 'Statutory Audit & Transfer Pricing Documentation',
      authority: 'Registered Dutch Auditor & Tax Administration',
      frequency: 'Annual / Contemporaneous',
      statutoryDeadline: 'Audit prior to shareholder adoption; TP Master/Local File if group revenue ≥ €50M',
      applicability: 'Audit required if exceeding 2 of 3 thresholds: Revenue €15M, Assets €7.5M, Staff 50',
      penaltyNote: 'Reversal of burden of proof in tax disputes and arm’s-length profit adjustments.',
    },
  ],

  estonia: [
    {
      obligation: 'Annual Financial Report (Majandusaasta aruanne)',
      authority: 'Estonian Commercial Register',
      frequency: 'Annual',
      statutoryDeadline: 'Within 6 months of financial year-end (June 30 for standard calendar year)',
      applicability: 'Mandatory for ALL Estonian companies—even dormant or zero-revenue entities',
      penaltyNote: 'Court fines (€200–€3,200) and compulsory registry deletion after overdue notice.',
    },
    {
      obligation: 'Combined Income, Social & Distributed Profit Tax Return (Form TSD)',
      authority: 'Estonian Tax and Customs Board',
      frequency: 'Monthly (When Applicable)',
      statutoryDeadline: '10th day of the following calendar month',
      applicability: 'Required whenever paying salaries, dividends (22/78 rate), fringe benefits, or non-business expenses',
      penaltyNote: 'Daily late payment interest (0.06% per day / ~21.9% p.a.) and administrative penalties.',
    },
    {
      obligation: 'Value Added Tax Return (Käibedeklaratsioon, Form KMD) & EU Sales Report (VD)',
      authority: 'Estonian Tax and Customs Board',
      frequency: 'Monthly',
      statutoryDeadline: '20th day of the following calendar month',
      applicability: 'Mandatory once annual taxable Estonian turnover exceeds €40,000 (24% standard VAT)',
      penaltyNote: 'Late interest (0.06%/day), VAT number deregistration, and penalties up to €3,200.',
    },
    {
      obligation: 'Beneficial Ownership & Licensed Contact Person Maintenance',
      authority: 'Estonian Commercial Register',
      frequency: 'Ongoing / Annual Verification',
      statutoryDeadline: 'Updated within 30 days of ownership change; reconfirmed in Annual Report',
      applicability: 'All Estonian entities; Contact Person mandatory if Management Board resides outside Estonia',
      penaltyNote: 'Fines up to €32,000 and registry strike-off for lacking a valid licensed Contact Person.',
    },
    {
      obligation: 'Statutory Audit or Financial Review',
      authority: 'Licensed Estonian Sworn Auditor',
      frequency: 'Annual',
      statutoryDeadline: 'Completed before filing the Annual Financial Report (June 30)',
      applicability: 'Audit if 2 of 3: Revenue > €5M, Assets > €2.5M, Staff > 50 (Review if > €2M / €1M / 24)',
      penaltyNote: 'Business Register rejects Annual Reports submitted without required auditor report.',
    },
    {
      obligation: 'Employment Register & Social Tax Payroll Contributions',
      authority: 'Estonian Tax and Customs Board',
      frequency: 'Prior to Work Start / Monthly',
      statutoryDeadline: 'Employee registered before first day of work; 33% Social Tax remitted by 10th of next month',
      applicability: 'Companies employing staff physically working in Estonia',
      penaltyNote: 'Penalties up to €3,200 per unregistered employee plus back-assessed social contributions.',
    },
  ],

  russia: [
    {
      obligation: 'Corporate Profit Tax Return (Deklaratsiya po nalogu na pribyl)',
      authority: 'Federal Tax Service of Russia',
      frequency: 'Annual + Quarterly / Monthly Advances',
      statutoryDeadline: 'Annual return by March 25 (tax payment by March 28); Quarterly by 25th of following month',
      applicability: 'All general-regime companies (25% standard CIT; 5% accredited IT; reduced SEZ rates)',
      penaltyNote: '5% of unpaid tax per month (capped at 30%) plus daily Central Bank key-rate penalty interest.',
    },
    {
      obligation: 'Electronic Value Added Tax Return (NDS — 20%)',
      authority: 'Federal Tax Service of Russia',
      frequency: 'Quarterly (Mandatory Electronic)',
      statutoryDeadline: '25th day of the month following each quarter (Apr 25, Jul 25, Oct 25, Jan 25); paid in 3 monthly thirds',
      applicability: 'All standard-regime businesses and simplified-regime firms above statutory VAT threshold',
      penaltyNote: 'Paper filings are deemed invalid; corporate bank accounts can be frozen after 20 days late.',
    },
    {
      obligation: 'Annual Statutory Financial Statements (Bukhgalterskaya otchetnost)',
      authority: 'Federal Tax Service (State Financial Information Resource)',
      frequency: 'Annual',
      statutoryDeadline: 'March 31 of the following year (electronic submission mandatory)',
      applicability: 'All Russian legal entities; statutory audit report due within 10 business days of audit date (by Dec 31)',
      penaltyNote: 'Administrative fines on company & General Director plus disqualification risk for repeat breaches.',
    },
    {
      obligation: 'Payroll Personal Income Tax (6-NDFL) & Unified Social Contributions (RSV)',
      authority: 'Federal Tax Service & Social Fund of Russia',
      frequency: 'Monthly Remittance / Quarterly Filings',
      statutoryDeadline: 'Notifications by 25th (remit by 28th); Quarterly 6-NDFL & RSV by 25th of month after quarter',
      applicability: 'Every Russian entity with employees (including sole General Director on payroll)',
      penaltyNote: '20% withholding penalty on unremitted payroll taxes and bank account block.',
    },
    {
      obligation: 'Currency Control & Cross-Border Contract Registration',
      authority: 'Authorized Russian Bank & Federal Tax Service',
      frequency: 'Per Cross-Border Contract / Ongoing',
      statutoryDeadline: 'Contract registration for imports ≥ RUB 3M or exports ≥ RUB 10M; supporting docs within 15 business days',
      applicability: 'Russian entities conducting cross-border trade, intercompany loans, or dividend remittances',
      penaltyNote: 'Heavy currency control fines ranging from 5% to 40% of non-compliant transaction amounts.',
    },
    {
      obligation: 'Controlled Foreign Company (CFC) & Beneficial Owner Records',
      authority: 'Federal Tax Service of Russia',
      frequency: 'Annual / Ongoing',
      statutoryDeadline: 'Corporate CFC notification by March 20; Beneficial Owner register maintained & updated annually',
      applicability: 'Russian entities with 25%+ beneficial owners or foreign subsidiaries',
      penaltyNote: 'Fines up to RUB 500,000 for missed CFC filings or failure to disclose beneficial ownership.',
    },
  ],

  'hong-kong': [
    {
      obligation: 'Annual Return (Form NAR1)',
      authority: 'Companies Registry',
      frequency: 'Annual',
      statutoryDeadline: 'Within 42 days after the company’s incorporation anniversary date',
      applicability: 'Mandatory for all Hong Kong Private & Public Limited Companies',
      penaltyNote: 'Escalating registration fees from HK$870 up to HK$3,480 plus court prosecution fines up to HK$50,000.',
    },
    {
      obligation: 'Profits Tax Return (Form BIR51) & Audited Financial Statements',
      authority: 'Inland Revenue Department',
      frequency: 'Annual',
      statutoryDeadline: '1 month from issue (first return ~18 months post-setup; block extensions via CPA up to Nov 15 / Aug 15)',
      applicability: 'All Hong Kong companies (8.25% first HK$2M; 16.5% above; 0% qualifying offshore income)',
      penaltyNote: 'Estimated assessments, surcharges up to 10%, and penalties up to 3× tax undercharged.',
    },
    {
      obligation: 'Mandatory Annual Statutory CPA Audit',
      authority: 'Hong Kong Practising CPA & Inland Revenue Department',
      frequency: 'Annual',
      statutoryDeadline: 'Completed prior to Profits Tax Return submission and Annual General Meeting',
      applicability: 'Mandatory for EVERY active Hong Kong incorporated company regardless of turnover',
      penaltyNote: 'Profits Tax Return cannot be properly filed without audited accounts under HK Companies Ordinance.',
    },
    {
      obligation: 'Business Registration Certificate (BRC) Renewal',
      authority: 'Inland Revenue Department',
      frequency: 'Annual (or 3-Year Cycle)',
      statutoryDeadline: 'Within 1 month before or after expiry date on current Business Registration Certificate',
      applicability: 'All active companies, branches, partnerships, and representative offices in Hong Kong',
      penaltyNote: 'HK$300 late surcharge plus prosecution penalties up to HK$5,000.',
    },
    {
      obligation: 'Employer’s Return (Form BIR56A / IR56B) & Mandatory Provident Fund (MPF)',
      authority: 'Inland Revenue Department & MPF Trustees',
      frequency: 'Monthly (MPF) / Annual (Employer Return)',
      statutoryDeadline: 'MPF contributions by 10th of next month; Employer’s Return within 1 month of April 1 issue',
      applicability: 'Employers with Hong Kong-based employees (5% employer + 5% employee MPF capped at HK$1,500/mo)',
      penaltyNote: '5% MPF surcharge and criminal liability for unpaid employee retirement contributions.',
    },
    {
      obligation: 'Significant Controllers Register (SCR) & Foreign-Sourced Income (FSIE) Substance',
      authority: 'Companies Registry & Inland Revenue Department',
      frequency: 'Ongoing / Annual with Tax Return',
      statutoryDeadline: 'SCR updated within 7 days of 25%+ controller change; FSIE disclosures filed annually with BIR51',
      applicability: 'All HK companies (FSIE applies to multinational groups receiving offshore passive income)',
      penaltyNote: 'HK$25,000 fine + HK$700/day for SCR defaults; 16.5% tax on non-compliant offshore passive income.',
    },
  ],

  china: [
    {
      obligation: 'Corporate Income Tax (Qiye Suodeshui) Provisional & Annual Reconciliation',
      authority: 'State Taxation Administration',
      frequency: 'Quarterly Provisional + Annual Reconciliation',
      statutoryDeadline: 'Quarterly within 15 days after quarter end; Annual Reconciliation by May 31',
      applicability: 'All resident companies & WFOEs (25% standard; 15% High-Tech; 5% Small Low-Profit ≤ RMB 3M)',
      penaltyNote: '0.05% daily late payment surcharge (~18.25% p.a.) plus tax credit rating downgrade.',
    },
    {
      obligation: 'Value Added Tax (Zengzhishui) & Official Tax Invoice (Fapiao) Filings',
      authority: 'State Taxation Administration',
      frequency: 'Monthly (General Taxpayer) / Quarterly (Small-Scale)',
      statutoryDeadline: '15th day of the following month (extended if statutory public holiday)',
      applicability: 'All revenue-generating entities (13% goods, 9% transport/real estate, 6% services; 1%–3% small-scale)',
      penaltyNote: 'Daily interest surcharges, blocked tax invoice issuance, and fines up to RMB 10,000.',
    },
    {
      obligation: 'Mandatory Annual Statutory CPA Audit',
      authority: 'Chinese Licensed Certified Public Accountant',
      frequency: 'Annual',
      statutoryDeadline: 'Completed by April 30 (ahead of May 31 Tax Reconciliation & June 30 Joint Report)',
      applicability: 'Mandatory for all Foreign-Invested Enterprises (WFOEs, Joint Ventures, and Branches)',
      penaltyNote: 'Required by banks and foreign exchange regulators before approving offshore dividend repatriation.',
    },
    {
      obligation: 'Joint Annual Corporate & Foreign Investment Report',
      authority: 'State Administration for Market Regulation & Ministry of Commerce',
      frequency: 'Annual',
      statutoryDeadline: 'January 1 – June 30 each year via National Enterprise Credit Information System',
      applicability: 'All companies, WFOEs, Joint Ventures, and Representative Offices in China',
      penaltyNote: 'Inclusion on the Abnormal Operations Blacklist, restricting banking, tenders, and director travel.',
    },
    {
      obligation: 'Individual Income Tax Withholding & Social Insurance / Housing Fund',
      authority: 'State Taxation Administration & Municipal Social Security Bureaus',
      frequency: 'Monthly',
      statutoryDeadline: '15th day of the following month for payroll withholding & social welfare contributions',
      applicability: 'All employers in China hiring local or foreign staff',
      penaltyNote: '0.05% daily late interest plus 50%–300% penalties for under-withheld payroll taxes.',
    },
    {
      obligation: 'Foreign Exchange Registration & 5-Year Capital Contribution Tracking',
      authority: 'State Administration of Foreign Exchange (SAFE) & Market Regulation',
      frequency: 'Ongoing / Annual Foreign Equity Report',
      statutoryDeadline: 'Annual FDI Equity Confirmation by June 30; Capital fully paid within 5 years of incorporation',
      applicability: 'All Foreign-Invested Enterprises under China’s revised 2024 Company Law',
      penaltyNote: 'Restrictions on cross-border capital/dividend transfers and administrative fines for unpaid capital.',
    },
  ],

  thailand: [
    {
      obligation: 'Corporate Income Tax Returns (Mid-Year Form PND 51 & Annual Form PND 50)',
      authority: 'Revenue Department of Thailand',
      frequency: 'Half-Yearly & Annual',
      statutoryDeadline: 'Mid-Year PND 51 within 2 months of mid-year; Annual PND 50 within 150 days of FY end',
      applicability: 'All registered companies & foreign branches (20% standard; SME tiered 0%–15%; BOI 0% holiday)',
      penaltyNote: '20% surcharge if mid-year profit underestimated by > 25% plus 1.5% monthly interest.',
    },
    {
      obligation: 'Value Added Tax Return (Form PP 30 — 7%)',
      authority: 'Revenue Department of Thailand',
      frequency: 'Monthly',
      statutoryDeadline: '15th of following month (extended to 23rd via e-Filing)',
      applicability: 'Mandatory once annual turnover exceeds THB 1.8 million (or voluntary; 0% on qualifying exports)',
      penaltyNote: 'Surcharge of 1.5% per month plus penalties up to 100%–200% of underpaid VAT.',
    },
    {
      obligation: 'Monthly Withholding Tax Returns (Forms PND 1, 3, 53 & 54)',
      authority: 'Revenue Department of Thailand',
      frequency: 'Monthly',
      statutoryDeadline: '7th of following month (extended to 15th via e-Filing)',
      applicability: 'All Thai companies paying salaries (PND 1), local vendors (PND 3/53), or foreign services (PND 54)',
      penaltyNote: 'THB 100–200 filing fine per form plus 1.5% monthly surcharge on unremitted tax.',
    },
    {
      obligation: 'Mandatory Annual CPA Audit, AGM & Financial Statements Filing',
      authority: 'Department of Business Development (DBD e-Filing)',
      frequency: 'Annual',
      statutoryDeadline: 'AGM within 4 months of FY end; Audited accounts & shareholder list (BOJ 5) within 1 month of AGM',
      applicability: 'Mandatory for ALL Thai Limited Companies—including dormant and BOI-promoted companies',
      penaltyNote: 'DBD late filing fines up to THB 50,000 on both company and managing directors.',
    },
    {
      obligation: 'Social Security Fund Contributions (Form SPS 1-10)',
      authority: 'Social Security Office of Thailand',
      frequency: 'Monthly',
      statutoryDeadline: '15th of following month (extended to 22nd via e-Payment)',
      applicability: 'All employers with 1+ employees in Thailand (5% employer + 5% employee up to wage cap)',
      penaltyNote: '2% monthly late surcharge on overdue social security contributions.',
    },
    {
      obligation: 'Board of Investment (BOI) Annual Performance & Foreign Work Permit Reporting',
      authority: 'Board of Investment & Department of Employment',
      frequency: 'Annual / 90-Day Visa Check-In',
      statutoryDeadline: 'BOI Annual Report by July 31; Foreign staff 90-day immigration notifications',
      applicability: 'BOI-promoted enterprises and companies employing expatriate directors/specialists',
      penaltyNote: 'Revocation of BOI tax holiday incentives or cancellation of corporate work permits.',
    },
  ],

  indonesia: [
    {
      obligation: 'Annual Corporate Income Tax Return (SPT Tahunan Badan — Form 1771)',
      authority: 'Directorate General of Taxes',
      frequency: 'Annual (+ Monthly Article 25 Installments)',
      statutoryDeadline: 'April 30 (4 months after Dec 31 FY end); Monthly installments by 15th of next month',
      applicability: 'All Indonesian companies & permanent establishments (22% standard; 11% SME discount on first Rp 4.8B)',
      penaltyNote: 'IDR 1,000,000 late filing fine plus monthly Ministry of Finance reference interest.',
    },
    {
      obligation: 'Monthly Value Added Tax Return (SPT Masa PPN — 11% Effective / 12% Luxury)',
      authority: 'Directorate General of Taxes (CoreTax / e-Faktur)',
      frequency: 'Monthly',
      statutoryDeadline: 'Tax payment & electronic return due by the end of the following calendar month',
      applicability: 'Mandatory for Taxable Entrepreneurs (PKP) with gross revenue > IDR 4.8 billion',
      penaltyNote: 'IDR 500,000 late filing fine plus 2% penalty on unissued/late electronic tax invoices.',
    },
    {
      obligation: 'Monthly Withholding Tax Returns (Articles 21, 23, 26 & 4(2))',
      authority: 'Directorate General of Taxes',
      frequency: 'Monthly',
      statutoryDeadline: 'Tax payment by 15th; Monthly electronic return by 20th of the following month',
      applicability: 'All entities paying employee salaries (Art 21), domestic services/rent (Art 23/4(2)), or foreign fees (Art 26)',
      penaltyNote: 'IDR 100,000 fine per missed return plus monthly interest surcharges on late remittance.',
    },
    {
      obligation: 'Quarterly Investment Activity Report (LKPM)',
      authority: 'Ministry of Investment (OSS Portal)',
      frequency: 'Quarterly (Foreign-Owned LLCs & Large Firms)',
      statutoryDeadline: '10th day of April, July, October, and January for each preceding quarter',
      applicability: 'Mandatory for ALL Foreign-Owned LLCs—even during construction or pre-revenue stages',
      penaltyNote: 'Written warnings leading to suspension or revocation of the Business Identification Number.',
    },
    {
      obligation: 'Mandatory Social Security Contributions (BPJS Health & Manpower)',
      authority: 'National Social Security Agencies (BPJS Kesehatan & Ketenagakerjaan)',
      frequency: 'Monthly',
      statutoryDeadline: '10th (Health) and 15th (Manpower) of each calendar month',
      applicability: 'All Indonesian companies employing local staff or expatriates staying > 6 months',
      penaltyNote: '2% monthly late surcharge and administrative blocks on public licensing & work permits.',
    },
    {
      obligation: 'Statutory Audit & Transfer Pricing Documentation (Master / Local File)',
      authority: 'Indonesian Public Accountant & Tax Office',
      frequency: 'Annual',
      statutoryDeadline: 'Available within 4 months of FY end (summary attached to Annual Corporate Tax Return)',
      applicability: 'Audit if Assets/Revenue ≥ IDR 50B; TP files if gross revenue > IDR 50B or related transactions > IDR 20B/5B',
      penaltyNote: 'Disallowance of intercompany deductions and transfer pricing reassessment penalties.',
    },
  ],

  vietnam: [
    {
      obligation: 'Corporate Income Tax (Thue Thu nhap Doanh nghiep) Quarterly & Annual Finalization',
      authority: 'General Department of Taxation',
      frequency: 'Quarterly Provisional + Annual Finalization',
      statutoryDeadline: 'Quarterly payment by 30th of next month (≥ 80% annual liability paid by Q4); Finalization by March 31',
      applicability: 'All Vietnamese entities (20% standard; 15%/17% independent SME tiers; 10% software incentives)',
      penaltyNote: '0.03% daily late payment interest plus administrative fines up to VND 25 million.',
    },
    {
      obligation: 'Value Added Tax (Thue Gia tri Gia tang — 10% / 8% Reduced) & e-Invoices',
      authority: 'General Department of Taxation',
      frequency: 'Monthly (or Quarterly if Revenue ≤ VND 50B)',
      statutoryDeadline: 'Monthly by 20th of next month; Quarterly by last day of first month after quarter',
      applicability: 'All commercial enterprises issuing mandatory electronic tax invoices in Vietnam',
      penaltyNote: '0.03% daily late interest and administrative penalties for electronic invoice non-compliance.',
    },
    {
      obligation: 'Mandatory Annual Independent CPA Audit & Financial Statements',
      authority: 'Licensed Vietnamese Audit Firm, Tax Office & Statistics Office',
      frequency: 'Annual',
      statutoryDeadline: 'Within 90 days after financial year-end (March 31 for Dec 31 FY)',
      applicability: 'Mandatory for ALL Foreign-Invested Enterprises (100% foreign LLCs, JVs, and Branches)',
      penaltyNote: 'Fines up to VND 50 million and inability to remit profits/dividends overseas.',
    },
    {
      obligation: 'Personal Income Tax (PIT) & Compulsory Social, Health & Unemployment Insurance',
      authority: 'Tax Authority & Vietnam Social Security',
      frequency: 'Monthly / Quarterly + Annual PIT Finalization',
      statutoryDeadline: 'Social Insurance by end of each month; PIT monthly (20th) / quarterly; Finalization by March 31',
      applicability: 'All companies and Representative Offices employing local or foreign staff in Vietnam',
      penaltyNote: 'Compounded interest on overdue social insurance and payroll tax under-declaration penalties.',
    },
    {
      obligation: 'Foreign Contractor Tax (FCT) & Transfer Pricing Disclosure',
      authority: 'General Department of Taxation',
      frequency: 'Per Foreign Payment (FCT) / Annual (TP)',
      statutoryDeadline: 'FCT within 10 days of offshore vendor payment; TP Appendices filed with March 31 CIT Finalization',
      applicability: 'FCT on cross-border software/service/royalty fees; TP if related-party dealings exist',
      penaltyNote: '20% tax under-declaration penalty plus 0.03%/day interest and arm’s-length adjustments.',
    },
    {
      obligation: 'Investment Project Monitoring Reports & Direct Capital Account Compliance',
      authority: 'Department of Planning and Investment & State Bank of Vietnam',
      frequency: 'Quarterly & Annual (plus 90-Day Capital Injection)',
      statutoryDeadline: 'Quarterly reports by 10th of next month; Annual Investment Report by March 31',
      applicability: 'All Foreign-Invested Enterprises holding an Investment Registration Certificate',
      penaltyNote: 'Fines up to VND 50 million and restrictions on amending business licenses or foreign loans.',
    },
  ],

  philippines: [
    {
      obligation: 'Annual & Quarterly Corporate Income Tax Returns (BIR Forms 1702Q & 1702)',
      authority: 'Bureau of Internal Revenue',
      frequency: 'Quarterly & Annual',
      statutoryDeadline: 'Quarterly within 60 days after quarter end; Annual Return by April 15 (15th day of 4th month)',
      applicability: 'All domestic corporations & branches (25% standard; 20% MSME / CREATE MORE; 5% PEZA SCIT)',
      penaltyNote: '25% statutory surcharge (50% if willful) plus 12% annual interest and compromise penalties.',
    },
    {
      obligation: 'Quarterly Value Added Tax Return (BIR Form 2550Q — 12%)',
      authority: 'Bureau of Internal Revenue',
      frequency: 'Quarterly',
      statutoryDeadline: 'Within 25 days after the close of each taxable quarter',
      applicability: 'Mandatory when annual gross sales exceed PHP 3 million (0% VAT on qualifying export services)',
      penaltyNote: '25% surcharge, 12% p.a. interest, and compromise penalties per late filing.',
    },
    {
      obligation: 'Monthly & Quarterly Withholding Tax Returns (Compensation, Expanded & Final)',
      authority: 'Bureau of Internal Revenue',
      frequency: 'Monthly Remittance & Quarterly Return',
      statutoryDeadline: 'Monthly Forms 1601-C / 0619-E by 10th–15th of next month; Quarterly 1601-EQ by end of month after quarter',
      applicability: 'All Philippine employers and businesses paying rent, professional fees, or offshore vendors',
      penaltyNote: 'Disallowance of deductible business expenses plus 25% surcharge and 12% annual interest.',
    },
    {
      obligation: 'SEC General Information Sheet (GIS) & Audited Financial Statements (AFS)',
      authority: 'Securities and Exchange Commission',
      frequency: 'Annual',
      statutoryDeadline: 'GIS within 30 days of AGM; Audited FS within 120 days of FY end (staggered SEC filing window)',
      applicability: 'All SEC-registered corporations; CPA audit required if Assets/Liabilities > PHP 3M (SEC) or Sales > PHP 3M (BIR)',
      penaltyNote: 'Escalating SEC administrative fines and delinquent or revoked corporate status.',
    },
    {
      obligation: 'Municipal Business Permit (Mayor’s Permit) & District Clearance Renewal',
      authority: 'Local Government Unit (City / Municipality)',
      frequency: 'Annual',
      statutoryDeadline: 'January 20 each year (based on prior calendar year gross receipts)',
      applicability: 'Every operating business office, branch, and representative office in the Philippines',
      penaltyNote: '25% local business tax surcharge + 2% monthly interest and risk of closure order.',
    },
    {
      obligation: 'Mandatory Payroll Social Contributions (SSS, PhilHealth & Pag-IBIG)',
      authority: 'Philippine Social Security & Health Agencies',
      frequency: 'Monthly',
      statutoryDeadline: 'Remittance between the 10th and last day of the following month (employer ID schedule)',
      applicability: 'All employers with Philippine-based employees',
      penaltyNote: '2%–3% monthly statutory penalties and criminal officer liability for unremitted deductions.',
    },
  ],

  mauritius: [
    {
      obligation: 'Corporate Income Tax Return & Corporate Climate Responsibility (CCR) Levy',
      authority: 'Mauritius Revenue Authority',
      frequency: 'Annual (+ Quarterly Advance Payment System)',
      statutoryDeadline: 'Annual return within 6 months of FY end; Quarterly APS within 3 months of each quarter end',
      applicability: 'All resident companies (15% standard; 3% effective GBC partial exemption; 2% CCR if turnover > MUR 50M)',
      penaltyNote: 'MUR 2,000/month late filing penalty (max MUR 20,000) + 5% late payment penalty + 0.5%/month interest.',
    },
    {
      obligation: 'Statutory Annual IFRS Audit & Financial Statements Filing',
      authority: 'Financial Services Commission & Corporate Registration Dept',
      frequency: 'Annual',
      statutoryDeadline: 'Within 6 months of financial year-end (for GBCs and large domestic companies)',
      applicability: 'Mandatory for ALL Global Business Companies and domestic entities with turnover > MUR 100M',
      penaltyNote: 'FSC administrative penalties and suspension/revocation of Global Business License & Tax Residence Certificate.',
    },
    {
      obligation: 'Annual Corporate Return & Financial Summary',
      authority: 'Corporate and Business Registration Department',
      frequency: 'Annual',
      statutoryDeadline: 'Within 28 days of Annual Meeting of Shareholders (or annual resolution date)',
      applicability: 'All Domestic Companies, Global Business Companies, and Authorized Companies (Financial Summary)',
      penaltyNote: 'Statutory late filing fees and potential strike-off from the Companies Register.',
    },
    {
      obligation: 'Value Added Tax (VAT — 15%) Returns',
      authority: 'Mauritius Revenue Authority',
      frequency: 'Quarterly (or Monthly if Turnover > MUR 10M)',
      statutoryDeadline: 'Within 20 days after the end of each monthly or quarterly taxable period (end of month if e-filed)',
      applicability: 'Mandatory once taxable Mauritian turnover exceeds MUR 6 million (0% on qualifying export services)',
      penaltyNote: 'MUR 2,000/month late filing fine (max MUR 20,000) plus 5%–10% late payment surcharge.',
    },
    {
      obligation: 'Payroll Withholding (PAYE) & General Social Contribution (CSG)',
      authority: 'Mauritius Revenue Authority',
      frequency: 'Monthly + Annual Employee Return (RoE)',
      statutoryDeadline: 'Monthly PAYE & CSG remittance by end of following month; Annual Return of Employees by August 15',
      applicability: 'All Mauritian employers paying local or expatriate staff in Mauritius',
      penaltyNote: '5%–10% penalty plus 1% monthly interest on unremitted employee withholdings.',
    },
    {
      obligation: 'Core Income Generating Activities (CIGA) Substance & Tax Residence Renewal',
      authority: 'Financial Services Commission & Mauritius Revenue Authority',
      frequency: 'Annual',
      statutoryDeadline: 'Maintained continuously; Tax Residence Certificate (TRC) renewed annually',
      applicability: 'All Global Business Companies claiming 80% partial exemption (3% effective tax) or DTAA benefits',
      penaltyNote: 'Loss of 80% partial tax exemption (reverting to full 15% tax) and denial of treaty TRC.',
    },
  ],
};
