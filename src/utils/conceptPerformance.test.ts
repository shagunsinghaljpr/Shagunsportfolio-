import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCEPT_PERFORMANCE_SCENARIOS } from '../data/conceptPerformanceData';
import {
  computeDonutSlices,
  deriveFormatMetrics,
  determineScenarioLeader,
  formatDecimal,
  formatPercent,
  formatSignedCount,
  summarizeDailyTrend,
  validateBaseCounts,
} from './conceptPerformance';

test('deriveFormatMetrics computes exact unrounded formulas and returns N/A-safe nulls on zero denominators', () => {
  const zero = deriveFormatMetrics(
    {
      reach: 0,
      impressions: 0,
      likes: 0,
      comments: 0,
      saves: 0,
      shares: 0,
      profileVisits: 0,
      follows: 0,
      unfollows: 0,
    },
    0,
  );
  assert.equal(zero.interactions, 0);
  assert.equal(zero.engagementRateByReach, null);
  assert.equal(zero.savesPer1000, null);
  assert.equal(zero.sharesPer1000, null);
  assert.equal(zero.profileVisitsPer1000, null);
  assert.equal(zero.followerGrowthRate, null);
  assert.equal(formatPercent(zero.engagementRateByReach), 'N/A');
  assert.equal(formatDecimal(zero.savesPer1000), 'N/A');

  const sample = deriveFormatMetrics(
    {
      reach: 4800,
      impressions: 6240,
      likes: 192,
      comments: 12,
      saves: 36,
      shares: 48,
      profileVisits: 96,
      follows: 17,
      unfollows: 3,
    },
    2000,
  );
  assert.equal(sample.interactions, 288);
  assert.equal(sample.engagementRateByReach, 6);
  assert.equal(sample.netFollowerGrowth, 14);
  assert.equal(sample.followerGrowthRate, 0.7);
  assert.equal(formatSignedCount(sample.netFollowerGrowth), '+14');
});

test('all five specified food concepts match exact prompt raw inputs and check-only leaders', () => {
  const checks = [
    { slug: 'at-the-pass', leader: 'reel', reelDisp: '4800', carouselDisp: '3500', mode: 'int' },
    { slug: 'after-hours', leader: 'reel', reelDisp: '19.0', carouselDisp: '11.1', mode: 'dec' },
    { slug: 'the-velvet-booth', leader: 'carousel', reelDisp: '10.0', carouselDisp: '20.0', mode: 'dec' },
    { slug: 'dinner-light', leader: 'carousel', reelDisp: '20.0', carouselDisp: '35.0', mode: 'dec' },
    { slug: 'the-roast-room', leader: 'carousel', reelDisp: '12.0', carouselDisp: '30.0', mode: 'dec' },
  ] as const;

  for (const check of checks) {
    const scenario = CONCEPT_PERFORMANCE_SCENARIOS[check.slug];
    assert.ok(scenario, `Missing scenario ${check.slug}`);
    assert.deepEqual(validateBaseCounts(scenario.reel), []);
    assert.deepEqual(validateBaseCounts(scenario.carousel), []);
    const result = determineScenarioLeader(scenario);
    assert.equal(result.leader, check.leader, `Unexpected leader for ${check.slug}`);
    if (check.mode === 'int') {
      assert.equal(String(result.reelPrimary), check.reelDisp);
      assert.equal(String(result.carouselPrimary), check.carouselDisp);
    } else {
      assert.equal(formatDecimal(result.reelPrimary, 1), check.reelDisp);
      assert.equal(formatDecimal(result.carouselPrimary, 1), check.carouselDisp);
    }
  }
});

test('all eleven performance scenarios have valid non-negative integers, impressions >= reach, and unique hooks', () => {
  const scenarios = Object.values(CONCEPT_PERFORMANCE_SCENARIOS);
  assert.equal(scenarios.length, 11);
  const slugs = new Set<string>();
  const hooks = new Set<string>();

  for (const scenario of scenarios) {
    assert.equal(slugs.has(scenario.slug), false);
    slugs.add(scenario.slug);
    assert.equal(hooks.has(scenario.experiments.alternativeHook), false);
    hooks.add(scenario.experiments.alternativeHook);
    assert.deepEqual(validateBaseCounts(scenario.reel), [], `Invalid reel counts in ${scenario.slug}`);
    assert.deepEqual(
      validateBaseCounts(scenario.carousel),
      [],
      `Invalid carousel counts in ${scenario.slug}`,
    );
    assert.equal(scenario.startingFollowers, 2000);
    assert.ok(scenario.experiments.hashtags.length >= 2);
  }
});

