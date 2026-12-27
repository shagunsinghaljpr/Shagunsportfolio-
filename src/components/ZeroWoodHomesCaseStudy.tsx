import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Palette,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ZeroWoodHomesCaseStudyData } from '../data/projectTemplates';
import {
  clampSlideIndex,
  formatPaddedSlideCounter,
  nextZoomLevel,
  resolveHorizontalSwipe,
  stepCarouselSlide,
} from '../utils/carouselState';
import { resolveFirstAvailableAsset, resolveUploadedAsset } from '../utils/uploadedAssets';

interface ZeroWoodHomesCaseStudyProps {
  data: ZeroWoodHomesCaseStudyData;
  projectSlug: string;
  initialSection?: '01' | '05' | null;
  initialSlide?: number;
  onBackToSocialMedia: () => void;
  onLetsWorkTogether: () => void;
}

/**
 * Dedicated 7-section case study for Zero Wood Homes (Polywood / Dhabriya Group).
 * - ONE shared 1:1 square carousel viewer near the top (linked from Section 05).
 * - Resolves real WebP assets (and door campaign JPGs) strictly via bundled storage lookup
 *   with zero 404 requests and zero overlaid text on completed artwork.
 * - Keeps Door campaign row hidden automatically when none of the three JPGs are present.
 */
