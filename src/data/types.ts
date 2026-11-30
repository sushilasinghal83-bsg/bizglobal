export type RegionName =
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'Middle East'
  | 'Africa'
  | 'Oceania';

export type RegionCode = 'AS' | 'EU' | 'NA' | 'ME' | 'AF' | 'OC';

export type EntityCategory =
  | 'Company'
  | 'Partnership & Sole'
  | 'Foreign & Office'
  | 'Special & Non-Profit';

export interface EntityStructure {
  name: string;
  shortCode: string;
  category?: EntityCategory;
  minShareholders: string;
  minDirectors: string;
  minCapital: string;
  liability: string;
  timeline?: string;
  stepHeadings?: string[];
  requiredDocs?: string[];
  bestFor: string;
  keyNotes: string;
}

export interface StateJurisdiction {
  id: string;
  name: string;
  hubCity: string;
  stateTax: string;
  filingFee: string;
  processingTime: string;
  annualObligation: string;
  regulatoryHighlight: string;
  idealFor: string;
}

export interface IncorporationStep {
  stepNumber: string;
  title: string;
  authority: string;
  timeframe: string;
  deliverable: string;
  description: string;
}

export interface ComplianceItem {
  obligation: string;
  authority: string;
  frequency: string;
  statutoryDeadline: string;
  applicability: string;
  penaltyNote: string;
}

export interface Jurisdiction {
  slug: string;
  name: string;
  isoCode: string;
  flag: string;
  region: RegionName;
  additionalRegions?: RegionName[];
  capitalHub: string;
  currency: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  governingAuthority: string;
  taxAuthority: string;
  headlineCorporateTax: string;
  standardTimeline: string;
  foreignOwnership: string;
  minDirectors: string;
  residentDirectorRule: string;
  auditThreshold: string;
  indiaDtaaStatus: string;
  subdivisionLabel: string;
  summary: string;
  caAdvisoryNote: string;
  entityTypes: EntityStructure[];
  states: StateJurisdiction[];
  incorporationSteps: IncorporationStep[];
  complianceItems: ComplianceItem[];
  requiredDocuments: string[];
}

export interface RegionShowcase {
  code: RegionCode;
  name: RegionName;
  landmarkLabel: string;
  subtitle: string;
  coverImage: string;
  coverAlt: string;
  countrySlugs: string[];
}

export const LOCAL_IMAGES = {
  global: '/src/assets/images/hero_global_financial_1795588203595.jpg',
  india: '/src/assets/images/loc_india_mumbai_1795588204558.jpg',
  usa: '/src/assets/images/loc_usa_manhattan_1795588204606.jpg',
  uk: '/src/assets/images/loc_uk_london_1795588206374.jpg',
  uae: '/src/assets/images/loc_uae_dubai_1795588204599.jpg',
  singapore: '/src/assets/images/loc_singapore_marina_1795588207194.jpg',
  germany: '/src/assets/images/loc_germany_frankfurt_1795588206051.jpg',
  canada: '/src/assets/images/loc_canada_toronto_1795588208004.jpg',
  australia: '/src/assets/images/loc_australia_sydney_1795588209413.jpg',
  netherlands: '/src/assets/images/landmark_netherlands_amsterdam_1795668763256.jpg',
  hongkong: '/src/assets/images/landmark_hongkong_victoria_1795668766049.jpg',
  russia: '/src/assets/images/landmark_russia_moscow_1795688495341.jpg',
  estonia: '/src/assets/images/landmark_estonia_tallinn_1795688494446.jpg',
  china: '/src/assets/images/landmark_china_shanghai_1795688496404.jpg',
  thailand: '/src/assets/images/landmark_thailand_bangkok_1795688500521.jpg',
  vietnam: '/src/assets/images/landmark_vietnam_hcmc_1795688497081.jpg',
  philippines: '/src/assets/images/landmark_philippines_manila_1795688497494.jpg',
  indonesia: '/src/assets/images/landmark_indonesia_jakarta_1795688497358.jpg',
  mauritius: '/src/assets/images/landmark_mauritius_portlouis_1795688505877.jpg',
} as const;
