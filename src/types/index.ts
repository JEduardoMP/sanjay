export type AssetType = 'kpi' | 'layout' | 'dataviz' | 'storyboard';

export type AccessLevel = 'full' | 'restricted' | 'none';

export interface Affiliate {
  id: string;
  name: string;
  region: string;
}

export interface BusinessQuestion {
  question: string;
  answer: string;
}

export interface KPIDetails {
  metricIds: string[];
  description: string;
  calculation: string;
  visualsAvailable: string[];
  affiliateApplicability: Affiliate[];
  businessQuestions: BusinessQuestion[];
}

export interface DataVizDetails {
  applicableKpiFavorites: string[];
  assetInfoContext: string;
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  chartData: ChartDataPoint[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface LayoutDetails {
  amountOfPages: number;
  kpisBeingUsed: string[];
  previewImageUrl?: string;
  description: string;
}

export interface StoryboardDetails {
  coupledKpis: string[];
  coupledFilters: string[];
  applicableAffiliates: Affiliate[];
  slideCount: number;
}

export interface Asset {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  type: AssetType;
  tags: string[];
  isFavorited: boolean;
  accessLevel: AccessLevel;
  lastUpdated: string;
  owner: string;
  views: number;
  kpiDetails?: KPIDetails;
  dataVizDetails?: DataVizDetails;
  layoutDetails?: LayoutDetails;
  storyboardDetails?: StoryboardDetails;
}

export interface RecentSearch {
  id: string;
  query: string;
  timestamp: Date;
}

export type ModalType =
  | 'asset-base'
  | 'kpi'
  | 'dataviz'
  | 'layout'
  | 'storyboard'
  | 'request-access'
  | 'new-request'
  | null;

export type AssetTypeFilter = 'kpi' | 'layout' | 'dataviz' | 'storyboard' | 'any';

export type LibraryTab = 'featured' | 'all' | 'layout' | 'templates';

export interface NewRequestForm {
  email: string;
  assetType: AssetTypeFilter;
  name: string;
  reason: string;
}

export interface ModalState {
  type: ModalType;
  asset: Asset | null;
}
