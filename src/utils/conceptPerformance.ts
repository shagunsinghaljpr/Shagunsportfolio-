/**
 * Pure calculation, validation, and formatting helpers for hypothetical
 * self-initiated concept performance scenarios.
 *
 * Rules:
 * - All raw base counts are non-negative whole integers.
 * - Impressions must be >= reach.
 * - All derived metrics are computed unrounded and formatted at display time only.
 * - Division by zero or missing denominators returns null (displayed as "N/A").
 */

export const PERFORMANCE_DISCLOSURE =
  'Sample / Projected / Hypothetical Data. These figures illustrate how I would evaluate this concept. No live Instagram Insights or verified brand results are represented.';

export const HYPOTHETICAL_BADGE_LABEL = 'Sample · Hypothetical';

export const SCENARIO_ASSUMPTIONS = {
  periodLabel: '7 days · 1 organic post · No paid spend',
  startingFollowers: 2000,
  disclaimerShort:
    'Invented practice figures for portfolio illustration only — no predictive or benchmark value.',
} as const;

export type PrimaryMetricKey =
  | 'reach'
  | 'shares_per_1000'
  | 'saves_per_1000'
  | 'profile_visits_per_1000'
  | 'comments_per_1000';

export type ConceptFormatKey = 'reel' | 'carousel';

export interface FormatBaseCounts {
  reach: number;
  impressions: number;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
  profileVisits: number;
  follows: number;
  unfollows: number;
}

export interface DerivedFormatMetrics {
  counts: FormatBaseCounts;
  startingFollowers: number;
  interactions: number;
  engagementRateByReach: number | null;
  likesPer1000: number | null;
  commentsPer1000: number | null;
  savesPer1000: number | null;
  sharesPer1000: number | null;
  profileVisitsPer1000: number | null;
  netFollowerGrowth: number;
  followerGrowthRate: number | null;
}

export interface FormatComparisonEntry {
  formatName: string;
  estimatedReach: number;
  estimatedImpressions: number;
  engagementRatePercent: number;
  saves: number;
  shares: number;
  profileVisits: number;
  primaryStrength: string;
  outcomeFocus: string;
}

export interface DailyTrendPoint {
  dayLabel: string;
  reach: number;
  impressions: number;
  profileVisits: number;
  netFollows: number;
}

export interface ExtendedPerformanceReport {
  panelTitleOverride?: string;
  headerLabel: string;
  customDisclaimer: string;
  bestPerformingExpected: {
    formatName: string;
    summary: string;
  };
  contentWiseIntro: string;
  audienceEngagementAnalysis: string;
  contentReachAnalysis: string;
  reelVsCarouselAnalysis: string;
  formatComparisons: FormatComparisonEntry[];
  extraObservations: {
    expectedAudienceBehaviour: string;
    potentiallyEngagingCategories: string;
    audienceInterests: string;
    opportunitiesForImprovement: string;
    strategicObservationQuote?: string;
  };
  additionalHooks: string[];
  localAudienceTargeting: string;
  futureContentRecommendations: string;
  engagementStrategyList?: string[];
  futureContentList?: string[];
  dailySeries?: DailyTrendPoint[];
  useDonutBreakdown?: boolean;
}

export interface ConceptPerformanceScenario {
  slug: string;
  conceptTitle: string;
  goalLabel: string;
  primaryMetric: PrimaryMetricKey;
  primaryMetricLabel: string;
  contentCategoryToTest: string;
  reelDescription: string;
  carouselDescription: string;
  startingFollowers: number;
  periodLabel: string;
  reel: FormatBaseCounts;
  carousel: FormatBaseCounts;
  insights: {
    audienceHypothesis: string;
    categoryReason: string;
    creativeStrength: string;
    creativeWeakness: string;
    contentGap: string;
  };
  experiments: {
    improvement: string;
    controlHook: string;
    alternativeHook: string;
    cta: string;
    nextTest: string;
    variableTested: string;
    metricToWatch: string;
    postingTimes: string;
    hashtags: string[];
    conversationPrompt: string;
    followUpPost: string;
  };
  variantAssumptions?: {
    reelAssumption: string;
    carouselAssumption: string;
  };
  extendedReport?: ExtendedPerformanceReport;
}