export function ZeroWoodHomesCaseStudy({
  data,
  projectSlug,
  initialSection = null,
  initialSlide = 1,
  onBackToSocialMedia,
  onLetsWorkTogether,
}: ZeroWoodHomesCaseStudyProps) {
  const { slides } = data;
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState(() =>
    clampSlideIndex(initialSlide - 1, totalSlides),
  );
  const [inlineZoom, setInlineZoom] = useState(1);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [fullscreenZoom, setFullscreenZoom] = useState(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const viewerSectionRef = useRef<HTMLElement>(null);
  const viewerRegionRef = useRef<HTMLDivElement>(null);
  const inlineSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenTriggerRef = useRef<HTMLButtonElement | null>(null);
  const fullscreenCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const resolvedSlides = useMemo(
    () =>
      slides.map((slide) => {
        const asset = resolveFirstAvailableAsset([slide.fileName, slide.originalFileName]);
        const resolvedUrl = slide.imageUrl ?? asset.url;
        return { ...slide, resolvedUrl, available: Boolean(resolvedUrl) };
      }),
    [slides],
  );

  const availableDoorVariants = useMemo(
    () =>
      data.doorCampaign.variants
        .map((variant) => {
          const asset = resolveUploadedAsset(variant.fileName);
          return { ...variant, resolvedUrl: asset.url, available: asset.available };
        })
        .filter((variant) => variant.available && variant.resolvedUrl),
    [data.doorCampaign.variants],
  );

  const activeSlide =
    resolvedSlides[clampSlideIndex(activeIndex, totalSlides)] ?? resolvedSlides[0];

  const scrollToSharedViewer = useCallback(
    (slideIndex?: number) => {
      if (typeof slideIndex === 'number') {
        setActiveIndex(clampSlideIndex(slideIndex, totalSlides));
        setInlineZoom(1);
        setFullscreenZoom(1);
      }
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      viewerSectionRef.current?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
      window.requestAnimationFrame(() => {
        viewerRegionRef.current?.focus({ preventScroll: true });
      });
    },
    [totalSlides],
  );

  useEffect(() => {
    const nextIdx = clampSlideIndex(initialSlide - 1, totalSlides);
    setActiveIndex(nextIdx);
    setInlineZoom(1);
    setFullscreenZoom(1);
    setIsFullscreenOpen(false);
    if (initialSection === '05') {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        viewerSectionRef.current?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  }, [projectSlug, initialSection, initialSlide, totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(clampSlideIndex(index, totalSlides));
      setInlineZoom(1);
      setFullscreenZoom(1);
    },
    [totalSlides],
  );

  const stepSlide = useCallback(
    (direction: 'prev' | 'next') => {
      setActiveIndex((prev) => stepCarouselSlide(prev, direction, totalSlides));
      setInlineZoom(1);
      setFullscreenZoom(1);
    },
    [totalSlides],
  );

  const closeFullscreen = useCallback(() => {
    setFullscreenZoom(1);
    setIsFullscreenOpen(false);
    window.requestAnimationFrame(() => {
      fullscreenTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!isFullscreenOpen) return;
    window.requestAnimationFrame(() => {
      fullscreenCloseBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeFullscreen();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSlide('next');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSlide('prev');
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenOpen, closeFullscreen, stepSlide, goToSlide, totalSlides]);

  const handleViewerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isFullscreenOpen) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepSlide('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepSlide('prev');
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    }
  };

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Ignore sandboxed clipboard restrictions
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const handleCopyCaption = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(data.execution.suggestedCaption);
      }
    } catch {
      // Ignore sandboxed clipboard restrictions
    }
    setCopiedCaption(true);
    window.setTimeout(() => setCopiedCaption(false), 1800);
  };

  if (!activeSlide) return null;

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* SECTION 01 + SINGLE SHARED 1:1 INTERACTIVE CAROUSEL VIEWER */}
      <section
        ref={viewerSectionRef}
        id="zero-wood-viewer"
        aria-labelledby="zwh-overview-heading"
        className="scroll-mt-20 border border-[#5B0F1A]/35 bg-[#FBF6EE] p-5 sm:p-8 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: ONE 1:1 SQUARE CAROUSEL STAGE (ZERO OVERLAID TEXT ON REAL ARTWORK) */}
          <div className="lg:col-span-6">
            <div
              ref={viewerRegionRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Zero Wood Homes six-slide Instagram carousel"
              onKeyDown={handleViewerKeyDown}
              className="border border-[#B79E8C]/70 bg-[#F7F3EE] focus:outline-2 focus:outline-[#5B0F1A]"
            >
              {/* Viewer Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B0F1A]">
                  <ImageIcon className="h-3.5 w-3.5 text-[#A3713E]" aria-hidden="true" />
                  <span>Instagram Carousel · 1:1</span>
                </span>

                <div className="flex items-center gap-2">
                  <span
                    aria-live="polite"
                    data-testid="zwh-slide-counter"
                    className="font-mono text-xs font-semibold text-[#5B0F1A] tabular-nums"
                  >
                    {formatPaddedSlideCounter(activeIndex, totalSlides)}
                  </span>

                  {activeSlide.available && (
                    <button
                      type="button"
                      onClick={() => setInlineZoom((prev) => nextZoomLevel(prev))}
                      aria-label={
                        inlineZoom > 1
                          ? `Adjust slide zoom (${inlineZoom.toFixed(2).replace(/\.00$/, '')}x)`
                          : 'Zoom into slide'
                      }
                      className="inline-flex min-h-[34px] items-center gap-1 border border-[#B79E8C]/70 bg-[#F7F3EE] px-2.5 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#EFE0C9]"
                    >
                      {inlineZoom >= 2.25 ? (
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{inlineZoom === 1 ? 'Zoom' : `${inlineZoom}x`}</span>
                    </button>
                  )}

                  <button
                    ref={fullscreenTriggerRef}
                    type="button"
                    onClick={() => {
                      setFullscreenZoom(1);
                      setIsFullscreenOpen(true);
                    }}
                    aria-label="Open slide fullscreen"
                    className="inline-flex min-h-[34px] items-center gap-1 border border-[#3A1014] bg-[#3A1014] px-2.5 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Full Size</span>
                  </button>
                </div>
              </div>

              {/* Strict 1:1 Square Artwork Frame */}
              <div
                onTouchStart={(e) => {
                  if (inlineZoom > 1) return;
                  const t = e.touches[0];
                  if (t) inlineSwipeStartRef.current = { x: t.clientX, y: t.clientY };
                }}
                onTouchEnd={(e) => {
                  if (inlineZoom > 1) return;
                  const start = inlineSwipeStartRef.current;
                  inlineSwipeStartRef.current = null;
                  const t = e.changedTouches[0];
                  if (!start || !t) return;
                  const dir = resolveHorizontalSwipe(t.clientX - start.x, t.clientY - start.y);
                  if (dir) stepSlide(dir);
                }}
                className="relative aspect-square w-full overflow-auto bg-[#EFE8DB] select-none"
              >
                {activeSlide.available && activeSlide.resolvedUrl ? (
                  <div
                    onClick={() => setInlineZoom((prev) => nextZoomLevel(prev))}
                    className={`flex h-full w-full items-center justify-center transition-transform duration-300 ${
                      inlineZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                    style={
                      inlineZoom > 1
                        ? {
                            transform: `scale(${inlineZoom})`,
                            transformOrigin: 'center center',
                          }
                        : undefined
                    }
                  >
                    <img
                      key={activeSlide.resolvedUrl}
                      src={activeSlide.resolvedUrl}
                      alt={activeSlide.alt}
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-[#4C993F]/35 bg-[#F5EFE5] p-6 text-center">
                    <p className="font-mono text-xs font-semibold text-[#106448]">
                      Slide {formatPaddedSlideCounter(activeIndex, totalSlides)}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#353434]">
                      {activeSlide.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#594238]">
                      Original square artwork awaiting upload to workspace storage. Expected
                      filename: <span className="font-mono font-semibold">{activeSlide.fileName}</span>{' '}
                      (original <span className="font-mono">{activeSlide.originalFileName}</span>).
                    </p>
                    <p className="mt-4 max-w-sm border-t border-[#594238]/20 pt-3 text-[11px] leading-relaxed text-[#594238]/85">
                      {activeSlide.alt}
                    </p>
                  </div>
                )}
              </div>

              {/* Navigation Footer (Disabled Prev at 01, Disabled Next at 06) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => stepSlide('prev')}
                    aria-label="Previous slide"
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === totalSlides - 1}
                    onClick={() => stepSlide('next')}
                    aria-label="Next slide"
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Six Position Indicators */}
                <div
                  role="tablist"
                  aria-label="Carousel slide indicators"
                  className="flex items-center gap-2"
                >
                  {resolvedSlides.map((slide, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={slide.fileName}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Slide ${slide.slideNumber}: ${slide.title}`}
                        onClick={() => goToSlide(idx)}
                        className={`h-2.5 transition-all duration-200 focus:outline-2 focus:outline-[#3A1014] ${
                          isSelected
                            ? 'w-7 bg-[#3A1014]'
                            : 'w-2.5 bg-[#B79E8C]/70 hover:bg-[#A3713E]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active Slide Creative Note — strictly OUTSIDE the image */}
            <div className="mt-4 border border-[#B79E8C]/55 bg-[#F7F3EE] p-4 sm:p-5">
              <p className="font-mono text-xs font-semibold text-[#A3713E]">
                {formatPaddedSlideCounter(activeIndex, totalSlides)} · Active Slide Note
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                {activeSlide.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                {activeSlide.creativeNote}
              </p>
            </div>
          </div>

          {/* RIGHT: 01 PROJECT OVERVIEW */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A3713E]">
                01 · Project Overview
              </p>
              <h2
                id="zwh-overview-heading"
                className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
              >
                {data.projectTitle}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#5C3924]">
                {data.brandCredit}
              </p>
              <blockquote className="mt-4 border-l-2 border-[#A3713E] pl-4 text-sm sm:text-base leading-relaxed text-[#422515]">
                “{data.overviewIntro}”
              </blockquote>
            </div>

            <dl className="grid grid-cols-1 gap-3 border-y border-[#A3713E]/30 py-4 text-xs sm:grid-cols-2 sm:text-sm">
              <div>
                <dt className="font-semibold text-[#5C3924]">Brand Credit</dt>
                <dd className="mt-0.5 text-[#3A1014]">{data.brandCredit}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#5C3924]">Portfolio Author</dt>
                <dd className="mt-0.5 text-[#3A1014]">{data.portfolioAuthor}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#5C3924]">Role</dt>
                <dd className="mt-0.5 font-semibold text-[#3A1014]">{data.role}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#5C3924]">Industry</dt>
                <dd className="mt-0.5 text-[#3A1014]">{data.industry}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-[#5C3924]">Platform &amp; Format</dt>
                <dd className="mt-0.5 text-[#3A1014]">{data.platformAndFormat}</dd>
              </div>
              {data.campaignDuration && data.campaignDuration.trim().length > 0 && (
                <div>
                  <dt className="font-semibold text-[#5C3924]">Duration</dt>
                  <dd className="mt-0.5 text-[#3A1014]">{data.campaignDuration}</dd>
                </div>
              )}
            </dl>

            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4 text-xs leading-relaxed text-[#422515]">
              <strong className="text-[#3A1014]">Scope clarity: </strong>
              The six-slide Instagram carousel is the completed creative work. The distribution
              calendar, caption, Reel storyboard, and shoot notes below are proposed follow-up
              ideas kept visually distinct from completed artwork.
            </div>
          </div>
        </div>
      </section>

      {/* 02 CREATIVE DIRECTION & MOODBOARD */}
      <section
        id="zwh-section-02"
        aria-labelledby="zwh-creative-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8 lg:p-10"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A3713E]">
          02 · Creative Direction &amp; Moodboard
        </p>
        <h2
          id="zwh-creative-heading"
          className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
        >
          Atmosphere, Surfaces &amp; Type Hierarchy
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#422515] lg:col-span-7">
            <p>{data.creativeDirection.summary}</p>
            <p>{data.creativeDirection.coverContrastNote}</p>
            <p>{data.creativeDirection.typographyNote}</p>
            <p className="border-l-2 border-[#A3713E]/70 pl-3 text-xs text-[#5C3924]">
              {data.creativeDirection.preservationNote}
            </p>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              <Palette className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
              <span>Suggested Artwork-Inspired Swatches</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C3924]">
              {data.creativeDirection.swatchDisclaimer}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {data.creativeDirection.suggestedSwatches.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="flex items-center gap-2.5 border border-[#A3713E]/30 bg-[#FBF6EE] p-2 text-left hover:border-[#3A1014]"
                >
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 border border-[#3A1014]/20"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold text-[#3A1014]">
                      {swatch.label}
                    </span>
                    <span className="block font-mono text-[10px] text-[#5C3924]">
                      {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 SOCIAL MEDIA STRATEGY — VISUALLY DISTINCT PROPOSED PLAN */}
      <section
        id="zwh-section-03"
        aria-labelledby="zwh-strategy-heading"
        className="border-2 border-dashed border-[#A3713E]/55 bg-[#F7EFE2] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              03 · Social Media Strategy
            </p>
            <h2
              id="zwh-strategy-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
            >
              {data.strategy.label}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-[#5C3924]/40 bg-[#FBF6EE] px-3 py-1 text-xs font-semibold text-[#5C3924]">
            <Calendar className="h-3.5 w-3.5 text-[#A3713E]" aria-hidden="true" />
            <span>One-Week Proposed Schedule</span>
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="border border-[#A3713E]/30 bg-[#FBF6EE] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Primary Audience
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
              {data.strategy.primaryAudience}
            </p>
          </div>
          <div className="border border-[#A3713E]/30 bg-[#FBF6EE] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Secondary Audience
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
              {data.strategy.secondaryAudience}
            </p>
          </div>
          <div className="border border-[#A3713E]/30 bg-[#FBF6EE] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Positioning
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
              {data.strategy.positioning}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#5C3924]">
            Content Pillars:
          </span>
          {data.strategy.contentPillars.map((pillar) => (
            <span
              key={pillar}
              className="border border-[#A3713E]/35 bg-[#FBF6EE] px-2.5 py-1 font-medium text-[#3A1014]"
            >
              {pillar}
            </span>
          ))}
        </div>

        {/* Compact One-Week Proposed Distribution Calendar */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.strategy.calendar.map((slot) => (
            <div
              key={slot.dayLabel}
              className={`flex flex-col justify-between border p-4 ${
                slot.isPrimaryPost
                  ? 'border-[#3A1014] bg-[#FBF6EE]'
                  : 'border-[#A3713E]/35 bg-[#FBF6EE]/85'
              }`}
            >
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3713E]">
                  {slot.dayLabel}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                  {slot.format}
                </h3>
                <p className="mt-2 text-xs font-medium leading-relaxed text-[#3A1014]">
                  {slot.topic}
                </p>
              </div>
              <p className="mt-3 border-t border-[#A3713E]/25 pt-2.5 text-xs leading-relaxed text-[#5C3924]">
                {slot.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 CONTENT CREATION & EXECUTION */}
      <section
        id="zwh-section-04"
        aria-labelledby="zwh-execution-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8 lg:p-10"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A3713E]">
          04 · Content Creation &amp; Execution
        </p>
        <h2
          id="zwh-execution-heading"
          className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
        >
          Completed Carousel, Suggested Caption &amp; Follow-Up Storyboard
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                <Layers className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                <span>Completed Work</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                {data.execution.completedWorkSummary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#422515]">
                {data.execution.sequenceReasoning}
              </p>
              <p className="mt-3 border-t border-[#A3713E]/25 pt-2.5 text-xs text-[#5C3924]">
                {data.execution.supportingWorkNote}
              </p>
            </div>

            <div className="border border-[#A3713E]/35 bg-[#F7F3EE] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  Suggested Instagram Caption
                </span>
                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="inline-flex min-h-[32px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-2.5 py-1 text-[11px] font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                >
                  {copiedCaption ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2.5 text-sm italic leading-relaxed text-[#3A1014]">
                “{data.execution.suggestedCaption}”
              </p>
            </div>
          </div>

          {/* Proposed Follow-Up Reel Storyboard (NO video player until real media exists) */}
          <div className="space-y-4 lg:col-span-6">
            <div className="border border-dashed border-[#A3713E]/60 bg-[#F7EFE2] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  <Film className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                  <span>{data.execution.proposedReel.title}</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#3A1014]">
                  {data.execution.proposedReel.duration} · {data.execution.proposedReel.aspectRatio}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-[#3A1014]">
                Proposed cover line: “{data.execution.proposedReel.coverLine}”
              </p>
              <ol className="mt-3 space-y-2 border-t border-[#A3713E]/25 pt-3 text-xs leading-relaxed text-[#422515]">
                {data.execution.proposedReel.beats.map((beat) => (
                  <li key={beat.timecode} className="grid grid-cols-[84px_1fr] gap-2">
                    <span className="font-mono font-semibold text-[#5C3924]">{beat.timecode}</span>
                    <span>{beat.direction}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 border-t border-[#A3713E]/25 pt-2.5 text-[11px] text-[#5C3924]">
                {data.execution.storyboardNotice}
              </p>
            </div>

            <div className="border border-dashed border-[#A3713E]/50 bg-[#F7F3EE] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                <Camera className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                <span>Proposed Shoot Direction</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#422515]">
                {data.execution.shootDirection.map((line) => (
                  <li key={line}>— {line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05 CONTENT GALLERY · ONE INSTAGRAM POST (LINKS TO SAME SHARED VIEWER) */}
      <section
        id="zwh-section-05"
        aria-labelledby="zwh-gallery-index-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A3713E]">
              05 · Content Gallery · One Instagram Post
            </p>
            <h2
              id="zwh-gallery-index-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
            >
              Six-Slide Room-by-Room Sequence
            </h2>
          </div>

          <button
            type="button"
            onClick={() => scrollToSharedViewer(activeIndex)}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014] bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
          >
            <span>View carousel</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {resolvedSlides.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <li
                key={slide.fileName}
                className={`border p-4 transition-colors ${
                  isCurrent
                    ? 'border-[#3A1014] bg-[#F7EFE2]'
                    : 'border-[#A3713E]/35 bg-[#F7F3EE]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#A3713E]">
                      {formatPaddedSlideCounter(idx, totalSlides)}
                    </p>
                    <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#3A1014]">
                      {slide.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSharedViewer(idx)}
                    className="inline-flex min-h-[34px] items-center border border-[#3A1014]/35 bg-[#FBF6EE] px-2.5 py-1 text-[11px] font-semibold text-[#3A1014] hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
                  >
                    {isCurrent ? 'Showing' : 'Open slide'}
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#422515]">
                  {slide.creativeNote}
                </p>
                <p className="mt-2 text-[11px] text-[#5C3924]">
                  <span className="font-semibold">Alt text:</span> {slide.alt}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[#5C3924]/80">
                  {slide.fileName} (original {slide.originalFileName})
                </p>
              </li>
            );
          })}
        </ol>

        {/* Related Campaign Work: Door campaign — hidden automatically when JPGs are unavailable */}
        {availableDoorVariants.length > 0 && (
          <div className="mt-8 border-t border-[#A3713E]/35 pt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
              Related Campaign Work · Separate from the six-slide post
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
              {data.doorCampaign.heading}
            </h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#422515]">
              “{data.doorCampaign.oneSentenceIdea}”
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {availableDoorVariants.map((variant) => (
                <figure
                  key={variant.id}
                  className="border border-[#A3713E]/35 bg-[#F7F3EE] p-3"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#EFE8DB]">
                    <img
                      src={variant.resolvedUrl!}
                      alt={variant.alt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs leading-relaxed text-[#422515]">
                    <strong className="block text-[#3A1014]">{variant.label}</strong>
                    {variant.description}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 06 PERFORMANCE & RESULTS */}
      <section
        id="zwh-section-06"
        aria-labelledby="zwh-performance-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A3713E]">
          06 · Performance &amp; Results
        </p>
        <h2
          id="zwh-performance-heading"
          className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
        >
          {data.performance.statusMessage}
        </h2>
        <div className="mt-4 border-l-2 border-[#A3713E] bg-[#F7EFE2] p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            {data.performance.whatIdMeasureHeading}
          </p>
          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#422515]">
            “{data.performance.whatIdMeasureCopy}”
          </p>
        </div>
      </section>

      {/* 07 FINAL CASE STUDY */}
      <section
        id="zwh-section-07"
        aria-labelledby="zwh-final-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8 lg:p-10"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A3713E]">
          07 · Final Case Study
        </p>
        <h2
          id="zwh-final-heading"
          className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
        >
          Challenge to Learnings
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Challenge', body: data.finalCaseStudy.challenge },
            { label: 'Strategy', body: data.finalCaseStudy.strategy },
            { label: 'Execution', body: data.finalCaseStudy.execution },
            { label: 'Outcome', body: data.finalCaseStudy.outcome },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3713E]">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#422515]">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 border border-[#A3713E]/35 bg-[#3A1014] p-5 sm:p-6 text-[#E7CBA4]">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/80">
            Learnings
          </p>
          <p className="mt-2 font-serif text-lg sm:text-xl italic leading-relaxed text-[#F7EFE2]">
            “{data.finalCaseStudy.learnings}”
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/30 pt-6">
          <button
            type="button"
            onClick={onBackToSocialMedia}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#F7EFE2] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Social Media Management</span>
          </button>

          <button
            type="button"
            onClick={onLetsWorkTogether}
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Let’s Work Together</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* FULL-SIZE LIGHTBOX PORTAL */}
      {isFullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Zero Wood Homes full-size carousel viewer"
            className="fixed inset-0 z-[100] flex flex-col bg-[#1B0E0A]/96 text-[#F7EFE2]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7CBA4]/20 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#E7CBA4] tabular-nums">
                  {formatPaddedSlideCounter(activeIndex, totalSlides)} · Zero Wood Homes
                </p>
                <p className="truncate font-serif text-lg font-semibold text-[#F7EFE2]">
                  {activeSlide.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeSlide.available && (
                  <button
                    type="button"
                    onClick={() => setFullscreenZoom((prev) => (prev > 1 ? 1 : 1.75))}
                    aria-label={fullscreenZoom > 1 ? 'Zoom out' : 'Zoom in'}
                    className="inline-flex min-h-[38px] items-center gap-1 border border-[#E7CBA4]/35 bg-[#2A1711] px-3 py-1.5 text-xs font-semibold text-[#F7EFE2] hover:bg-[#3A2118]"
                  >
                    {fullscreenZoom > 1 ? (
                      <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{fullscreenZoom > 1 ? 'Reset' : 'Zoom'}</span>
                  </button>
                )}

                <button
                  ref={fullscreenCloseBtnRef}
                  type="button"
                  onClick={closeFullscreen}
                  aria-label="Close full-size viewer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#E7CBA4]/50 bg-[#E7CBA4] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#F7EFE2]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div
              onTouchStart={(e) => {
                if (fullscreenZoom > 1) return;
                const t = e.touches[0];
                if (t) fullscreenSwipeStartRef.current = { x: t.clientX, y: t.clientY };
              }}
              onTouchEnd={(e) => {
                if (fullscreenZoom > 1) return;
                const start = fullscreenSwipeStartRef.current;
                fullscreenSwipeStartRef.current = null;
                const t = e.changedTouches[0];
                if (!start || !t) return;
                const dir = resolveHorizontalSwipe(t.clientX - start.x, t.clientY - start.y);
                if (dir) stepSlide(dir);
              }}
              className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            >
              {activeSlide.available && activeSlide.resolvedUrl ? (
                <img
                  key={`fs-${activeSlide.resolvedUrl}`}
                  src={activeSlide.resolvedUrl}
                  alt={activeSlide.alt}
                  draggable={false}
                  onClick={() => setFullscreenZoom((prev) => nextZoomLevel(prev))}
                  style={
                    fullscreenZoom > 1
                      ? {
                          transform: `scale(${fullscreenZoom})`,
                          transformOrigin: 'center center',
                        }
                      : undefined
                  }
                  className={`aspect-square max-h-[78vh] w-auto max-w-full object-contain transition-transform duration-300 ${
                    fullscreenZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                />
              ) : (
                <div className="flex aspect-square w-full max-w-md flex-col items-center justify-center border border-dashed border-[#E7CBA4]/45 bg-[#2A1711] p-6 text-center">
                  <p className="font-mono text-xs text-[#E7CBA4]">
                    {formatPaddedSlideCounter(activeIndex, totalSlides)}
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-[#F7EFE2]">
                    {activeSlide.title}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#E7CBA4]/85">
                    Awaiting workspace upload: <span className="font-mono">{activeSlide.fileName}</span>{' '}
                    (original <span className="font-mono">{activeSlide.originalFileName}</span>).
                  </p>
                </div>
              )}

              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => stepSlide('prev')}
                aria-label="Previous slide in full-size view"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#E7CBA4]/40 bg-[#1B0E0A]/80 text-[#E7CBA4] hover:bg-[#3A1014] disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={activeIndex === totalSlides - 1}
                onClick={() => stepSlide('next')}
                aria-label="Next slide in full-size view"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#E7CBA4]/40 bg-[#1B0E0A]/80 text-[#E7CBA4] hover:bg-[#3A1014] disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-t border-[#E7CBA4]/20 px-4 py-3 text-center text-xs text-[#E7CBA4]/90 sm:px-6">
              {activeSlide.creativeNote}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