test('OMASRA At the Waterline hypothetical performance data matches exact math and includes extended comparison report', () => {
  const omasra = CONCEPT_PERFORMANCE_SCENARIOS['omasra-at-the-waterline'];
  assert.ok(omasra, 'Expected omasra-at-the-waterline scenario');
  const metrics = deriveFormatMetrics(omasra.reel, omasra.startingFollowers);
  assert.equal(omasra.reel.reach, 5000);
  assert.equal(omasra.reel.impressions, 6500);
  assert.equal(metrics.interactions, 250);
  assert.equal(metrics.engagementRateByReach, 5);
  assert.equal(omasra.reel.profileVisits, 100);
  assert.equal(metrics.netFollowerGrowth, 12);
  assert.equal(formatSignedCount(metrics.netFollowerGrowth), '+12');
  assert.equal(omasra.experiments.hashtags.length, 7);

  const ext = omasra.extendedReport;
  assert.ok(ext, 'Expected extendedReport on omasra-at-the-waterline');
  assert.equal(ext.headerLabel, 'Sample Analytics · Hypothetical Performance Data');
  assert.equal(
    ext.customDisclaimer,
    'These projections are illustrative examples created to demonstrate my understanding of social media analytics, audience behaviour and content optimisation. They do not represent actual OMASRA campaign results.',
  );
  assert.equal(ext.formatComparisons.length, 5);
  assert.equal(ext.additionalHooks.length, 3);
});

test('OMASRA Video 02 (A Page of Quiet) hypothetical data, donut breakdown, and 7-day trend sum accurately', () => {
  const v2 = CONCEPT_PERFORMANCE_SCENARIOS['omasra-a-page-of-quiet'];
  assert.ok(v2, 'Expected omasra-a-page-of-quiet scenario');

  const reelMetrics = deriveFormatMetrics(v2.reel, v2.startingFollowers);
  assert.equal(v2.reel.reach, 4000);
  assert.equal(v2.reel.impressions, 5200);
  assert.equal(reelMetrics.interactions, 200);
  assert.equal(reelMetrics.engagementRateByReach, 5);
  assert.equal(v2.reel.profileVisits, 80);
  assert.equal(reelMetrics.netFollowerGrowth, 12);
  assert.equal(formatSignedCount(reelMetrics.netFollowerGrowth), '+12');
  assert.equal(formatPercent(reelMetrics.followerGrowthRate), '0.60%');

  const carouselMetrics = deriveFormatMetrics(v2.carousel, v2.startingFollowers);
  assert.equal(v2.carousel.reach, 2500);
  assert.equal(v2.carousel.impressions, 3200);
  assert.equal(carouselMetrics.interactions, 150);
  assert.equal(carouselMetrics.engagementRateByReach, 6);
  assert.equal(v2.carousel.saves, 60);
  assert.equal(v2.carousel.profileVisits, 65);
  assert.equal(carouselMetrics.netFollowerGrowth, 8);

  assert.equal(v2.experiments.hashtags.length, 9);

  const ext = v2.extendedReport;
  assert.ok(ext, 'Expected extendedReport on omasra-a-page-of-quiet');
  assert.equal(ext.panelTitleOverride, 'Performance Analysis & Strategic Forecast');
  assert.equal(ext.headerLabel, 'SAMPLE ANALYTICS — HYPOTHETICAL DATA');
  assert.equal(ext.formatComparisons.length, 5);
  assert.equal(ext.additionalHooks.length, 4);
  assert.equal(ext.engagementStrategyList?.length, 6);
  assert.equal(ext.futureContentList?.length, 7);
  assert.equal(ext.useDonutBreakdown, true);

  const donut = computeDonutSlices(v2.reel);
  assert.equal(donut.total, 200);
  const percentSum = donut.slices.reduce((sum, s) => sum + s.percent, 0);
  assert.ok(Math.abs(percentSum - 100) < 1e-9);

  assert.ok(ext.dailySeries && ext.dailySeries.length === 7);
  const trendSums = summarizeDailyTrend(ext.dailySeries);
  assert.deepEqual(trendSums, {
    reach: 4000,
    impressions: 5200,
    profileVisits: 80,
    netFollows: 12,
  });
});

test('validateBaseCounts rejects negative numbers, decimals, and impressions below reach', () => {
  const errors = validateBaseCounts({
    reach: 500,
    impressions: 400,
    likes: -1,
    comments: 1.5,
    saves: 0,
    shares: 0,
    profileVisits: 0,
    follows: 0,
    unfollows: 0,
  });
  assert.ok(errors.some((e) => e.includes('impressions')));
  assert.ok(errors.some((e) => e.includes('likes')));
  assert.ok(errors.some((e) => e.includes('comments')));
});
