export type SmmVideoAspectRatio = '9:16' | '4:5';

export type SmmBrandSlug =
  | 'sonatura'
  | 'sana-barreja'
  | 'koashee-by-shubhitaa'
  | 'shanti'
  | 'amit-aggarwal';

export const SMM_SAMPLE_BADGE_LABEL = 'Sample analytics · Hypothetical data';

export const SMM_SAMPLE_DISCLOSURE =
  'Illustrative seven-day scenario. No account data was used. These figures do not represent the brand’s results or predict its performance.';

export const SMM_BATCH2_SAMPLE_DISCLOSURE =
  'These fictional seven-day examples show how I’d evaluate a post. They use no brand account data and make no prediction about results.';

export interface SmmSampleFormatMetricsInput {
  formatLabel: 'Proposed Reel scenario' | 'Hypothetical Carousel alternative';
  reach: number;
  impressions: number;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
  profileVisits: number;
  netFollows: number;
}

export interface SmmSampleDerivedMetrics {
  counts: SmmSampleFormatMetricsInput;
  totalInteractions: number;
  engagementRatePct: number | null;
  saveRatePct: number | null;
  shareRatePct: number | null;
  commentRatePct: number | null;
  profileVisitRatePct: number | null;
  commentsPer1k: number | null;
  savesPer1k: number | null;
}

export interface SmmMeasurementScenario {
  badgeLabel: typeof SMM_SAMPLE_BADGE_LABEL;
  disclosureStatement: string;
  reel: SmmSampleFormatMetricsInput;
  carousel: SmmSampleFormatMetricsInput;
  tradeOffSummary: string;
  /** Optional grouped/rate comparison view + batch-2 analysis copy */
  formatAndAudienceAnalysis?: string;
  showGroupedRatesComparison?: boolean;
  /** Optional focused action rate for Chart B comparison ('comments' | 'shares' | 'saves' | 'profileVisits') */
  primaryActionMetric?: 'comments' | 'shares' | 'saves' | 'profileVisits';
  /** Conditionally rendered inside KOASHEÉ panels only when both KOASHEÉ videos are verified */
  sharedBrandObservation?: string;
  creativeStrengthAndGap?: string;
  whatIdTestNext: string;
  exampleViewerQuestionReply?: string;
  exampleFollowUpIdea?: string;
  optimisationPlan: {
    singleVariableRule: string;
    trialSlotsIst: [string, string];
    hashtags: string[];
    commentApproach: string;
  };
}

export interface SmmBrandVideoEntry {
  id: string;
  slug: string;
  brandSlug: SmmBrandSlug;
  brandName: string;
  brandTagline?: string;
  industry: string;
  collectionContext?: string;
  batchLabel: string;
  contentHash: string;
  assetPath: string;
  aspectRatio: SmmVideoAspectRatio;
  width: number;
  height: number;
  durationSeconds: number;
  title: string;
  hook: string;
  focus: [string, string, string];
  socialStrategy: string;
  proposedFollowUp: string;
  takeaway: string;
  /** Optional structured storytelling sections for entries using Goal / Idea / Approach / What I learnt */
  goal?: string;
  idea?: string;
  approachBullets?: string[];
  whatILearnt?: string;
  creditLine: 'Social Media Management — Shagun Singhal';
  originalVideoCredit?: string;
  productionCreditNote: string;
  measurement: SmmMeasurementScenario;
}

export interface SmmBrandProjectMeta {
  brandSlug: SmmBrandSlug;
  brandName: string;
  subtitle: string;
  industry: string;
  shortDescription: string;
  overview: string;
  creditLine: 'Social Media Management — Shagun Singhal';
  productionCreditNote: string;
  aspectRatioHint: SmmVideoAspectRatio;
  skills: [string, string, string];
}

export interface SmmSeriesBatchRecord {
  batchId: string;
  label: string;
  addedSlugs: string[];
}

export interface SmmVideoSeriesRegistry {
  seriesTitle: 'Shagun · SMM Brand Videos · 12';
  plannedTotal: 12;
  previouslyTrackedInRepo: number;
  batches: SmmSeriesBatchRecord[];
  videos: SmmBrandVideoEntry[];
}

export function computeSmmEngagementRate(
  counts: Pick<SmmSampleFormatMetricsInput, 'likes' | 'comments' | 'saves' | 'shares' | 'reach'>,
): number | null {
  if (counts.reach <= 0) return null;
  const interactions = counts.likes + counts.comments + counts.saves + counts.shares;
  return (100 * interactions) / counts.reach;
}

export function computeSmmActionRate(actionCount: number, reach: number): number | null {
  if (reach <= 0) return null;
  return (100 * actionCount) / reach;
}

export function computeSmmPer1000Rate(actionCount: number, reach: number): number | null {
  if (reach <= 0) return null;
  return (1000 * actionCount) / reach;
}