export function deriveFormatMetrics(
  counts: FormatBaseCounts,
  startingFollowers: number = SCENARIO_ASSUMPTIONS.startingFollowers,
): DerivedFormatMetrics {
  const interactions = counts.likes + counts.comments + counts.saves + counts.shares;
  const engagementRateByReach = counts.reach > 0 ? (100 * interactions) / counts.reach : null;
  const per1000 = (value: number): number | null =>
    counts.reach > 0 ? (1000 * value) / counts.reach : null;
  const netFollowerGrowth = counts.follows - counts.unfollows;
  const followerGrowthRate =
    startingFollowers > 0 ? (100 * netFollowerGrowth) / startingFollowers : null;

  return {
    counts,
    startingFollowers,
    interactions,
    engagementRateByReach,
    likesPer1000: per1000(counts.likes),
    commentsPer1000: per1000(counts.comments),
    savesPer1000: per1000(counts.saves),
    sharesPer1000: per1000(counts.shares),
    profileVisitsPer1000: per1000(counts.profileVisits),
    netFollowerGrowth,
    followerGrowthRate,
  };
}

export function getMetricValue(
  derived: DerivedFormatMetrics,
  key: PrimaryMetricKey,
): number | null {
  switch (key) {
    case 'reach':
      return derived.counts.reach;
    case 'shares_per_1000':
      return derived.sharesPer1000;
    case 'saves_per_1000':
      return derived.savesPer1000;
    case 'profile_visits_per_1000':
      return derived.profileVisitsPer1000;
    case 'comments_per_1000':
      return derived.commentsPer1000;
  }
}

export function getSecondChartConfig(primaryMetric: PrimaryMetricKey): {
  title: string;
  unit: string;
  isPercent: boolean;
  readValue: (derived: DerivedFormatMetrics) => number | null;
} {
  if (primaryMetric === 'reach') {
    return {
      title: 'Engagement Rate by Reach (%)',
      unit: '%',
      isPercent: true,
      readValue: (d) => d.engagementRateByReach,
    };
  }
  switch (primaryMetric) {
    case 'shares_per_1000':
      return {
        title: 'Shares per 1,000 Accounts Reached',
        unit: 'per 1,000 reached',
        isPercent: false,
        readValue: (d) => d.sharesPer1000,
      };
    case 'saves_per_1000':
      return {
        title: 'Saves per 1,000 Accounts Reached',
        unit: 'per 1,000 reached',
        isPercent: false,
        readValue: (d) => d.savesPer1000,
      };
    case 'profile_visits_per_1000':
      return {
        title: 'Profile Visits per 1,000 Accounts Reached',
        unit: 'per 1,000 reached',
        isPercent: false,
        readValue: (d) => d.profileVisitsPer1000,
      };
    case 'comments_per_1000':
      return {
        title: 'Comments per 1,000 Accounts Reached',
        unit: 'per 1,000 reached',
        isPercent: false,
        readValue: (d) => d.commentsPer1000,
      };
  }
}

export function determineScenarioLeader(
  scenario: ConceptPerformanceScenario,
): {
  leader: ConceptFormatKey | 'tie';
  reelPrimary: number | null;
  carouselPrimary: number | null;
  reelMetrics: DerivedFormatMetrics;
  carouselMetrics: DerivedFormatMetrics;
} {
  const reelMetrics = deriveFormatMetrics(scenario.reel, scenario.startingFollowers);
  const carouselMetrics = deriveFormatMetrics(scenario.carousel, scenario.startingFollowers);
  const reelPrimary = getMetricValue(reelMetrics, scenario.primaryMetric);
  const carouselPrimary = getMetricValue(carouselMetrics, scenario.primaryMetric);

  let leader: ConceptFormatKey | 'tie' = 'tie';
  if (reelPrimary !== null && carouselPrimary !== null) {
    if (reelPrimary > carouselPrimary) leader = 'reel';
    else if (carouselPrimary > reelPrimary) leader = 'carousel';
  }

  return { leader, reelPrimary, carouselPrimary, reelMetrics, carouselMetrics };
}

