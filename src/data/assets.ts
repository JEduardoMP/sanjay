import { Asset, Affiliate } from '../types';

const affiliates: Affiliate[] = [
  { id: 'aff-1', name: 'North America Corp', region: 'NA' },
  { id: 'aff-2', name: 'EMEA Holdings', region: 'EMEA' },
  { id: 'aff-3', name: 'APAC Ventures', region: 'APAC' },
  { id: 'aff-4', name: 'LATAM Group', region: 'LATAM' },
];

export const mockAssets: Asset[] = [
  {
    id: 'kpi-001',
    name: 'INTES',
    shortDescription:
      'Inventory turnover efficiency score across distribution channels',
    fullDescription:
      'INTES measures how efficiently inventory moves through the supply chain relative to sales volume. Calculated using weighted averages across all active distribution nodes. This metric is already based in with this model client but on an email level than we used distributions to extrapolate the row to its local markets.',
    type: 'kpi',
    tags: ['business', 'beverages', 'distribution'],
    isFavorited: true,
    accessLevel: 'full',
    lastUpdated: '07/23/2024',
    owner: 'Analytics Core',
    views: 3485,
    kpiDetails: {
      metricIds: ['MET-4421', 'MET-4422', 'MET-4423'],
      description:
        'INTES (Inventory Turnover Efficiency Score) tracks the velocity and efficiency of stock movement across all registered affiliates. It accounts for seasonal adjustments and regional distribution patterns.',
      calculation:
        '(Total Units Sold / Average Inventory Units) × Efficiency Multiplier. The multiplier is derived from a rolling 90-day distribution benchmark normalised per affiliate region.',
      visualsAvailable: ['Bar Chart', 'Line Trend', 'Heat Map', 'Scatter Plot'],
      affiliateApplicability: [affiliates[0], affiliates[1], affiliates[2]],
      businessQuestions: [
        {
          question: 'How does inventory efficiency vary across regions?',
          answer:
            'INTES breaks down efficiency by region using a weighted distribution model, allowing comparison between NA, EMEA, and APAC operations.',
        },
        {
          question: 'What triggers a low INTES score?',
          answer:
            'Overstocking, slow-moving SKUs, or supply chain disruptions typically cause INTES to drop below the 0.65 benchmark threshold.',
        },
        {
          question: 'How often is the metric recalculated?',
          answer:
            'INTES is recalculated daily using a 90-day rolling window with a 48-hour data lag.',
        },
        {
          question: 'Can INTES be filtered by product category?',
          answer:
            'Yes, the metric supports filtering by category, SKU, and affiliate. Subcategory breakdowns require the Layout add-on.',
        },
      ],
    },
  },
  {
    id: 'kpi-002',
    name: 'RevX Score',
    shortDescription: 'Revenue acceleration index across product lines',
    fullDescription:
      'RevX measures revenue momentum and acceleration across product families, normalised for market size and seasonality.',
    type: 'kpi',
    tags: ['revenue', 'finance', 'growth'],
    isFavorited: false,
    accessLevel: 'full',
    lastUpdated: '08/01/2024',
    owner: 'Finance BI',
    views: 2210,
    kpiDetails: {
      metricIds: ['MET-5510', 'MET-5511'],
      description:
        'RevX Score provides a normalised view of revenue acceleration, removing noise from seasonal peaks to isolate genuine growth signals.',
      calculation:
        '(Current Period Revenue - Baseline Revenue) / Baseline Revenue × Market Size Index. Baseline is computed from the trailing 12-month median.',
      visualsAvailable: ['Line Trend', 'Area Chart', 'KPI Card'],
      affiliateApplicability: affiliates,
      businessQuestions: [
        {
          question: 'How is the baseline revenue calculated?',
          answer:
            'The baseline is the trailing 12-month median revenue, recalculated monthly.',
        },
        {
          question: 'What does a negative RevX indicate?',
          answer:
            'A negative score signals revenue deceleration relative to baseline, not necessarily an absolute decline.',
        },
      ],
    },
  },
  {
    id: 'kpi-003',
    name: 'Market Penetration Index',
    shortDescription: 'Coverage and depth of market share by territory',
    fullDescription:
      'MPI evaluates how deeply products have penetrated their addressable markets across defined territories and customer segments.',
    type: 'kpi',
    tags: ['market', 'strategy', 'sales'],
    isFavorited: false,
    accessLevel: 'restricted',
    lastUpdated: '07/15/2024',
    owner: 'Strategy Team',
    views: 1890,
    kpiDetails: {
      metricIds: ['MET-7701'],
      description:
        'Market Penetration Index (MPI) scores each territory on a 0–100 scale based on actual vs addressable customers.',
      calculation:
        '(Active Customers / Total Addressable Market) × 100, segmented by territory and product family.',
      visualsAvailable: ['Heat Map', 'Bar Chart', 'Geo Map'],
      affiliateApplicability: [affiliates[0], affiliates[3]],
      businessQuestions: [
        {
          question: 'What counts as an active customer?',
          answer: 'A customer with at least one purchase in the last 90 days.',
        },
      ],
    },
  },
  {
    id: 'dataviz-001',
    name: 'Distribution Heatmap',
    shortDescription: 'Geographic distribution of sales volume by affiliate',
    fullDescription:
      'Interactive heatmap visualising sales density and distribution efficiency across all registered affiliate territories.',
    type: 'dataviz',
    tags: ['geo', 'distribution', 'visual'],
    isFavorited: true,
    accessLevel: 'full',
    lastUpdated: '07/28/2024',
    owner: 'Data Viz Team',
    views: 4102,
    dataVizDetails: {
      applicableKpiFavorites: ['INTES', 'Market Penetration Index'],
      assetInfoContext:
        'Best used alongside INTES to identify geographic bottlenecks in distribution. Overlay with affiliate filters for deeper insight.',
      chartType: 'bar',
      chartData: [
        { label: 'NA', value: 78, secondary: 65 },
        { label: 'EMEA', value: 62, secondary: 55 },
        { label: 'APAC', value: 45, secondary: 40 },
        { label: 'LATAM', value: 38, secondary: 30 },
      ],
    },
  },
  {
    id: 'dataviz-002',
    name: 'Revenue Trend Line',
    shortDescription: 'Monthly revenue acceleration across all product lines',
    fullDescription:
      'Time-series visualisation of revenue trends with baseline comparison and growth rate overlay.',
    type: 'dataviz',
    tags: ['revenue', 'trend', 'finance'],
    isFavorited: false,
    accessLevel: 'full',
    lastUpdated: '08/05/2024',
    owner: 'Finance BI',
    views: 3320,
    dataVizDetails: {
      applicableKpiFavorites: ['RevX Score'],
      assetInfoContext:
        'Pair with RevX Score for a full picture of revenue momentum. Filter by affiliate for regional views.',
      chartType: 'line',
      chartData: [
        { label: 'Jan', value: 42, secondary: 38 },
        { label: 'Feb', value: 47, secondary: 39 },
        { label: 'Mar', value: 44, secondary: 41 },
        { label: 'Apr', value: 53, secondary: 42 },
        { label: 'May', value: 61, secondary: 45 },
        { label: 'Jun', value: 58, secondary: 47 },
        { label: 'Jul', value: 67, secondary: 49 },
        { label: 'Aug', value: 72, secondary: 51 },
      ],
    },
  },
  {
    id: 'layout-001',
    name: 'Executive Dashboard',
    shortDescription: 'Top-level KPI overview for leadership review',
    fullDescription:
      'A pre-configured 3-page layout combining revenue, distribution, and market penetration KPIs for executive-level reporting.',
    type: 'layout',
    tags: ['executive', 'reporting', 'overview'],
    isFavorited: true,
    accessLevel: 'full',
    lastUpdated: '07/20/2024',
    owner: 'Analytics Core',
    views: 5670,
    layoutDetails: {
      amountOfPages: 3,
      kpisBeingUsed: ['INTES', 'RevX Score', 'Market Penetration Index'],
      description:
        'Three-page layout: Page 1 covers revenue acceleration, Page 2 covers distribution efficiency, Page 3 covers market penetration. Designed for weekly leadership reviews.',
    },
  },
  {
    id: 'layout-002',
    name: 'Regional Performance Board',
    shortDescription: 'Affiliate-level breakdown of all core metrics',
    fullDescription:
      'Detailed 5-page layout providing a granular view of performance across all registered affiliates.',
    type: 'layout',
    tags: ['regional', 'affiliate', 'detailed'],
    isFavorited: false,
    accessLevel: 'restricted',
    lastUpdated: '07/10/2024',
    owner: 'Regional Analytics',
    views: 2980,
    layoutDetails: {
      amountOfPages: 5,
      kpisBeingUsed: [
        'INTES',
        'Market Penetration Index',
        'Distribution Heatmap',
      ],
      description:
        'Five pages covering each affiliate region with drill-down capability. Requires affiliate access for full visibility.',
    },
  },
  {
    id: 'storyboard-001',
    name: 'Q3 Distribution Review',
    shortDescription:
      'PowerPoint-ready storyboard for Q3 distribution analysis',
    fullDescription:
      'Pre-built storyboard linking INTES and MPI charts into a structured narrative for quarterly business reviews.',
    type: 'storyboard',
    tags: ['quarterly', 'distribution', 'presentation'],
    isFavorited: false,
    accessLevel: 'full',
    lastUpdated: '08/02/2024',
    owner: 'Analytics Core',
    views: 1450,
    storyboardDetails: {
      coupledKpis: ['INTES', 'Market Penetration Index'],
      coupledFilters: ['Region', 'Product Category', 'Date Range'],
      applicableAffiliates: [affiliates[0], affiliates[1]],
      slideCount: 8,
    },
  },
  {
    id: 'storyboard-002',
    name: 'Revenue Acceleration Deck',
    shortDescription: 'Executive narrative for revenue growth storytelling',
    fullDescription:
      'Structured presentation linking RevX Score trends to business decisions, formatted for board-level communication.',
    type: 'storyboard',
    tags: ['revenue', 'executive', 'growth'],
    isFavorited: false,
    accessLevel: 'none',
    lastUpdated: '07/30/2024',
    owner: 'Finance BI',
    views: 890,
    storyboardDetails: {
      coupledKpis: ['RevX Score'],
      coupledFilters: ['Fiscal Year', 'Business Unit', 'Territory'],
      applicableAffiliates: affiliates,
      slideCount: 12,
    },
  },
];

export const featuredAssets = mockAssets.slice(0, 4);
export const trendingAssets = mockAssets.slice(2, 6);