export function computeSmmSaveRate(
  counts: Pick<SmmSampleFormatMetricsInput, 'saves' | 'reach'>,
): number | null {
  return computeSmmActionRate(counts.saves, counts.reach);
}

export function computeSmmShareRate(
  counts: Pick<SmmSampleFormatMetricsInput, 'shares' | 'reach'>,
): number | null {
  return computeSmmActionRate(counts.shares, counts.reach);
}

export function deriveSmmSampleMetrics(
  counts: SmmSampleFormatMetricsInput,
): SmmSampleDerivedMetrics {
  const totalInteractions = counts.likes + counts.comments + counts.saves + counts.shares;
  return {
    counts,
    totalInteractions,
    engagementRatePct: computeSmmEngagementRate(counts),
    saveRatePct: computeSmmSaveRate(counts),
    shareRatePct: computeSmmShareRate(counts),
    commentRatePct: computeSmmActionRate(counts.comments, counts.reach),
    profileVisitRatePct: computeSmmActionRate(counts.profileVisits, counts.reach),
    commentsPer1k: computeSmmPer1000Rate(counts.comments, counts.reach),
    savesPer1k: computeSmmPer1000Rate(counts.saves, counts.reach),
  };
}

export function validateSmmSampleCounts(counts: SmmSampleFormatMetricsInput): string[] {
  const errors: string[] = [];
  const numericFields: Array<keyof Omit<SmmSampleFormatMetricsInput, 'formatLabel'>> = [
    'reach',
    'impressions',
    'likes',
    'comments',
    'saves',
    'shares',
    'profileVisits',
    'netFollows',
  ];
  for (const field of numericFields) {
    const val = counts[field];
    if (!Number.isInteger(val) || val < 0) {
      errors.push(`${field} must be a non-negative integer (received ${String(val)})`);
    }
  }
  if (counts.impressions < counts.reach) {
    errors.push(`impressions (${counts.impressions}) must be >= reach (${counts.reach})`);
  }
  return errors;
}

export function resolveUniqueSeriesVideos(videos: readonly SmmBrandVideoEntry[]): {
  uniqueVideos: SmmBrandVideoEntry[];
  skippedDuplicates: Array<{ slug: string; reason: 'duplicate_hash' | 'duplicate_slug' }>;
} {
  const seenHashes = new Set<string>();
  const seenSlugs = new Set<string>();
  const uniqueVideos: SmmBrandVideoEntry[] = [];
  const skippedDuplicates: Array<{ slug: string; reason: 'duplicate_hash' | 'duplicate_slug' }> = [];

  for (const item of videos) {
    const normalizedHash = item.contentHash.trim().toLowerCase();
    const normalizedSlug = `${item.brandSlug}/${item.slug}`.toLowerCase();

    if (seenHashes.has(normalizedHash)) {
      skippedDuplicates.push({ slug: item.slug, reason: 'duplicate_hash' });
      continue;
    }
    if (seenSlugs.has(normalizedSlug)) {
      skippedDuplicates.push({ slug: item.slug, reason: 'duplicate_slug' });
      continue;
    }

    seenHashes.add(normalizedHash);
    seenSlugs.add(normalizedSlug);
    uniqueVideos.push(item);
  }

  return { uniqueVideos, skippedDuplicates };
}

export function getBrandSeriesVideos(
  videos: readonly SmmBrandVideoEntry[],
  brandSlug: string,
): SmmBrandVideoEntry[] {
  const { uniqueVideos } = resolveUniqueSeriesVideos(videos);
  return uniqueVideos.filter((v) => v.brandSlug === brandSlug);
}

export function findBrandSeriesVideo(
  videos: readonly SmmBrandVideoEntry[],
  brandSlug: string,
  videoSlug: string | null | undefined,
): SmmBrandVideoEntry | null {
  if (!videoSlug) return null;
  const brandVideos = getBrandSeriesVideos(videos, brandSlug);
  return brandVideos.find((v) => v.slug === videoSlug) ?? null;
}

export function getSeriesProgressSummary(registry: SmmVideoSeriesRegistry): {
  seriesTitle: string;
  plannedTotal: number;
  previouslyTrackedInRepo: number;
  previousBatchesCount: number;
  newlyAddedCount: number;
  uniquePlayableCount: number;
  remainingToTwelve: number;
} {
  const { uniqueVideos } = resolveUniqueSeriesVideos(registry.videos);
  const newlyAddedCount =
    registry.batches.length > 0 ? registry.batches[registry.batches.length - 1].addedSlugs.length : 0;
  const previousBatchesCount = Math.max(0, uniqueVideos.length - newlyAddedCount);
  return {
    seriesTitle: registry.seriesTitle,
    plannedTotal: registry.plannedTotal,
    previouslyTrackedInRepo: registry.previouslyTrackedInRepo,
    previousBatchesCount,
    newlyAddedCount,
    uniquePlayableCount: uniqueVideos.length,
    remainingToTwelve: Math.max(0, registry.plannedTotal - uniqueVideos.length),
  };
}
