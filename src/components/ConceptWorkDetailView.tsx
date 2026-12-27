import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Check, ChevronDown, Copy, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  CONCEPT_WORK_META,
  type ResolvedConceptWorkEntry,
} from '../data/conceptWorkData';
import { getConceptPerformanceScenario } from '../data/conceptPerformanceData';
import { PerformanceAnalysisPanel } from './PerformanceAnalysisPanel';

interface ConceptWorkDetailViewProps {
  entry: ResolvedConceptWorkEntry;
  onBackToConceptWork: () => void;
  onSelectConcept?: (slug: string) => void;
}

/**
 * Compact single-page editorial view for one independent Video / Concept entry.
 * Displays strictly one complete uncropped image or video at a time,
 * three recruiter-ready skills near the title, exact copy labels with no chapter numbers,
 * and a clear return link to Social Media Management or Concept Work.
 */
export function ConceptWorkDetailView({
  entry,
  onBackToConceptWork,
  onSelectConcept,
}: ConceptWorkDetailViewProps) {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isZoomedIn, setIsZoomedIn] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isVisualsOpen, setIsVisualsOpen] = useState(false);
  const [isStrategyFormatsOpen, setIsStrategyFormatsOpen] = useState(true);
  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeZoomBtnRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVideo = entry.mediaType === 'video' && Boolean(entry.videoUrl);
  const isWidescreen = entry.layoutMode === 'widescreen-feature';
  const performanceScenario = getConceptPerformanceScenario(entry.slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsZoomOpen(false);
    setIsZoomedIn(false);
    setIsVisualsOpen(false);
    setIsStrategyFormatsOpen(true);
  }, [entry.slug]);

  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    };
  }, [entry.slug]);

  const closeZoom = useCallback(() => {
    setIsZoomedIn(false);
    setIsZoomOpen(false);
    window.requestAnimationFrame(() => {
      zoomTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!isZoomOpen) return;
    window.requestAnimationFrame(() => {
      closeZoomBtnRef.current?.focus();
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeZoom();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomOpen, closeZoom]);

  const handleCopyLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('concept', entry.slug);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      url.hash = '';
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url.toString());
      }
    } catch {
      // Ignore sandboxed clipboard restrictions
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const backLabel = entry.backLabelOverride ?? CONCEPT_WORK_META.backLabel;
  const omasraVideos = [
    {
      slug: 'omasra-at-the-waterline',
      num: 'Video 01',
      title: 'At the Waterline',
      sub: 'The Art of Slowing Down · 55.5s',
    },
    {
      slug: 'omasra-a-page-of-quiet',
      num: 'Video 02',
      title: 'A Page of Quiet',
      sub: 'The Salt Therapy Experience · 33.83s',
    },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#3B2A24]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#B79E8C]/55 bg-[#F7F3EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <a
            href="#section-projects"
            onClick={(e) => {
              e.preventDefault();
              onBackToConceptWork();
            }}
            className="inline-flex min-h-[40px] items-center gap-2 font-sans text-xs font-semibold text-[#5B0F1A] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`Copy link for ${entry.title}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#B79E8C] bg-[#F7F3EE] px-3 py-1.5 font-sans text-xs font-semibold text-[#3B2A24] transition-colors hover:border-[#5B0F1A] hover:text-[#5B0F1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A]"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#5B0F1A]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main data-no-reveal="true" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Top Metadata, Title & Three Skills */}
        <section aria-labelledby="concept-detail-title" className="border-b border-[#B79E8C]/55 pb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs">
            <span className="font-semibold text-[#5B0F1A]">
              {entry.entryLabelOverride ?? CONCEPT_WORK_META.entryLabel}
            </span>
            {entry.videoNumberLabel && (
              <>
                <span aria-hidden="true" className="text-[#B79E8C]">
                  ·
                </span>
                <span className="font-semibold text-[#3B2A24]">{entry.videoNumberLabel}</span>
              </>
            )}
            <span aria-hidden="true" className="text-[#B79E8C]">
              ·
            </span>
            <span className="font-medium text-[#6B4E42]">{entry.category}</span>
          </div>

          <h1
            id="concept-detail-title"
            className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#5B0F1A] sm:text-5xl"
          >
            {entry.title}
          </h1>

          {entry.roleSubtitle && (
            <p className="mt-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B4E42]">
              Role: {entry.roleSubtitle}
            </p>
          )}

          {/* Three recruiter-scannable skill tags near the title */}
          <ul
            aria-label="Skills demonstrated"
            className="mt-4 flex flex-wrap gap-2"
          >
            {entry.skills.map((skill) => (
              <li
                key={skill}
                className="border border-[#B79E8C] bg-[#F7F3EE] px-3 py-1 font-sans text-xs font-semibold text-[#3B2A24]"
              >
                {skill}
              </li>
            ))}
          </ul>

          {entry.isOmasraBrandEntry && onSelectConcept && (
            <nav
              aria-label="OMASRA Wellness Centre video switcher"
              className="mt-6 border border-[#B79E8C]/65 bg-[#FBF6EE] p-3.5 sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                  OMASRA Wellness Centre, Jaipur · Video Content (1 Video Shown at a Time)
                </p>
                <span className="font-sans text-[11px] font-medium text-[#6B4E42]">
                  Professional Brand Work
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {omasraVideos.map((vid) => {
                  const isActive = entry.slug === vid.slug;
                  return (
                    <button
                      key={vid.slug}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        if (!isActive) {
                          if (videoRef.current) {
                            videoRef.current.pause();
                          }
                          onSelectConcept(vid.slug);
                        }
                      }}
                      className={`flex items-center justify-between gap-3 border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A] ${
                        isActive
                          ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                          : 'border-[#B79E8C] bg-[#F7F3EE] text-[#3B2A24] hover:border-[#5B0F1A] hover:bg-[#EFE9E1]'
                      }`}
                    >
                      <span className="min-w-0">
                        <span
                          className={`block font-sans text-[10px] font-semibold uppercase tracking-[0.12em] ${
                            isActive ? 'text-[#E7CBA4]' : 'text-[#6B4E42]'
                          }`}
                        >
                          {vid.num}
                        </span>
                        <span className="block font-serif text-base font-semibold">
                          {vid.title}
                        </span>
                        <span
                          className={`block font-sans text-[11px] ${
                            isActive ? 'text-[#F7F3EE]/85' : 'text-[#6B4E42]'
                          }`}
                        >
                          {vid.sub}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 border px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] ${
                          isActive
                            ? 'border-[#E7CBA4]/50 bg-[#3A1014] text-[#E7CBA4]'
                            : 'border-[#B79E8C] text-[#5B0F1A]'
                        }`}
                      >
                        {isActive ? 'Playing View' : 'Switch Video'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}

          <div className="mt-6 max-w-3xl">
            <p className="font-serif text-2xl font-medium italic text-[#3B2A24] sm:text-3xl">
              {entry.creativeHeadline}
            </p>
            <p className="mt-2 font-sans text-base leading-relaxed text-[#6B4E42] sm:text-lg">
              {entry.hook}
            </p>
          </div>
        </section>

        {isWidescreen && isVideo ? (
          <>
            {/* Widescreen primary focal video player — preserves exact widescreen aspect ratio with zero cropping */}
            <section className="mt-10" aria-label="Original brand video">
              <figure>
                <div
                  className="w-full border border-[#B79E8C]/75 bg-[#241A16] p-2 sm:p-3"
                  style={
                    entry.videoWidth && entry.videoHeight
                      ? { aspectRatio: `${entry.videoWidth} / ${entry.videoHeight}` }
                      : undefined
                  }
                >
                  <video
                    key={entry.slug}
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${entry.title} — ${entry.imageAlt}`}
                    className="block h-full w-full bg-[#1B1310] object-contain"
                    src={entry.videoUrl}
                  >
                    <p className="p-4 text-sm text-[#F7F3EE]">
                      Your browser does not support inline video playback.
                    </p>
                  </video>
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-[#6B4E42]">
                  <span>Original clip · {entry.videoDurationLabel ?? 'Widescreen video'}</span>
                  <span>Controls: play, pause, seek, volume, fullscreen · Original aspect ratio preserved</span>
                </figcaption>
              </figure>
            </section>

            {/* Structured strategic & creative explanation following the video */}
            <section className="mt-12 space-y-10">
              {/* 03. Project Objective, Strategic Objectives & Target Audience */}
              <div className="grid grid-cols-1 gap-8 border-b border-[#B79E8C]/50 pb-10 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                      {entry.isOmasraBrandEntry ? 'Project objective' : 'The goal'}
                    </h2>
                    <p className="mt-3 font-sans text-base leading-relaxed text-[#3B2A24] whitespace-pre-line">
                      {entry.theGoal}
                    </p>
                  </div>

                  {entry.editorialStrategy?.strategicObjectives && (
                    <div className="border-t border-[#B79E8C]/40 pt-5">
                      <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                        Strategic Objectives ({entry.editorialStrategy.strategicObjectives.length})
                      </h3>
                      <ul className="mt-2.5 space-y-2 font-sans text-xs leading-relaxed text-[#3B2A24] sm:text-sm">
                        {entry.editorialStrategy.strategicObjectives.map((obj, idx) => (
                          <li key={obj} className="flex items-start gap-2">
                            <span className="font-semibold text-[#5B0F1A] tabular-nums">
                              0{idx + 1}.
                            </span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {entry.editorialStrategy && (
                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                      Target audience
                    </h2>
                    <p className="font-sans text-sm leading-relaxed text-[#6B4E42]">
                      {entry.editorialStrategy.targetAudienceIntro}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {entry.editorialStrategy.targetAudienceSegments.map((seg) => (
                        <div
                          key={seg.audience}
                          className="border border-[#B79E8C]/55 bg-[#FBF6EE] p-4"
                        >
                          <p className="font-serif text-base font-semibold text-[#5B0F1A]">
                            {seg.audience}
                          </p>
                          <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#3B2A24]">
                            {seg.connection}
                          </p>
                        </div>
                      ))}
                    </div>

                    {entry.editorialStrategy.audienceInsightQuote && (
                      <blockquote className="border-l-2 border-[#5B0F1A] bg-[#FBF6EE] px-4 py-3 font-serif text-base italic text-[#3B2A24]">
                        {entry.editorialStrategy.audienceInsightQuote}
                      </blockquote>
                    )}

                    {entry.editorialStrategy.audienceDistinctionNote && (
                      <p className="border border-[#B79E8C]/55 bg-[#F7EFE2] px-4 py-2.5 font-sans text-xs leading-relaxed text-[#5C3924]">
                        {entry.editorialStrategy.audienceDistinctionNote}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 04. The Creative Concept & Expandable Visual Elements Reasoning */}
              <div className="border-b border-[#B79E8C]/50 pb-10">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  The creative concept — {entry.subtitleLabel ?? entry.creativeHeadline}
                </h2>
                <p className="mt-3 max-w-4xl font-sans text-base leading-relaxed text-[#3B2A24] whitespace-pre-line">
                  {entry.theIdea}
                </p>

                {entry.editorialStrategy && (
                  <div className="mt-6 border border-[#B79E8C]/65 bg-[#FBF6EE]">
                    <button
                      type="button"
                      aria-expanded={isVisualsOpen}
                      onClick={() => setIsVisualsOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#EFE9E1]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                    >
                      <div>
                        <p className="font-serif text-lg font-semibold text-[#5B0F1A]">
                          {entry.editorialStrategy.visualSectionHeading ??
                            'Strategic Reasoning Behind Visual Elements'}
                        </p>
                        <p className="mt-0.5 font-sans text-xs text-[#6B4E42]">
                          {isVisualsOpen
                            ? `Showing communication rationale across ${entry.editorialStrategy.visualElementsReasoning.length} sensory & visual cues.`
                            : 'Expand to inspect what each visual element communicates and how it supports luxury positioning.'}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5B0F1A] transition-transform duration-200 ${isVisualsOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {isVisualsOpen && (
                      <div className="grid grid-cols-1 gap-3 border-t border-[#B79E8C]/45 p-5 sm:grid-cols-2">
                        {entry.editorialStrategy.visualElementsReasoning.map((item) => (
                          <div
                            key={item.element}
                            className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-3.5"
                          >
                            <p className="font-serif text-base font-semibold text-[#3B2A24]">
                              {item.element}
                            </p>
                            <p className="mt-1 font-sans text-xs leading-relaxed text-[#6B4E42]">
                              {item.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 05. My Approach & Credit Clarification */}
              <div className="grid grid-cols-1 gap-8 border-b border-[#B79E8C]/50 pb-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                    {entry.roleHeading ?? 'My Approach'}
                  </h2>
                  <ul className="mt-3 space-y-3 font-sans text-sm leading-relaxed text-[#3B2A24] sm:text-base">
                    {entry.myRole.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#5B0F1A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {entry.editorialStrategy && (
                  <div className="border border-[#B79E8C]/65 bg-[#FBF6EE] p-5 lg:col-span-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                      Credit Clarification &amp; Brand Preservation
                    </h2>
                    <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#3B2A24] sm:text-sm">
                      {entry.editorialStrategy.creditClarification.intro}
                    </p>
                    <p className="mt-3 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B4E42]">
                      Not credited for:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {entry.editorialStrategy.creditClarification.notCreditedFor.map((item) => (
                        <span
                          key={item}
                          className="border border-[#B79E8C]/60 bg-[#F7F3EE] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#3B2A24]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 border-t border-[#B79E8C]/40 pt-3 font-sans text-xs leading-relaxed text-[#6B4E42]">
                      {entry.editorialStrategy.creditClarification.brandCreditPreserved}
                    </p>
                  </div>
                )}
              </div>

              {/* 06. Proposed Social Media Content Strategy */}
              {entry.editorialStrategy && (
                <div className="border-b border-[#B79E8C]/50 pb-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                      Social media content strategy
                    </h2>
                    <span className="border border-[#5B0F1A]/35 bg-[#5B0F1A] px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F7F3EE]">
                      {entry.editorialStrategy.socialContentStrategy.disclaimerLabel}
                    </span>
                  </div>

                  {/* Content Pillars */}
                  <div className="mt-4">
                    <p className="font-sans text-xs font-semibold text-[#3B2A24]">
                      Proposed Content Pillars
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {entry.editorialStrategy.socialContentStrategy.pillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="border border-[#B79E8C] bg-[#FBF6EE] px-3 py-1 font-sans text-xs font-medium text-[#3B2A24]"
                        >
                          {pillar}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Proposed Instagram Formats Accordion */}
                  <div className="mt-6 border border-[#B79E8C]/65 bg-[#FBF6EE]">
                    <button
                      type="button"
                      aria-expanded={isStrategyFormatsOpen}
                      onClick={() => setIsStrategyFormatsOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#EFE9E1]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                    >
                      <div>
                        <p className="font-serif text-lg font-semibold text-[#5B0F1A]">
                          Proposed Instagram Content Ideas
                        </p>
                        <p className="mt-0.5 font-sans text-xs text-[#6B4E42]">
                          Proposed Reels, carousels, Stories, polls, service posts, FAQs &amp; lifestyle angles (conceptual — never presented as published content).
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5B0F1A] transition-transform duration-200 ${isStrategyFormatsOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {isStrategyFormatsOpen && (
                      <div className="grid grid-cols-1 gap-3 border-t border-[#B79E8C]/45 p-5 sm:grid-cols-2 lg:grid-cols-3">
                        {entry.editorialStrategy.socialContentStrategy.proposedFormats.map((fmt) => (
                          <div
                            key={fmt.format}
                            className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-3.5"
                          >
                            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5B0F1A]">
                              Recommended · {fmt.format}
                            </p>
                            <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#3B2A24]">
                              {fmt.idea}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Sample Caption, CTA, Alternative Hooks & Story Poll */}
                  <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="border border-[#B79E8C]/55 bg-[#FBF6EE] p-5 lg:col-span-6">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B0F1A]">
                        {entry.editorialStrategy.socialContentStrategy.captionSectionHeading ??
                          'Proposed Sample Caption'}
                      </p>
                      <blockquote className="mt-2 font-sans text-sm leading-relaxed text-[#3B2A24] whitespace-pre-line">
                        “{entry.editorialStrategy.socialContentStrategy.sampleCaption}”
                      </blockquote>
                    </div>

                    <div className="border border-[#B79E8C]/55 bg-[#FBF6EE] p-5 lg:col-span-3">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B0F1A]">
                        Proposed Call to Action
                      </p>
                      <p className="mt-2 font-serif text-lg italic text-[#3B2A24]">
                        “{entry.editorialStrategy.socialContentStrategy.sampleCta}”
                      </p>
                    </div>

                    <div className="border border-[#B79E8C]/55 bg-[#FBF6EE] p-5 lg:col-span-3">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B0F1A]">
                        Proposed Story Poll
                      </p>
                      <p className="mt-2 font-sans text-sm font-medium text-[#3B2A24]">
                        {entry.editorialStrategy.socialContentStrategy.sampleStoryPoll.question}
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {entry.editorialStrategy.socialContentStrategy.sampleStoryPoll.options.map(
                          (opt) => (
                            <li
                              key={opt}
                              className="border border-[#B79E8C]/60 bg-[#F7F3EE] px-3 py-1.5 font-sans text-xs font-semibold text-[#5B0F1A]"
                            >
                              {opt}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  {entry.editorialStrategy.socialContentStrategy.alternativeHooks && (
                    <div className="mt-4 border border-[#B79E8C]/55 bg-[#FBF6EE] p-5">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B0F1A]">
                        Alternative Communication Hooks ({entry.editorialStrategy.socialContentStrategy.alternativeHooks.length})
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {entry.editorialStrategy.socialContentStrategy.alternativeHooks.map((h) => (
                          <li
                            key={h}
                            className="border border-[#B79E8C]/45 bg-[#F7F3EE] px-3.5 py-2 font-sans text-xs leading-relaxed text-[#3B2A24]"
                          >
                            “{h}”
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* 07. What I Learnt */}
              <div className="space-y-4">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  What I learnt
                </h2>
                <p className="max-w-4xl font-serif text-xl italic leading-relaxed text-[#3B2A24] whitespace-pre-line">
                  {entry.whatILearnt}
                </p>
                {entry.sourceCredit && (
                  <p className="border-t border-[#B79E8C]/40 pt-4 font-sans text-xs leading-relaxed text-[#6B4E42]">
                    {entry.sourceCredit}
                  </p>
                )}
              </div>
            </section>
          </>
        ) : (
          <section className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <figure className="lg:col-span-6">
              {isVideo ? (
                <>
                  <div className="mx-auto w-fit max-w-full border border-[#B79E8C]/70 bg-[#241A16] p-2 sm:p-3">
                    <video
                      ref={videoRef}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${entry.title} — ${entry.imageAlt}`}
                      className="block max-h-[78vh] w-auto max-w-full bg-[#1B1310] object-contain"
                      src={entry.videoUrl}
                    >
                      <p className="p-4 text-sm text-[#F7F3EE]">
                        Your browser does not support inline video playback.
                      </p>
                    </video>
                  </div>
                  <figcaption className="mx-auto mt-3 flex max-w-md flex-wrap items-center justify-between gap-2 font-sans text-xs text-[#6B4E42]">
                    <span>Original clip · {entry.videoDurationLabel ?? 'Vertical video'}</span>
                    <span>Controls: play, pause, seek, volume, fullscreen</span>
                  </figcaption>
                </>
              ) : (
                <>
                  <div className="border border-[#B79E8C]/70 bg-[#EFE9E1] p-2 sm:p-3">
                    <button
                      ref={zoomTriggerRef}
                      type="button"
                      onClick={() => {
                        setIsZoomedIn(false);
                        setIsZoomOpen(true);
                      }}
                      aria-label={`Inspect ${entry.title} board full size`}
                      className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A]"
                    >
                      <img
                        src={entry.imageUrl}
                        alt={entry.imageAlt}
                        className="max-h-[78vh] w-full object-contain"
                      />
                    </button>
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between gap-3 font-sans text-xs text-[#6B4E42]">
                    <span>Complete board reference · Uncropped view</span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsZoomedIn(false);
                        setIsZoomOpen(true);
                      }}
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#B79E8C] px-2.5 py-1 font-semibold text-[#3B2A24] transition-colors hover:border-[#5B0F1A] hover:text-[#5B0F1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zoom image</span>
                    </button>
                  </figcaption>
                </>
              )}
            </figure>

            <div className="space-y-7 lg:col-span-6">
              <div className="border-b border-[#B79E8C]/45 pb-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  The goal
                </h2>
                <p className="mt-2 font-sans text-base leading-relaxed text-[#3B2A24]">
                  {entry.theGoal}
                </p>
              </div>

              <div className="border-b border-[#B79E8C]/45 pb-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  The idea
                </h2>
                <p className="mt-2 font-sans text-base leading-relaxed text-[#3B2A24]">
                  {entry.theIdea}
                </p>
              </div>

              <div className="border-b border-[#B79E8C]/45 pb-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  {entry.roleHeading ?? 'My role'}
                </h2>
                <ul className="mt-3 space-y-2 font-sans text-sm leading-relaxed text-[#3B2A24] sm:text-base">
                  {entry.myRole.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#5B0F1A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-b border-[#B79E8C]/45 pb-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  {entry.toolsHeading ?? 'Tool in context'}
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#3B2A24] sm:text-base">
                  {entry.toolInContext}
                </p>
              </div>

              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  What I learnt
                </h2>
                <p className="mt-2 font-serif text-xl italic leading-relaxed text-[#3B2A24]">
                  {entry.whatILearnt}
                </p>
              </div>

              {entry.sourceCredit && (
                <p className="border-t border-[#B79E8C]/40 pt-4 font-sans text-xs leading-relaxed text-[#6B4E42]">
                  {entry.sourceCredit}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Default template expandable hypothetical performance panel (directly after What I learnt) */}
        {performanceScenario && <PerformanceAnalysisPanel scenario={performanceScenario} />}

        {/* Bottom Return Link */}
        <footer className="mt-14 border-t border-[#B79E8C]/55 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="#section-projects"
              onClick={(e) => {
                e.preventDefault();
                onBackToConceptWork();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#5B0F1A] bg-[#5B0F1A] px-5 py-2.5 font-sans text-xs font-semibold text-[#F7F3EE] transition-colors hover:bg-[#3B2A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{backLabel}</span>
            </a>

            <p className="font-sans text-xs text-[#6B4E42]">
              {entry.isOmasraBrandEntry
                ? 'Shagun Singhal · Social Media Manager · OMASRA Wellness Centre, Jaipur'
                : CONCEPT_WORK_META.byline}
            </p>
          </div>
        </footer>
      </main>

      {/* Optional Zoom Modal for this same single image */}
      {!isVideo &&
        isZoomOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${entry.title} full-size image view`}
            className="fixed inset-0 z-[100] flex flex-col bg-[#3B2A24]/95 text-[#F7F3EE]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#B79E8C]/30 px-4 py-3 sm:px-6">
              <p className="truncate font-serif text-lg font-semibold text-[#F7F3EE]">
                {entry.title}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomedIn((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#B79E8C]/60 px-3 py-1.5 font-sans text-xs font-semibold text-[#F7F3EE] hover:bg-[#5B0F1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3EE]"
                >
                  {isZoomedIn ? (
                    <>
                      <ZoomOut className="h-4 w-4" aria-hidden="true" />
                      <span>Fit</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      <span>Zoom</span>
                    </>
                  )}
                </button>
                <button
                  ref={closeZoomBtnRef}
                  type="button"
                  onClick={closeZoom}
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#F7F3EE] bg-[#F7F3EE] px-3 py-1.5 font-sans text-xs font-semibold text-[#3B2A24] hover:bg-[#B79E8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3EE]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
              <img
                src={entry.imageUrl}
                alt={entry.imageAlt}
                onClick={() => setIsZoomedIn((prev) => !prev)}
                style={
                  isZoomedIn
                    ? { transform: 'scale(1.65)', transformOrigin: 'center center' }
                    : undefined
                }
                className={`max-h-[82vh] max-w-full object-contain transition-transform duration-200 motion-reduce:transition-none ${
                  isZoomedIn ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
