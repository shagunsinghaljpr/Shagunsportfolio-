import React, { useEffect, useId, useMemo, useState } from 'react';
import { BarChart3, ChevronDown, Clock, FlaskConical, Hash, Info, MessageSquare, Target } from 'lucide-react';
import { getSmmBrandProjectVideos } from '../data/smmBrandVideosSeries';
import {
  deriveSmmSampleMetrics,
  type SmmBrandVideoEntry,
} from '../utils/smmBrandVideos';

interface HowIdMeasurePanelProps {
  video: SmmBrandVideoEntry;
}

function SampleHypotheticalPill({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`inline-flex max-w-full items-center border border-[#A3713E]/60 bg-[#F7EFE2] font-sans font-semibold uppercase leading-tight tracking-[0.06em] text-[#5C3924] ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[10px]'
      }`}
    >
      Sample analytics · Hypothetical data
    </span>
  );
}

/**
 * Expandable "How I’d measure this post" panel for verified SMM Brand Videos.
 * Collapsed by default; labels every panel, chart, and table explicitly as
 * "Sample analytics · Hypothetical data".
 */
export function HowIdMeasurePanel({ video }: HowIdMeasurePanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<'reel' | 'carousel'>('reel');
  const panelId = useId();
  const headingId = useId();

  useEffect(() => {
    setIsOpen(false);
    setSelectedFormat('reel');
  }, [video.slug]);

  const { measurement } = video;
  const showBatch2Layout = Boolean(measurement.showGroupedRatesComparison);

  const reelMetrics = useMemo(
    () => deriveSmmSampleMetrics(measurement.reel),
    [measurement.reel],
  );
  const carouselMetrics = useMemo(
    () => deriveSmmSampleMetrics(measurement.carousel),
    [measurement.carousel],
  );

  // Conditionally render the shared KOASHEÉ observation ONLY inside the two KOASHEÉ panels when both videos are verified
  const showSharedKoasheeNote = useMemo(() => {
    if (video.brandSlug !== 'koashee-by-shubhitaa' || !measurement.sharedBrandObservation) {
      return false;
    }
    const koasheeVideos = getSmmBrandProjectVideos('koashee-by-shubhitaa');
    return (
      koasheeVideos.some((v) => v.slug === 'blush-in-motion') &&
      koasheeVideos.some((v) => v.slug === 'a-second-look-at-the-flowers')
    );
  }, [video.brandSlug, measurement.sharedBrandObservation]);

  const activeMetrics = selectedFormat === 'reel' ? reelMetrics : carouselMetrics;

  const reachMax = useMemo(() => {
    const raw = Math.max(
      reelMetrics.counts.reach,
      reelMetrics.counts.impressions,
      carouselMetrics.counts.reach,
      carouselMetrics.counts.impressions,
      1000,
    );
    return Math.ceil(raw / 1000) * 1000;
  }, [reelMetrics, carouselMetrics]);

  const rateMax = useMemo(() => {
    const raw = Math.max(
      reelMetrics.engagementRatePct ?? 0,
      carouselMetrics.engagementRatePct ?? 0,
      reelMetrics.saveRatePct ?? 0,
      carouselMetrics.saveRatePct ?? 0,
      reelMetrics.profileVisitRatePct ?? 0,
      carouselMetrics.profileVisitRatePct ?? 0,
      1,
    );
    return Math.max(8, Math.ceil(raw / 2) * 2);
  }, [reelMetrics, carouselMetrics]);

  const primaryMetric = measurement.primaryActionMetric;

  const compactCards = showBatch2Layout
    ? [
        {
          label: 'Reach',
          value: activeMetrics.counts.reach.toLocaleString('en-US'),
          note: 'Hypothetical accounts reached',
        },
        {
          label: 'Impressions',
          value: activeMetrics.counts.impressions.toLocaleString('en-US'),
          note: 'Hypothetical total displays',
        },
        {
          label: 'Engagement by reach',
          value:
            activeMetrics.engagementRatePct !== null
              ? `${activeMetrics.engagementRatePct.toFixed(1)}%`
              : 'N/A',
          note: '100 × (L+C+Sa+Sh) ÷ Reach',
        },
        primaryMetric === 'comments'
          ? {
              label: 'Comment Rate (%)',
              value:
                activeMetrics.commentRatePct !== null
                  ? `${activeMetrics.commentRatePct.toFixed(2)}%`
                  : 'N/A',
              note: `${(activeMetrics.commentsPer1k ?? 0).toFixed(1)} comments per 1,000 reached`,
            }
          : primaryMetric === 'shares'
            ? {
                label: 'Share Rate (%)',
                value:
                  activeMetrics.shareRatePct !== null
                    ? `${activeMetrics.shareRatePct.toFixed(2)}%`
                    : 'N/A',
                note: `${activeMetrics.counts.shares.toLocaleString('en-US')} shares ÷ Reach`,
              }
            : primaryMetric === 'profileVisits'
              ? {
                  label: 'Profile Visit Rate (%)',
                  value:
                    activeMetrics.profileVisitRatePct !== null
                      ? `${activeMetrics.profileVisitRatePct.toFixed(2)}%`
                      : 'N/A',
                  note: `${activeMetrics.counts.profileVisits.toLocaleString('en-US')} profile visits ÷ Reach`,
                }
              : {
                  label: 'Save Rate (%)',
                  value:
                    activeMetrics.saveRatePct !== null
                      ? `${activeMetrics.saveRatePct.toFixed(primaryMetric === 'saves' ? 2 : 1)}%`
                      : 'N/A',
                  note: `${(activeMetrics.savesPer1k ?? 0).toFixed(1)} saves per 1,000 reached`,
                },
        {
          label: 'Likes & Comments',
          value: `${activeMetrics.counts.likes.toLocaleString('en-US')} · ${activeMetrics.counts.comments.toLocaleString('en-US')}`,
          note: `${(activeMetrics.commentsPer1k ?? 0).toFixed(1)} comments per 1,000 reached`,
        },
        {
          label: 'Saves & Shares',
          value: `${activeMetrics.counts.saves.toLocaleString('en-US')} · ${activeMetrics.counts.shares.toLocaleString('en-US')}`,
          note: primaryMetric === 'saves'
            ? `${(activeMetrics.saveRatePct ?? 0).toFixed(2)}% save rate`
            : 'Hypothetical 7-day action totals',
        },
        {
          label: 'Profile visits',
          value: activeMetrics.counts.profileVisits.toLocaleString('en-US'),
          note: `${(activeMetrics.profileVisitRatePct ?? 0).toFixed(2)}% profile visit rate`,
        },
        {
          label: 'Net follower growth',
          value: `+${activeMetrics.counts.netFollows}`,
          note: 'Hypothetical 7-day net change',
        },
      ]
    : [
        {
          label: 'Reach',
          value: activeMetrics.counts.reach.toLocaleString('en-US'),
          note: 'Unique accounts (hypothetical)',
        },
        {
          label: 'Impressions',
          value: activeMetrics.counts.impressions.toLocaleString('en-US'),
          note: 'Total displays (hypothetical)',
        },
        {
          label: 'Engagement Rate (%)',
          value:
            activeMetrics.engagementRatePct !== null
              ? `${activeMetrics.engagementRatePct.toFixed(1)}%`
              : 'N/A',
          note: '(Likes+Comments+Saves+Shares) ÷ Reach',
        },
        {
          label: 'Save Rate (%)',
          value:
            activeMetrics.saveRatePct !== null
              ? `${activeMetrics.saveRatePct.toFixed(1)}%`
              : 'N/A',
          note: `${activeMetrics.counts.saves.toLocaleString('en-US')} saves ÷ Reach`,
        },
        {
          label: 'Likes & Comments',
          value: `${activeMetrics.counts.likes.toLocaleString('en-US')} · ${activeMetrics.counts.comments.toLocaleString('en-US')}`,
          note: 'Illustrative 7-day interactions',
        },
        {
          label: 'Saves & Shares',
          value: `${activeMetrics.counts.saves.toLocaleString('en-US')} · ${activeMetrics.counts.shares.toLocaleString('en-US')}`,
          note: 'Intent & pass-along signals',
        },
        {
          label: 'Profile Visits',
          value: activeMetrics.counts.profileVisits.toLocaleString('en-US'),
          note: 'Estimated profile taps',
        },
        {
          label: 'Net Follows',
          value: `+${activeMetrics.counts.netFollows}`,
          note: 'Hypothetical 7-day gain',
        },
      ];

  const groupedRateRows = showBatch2Layout
    ? primaryMetric === 'comments'
      ? [
          {
            label: 'Comment Rate (%)',
            reelVal: reelMetrics.commentRatePct ?? 0,
            carouselVal: carouselMetrics.commentRatePct ?? 0,
            decimals: 2,
          },
          {
            label: 'Engagement by reach (%)',
            reelVal: reelMetrics.engagementRatePct ?? 0,
            carouselVal: carouselMetrics.engagementRatePct ?? 0,
            decimals: 1,
          },
        ]
      : primaryMetric === 'shares'
        ? [
            {
              label: 'Share Rate (%)',
              reelVal: reelMetrics.shareRatePct ?? 0,
              carouselVal: carouselMetrics.shareRatePct ?? 0,
              decimals: 2,
            },
            {
              label: 'Engagement by reach (%)',
              reelVal: reelMetrics.engagementRatePct ?? 0,
              carouselVal: carouselMetrics.engagementRatePct ?? 0,
              decimals: 1,
            },
          ]
        : primaryMetric === 'saves'
          ? [
              {
                label: 'Save Rate (%)',
                reelVal: reelMetrics.saveRatePct ?? 0,
                carouselVal: carouselMetrics.saveRatePct ?? 0,
                decimals: 2,
              },
              {
                label: 'Engagement by reach (%)',
                reelVal: reelMetrics.engagementRatePct ?? 0,
                carouselVal: carouselMetrics.engagementRatePct ?? 0,
                decimals: 1,
              },
            ]
          : primaryMetric === 'profileVisits'
            ? [
                {
                  label: 'Profile Visit Rate (%)',
                  reelVal: reelMetrics.profileVisitRatePct ?? 0,
                  carouselVal: carouselMetrics.profileVisitRatePct ?? 0,
                  decimals: 2,
                },
                {
                  label: 'Engagement by reach (%)',
                  reelVal: reelMetrics.engagementRatePct ?? 0,
                  carouselVal: carouselMetrics.engagementRatePct ?? 0,
                  decimals: 1,
                },
              ]
            : [
                {
                  label: 'Engagement by reach (%)',
                  reelVal: reelMetrics.engagementRatePct ?? 0,
                  carouselVal: carouselMetrics.engagementRatePct ?? 0,
                  decimals: 1,
                },
                {
                  label: 'Save Rate (%)',
                  reelVal: reelMetrics.saveRatePct ?? 0,
                  carouselVal: carouselMetrics.saveRatePct ?? 0,
                  decimals: 1,
                },
                {
                  label: 'Profile Visit Rate (%)',
                  reelVal: reelMetrics.profileVisitRatePct ?? 0,
                  carouselVal: carouselMetrics.profileVisitRatePct ?? 0,
                  decimals: 2,
                },
                {
                  label: 'Comment Rate (%)',
                  reelVal: reelMetrics.commentRatePct ?? 0,
                  carouselVal: carouselMetrics.commentRatePct ?? 0,
                  decimals: 2,
                },
              ]
    : [];

  return (
    <section
      aria-labelledby={headingId}
      data-smm-measure-panel={`${video.brandSlug}/${video.slug}`}
      className="mt-10 border border-[#A3713E]/55 bg-[#FBF6EE]"
    >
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
              How I’d measure this post
            </h2>
            <SampleHypotheticalPill />
          </div>
          <p className="mt-1 font-sans text-xs text-[#5C3924] sm:text-sm">
            {isOpen
              ? measurement.disclosureStatement
              : 'Expand to view hypothetical 7-day measurement metrics, format comparison charts, and an iterative test plan.'}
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
          className="space-y-8 border-t border-[#A3713E]/40 px-5 py-7 sm:px-7 sm:py-8"
        >
          {/* Mandatory Disclosure Banner */}
          <div
            role="note"
            className="flex items-start gap-3 border border-[#A3713E]/60 bg-[#F7EFE2] p-4 sm:p-5"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#3A1014]" aria-hidden="true" />
            <div className="space-y-1.5">
              <SampleHypotheticalPill compact />
              <p className="font-sans text-xs font-semibold leading-relaxed text-[#3A1014] sm:text-sm">
                {measurement.disclosureStatement}
              </p>
            </div>
          </div>

          {/* 1. Compact Metric Cards */}
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-serif text-lg font-semibold text-[#3A1014] sm:text-xl">
                  Scenario Metrics Overview
                </h3>
                <SampleHypotheticalPill compact />
              </div>

              <div
                role="group"
                aria-label="Select hypothetical post format"
                className="inline-flex flex-wrap border border-[#A3713E]/55 bg-[#F7EFE2] p-0.5"
              >
                {(
                  [
                    { key: 'reel', label: 'Proposed Reel scenario' },
                    { key: 'carousel', label: 'Hypothetical Carousel alternative' },
                  ] as const
                ).map(({ key, label }) => {
                  const active = selectedFormat === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFormat(key)}
                      className={`min-h-[38px] px-3 py-1.5 font-sans text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#3A1014] text-[#E7CBA4]'
                          : 'text-[#422515] hover:bg-[#EFE0C9]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {compactCards.map((card) => (
                <div
                  key={card.label}
                  className="border border-[#A3713E]/40 bg-[#F7EFE2]/75 p-4"
                >
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C3924]">
                    {card.label}
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-semibold text-[#3A1014] tabular-nums">
                    {card.value}
                  </p>
                  <p className="mt-1 font-sans text-[11px] text-[#5C3924]">{card.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Two Separate Charts (Counts Scale vs Percentage Scale) */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#A3713E]/35 pt-7 lg:grid-cols-2">
            {/* Chart A: Reach & Impressions (Count Scale) */}
            <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/65 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#A3713E]/30 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                    <h4 className="font-serif text-base font-semibold text-[#3A1014] sm:text-lg">
                      Reach &amp; Impressions (Counts)
                    </h4>
                  </div>
                  <p className="mt-0.5 font-sans text-[11px] text-[#5C3924]">
                    Zero-baseline count scale (0 to {reachMax.toLocaleString('en-US')})
                  </p>
                </div>
                <SampleHypotheticalPill compact />
              </div>

              <div
                role="img"
                aria-label={`Reach and Impressions count chart: Proposed Reel scenario has ${reelMetrics.counts.reach.toLocaleString('en-US')} reach and ${reelMetrics.counts.impressions.toLocaleString('en-US')} impressions; Hypothetical Carousel alternative has ${carouselMetrics.counts.reach.toLocaleString('en-US')} reach and ${carouselMetrics.counts.impressions.toLocaleString('en-US')} impressions.`}
                className="mt-5 space-y-5"
              >
                {[
                  { label: 'Proposed Reel scenario', metrics: reelMetrics },
                  { label: 'Hypothetical Carousel alternative', metrics: carouselMetrics },
                ].map((group) => (
                  <div key={group.label} className="space-y-2">
                    <p className="font-sans text-xs font-semibold text-[#3A1014]">{group.label}</p>
                    <div className="space-y-2">
                      {[
                        {
                          metricName: 'Reach',
                          value: group.metrics.counts.reach,
                          barColor: 'bg-[#3A1014]',
                        },
                        {
                          metricName: 'Impressions',
                          value: group.metrics.counts.impressions,
                          barColor: 'bg-[#A3713E]',
                        },
                      ].map((row) => {
                        const widthPct = Math.min(100, (row.value / reachMax) * 100);
                        return (
                          <div key={row.metricName} className="space-y-1">
                            <div className="flex justify-between font-sans text-xs text-[#422515] tabular-nums">
                              <span>{row.metricName}</span>
                              <span className="font-semibold text-[#3A1014]">
                                {row.value.toLocaleString('en-US')}
                              </span>
                            </div>
                            <div className="h-3 w-full border border-[#A3713E]/30 bg-[#FBF6EE]">
                              <div
                                className={`h-full ${row.barColor}`}
                                style={{ width: `${widthPct.toFixed(1)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart B: Percentage Rates Comparison (Separate Percentage Scale) */}
            <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/65 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#A3713E]/30 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                    <h4 className="font-serif text-base font-semibold text-[#3A1014] sm:text-lg">
                      {showBatch2Layout
                        ? primaryMetric === 'comments'
                          ? 'Comment Rate & Format Comparison (%)'
                          : primaryMetric === 'shares'
                            ? 'Share Rate & Format Comparison (%)'
                            : primaryMetric === 'saves'
                              ? 'Save Rate & Format Comparison (%)'
                              : primaryMetric === 'profileVisits'
                                ? 'Profile Visit Rate & Format Comparison (%)'
                                : 'Reel vs. Carousel Rates Comparison (%)'
                        : 'Engagement Rate (%) & Save Rate (%)'}
                    </h4>
                  </div>
                  <p className="mt-0.5 font-sans text-[11px] text-[#5C3924]">
                    Separate percentage scale (0% to {rateMax}%) · Rates per accounts reached
                  </p>
                </div>
                <SampleHypotheticalPill compact />
              </div>

              {showBatch2Layout ? (
                <div
                  role="img"
                  aria-label={`Grouped percentage rate comparison per accounts reached: ${groupedRateRows.map((row) => `${row.label} Reel ${row.reelVal.toFixed(row.decimals)}% vs Carousel ${row.carouselVal.toFixed(row.decimals)}%`).join('; ')}.`}
                  className="mt-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-4 font-sans text-[11px] font-semibold text-[#3A1014]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block h-2.5 w-2.5 bg-[#3A1014]" aria-hidden="true" />
                      Reel
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block h-2.5 w-2.5 bg-[#A3713E]" aria-hidden="true" />
                      Carousel
                    </span>
                  </div>

                  {groupedRateRows.map((row) => {
                    const reelWidth = Math.min(100, (row.reelVal / rateMax) * 100);
                    const carWidth = Math.min(100, (row.carouselVal / rateMax) * 100);
                    return (
                      <div key={row.label} className="space-y-1.5">
                        <p className="font-sans text-xs font-semibold text-[#3A1014]">{row.label}</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 font-sans text-[11px] tabular-nums">
                            <span className="w-16 shrink-0 text-[#5C3924]">Reel</span>
                            <div className="h-2.5 flex-1 border border-[#A3713E]/30 bg-[#FBF6EE]">
                              <div
                                className="h-full bg-[#3A1014]"
                                style={{ width: `${reelWidth.toFixed(1)}%` }}
                              />
                            </div>
                            <span className="w-12 text-right font-semibold text-[#3A1014]">
                              {row.reelVal.toFixed(row.decimals)}%
                            </span>
                          </div>
                          <div className="flex items-center gap-2 font-sans text-[11px] tabular-nums">
                            <span className="w-16 shrink-0 text-[#5C3924]">Carousel</span>
                            <div className="h-2.5 flex-1 border border-[#A3713E]/30 bg-[#FBF6EE]">
                              <div
                                className="h-full bg-[#A3713E]"
                                style={{ width: `${carWidth.toFixed(1)}%` }}
                              />
                            </div>
                            <span className="w-12 text-right font-semibold text-[#3A1014]">
                              {row.carouselVal.toFixed(row.decimals)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5 space-y-5">
                  {[
                    { label: 'Proposed Reel scenario', metrics: reelMetrics },
                    { label: 'Hypothetical Carousel alternative', metrics: carouselMetrics },
                  ].map((group) => {
                    const er = group.metrics.engagementRatePct ?? 0;
                    const sr = group.metrics.saveRatePct ?? 0;
                    return (
                      <div key={group.label} className="space-y-2">
                        <p className="font-sans text-xs font-semibold text-[#3A1014]">
                          {group.label}
                        </p>
                        <div className="space-y-2">
                          {[
                            {
                              metricName: 'Engagement Rate (%)',
                              value: er,
                              display: `${er.toFixed(1)}%`,
                              barColor: 'bg-[#3A1014]',
                            },
                            {
                              metricName: 'Save Rate (%)',
                              value: sr,
                              display: `${sr.toFixed(1)}%`,
                              barColor: 'bg-[#A3713E]',
                            },
                          ].map((row) => {
                            const widthPct = Math.min(100, (row.value / rateMax) * 100);
                            return (
                              <div key={row.metricName} className="space-y-1">
                                <div className="flex justify-between font-sans text-xs text-[#422515] tabular-nums">
                                  <span>{row.metricName}</span>
                                  <span className="font-semibold text-[#3A1014]">
                                    {row.display}
                                  </span>
                                </div>
                                <div className="h-3 w-full border border-[#A3713E]/30 bg-[#FBF6EE]">
                                  <div
                                    className={`h-full ${row.barColor}`}
                                    style={{ width: `${widthPct.toFixed(1)}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 3. Two-Row Format Comparison Table + Format & Audience Analysis */}
          <div className="space-y-3 border-t border-[#A3713E]/35 pt-7">
            <div className="overflow-x-auto border border-[#A3713E]/45 bg-[#F7EFE2]/60">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/35 px-4 py-3">
                <h4 className="font-serif text-base font-semibold text-[#3A1014] sm:text-lg">
                  Two-Format Scenario Comparison
                </h4>
                <SampleHypotheticalPill compact />
              </div>

              <table className="w-full min-w-[720px] border-collapse font-sans text-xs text-[#422515]">
                <thead>
                  <tr className="border-b border-[#A3713E]/30 bg-[#EFE0C9]/60 text-left text-[#3A1014]">
                    <th className="px-4 py-2.5 font-semibold">
                      {showBatch2Layout ? 'Format' : 'Format Scenario'}
                    </th>
                    <th className="px-3 py-2.5 text-right font-semibold">Reach</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Impressions</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Likes</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Comments</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Saves</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Shares</th>
                    <th className="px-3 py-2.5 text-right font-semibold">
                      {showBatch2Layout ? 'Profile visits' : 'Profile Visits'}
                    </th>
                    <th className="px-3 py-2.5 text-right font-semibold">
                      {showBatch2Layout ? 'Net follower growth' : 'Net Follows'}
                    </th>
                    <th className="px-4 py-2.5 text-right font-semibold">
                      {showBatch2Layout ? 'Engagement by reach' : 'ER (%)'}
                    </th>
                    {!showBatch2Layout && (
                      <th className="px-4 py-2.5 text-right font-semibold">Save Rate</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#A3713E]/25 tabular-nums">
                  {[
                    { key: 'reel', shortLabel: 'Reel', metrics: reelMetrics },
                    { key: 'carousel', shortLabel: 'Carousel', metrics: carouselMetrics },
                  ].map(({ key, shortLabel, metrics: row }) => (
                    <tr key={key}>
                      <td className="px-4 py-2.5 font-semibold text-[#3A1014]">
                        {showBatch2Layout ? shortLabel : row.counts.formatLabel}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {row.counts.reach.toLocaleString('en-US')}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {row.counts.impressions.toLocaleString('en-US')}
                      </td>
                      <td className="px-3 py-2.5 text-right">{row.counts.likes}</td>
                      <td className="px-3 py-2.5 text-right">{row.counts.comments}</td>
                      <td className="px-3 py-2.5 text-right">{row.counts.saves}</td>
                      <td className="px-3 py-2.5 text-right">{row.counts.shares}</td>
                      <td className="px-3 py-2.5 text-right">{row.counts.profileVisits}</td>
                      <td className="px-3 py-2.5 text-right">+{row.counts.netFollows}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-[#3A1014]">
                        {row.engagementRatePct !== null
                          ? `${row.engagementRatePct.toFixed(1)}%`
                          : 'N/A'}
                      </td>
                      {!showBatch2Layout && (
                        <td className="px-4 py-2.5 text-right font-semibold text-[#3A1014]">
                          {row.saveRatePct !== null ? `${row.saveRatePct.toFixed(1)}%` : 'N/A'}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {measurement.formatAndAudienceAnalysis ? (
              <div className="space-y-2 border border-[#A3713E]/35 bg-[#F7EFE2]/70 p-4 font-sans text-xs leading-relaxed text-[#422515] sm:text-sm">
                <p>
                  <strong className="font-semibold text-[#3A1014]">Format and audience analysis: </strong>
                  {measurement.formatAndAudienceAnalysis}
                </p>
                {showSharedKoasheeNote && (
                  <p className="border-t border-[#A3713E]/25 pt-2 text-[#422515]">
                    <strong className="font-semibold text-[#3A1014]">KOASHEÉ pair observation (hypothetical): </strong>
                    {measurement.sharedBrandObservation}
                  </p>
                )}
              </div>
            ) : (
              <p className="border border-[#A3713E]/35 bg-[#F7EFE2]/70 p-4 font-sans text-xs leading-relaxed text-[#422515] sm:text-sm">
                <strong className="font-semibold text-[#3A1014]">Format trade-off note: </strong>
                {measurement.tradeOffSummary}
              </p>
            )}
          </div>

          {/* 4. What I’d test next + Optimisation / Community Plan */}
          <div className="grid grid-cols-1 gap-5 border-t border-[#A3713E]/35 pt-7 md:grid-cols-2">
            <div className="space-y-3 border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FlaskConical className="h-4 w-4 text-[#3A1014]" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                    {measurement.creativeStrengthAndGap
                      ? 'Creative strength, gap & next test'
                      : 'What I’d test next'}
                  </h4>
                </div>
                <SampleHypotheticalPill compact />
              </div>
              {measurement.creativeStrengthAndGap && (
                <p className="font-sans text-sm leading-relaxed text-[#422515]">
                  {measurement.creativeStrengthAndGap}
                </p>
              )}
              <p className="font-sans text-sm leading-relaxed text-[#422515]">
                <strong className="font-semibold text-[#3A1014]">What I’d test next: </strong>
                {measurement.whatIdTestNext}
              </p>
              <div className="flex items-start gap-2 pt-1 font-sans text-xs text-[#422515] sm:text-sm">
                <Hash className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C3924]" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-[#3A1014]">Suggested tags: </strong>
                  {measurement.optimisationPlan.hashtags.join(' ')}
                </p>
              </div>
            </div>

            <div className="border border-[#A3713E]/45 bg-[#F7EFE2]/70 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                  {showBatch2Layout ? 'Posting & community plan' : 'Optimisation'}
                </h4>
                <SampleHypotheticalPill compact />
              </div>

              <div className="space-y-2.5 font-sans text-xs leading-relaxed text-[#422515] sm:text-sm">
                <p>
                  <strong className="font-semibold text-[#3A1014]">One-variable rule: </strong>
                  {measurement.optimisationPlan.singleVariableRule}
                </p>

                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C3924]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#3A1014]">IST trial windows (trial slots only):</p>
                    <ul className="mt-1 list-disc pl-4 space-y-0.5">
                      {measurement.optimisationPlan.trialSlotsIst.map((slot) => (
                        <li key={slot}>{slot}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {measurement.exampleViewerQuestionReply && (
                  <p>
                    <strong className="font-semibold text-[#3A1014]">Practical viewer reply: </strong>
                    {measurement.exampleViewerQuestionReply}
                  </p>
                )}

                {measurement.exampleFollowUpIdea && (
                  <p>
                    <strong className="font-semibold text-[#3A1014]">Proposed follow-up idea: </strong>
                    {measurement.exampleFollowUpIdea}
                  </p>
                )}

                <div className="flex items-start gap-2">
                  <MessageSquare
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C3924]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="font-semibold text-[#3A1014]">Community approach: </strong>
                    {measurement.optimisationPlan.commentApproach}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
