import React, { useEffect, useId, useMemo, useState } from 'react';
import { BarChart3, ChevronDown, FlaskConical, Info, Lightbulb, Target } from 'lucide-react';
import {
  HYPOTHETICAL_BADGE_LABEL,
  PERFORMANCE_DISCLOSURE,
  computeDonutSlices,
  determineScenarioLeader,
  formatDecimal,
  formatPercent,
  formatSignedCount,
  formatSignedPercent,
  formatWholeCount,
  getSecondChartConfig,
  type ConceptFormatKey,
  type ConceptPerformanceScenario,
} from '../utils/conceptPerformance';

interface PerformanceAnalysisPanelProps {
  scenario: ConceptPerformanceScenario;
}

function SampleBadge({ compact = false, label }: { compact?: boolean; label?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center border border-[#A3713E]/60 bg-[#F7EFE2] font-sans font-semibold uppercase tracking-[0.08em] text-[#5C3924] whitespace-nowrap ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[10px]'
      }`}
    >
      {label ?? HYPOTHETICAL_BADGE_LABEL}
    </span>
  );
}

/**
 * Reusable expandable "Performance Analysis · Hypothetical" panel for every
 * previous, current and future social media entry.
 * Default collapsed with a visible "Hypothetical" badge even when closed.
 */
export function PerformanceAnalysisPanel({ scenario }: PerformanceAnalysisPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<ConceptFormatKey>('reel');
  const [hoveredReachBar, setHoveredReachBar] = useState<string | null>(null);
  const [hoveredPrimaryBar, setHoveredPrimaryBar] = useState<ConceptFormatKey | null>(null);
  const panelId = useId();
  const headingId = useId();

  useEffect(() => {
    setIsOpen(false);
    setSelectedFormat('reel');
    setHoveredReachBar(null);
    setHoveredPrimaryBar(null);
  }, [scenario.slug]);

  const analysis = useMemo(() => determineScenarioLeader(scenario), [scenario]);
  const secondChart = useMemo(
    () => getSecondChartConfig(scenario.primaryMetric),
    [scenario.primaryMetric],
  );

  const activeMetrics =
    selectedFormat === 'reel' ? analysis.reelMetrics : analysis.carouselMetrics;

  const leaderLabel =
    analysis.leader === 'reel'
      ? 'Sample Reel'
      : analysis.leader === 'carousel'
        ? 'Sample Carousel'
        : 'Tie';

  const formatPrimaryValue = (value: number | null): string => {
    if (scenario.primaryMetric === 'reach') return formatWholeCount(value);
    return formatDecimal(value, 1);
  };

  const formatSecondValue = (value: number | null): string => {
    if (secondChart.isPercent) return formatPercent(value, 2);
    return formatDecimal(value, 1);
  };

  // Grouped Reach & Impressions bar chart scale (zero baseline, counts scale)
  const reachMaxRaw = Math.max(
    analysis.reelMetrics.counts.reach,
    analysis.reelMetrics.counts.impressions,
    analysis.carouselMetrics.counts.reach,
    analysis.carouselMetrics.counts.impressions,
    1000,
  );
  const reachScaleMax = Math.ceil(reachMaxRaw / 1000) * 1000;
  const reachTicks = [0, reachScaleMax * 0.25, reachScaleMax * 0.5, reachScaleMax * 0.75, reachScaleMax];

  // Second comparison chart scale (zero baseline, independent scale)
  const reelSecondVal = secondChart.readValue(analysis.reelMetrics) ?? 0;
  const carouselSecondVal = secondChart.readValue(analysis.carouselMetrics) ?? 0;
  const secondMaxRaw = Math.max(reelSecondVal, carouselSecondVal, 1);
  const secondStep = secondChart.isPercent ? 2 : 10;
  const secondScaleMax = Math.ceil((secondMaxRaw * 1.15) / secondStep) * secondStep;
  const secondTicks = [0, secondScaleMax * 0.5, secondScaleMax];

  const comparisonSummary = useMemo(() => {
    const reelReach = formatWholeCount(analysis.reelMetrics.counts.reach);
    const carReach = formatWholeCount(analysis.carouselMetrics.counts.reach);
    const reelER = formatPercent(analysis.reelMetrics.engagementRateByReach, 2);
    const carER = formatPercent(analysis.carouselMetrics.engagementRateByReach, 2);

    if (scenario.primaryMetric === 'reach') {
      const savesLead =
        (analysis.carouselMetrics.savesPer1000 ?? 0) >=
        (analysis.reelMetrics.savesPer1000 ?? 0)
          ? 'carousel'
          : 'reel';
      return `In this sample, ${leaderLabel} reaches more people (${reelReach} vs ${carReach}). The ${savesLead === 'carousel' ? 'carousel' : 'Reel'} posts an engagement rate of ${savesLead === 'carousel' ? carER : reelER} vs ${savesLead === 'carousel' ? reelER : carER} and ${formatDecimal(savesLead === 'carousel' ? analysis.carouselMetrics.savesPer1000 : analysis.reelMetrics.savesPer1000, 1)} saves per 1,000 reached.`;
    }

    const otherFormat = analysis.leader === 'reel' ? 'carousel' : 'Reel';
    const leaderVal =
      analysis.leader === 'reel'
        ? formatPrimaryValue(analysis.reelPrimary)
        : formatPrimaryValue(analysis.carouselPrimary);
    const otherVal =
      analysis.leader === 'reel'
        ? formatPrimaryValue(analysis.carouselPrimary)
        : formatPrimaryValue(analysis.reelPrimary);

    return `In this sample, ${leaderLabel} leads on ${scenario.primaryMetricLabel.toLowerCase()} (${leaderVal} vs ${otherVal} for the ${otherFormat}). Reel reaches ${reelReach} accounts (${reelER} engagement rate) while the carousel reaches ${carReach} (${carER} engagement rate).`;
  }, [analysis, leaderLabel, scenario.primaryMetric, scenario.primaryMetricLabel]);

  const metricCards = [
    {
      label: 'Projected Reach',
      value: formatWholeCount(activeMetrics.counts.reach),
      sub: 'Unique accounts (sample)',
    },
    {
      label: 'Impressions',
      value: formatWholeCount(activeMetrics.counts.impressions),
      sub: 'Total screen appearances',
    },
    {
      label: 'Engagement Rate',
      value: formatPercent(activeMetrics.engagementRateByReach, 2),
      sub: 'Interactions ÷ reach × 100',
    },
    {
      label: 'Likes',
      value: formatWholeCount(activeMetrics.counts.likes),
      sub: `${formatDecimal(activeMetrics.likesPer1000, 1)} per 1,000 reached`,
    },
    {
      label: 'Comments',
      value: formatWholeCount(activeMetrics.counts.comments),
      sub: `${formatDecimal(activeMetrics.commentsPer1000, 1)} per 1,000 reached`,
    },
    {
      label: 'Saves',
      value: formatWholeCount(activeMetrics.counts.saves),
      sub: `${formatDecimal(activeMetrics.savesPer1000, 1)} per 1,000 reached`,
    },
    {
      label: 'Shares',
      value: formatWholeCount(activeMetrics.counts.shares),
      sub: `${formatDecimal(activeMetrics.sharesPer1000, 1)} per 1,000 reached`,
    },
    {
      label: 'Profile Visits',
      value: formatWholeCount(activeMetrics.counts.profileVisits),
      sub: `${formatDecimal(activeMetrics.profileVisitsPer1000, 1)} per 1,000 reached`,
    },
    {
      label: 'Net Follower Growth',
      value: `${formatSignedCount(activeMetrics.netFollowerGrowth)} (${formatSignedPercent(activeMetrics.followerGrowthRate, 2)})`,
      sub: `${formatWholeCount(activeMetrics.counts.follows)} follows − ${formatWholeCount(activeMetrics.counts.unfollows)} unfollows`,
    },
  ];

  const reachChartTooltipText = useMemo(() => {
    if (!hoveredReachBar) return null;
    const [fmt, metric] = hoveredReachBar.split('-') as [ConceptFormatKey, 'reach' | 'impressions'];
    const m = fmt === 'reel' ? analysis.reelMetrics : analysis.carouselMetrics;
    const val = metric === 'reach' ? m.counts.reach : m.counts.impressions;
    return `${fmt === 'reel' ? 'Sample Reel' : 'Sample Carousel'} · ${metric === 'reach' ? 'Reach' : 'Impressions'}: ${formatWholeCount(val)} accounts/appearances`;
  }, [hoveredReachBar, analysis]);

  const primaryChartTooltipText = useMemo(() => {
    if (!hoveredPrimaryBar) return null;
    const m = hoveredPrimaryBar === 'reel' ? analysis.reelMetrics : analysis.carouselMetrics;
    const val = secondChart.readValue(m);
    return `${hoveredPrimaryBar === 'reel' ? 'Sample Reel' : 'Sample Carousel'} · ${secondChart.title}: ${formatSecondValue(val)}${secondChart.isPercent ? '' : ' ' + secondChart.unit}`;
  }, [hoveredPrimaryBar, analysis, secondChart]);

  return (
    <section
      aria-labelledby={headingId}
      data-performance-panel={scenario.slug}
      className="mt-10 border border-[#A3713E]/55 bg-[#FBF6EE]"
    >
      {/* Collapsed-by-default toggle header */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F7EFE2] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3A1014] sm:px-7"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2
              id={headingId}
              className="font-serif text-xl font-semibold text-[#3A1014] sm:text-2xl"
            >
              {scenario.extendedReport?.panelTitleOverride ? (
                <span>{scenario.extendedReport.panelTitleOverride}</span>
              ) : (
                <>
                  <span className="whitespace-nowrap">Performance Analysis</span>
                  <span aria-hidden="true"> · </span>
                  <span className="whitespace-nowrap">Hypothetical</span>
                </>
              )}
            </h2>
            <span className="inline-flex items-center border border-[#3A1014]/35 bg-[#3A1014] px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E7CBA4]">
              {scenario.extendedReport?.headerLabel ?? 'Hypothetical'}
            </span>
          </div>
          <p className="mt-1 font-sans text-xs text-[#5C3924] sm:text-sm">
            {isOpen
              ? 'Illustrative 7-day Reel vs Carousel evaluation with hypothetical figures only.'
              : 'Expand to view hypothetical metrics, Reel vs Carousel comparison, visual charts and improvement suggestions.'}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#A3713E]/50 bg-[#F7EFE2] text-[#3A1014]"
        >
          <ChevronDown
            className={`h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="space-y-10 border-t border-[#A3713E]/40 px-5 py-7 sm:px-7 sm:py-9"
        >
          {/* Mandatory verbatim disclosure */}
          <div
            role="note"
            className="flex items-start gap-3 border border-[#A3713E]/60 bg-[#F7EFE2] p-4 sm:p-5"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#3A1014]" aria-hidden="true" />
            <div className="space-y-1.5">
              {scenario.extendedReport && (
                <p className="inline-block border border-[#3A1014]/40 bg-[#3A1014] px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-[#E7CBA4]">
                  {scenario.extendedReport.headerLabel}
                </p>
              )}
              <p className="font-sans text-xs font-semibold leading-relaxed text-[#3A1014] sm:text-sm">
                {scenario.extendedReport?.customDisclaimer ?? PERFORMANCE_DISCLOSURE}
              </p>
              <p className="font-sans text-xs text-[#5C3924]">
                Assumptions: {scenario.periodLabel} · Fictional starting account:{' '}
                {formatWholeCount(scenario.startingFollowers)} followers. Reel and carousel are
                alternative scenarios — never added together.
              </p>
            </div>
          </div>

          {/* A. Projected performance metrics */}
          <div aria-label="Projected performance metrics" className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#3A1014] sm:text-2xl">
                    Projected performance metrics
                  </h3>
                  <SampleBadge />
                </div>
                <p className="mt-1 font-sans text-xs text-[#5C3924]">
                  Illustrative Instagram-style breakdown · {scenario.periodLabel} · Starting
                  followers: {formatWholeCount(scenario.startingFollowers)}
                </p>
              </div>

              <div
                role="group"
                aria-label="Select hypothetical format"
                className="inline-flex border border-[#A3713E]/55 bg-[#F7EFE2] p-0.5"
              >
                {(['reel', 'carousel'] as const).map((fmt) => {
                  const active = selectedFormat === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFormat(fmt)}
                      className={`min-h-[38px] px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3A1014] ${
                        active
                          ? 'bg-[#3A1014] text-[#E7CBA4]'
                          : 'text-[#422515] hover:bg-[#EFE0C9]'
                      }`}
                    >
                      {fmt === 'reel' ? 'Sample Reel' : 'Sample Carousel'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {metricCards.map((card) => (
                <div
                  key={card.label}
                  className="border border-[#A3713E]/40 bg-[#F7EFE2]/75 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      {card.label}
                    </p>
                    <SampleBadge compact />
                  </div>
                  <p className="mt-2 font-serif text-2xl font-semibold text-[#3A1014] tabular-nums">
                    {card.value}
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#422515]">{card.sub}</p>
                </div>
              ))}
            </div>

            {/* Compact supporting counts table */}
            <div className="overflow-x-auto border border-[#A3713E]/45 bg-[#F7EFE2]/55">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/35 px-4 py-2.5">
                <p className="font-sans text-xs font-semibold text-[#3A1014]">
                  Supporting base &amp; derived counts ({selectedFormat === 'reel' ? 'Sample Reel' : 'Sample Carousel'})
                </p>
                <SampleBadge compact />
              </div>
              <table className="w-full min-w-[460px] border-collapse font-sans text-xs text-[#422515]">
                <thead>
                  <tr className="border-b border-[#A3713E]/30 bg-[#EFE0C9]/55 text-left text-[#3A1014]">
                    <th className="px-4 py-2 font-semibold">Metric</th>
                    <th className="px-4 py-2 text-right font-semibold">Sample Reel</th>
                    <th className="px-4 py-2 text-right font-semibold">Sample Carousel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#A3713E]/25 tabular-nums">
                  <tr>
                    <td className="px-4 py-2">Reach (accounts reached)</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.reelMetrics.counts.reach)}</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.carouselMetrics.counts.reach)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Impressions</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.reelMetrics.counts.impressions)}</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.carouselMetrics.counts.impressions)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Total Interactions (L+C+S+Sh)</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.reelMetrics.interactions)}</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.carouselMetrics.interactions)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Engagement Rate by Reach</td>
                    <td className="px-4 py-2 text-right">{formatPercent(analysis.reelMetrics.engagementRateByReach, 2)}</td>
                    <td className="px-4 py-2 text-right">{formatPercent(analysis.carouselMetrics.engagementRateByReach, 2)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Likes / Comments / Saves / Shares</td>
                    <td className="px-4 py-2 text-right">
                      {analysis.reelMetrics.counts.likes} / {analysis.reelMetrics.counts.comments} /{' '}
                      {analysis.reelMetrics.counts.saves} / {analysis.reelMetrics.counts.shares}
                    </td>
                    <td className="px-4 py-2 text-right">
                      {analysis.carouselMetrics.counts.likes} / {analysis.carouselMetrics.counts.comments} /{' '}
                      {analysis.carouselMetrics.counts.saves} / {analysis.carouselMetrics.counts.shares}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Profile Visits (per 1,000 reached)</td>
                    <td className="px-4 py-2 text-right">
                      {formatWholeCount(analysis.reelMetrics.counts.profileVisits)} ({formatDecimal(analysis.reelMetrics.profileVisitsPer1000, 1)})
                    </td>
                    <td className="px-4 py-2 text-right">
                      {formatWholeCount(analysis.carouselMetrics.counts.profileVisits)} ({formatDecimal(analysis.carouselMetrics.profileVisitsPer1000, 1)})
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Follows − Unfollows (Net / %)</td>
                    <td className="px-4 py-2 text-right">
                      {analysis.reelMetrics.counts.follows} − {analysis.reelMetrics.counts.unfollows} ({formatSignedCount(analysis.reelMetrics.netFollowerGrowth)} / {formatSignedPercent(analysis.reelMetrics.followerGrowthRate, 2)})
                    </td>
                    <td className="px-4 py-2 text-right">
                      {analysis.carouselMetrics.counts.follows} − {analysis.carouselMetrics.counts.unfollows} ({formatSignedCount(analysis.carouselMetrics.netFollowerGrowth)} / {formatSignedPercent(analysis.carouselMetrics.followerGrowthRate, 2)})
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* B. Content performance analysis */}
          <div className="space-y-4 border-t border-[#A3713E]/35 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#3A1014] sm:text-2xl">
                  Content performance analysis
                </h3>
              </div>
              <SampleBadge />
            </div>

            <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/75 p-4 sm:p-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                Goal &amp; Primary Metric Chosen First
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                {scenario.goalLabel}
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#422515]">
                {comparisonSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-sans text-xs font-semibold text-[#3A1014]">
                    Proposed Reel (illustrative alternative)
                  </p>
                  <SampleBadge compact />
                </div>
                <p className="mt-1.5 font-sans text-sm text-[#422515]">{scenario.reelDescription}</p>
                {scenario.variantAssumptions && (
                  <p className="mt-2 border-t border-[#A3713E]/25 pt-2 font-sans text-xs text-[#5C3924]">
                    Assumption favouring Reel: {scenario.variantAssumptions.reelAssumption}
                  </p>
                )}
              </div>

              <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-sans text-xs font-semibold text-[#3A1014]">
                    Proposed Carousel (illustrative alternative)
                  </p>
                  <SampleBadge compact />
                </div>
                <p className="mt-1.5 font-sans text-sm text-[#422515]">
                  {scenario.carouselDescription}
                </p>
                {scenario.variantAssumptions && (
                  <p className="mt-2 border-t border-[#A3713E]/25 pt-2 font-sans text-xs text-[#5C3924]">
                    Assumption favouring Carousel: {scenario.variantAssumptions.carouselAssumption}
                  </p>
                )}
              </div>
            </div>

            {scenario.extendedReport && (
              <div className="space-y-5 pt-2">
                {/* Best Performing Content — Expected */}
                <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/80 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Best Performing Content — Expected
                    </p>
                    <SampleBadge compact />
                  </div>
                  <p className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                    {scenario.extendedReport.bestPerformingExpected.formatName}
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                    {scenario.extendedReport.bestPerformingExpected.summary}
                  </p>
                </div>

                {/* Content-Wise Performance Comparison across 5 proposed formats */}
                <div className="overflow-x-auto border border-[#A3713E]/45 bg-[#F7EFE2]/65">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/35 px-4 py-3">
                    <div>
                      <p className="font-sans text-xs font-semibold text-[#3A1014]">
                        Content-Wise Performance Comparison (Strategic Hypotheses · Not Produced or Published)
                      </p>
                      <p className="mt-0.5 font-sans text-[11px] text-[#5C3924]">
                        {scenario.extendedReport.contentWiseIntro}
                      </p>
                    </div>
                    <SampleBadge compact />
                  </div>
                  <table className="w-full min-w-[680px] border-collapse font-sans text-xs text-[#422515]">
                    <thead>
                      <tr className="border-b border-[#A3713E]/30 bg-[#EFE0C9]/55 text-left text-[#3A1014]">
                        <th className="px-4 py-2 font-semibold">Proposed Content Format</th>
                        <th className="px-3 py-2 text-right font-semibold">Est. Reach</th>
                        <th className="px-3 py-2 text-right font-semibold">Est. ER</th>
                        <th className="px-3 py-2 text-right font-semibold">Saves / Shares</th>
                        <th className="px-3 py-2 text-right font-semibold">Profile Visits</th>
                        <th className="px-4 py-2 font-semibold">Hypothesised Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#A3713E]/25">
                      {scenario.extendedReport.formatComparisons.map((fmt) => (
                        <tr key={fmt.formatName}>
                          <td className="px-4 py-2.5 font-medium text-[#3A1014]">
                            <p>{fmt.formatName}</p>
                            <p className="text-[11px] text-[#5C3924]">{fmt.primaryStrength}</p>
                          </td>
                          <td className="px-3 py-2.5 text-right tabular-nums">
                            {formatWholeCount(fmt.estimatedReach)}
                          </td>
                          <td className="px-3 py-2.5 text-right tabular-nums">
                            {fmt.engagementRatePercent.toFixed(2)}%
                          </td>
                          <td className="px-3 py-2.5 text-right tabular-nums">
                            {fmt.saves} / {fmt.shares}
                          </td>
                          <td className="px-3 py-2.5 text-right tabular-nums">
                            {fmt.profileVisits}
                          </td>
                          <td className="px-4 py-2.5 text-[11px] leading-relaxed">
                            {fmt.outcomeFocus}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Audience Engagement, Reach & Reel vs Carousel analyses */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/65 p-4">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Audience Engagement Analysis
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#422515]">
                      {scenario.extendedReport.audienceEngagementAnalysis}
                    </p>
                  </div>
                  <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/65 p-4">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Content Reach Analysis
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#422515]">
                      {scenario.extendedReport.contentReachAnalysis}
                    </p>
                  </div>
                  <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/65 p-4">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Reel vs Carousel Performance
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#422515]">
                      {scenario.extendedReport.reelVsCarouselAnalysis}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* C. Insights and observations */}
          <div className="space-y-4 border-t border-[#A3713E]/35 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#3A1014] sm:text-2xl">
                  Insights and observations
                </h3>
              </div>
              <SampleBadge />
            </div>

            <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4 md:col-span-2">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Expected audience behaviour hypothesis
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.insights.audienceHypothesis}
                </dd>
              </div>
              <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Content category to test · {scenario.contentCategoryToTest}
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.insights.categoryReason}
                </dd>
              </div>
              <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Creative strength
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.insights.creativeStrength}
                </dd>
              </div>
              <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Creative weakness
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.insights.creativeWeakness}
                </dd>
              </div>
              <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Content gap
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.insights.contentGap}
                </dd>
              </div>
              {scenario.extendedReport && (
                <>
                  <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4">
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Potentially engaging content categories
                    </dt>
                    <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                      {scenario.extendedReport.extraObservations.potentiallyEngagingCategories}
                    </dd>
                  </div>
                  <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4">
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Audience interests
                    </dt>
                    <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                      {scenario.extendedReport.extraObservations.audienceInterests}
                    </dd>
                  </div>
                  <div className="border border-[#A3713E]/35 bg-[#F7EFE2]/65 p-4 md:col-span-2">
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                      Opportunities for improvement
                    </dt>
                    <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                      {scenario.extendedReport.extraObservations.opportunitiesForImprovement}
                    </dd>
                  </div>
                  {scenario.extendedReport.extraObservations.strategicObservationQuote && (
                    <div className="border-l-2 border-[#3A1014] bg-[#F7EFE2] p-4 md:col-span-2">
                      <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                        Strategic observation
                      </dt>
                      <dd className="mt-1.5 font-serif text-base italic leading-relaxed text-[#3A1014]">
                        {scenario.extendedReport.extraObservations.strategicObservationQuote}
                      </dd>
                    </div>
                  )}
                </>
              )}
            </dl>
          </div>

          {/* D. What I'd test next / Improvement Suggestions */}
          <div className="space-y-4 border-t border-[#A3713E]/35 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#3A1014] sm:text-2xl">
                  {scenario.extendedReport ? 'Improvement suggestions' : 'What I’d test next'}
                </h3>
              </div>
              <SampleBadge />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/65 p-4">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Content optimisation &amp; stronger hooks
                </p>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.experiments.improvement}
                </p>
                <div className="mt-3 space-y-2 border-t border-[#A3713E]/25 pt-3 font-sans text-xs text-[#422515]">
                  <p>
                    <strong className="text-[#3A1014]">Control hook: </strong>
                    “{scenario.experiments.controlHook}”
                  </p>
                  {scenario.extendedReport ? (
                    <div>
                      <strong className="text-[#3A1014]">Suggested alternative hooks: </strong>
                      <ul className="mt-1 list-disc space-y-1 pl-4">
                        {scenario.extendedReport.additionalHooks.map((h) => (
                          <li key={h}>“{h}”</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p>
                      <strong className="text-[#3A1014]">Alternative hook: </strong>
                      “{scenario.experiments.alternativeHook}”
                    </p>
                  )}
                  <p>
                    <strong className="text-[#3A1014]">Proposed CTA: </strong>
                    “{scenario.experiments.cta}”
                  </p>
                </div>
              </div>

              <div className="border border-[#A3713E]/40 bg-[#F7EFE2]/65 p-4">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C3924]">
                  Experiments, Jaipur targeting &amp; future posts
                </p>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#422515]">
                  {scenario.experiments.nextTest}
                </p>
                <dl className="mt-3 space-y-1.5 border-t border-[#A3713E]/25 pt-3 font-sans text-xs text-[#422515]">
                  <div>
                    <dt className="inline font-semibold text-[#3A1014]">Variable held solo: </dt>
                    <dd className="inline">{scenario.experiments.variableTested}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#3A1014]">Metric to watch: </dt>
                    <dd className="inline">{scenario.experiments.metricToWatch}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#3A1014]">Posting time test: </dt>
                    <dd className="inline">{scenario.experiments.postingTimes}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#3A1014]">Hashtag strategy: </dt>
                    <dd className="inline">{scenario.experiments.hashtags.join(' ')}</dd>
                  </div>
                  {scenario.extendedReport && (
                    <>
                      <div>
                        <dt className="inline font-semibold text-[#3A1014]">Local targeting: </dt>
                        <dd className="inline">{scenario.extendedReport.localAudienceTargeting}</dd>
                      </div>
                      {scenario.extendedReport.engagementStrategyList ? (
                        <div>
                          <dt className="font-semibold text-[#3A1014]">
                            Engagement strategy ({scenario.extendedReport.engagementStrategyList.length}):
                          </dt>
                          <dd>
                            <ul className="mt-1 list-disc space-y-1 pl-4">
                              {scenario.extendedReport.engagementStrategyList.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ) : (
                        <div>
                          <dt className="inline font-semibold text-[#3A1014]">
                            Audience engagement:{' '}
                          </dt>
                          <dd className="inline">{scenario.experiments.conversationPrompt}</dd>
                        </div>
                      )}
                      {scenario.extendedReport.futureContentList ? (
                        <div>
                          <dt className="font-semibold text-[#3A1014]">
                            Future content recommendations (strategy notes only — not additional projects):
                          </dt>
                          <dd>
                            <ul className="mt-1 list-disc space-y-1 pl-4">
                              {scenario.extendedReport.futureContentList.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ) : (
                        <div>
                          <dt className="inline font-semibold text-[#3A1014]">Future content: </dt>
                          <dd className="inline">
                            {scenario.extendedReport.futureContentRecommendations}
                          </dd>
                        </div>
                      )}
                    </>
                  )}
                  {!scenario.extendedReport && (
                    <>
                      <div>
                        <dt className="inline font-semibold text-[#3A1014]">Audience engagement: </dt>
                        <dd className="inline">{scenario.experiments.conversationPrompt}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#3A1014]">Follow-up post: </dt>
                        <dd className="inline">{scenario.experiments.followUpPost}</dd>
                      </div>
                    </>
                  )}
                </dl>
              </div>
            </div>
          </div>

          {/* E. Visual analytics */}
          <div className="space-y-6 border-t border-[#A3713E]/35 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#3A1014] sm:text-2xl">
                  Visual analytics
                </h3>
              </div>
              <SampleBadge />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Chart 1: Grouped Bar — Estimated Reach & Impressions by Format */}
              <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                      Estimated Reach &amp; Impressions
                    </h4>
                    <p className="font-sans text-[11px] text-[#5C3924]">
                      Unit: accounts / total appearances · Zero baseline · Counts scale
                    </p>
                  </div>
                  <SampleBadge compact />
                </div>

                {/* Accessible tooltip banner carrying Sample · Hypothetical badge */}
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 flex min-h-[28px] flex-wrap items-center justify-between gap-2 border border-[#A3713E]/30 bg-[#FBF6EE] px-3 py-1 font-sans text-[11px] text-[#422515]"
                >
                  <span>
                    {reachChartTooltipText ??
                      'Hover or focus a bar to inspect exact hypothetical counts.'}
                  </span>
                  {reachChartTooltipText && <SampleBadge compact />}
                </div>

                <svg
                  role="img"
                  aria-label={`Grouped bar chart of hypothetical reach and impressions. Sample Reel: ${formatWholeCount(analysis.reelMetrics.counts.reach)} reach, ${formatWholeCount(analysis.reelMetrics.counts.impressions)} impressions. Sample Carousel: ${formatWholeCount(analysis.carouselMetrics.counts.reach)} reach, ${formatWholeCount(analysis.carouselMetrics.counts.impressions)} impressions.`}
                  viewBox="0 0 420 230"
                  className="mt-3 w-full"
                >
                  {/* Grid lines and y-axis labels */}
                  {reachTicks.map((tick) => {
                    const y = 185 - (tick / reachScaleMax) * 145;
                    return (
                      <g key={tick}>
                        <line
                          x1="54"
                          x2="404"
                          y1={y}
                          y2={y}
                          stroke="#A3713E"
                          strokeOpacity={tick === 0 ? 0.65 : 0.22}
                          strokeWidth={tick === 0 ? 1.2 : 1}
                        />
                        <text
                          x="46"
                          y={y + 4}
                          textAnchor="end"
                          fill="#5C3924"
                          fontSize="10"
                          fontFamily="sans-serif"
                        >
                          {Math.round(tick).toLocaleString('en-US')}
                        </text>
                      </g>
                    );
                  })}

                  {/* Reel bars */}
                  {[
                    {
                      key: 'reel-reach',
                      label: 'Reach',
                      value: analysis.reelMetrics.counts.reach,
                      x: 92,
                      fill: '#3A1014',
                    },
                    {
                      key: 'reel-impressions',
                      label: 'Impressions',
                      value: analysis.reelMetrics.counts.impressions,
                      x: 148,
                      fill: '#A3713E',
                    },
                    {
                      key: 'carousel-reach',
                      label: 'Reach',
                      value: analysis.carouselMetrics.counts.reach,
                      x: 264,
                      fill: '#3A1014',
                    },
                    {
                      key: 'carousel-impressions',
                      label: 'Impressions',
                      value: analysis.carouselMetrics.counts.impressions,
                      x: 320,
                      fill: '#A3713E',
                    },
                  ].map((bar) => {
                    const h = (bar.value / reachScaleMax) * 145;
                    const y = 185 - h;
                    const active = hoveredReachBar === bar.key;
                    return (
                      <g
                        key={bar.key}
                        tabIndex={0}
                        onMouseEnter={() => setHoveredReachBar(bar.key)}
                        onMouseLeave={() => setHoveredReachBar(null)}
                        onFocus={() => setHoveredReachBar(bar.key)}
                        onBlur={() => setHoveredReachBar(null)}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x={bar.x}
                          y={y}
                          width="46"
                          height={Math.max(0, h)}
                          fill={bar.fill}
                          fillOpacity={active ? 1 : 0.9}
                          stroke={active ? '#422515' : 'none'}
                          strokeWidth={active ? 1.5 : 0}
                        />
                        <text
                          x={bar.x + 23}
                          y={y - 6}
                          textAnchor="middle"
                          fill="#3A1014"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="sans-serif"
                        >
                          {formatWholeCount(bar.value)}
                        </text>
                      </g>
                    );
                  })}

                  <text
                    x="143"
                    y="207"
                    textAnchor="middle"
                    fill="#3A1014"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    Sample Reel
                  </text>
                  <text
                    x="315"
                    y="207"
                    textAnchor="middle"
                    fill="#3A1014"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    Sample Carousel
                  </text>
                </svg>

                <div className="mt-2 flex flex-wrap items-center gap-4 font-sans text-[11px] text-[#422515]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 bg-[#3A1014]" aria-hidden="true" />
                    Reach (accounts)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 bg-[#A3713E]" aria-hidden="true" />
                    Impressions (total views)
                  </span>
                </div>
              </div>

              {/* Chart 2: Chosen Primary Success Metric (or ER% if Reach is Primary) */}
              <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                      {secondChart.title}
                    </h4>
                    <p className="font-sans text-[11px] text-[#5C3924]">
                      Unit: {secondChart.unit} · Zero baseline · Separate rate scale
                    </p>
                  </div>
                  <SampleBadge compact />
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 flex min-h-[28px] flex-wrap items-center justify-between gap-2 border border-[#A3713E]/30 bg-[#FBF6EE] px-3 py-1 font-sans text-[11px] text-[#422515]"
                >
                  <span>
                    {primaryChartTooltipText ??
                      'Hover or focus a bar to inspect exact hypothetical rate.'}
                  </span>
                  {primaryChartTooltipText && <SampleBadge compact />}
                </div>

                <svg
                  role="img"
                  aria-label={`Bar chart comparing ${secondChart.title}. Sample Reel: ${formatSecondValue(secondChart.readValue(analysis.reelMetrics))}. Sample Carousel: ${formatSecondValue(secondChart.readValue(analysis.carouselMetrics))}.`}
                  viewBox="0 0 420 230"
                  className="mt-3 w-full"
                >
                  {secondTicks.map((tick) => {
                    const y = 185 - (tick / secondScaleMax) * 145;
                    return (
                      <g key={tick}>
                        <line
                          x1="54"
                          x2="404"
                          y1={y}
                          y2={y}
                          stroke="#A3713E"
                          strokeOpacity={tick === 0 ? 0.65 : 0.22}
                          strokeWidth={tick === 0 ? 1.2 : 1}
                        />
                        <text
                          x="46"
                          y={y + 4}
                          textAnchor="end"
                          fill="#5C3924"
                          fontSize="10"
                          fontFamily="sans-serif"
                        >
                          {secondChart.isPercent ? `${tick.toFixed(0)}%` : tick.toFixed(0)}
                        </text>
                      </g>
                    );
                  })}

                  {(
                    [
                      {
                        key: 'reel' as const,
                        label: 'Sample Reel',
                        value: reelSecondVal,
                        display: formatSecondValue(secondChart.readValue(analysis.reelMetrics)),
                        x: 108,
                        fill: '#3A1014',
                      },
                      {
                        key: 'carousel' as const,
                        label: 'Sample Carousel',
                        value: carouselSecondVal,
                        display: formatSecondValue(secondChart.readValue(analysis.carouselMetrics)),
                        x: 266,
                        fill: '#6E3B2B',
                      },
                    ]
                  ).map((bar) => {
                    const h = (bar.value / secondScaleMax) * 145;
                    const y = 185 - h;
                    const active = hoveredPrimaryBar === bar.key;
                    return (
                      <g
                        key={bar.key}
                        tabIndex={0}
                        onMouseEnter={() => setHoveredPrimaryBar(bar.key)}
                        onMouseLeave={() => setHoveredPrimaryBar(null)}
                        onFocus={() => setHoveredPrimaryBar(bar.key)}
                        onBlur={() => setHoveredPrimaryBar(null)}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x={bar.x}
                          y={y}
                          width="76"
                          height={Math.max(0, h)}
                          fill={bar.fill}
                          fillOpacity={active ? 1 : 0.9}
                          stroke={active ? '#422515' : 'none'}
                          strokeWidth={active ? 1.5 : 0}
                        />
                        <text
                          x={bar.x + 38}
                          y={y - 7}
                          textAnchor="middle"
                          fill="#3A1014"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="sans-serif"
                        >
                          {bar.display}
                        </text>
                        <text
                          x={bar.x + 38}
                          y="207"
                          textAnchor="middle"
                          fill="#3A1014"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="sans-serif"
                        >
                          {bar.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <p className="mt-2 font-sans text-xs leading-relaxed text-[#422515]">
                  <strong className="text-[#3A1014]">Takeaway: </strong>
                  {scenario.primaryMetric === 'reach'
                    ? `Sample Reel leads on accounts reached (${formatWholeCount(analysis.reelMetrics.counts.reach)} vs ${formatWholeCount(analysis.carouselMetrics.counts.reach)}), while engagement rate by reach compares depth across both formats.`
                    : `${leaderLabel} leads this hypothetical comparison on ${scenario.primaryMetricLabel.toLowerCase()} (${formatSecondValue(secondChart.readValue(analysis.reelMetrics))} vs ${formatSecondValue(secondChart.readValue(analysis.carouselMetrics))}).`}
                </p>
              </div>
            </div>

            {scenario.extendedReport && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Chart 3: Engagement Breakdown (Donut if enabled, else Horizontal Bar) */}
                {scenario.extendedReport.useDonutBreakdown ? (
                  (() => {
                    const { total, slices } = computeDonutSlices(scenario.reel);
                    return (
                      <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                              Projected Engagement Breakdown (Doughnut)
                            </h4>
                            <p className="font-sans text-[11px] text-[#5C3924]">
                              {formatWholeCount(total)} total interactions ·{' '}
                              {formatPercent(analysis.reelMetrics.engagementRateByReach, 2)} ER on{' '}
                              {formatWholeCount(scenario.reel.reach)} reach
                            </p>
                          </div>
                          <SampleBadge compact label="Sample / Projected / Hypothetical Data" />
                        </div>

                        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
                          <svg
                            role="img"
                            aria-label={`Doughnut chart of projected engagement breakdown totaling ${total} interactions: ${slices.map((s) => `${s.label} ${s.value} (${s.percent.toFixed(0)}%)`).join(', ')}`}
                            viewBox="0 0 150 150"
                            className="h-40 w-40 shrink-0"
                          >
                            <circle
                              cx="75"
                              cy="75"
                              r="52"
                              fill="none"
                              stroke="#EFE0C9"
                              strokeWidth="22"
                            />
                            <g transform="rotate(-90 75 75)">
                              {slices.map((slice) => (
                                <circle
                                  key={slice.label}
                                  cx="75"
                                  cy="75"
                                  r="52"
                                  fill="none"
                                  stroke={slice.color}
                                  strokeWidth="22"
                                  strokeDasharray={slice.strokeDasharray}
                                  strokeDashoffset={slice.strokeDashoffset}
                                />
                              ))}
                            </g>
                            <text
                              x="75"
                              y="72"
                              textAnchor="middle"
                              fill="#3A1014"
                              fontSize="18"
                              fontWeight="700"
                              fontFamily="serif"
                            >
                              {total}
                            </text>
                            <text
                              x="75"
                              y="88"
                              textAnchor="middle"
                              fill="#5C3924"
                              fontSize="9"
                              fontWeight="600"
                              fontFamily="sans-serif"
                            >
                              INTERACTIONS
                            </text>
                          </svg>

                          <ul className="w-full space-y-2 font-sans text-xs text-[#3A1014]">
                            {slices.map((slice) => (
                              <li
                                key={slice.label}
                                className="flex items-center justify-between gap-3 border-b border-[#A3713E]/20 pb-1.5"
                              >
                                <span className="inline-flex items-center gap-2 font-semibold">
                                  <span
                                    className="inline-block h-3 w-3 shrink-0"
                                    style={{ backgroundColor: slice.color }}
                                    aria-hidden="true"
                                  />
                                  {slice.label}
                                </span>
                                <span className="tabular-nums text-[#5C3924]">
                                  <strong className="text-[#3A1014]">{slice.value}</strong> (
                                  {slice.percent.toFixed(0)}%)
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                          Projected Engagement Breakdown
                        </h4>
                        <p className="font-sans text-[11px] text-[#5C3924]">
                          {formatWholeCount(analysis.reelMetrics.interactions)} total interactions ·{' '}
                          {formatPercent(analysis.reelMetrics.engagementRateByReach, 2)} ER on{' '}
                          {formatWholeCount(scenario.reel.reach)} reach
                        </p>
                      </div>
                      <SampleBadge compact label="Sample / Projected / Hypothetical Data" />
                    </div>

                    <svg
                      role="img"
                      aria-label={`Horizontal bar chart of projected engagement breakdown: ${scenario.reel.likes} Likes, ${scenario.reel.saves} Saves, ${scenario.reel.shares} Shares, ${scenario.reel.comments} Comments`}
                      viewBox="0 0 420 185"
                      className="mt-4 w-full"
                    >
                      {[
                        { label: 'Likes', val: scenario.reel.likes, color: '#3A1014', y: 20 },
                        { label: 'Saves', val: scenario.reel.saves, color: '#5B0F1A', y: 60 },
                        { label: 'Shares', val: scenario.reel.shares, color: '#A3713E', y: 100 },
                        { label: 'Comments', val: scenario.reel.comments, color: '#6B4E42', y: 140 },
                      ].map((row) => {
                        const maxVal = Math.max(scenario.reel.likes, 100);
                        const totalInt = Math.max(analysis.reelMetrics.interactions, 1);
                        const barW = Math.max(8, (row.val / maxVal) * 215);
                        return (
                          <g key={row.label}>
                            <text
                              x="78"
                              y={row.y + 16}
                              textAnchor="end"
                              fill="#3A1014"
                              fontSize="11"
                              fontWeight="600"
                              fontFamily="sans-serif"
                            >
                              {row.label}
                            </text>
                            <rect
                              x="90"
                              y={row.y + 4}
                              width="215"
                              height="18"
                              fill="#E7CBA4"
                              fillOpacity="0.35"
                            />
                            <rect
                              x="90"
                              y={row.y + 4}
                              width={barW}
                              height="18"
                              fill={row.color}
                            />
                            <text
                              x={96 + barW}
                              y={row.y + 17}
                              fill="#3A1014"
                              fontSize="11"
                              fontWeight="600"
                              fontFamily="sans-serif"
                            >
                              {row.val} ({((row.val / totalInt) * 100).toFixed(0)}%)
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                )}

                {/* Chart 4: Content Performance Comparison across 5 Formats */}
                <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                        Content Performance Comparison Chart
                      </h4>
                      <p className="font-sans text-[11px] text-[#5C3924]">
                        Estimated reach across {scenario.extendedReport.formatComparisons.length} recommended formats
                      </p>
                    </div>
                    <SampleBadge compact label="Sample / Projected / Hypothetical Data" />
                  </div>

                  <svg
                    role="img"
                    aria-label="Comparison bar chart of estimated reach across 5 proposed content formats"
                    viewBox="0 0 460 245"
                    className="mt-4 w-full"
                  >
                    {scenario.extendedReport.formatComparisons.map((fmt, idx) => {
                      const rowY = 14 + idx * 46;
                      const maxFmtReach = Math.max(
                        ...scenario.extendedReport!.formatComparisons.map((f) => f.estimatedReach),
                        1000,
                      );
                      const w = Math.max(10, (fmt.estimatedReach / (maxFmtReach * 1.1)) * 196);
                      const cleanName = fmt.formatName.replace(/^\d+\.\s*/, '');
                      const words = cleanName.split(' ');
                      let line1 = cleanName;
                      let line2 = '';
                      if (cleanName.length > 20 && words.length > 2) {
                        const splitAt = Math.ceil(words.length / 2);
                        line1 = words.slice(0, splitAt).join(' ');
                        line2 = words.slice(splitAt).join(' ');
                      }
                      return (
                        <g key={fmt.formatName}>
                          <text
                            x="194"
                            y={line2 ? rowY + 13 : rowY + 20}
                            textAnchor="end"
                            fill="#3A1014"
                            fontSize="10.5"
                            fontWeight="600"
                            fontFamily="sans-serif"
                          >
                            <tspan x="194">{line1}</tspan>
                            {line2 && (
                              <tspan x="194" dy="13">
                                {line2}
                              </tspan>
                            )}
                          </text>
                          <rect
                            x="204"
                            y={rowY + 8}
                            width={w}
                            height="16"
                            fill={idx === 0 ? '#5B0F1A' : idx === 2 ? '#A3713E' : '#3B2A24'}
                          />
                          <text
                            x={211 + w}
                            y={rowY + 20}
                            fill="#3A1014"
                            fontSize="10.5"
                            fontWeight="600"
                            fontFamily="sans-serif"
                          >
                            {formatWholeCount(fmt.estimatedReach)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Chart 5: 7-Day Line Graph Trajectory (when dailySeries provided) */}
                {scenario.extendedReport.dailySeries &&
                  scenario.extendedReport.dailySeries.length > 0 &&
                  (() => {
                    const series = scenario.extendedReport!.dailySeries!;
                    const maxImp = Math.max(...series.map((d) => d.impressions), 100);
                    const yMax = Math.ceil(maxImp / 500) * 500;
                    const xForIdx = (i: number) => 56 + (i / (series.length - 1)) * 540;
                    const yForVal = (v: number) => 170 - (v / yMax) * 130;
                    const impPath = series
                      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xForIdx(i)} ${yForVal(pt.impressions)}`)
                      .join(' ');
                    const reachPath = series
                      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xForIdx(i)} ${yForVal(pt.reach)}`)
                      .join(' ');

                    return (
                      <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5 lg:col-span-2">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                              7-Day Hypothetical Performance Trajectory (Line Graph)
                            </h4>
                            <p className="font-sans text-[11px] text-[#5C3924]">
                              Illustrative daily pacing summing to {formatWholeCount(scenario.reel.reach)}{' '}
                              reach, {formatWholeCount(scenario.reel.impressions)} impressions,{' '}
                              {scenario.reel.profileVisits} profile visits and{' '}
                              {formatSignedCount(analysis.reelMetrics.netFollowerGrowth)} net follows
                            </p>
                          </div>
                          <SampleBadge compact label="Sample / Projected / Hypothetical Data" />
                        </div>

                        <svg
                          role="img"
                          aria-label={`7-day hypothetical line graph showing daily impressions and reach across Days 1 to 7`}
                          viewBox="0 0 640 215"
                          className="mt-3 w-full"
                        >
                          {[0, yMax * 0.5, yMax].map((tick) => {
                            const ty = yForVal(tick);
                            return (
                              <g key={tick}>
                                <line
                                  x1="50"
                                  x2="612"
                                  y1={ty}
                                  y2={ty}
                                  stroke="#A3713E"
                                  strokeOpacity={tick === 0 ? 0.65 : 0.25}
                                />
                                <text
                                  x="44"
                                  y={ty + 4}
                                  textAnchor="end"
                                  fill="#5C3924"
                                  fontSize="10"
                                  fontFamily="sans-serif"
                                >
                                  {Math.round(tick).toLocaleString('en-US')}
                                </text>
                              </g>
                            );
                          })}

                          <path
                            d={impPath}
                            fill="none"
                            stroke="#A3713E"
                            strokeWidth="2.4"
                            strokeDasharray="5 3"
                          />
                          <path d={reachPath} fill="none" stroke="#5B0F1A" strokeWidth="2.8" />

                          {series.map((pt, i) => {
                            const cx = xForIdx(i);
                            const cyImp = yForVal(pt.impressions);
                            const cyReach = yForVal(pt.reach);
                            return (
                              <g key={pt.dayLabel}>
                                <circle cx={cx} cy={cyImp} r="3.5" fill="#A3713E" />
                                <circle cx={cx} cy={cyReach} r="4" fill="#5B0F1A" />
                                <text
                                  x={cx}
                                  y={cyImp - 7}
                                  textAnchor="middle"
                                  fill="#5C3924"
                                  fontSize="9.5"
                                  fontFamily="sans-serif"
                                >
                                  {pt.impressions}
                                </text>
                                <text
                                  x={cx}
                                  y="194"
                                  textAnchor="middle"
                                  fill="#3A1014"
                                  fontSize="10"
                                  fontWeight="600"
                                  fontFamily="sans-serif"
                                >
                                  {pt.dayLabel}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        <div className="mt-2 flex flex-wrap items-center gap-5 font-sans text-[11px] text-[#422515]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-block h-1 w-4 bg-[#5B0F1A]" aria-hidden="true" />
                            Daily Reach ({formatWholeCount(scenario.reel.reach)} total)
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="inline-block h-1 w-4 border-t-2 border-dashed border-[#A3713E]"
                              aria-hidden="true"
                            />
                            Daily Impressions ({formatWholeCount(scenario.reel.impressions)} total)
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                {/* Chart 6: Sample Audience Interaction Chart (computed cleanly from scenario.reel) */}
                {(() => {
                  const totalInt = analysis.reelMetrics.interactions;
                  const netFollows = analysis.reelMetrics.netFollowerGrowth;
                  const maxBar = Math.max(totalInt, scenario.reel.profileVisits, 100);
                  const cols = [
                    { label: 'Total Interactions', val: totalInt, x: 50, color: '#5B0F1A' },
                    {
                      label: 'Profile Visits',
                      val: scenario.reel.profileVisits,
                      x: 170,
                      color: '#3B2A24',
                    },
                    { label: 'Saves', val: scenario.reel.saves, x: 290, color: '#A3713E' },
                    { label: 'Shares', val: scenario.reel.shares, x: 410, color: '#6B4E42' },
                    { label: 'Net Follows', val: netFollows, x: 530, color: '#3A1014' },
                  ];
                  return (
                    <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-4 sm:p-5 lg:col-span-2">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                            Sample Audience Interaction Chart
                          </h4>
                          <p className="font-sans text-[11px] text-[#5C3924]">
                            High-intent actions from {formatWholeCount(scenario.reel.reach)} reached accounts (Total Interactions · Profile Visits · Saves · Shares · Net Follower Growth)
                          </p>
                        </div>
                        <SampleBadge compact label="Sample / Projected / Hypothetical Data" />
                      </div>

                      <svg
                        role="img"
                        aria-label={`Sample audience interaction chart: ${totalInt} Total Interactions, ${scenario.reel.profileVisits} Profile Visits, ${scenario.reel.saves} Saves, ${scenario.reel.shares} Shares, ${netFollows} Net Follows`}
                        viewBox="0 0 640 155"
                        className="mt-3 w-full"
                      >
                        {cols.map((col) => {
                          const h = Math.max(8, (col.val / (maxBar * 1.1)) * 88);
                          const y = 114 - h;
                          return (
                            <g key={col.label}>
                              <rect x={col.x} y={y} width="54" height={h} fill={col.color} />
                              <text
                                x={col.x + 27}
                                y={y - 6}
                                textAnchor="middle"
                                fill="#3A1014"
                                fontSize="11"
                                fontWeight="600"
                                fontFamily="sans-serif"
                              >
                                {col.label === 'Net Follows' ? `+${col.val}` : col.val}
                              </text>
                              <text
                                x={col.x + 27}
                                y="135"
                                textAnchor="middle"
                                fill="#422515"
                                fontSize="10"
                                fontWeight="600"
                                fontFamily="sans-serif"
                              >
                                {col.label}
                              </text>
                            </g>
                          );
                        })}
                        <line x1="30" x2="610" y1="114" y2="114" stroke="#A3713E" strokeWidth="1" />
                      </svg>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Accessible data table mirroring exact chart values */}
            <div className="overflow-x-auto border border-[#A3713E]/45 bg-[#F7EFE2]/55">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/35 px-4 py-2.5">
                <p className="font-sans text-xs font-semibold text-[#3A1014]">
                  Accessible chart data table
                </p>
                <SampleBadge compact />
              </div>
              <table className="w-full min-w-[500px] border-collapse font-sans text-xs text-[#422515]">
                <thead>
                  <tr className="border-b border-[#A3713E]/30 bg-[#EFE0C9]/55 text-left text-[#3A1014]">
                    <th className="px-4 py-2 font-semibold">Format</th>
                    <th className="px-4 py-2 text-right font-semibold">Reach</th>
                    <th className="px-4 py-2 text-right font-semibold">Impressions</th>
                    <th className="px-4 py-2 text-right font-semibold">ER by Reach</th>
                    <th className="px-4 py-2 text-right font-semibold">{secondChart.title}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#A3713E]/25 tabular-nums">
                  <tr>
                    <td className="px-4 py-2 font-medium text-[#3A1014]">Sample Reel</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.reelMetrics.counts.reach)}</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.reelMetrics.counts.impressions)}</td>
                    <td className="px-4 py-2 text-right">{formatPercent(analysis.reelMetrics.engagementRateByReach, 2)}</td>
                    <td className="px-4 py-2 text-right">{formatSecondValue(secondChart.readValue(analysis.reelMetrics))}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-[#3A1014]">Sample Carousel</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.carouselMetrics.counts.reach)}</td>
                    <td className="px-4 py-2 text-right">{formatWholeCount(analysis.carouselMetrics.counts.impressions)}</td>
                    <td className="px-4 py-2 text-right">{formatPercent(analysis.carouselMetrics.engagementRateByReach, 2)}</td>
                    <td className="px-4 py-2 text-right">{formatSecondValue(secondChart.readValue(analysis.carouselMetrics))}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