export function validateBaseCounts(counts: FormatBaseCounts): string[] {
  const errors: string[] = [];
  const entries = Object.entries(counts) as Array<[keyof FormatBaseCounts, number]>;
  for (const [field, value] of entries) {
    if (!Number.isInteger(value) || value < 0) {
      errors.push(`${field} must be a non-negative whole number (got ${value})`);
    }
  }
  if (counts.impressions < counts.reach) {
    errors.push(`impressions (${counts.impressions}) must be >= reach (${counts.reach})`);
  }
  return errors;
}

export function formatWholeCount(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return 'N/A';
  return Math.round(value).toLocaleString('en-US');
}

export function formatSignedCount(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return 'N/A';
  const rounded = Math.round(value);
  return rounded > 0 ? `+${rounded.toLocaleString('en-US')}` : rounded.toLocaleString('en-US');
}

export function formatDecimal(value: number | null, digits = 1): string {
  if (value === null || !Number.isFinite(value)) return 'N/A';
  return value.toFixed(digits);
}

export function formatPercent(value: number | null, digits = 2): string {
  if (value === null || !Number.isFinite(value)) return 'N/A';
  return `${value.toFixed(digits)}%`;
}

export function formatSignedPercent(value: number | null, digits = 2): string {
  if (value === null || !Number.isFinite(value)) return 'N/A';
  const formatted = value.toFixed(digits);
  return value > 0 ? `+${formatted}%` : `${formatted}%`;
}

export interface DonutSliceResult {
  label: string;
  value: number;
  percent: number;
  color: string;
  strokeDasharray: string;
  strokeDashoffset: number;
}

export function computeDonutSlices(
  counts: Pick<FormatBaseCounts, 'likes' | 'saves' | 'shares' | 'comments'>,
  circumference = 2 * Math.PI * 52,
): { total: number; slices: DonutSliceResult[] } {
  const items = [
    { label: 'Likes', value: counts.likes, color: '#5B0F1A' },
    { label: 'Saves', value: counts.saves, color: '#A3713E' },
    { label: 'Shares', value: counts.shares, color: '#3B2A24' },
    { label: 'Comments', value: counts.comments, color: '#8C6D5D' },
  ];
  const total = items.reduce((acc, item) => acc + item.value, 0);
  let cumulative = 0;

  const slices = items.map((item) => {
    const ratio = total > 0 ? item.value / total : 0;
    const arcLen = ratio * circumference;
    const slice: DonutSliceResult = {
      label: item.label,
      value: item.value,
      percent: ratio * 100,
      color: item.color,
      strokeDasharray: `${arcLen.toFixed(2)} ${circumference.toFixed(2)}`,
      strokeDashoffset: Number((-cumulative).toFixed(2)),
    };
    cumulative += arcLen;
    return slice;
  });

  return { total, slices };
}

export function summarizeDailyTrend(series: DailyTrendPoint[]): {
  reach: number;
  impressions: number;
  profileVisits: number;
  netFollows: number;
} {
  return series.reduce(
    (acc, pt) => ({
      reach: acc.reach + pt.reach,
      impressions: acc.impressions + pt.impressions,
      profileVisits: acc.profileVisits + pt.profileVisits,
      netFollows: acc.netFollows + pt.netFollows,
    }),
    { reach: 0, impressions: 0, profileVisits: 0, netFollows: 0 },
  );
}

