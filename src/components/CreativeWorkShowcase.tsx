import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Maximize2,
  Palette,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CreativeWorkShowcaseData } from '../data/projectTemplates';
import {
  clampSlideIndex,
  formatPaddedSlideCounter,
  nextZoomLevel,
  resolveHorizontalSwipe,
  stepCarouselSlide,
} from '../utils/carouselState';

interface CreativeWorkShowcaseProps {
  data: CreativeWorkShowcaseData;
  projectTitle: string;
  projectSlug: string;
  initialSection?: '01' | '05' | null;
  initialSlide?: number;
  onLetsWorkTogether: () => void;
}

/**
 * Luxury editorial showcase for actual professional creative work
 * (distinct from analytical case studies — zero fake metrics, calendars, or empty slots).
 * Ready for both image slides and expandable video/reel slides appended later.
 */
export function CreativeWorkShowcase({
  data,
  projectTitle,
  projectSlug,
  initialSection = null,
  initialSlide = 1,
  onLetsWorkTogether,
}: CreativeWorkShowcaseProps) {
  const { slides } = data;
  const totalSlides = slides.length;
  const hasVideos = slides.some((s) => s.mediaType === 'video');

  const [activeIndex, setActiveIndex] = useState(() =>
    clampSlideIndex(initialSlide - 1, totalSlides),
  );
  const [inlineZoom, setInlineZoom] = useState(1);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [fullscreenZoom, setFullscreenZoom] = useState(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const gallerySectionRef = useRef<HTMLElement>(null);
  const inlineVideoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const fullscreenVideoRef = useRef<HTMLVideoElement | null>(null);
  const inlineSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenTriggerRef = useRef<HTMLButtonElement | null>(null);
  const fullscreenCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeSlide = slides[clampSlideIndex(activeIndex, totalSlides)] ?? slides[0];

  const pauseAllVideos = useCallback(() => {
    Object.values(inlineVideoRefs.current).forEach((video) => {
      if (video && !video.paused) {
        video.pause();
      }
    });
    if (fullscreenVideoRef.current && !fullscreenVideoRef.current.paused) {
      fullscreenVideoRef.current.pause();
    }
  }, []);

  useEffect(() => {
    const nextIdx = clampSlideIndex(initialSlide - 1, totalSlides);
    pauseAllVideos();
    setActiveIndex(nextIdx);
    setInlineZoom(1);
    setFullscreenZoom(1);
    setIsFullscreenOpen(false);

    if (initialSection === '05') {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        gallerySectionRef.current?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  }, [projectSlug, initialSection, initialSlide, totalSlides, pauseAllVideos]);

  useEffect(() => {
    return () => {
      pauseAllVideos();
    };
  }, [pauseAllVideos]);

  const goToSlide = useCallback(
    (index: number) => {
      pauseAllVideos();
      setActiveIndex(clampSlideIndex(index, totalSlides));
      setInlineZoom(1);
      setFullscreenZoom(1);
    },
    [totalSlides, pauseAllVideos],
  );

  const stepSlide = useCallback(
    (direction: 'prev' | 'next') => {
      pauseAllVideos();
      setActiveIndex((prev) => stepCarouselSlide(prev, direction, totalSlides));
      setInlineZoom(1);
      setFullscreenZoom(1);
    },
    [totalSlides, pauseAllVideos],
  );

  const closeFullscreen = useCallback(() => {
    pauseAllVideos();
    setFullscreenZoom(1);
    setIsFullscreenOpen(false);
    window.requestAnimationFrame(() => {
      fullscreenTriggerRef.current?.focus();
    });
  }, [pauseAllVideos]);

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
      // Ignore sandboxed clipboard denials
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  if (!activeSlide) return null;

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* INTERACTIVE MEDIA SHOWCASE CAROUSEL */}
      <section
        ref={gallerySectionRef}
        id="section-05-gallery"
        aria-labelledby="creative-gallery-heading"
        className="scroll-mt-20 border border-[#5B0F1A]/40 bg-[#FBF6EE] p-5 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B79E8C]/40 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
              {data.projectType} · {data.platform}
            </p>
            <h2
              id="creative-gallery-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
            >
              {data.brandName} · {hasVideos ? 'Feed Designs, Creatives & Reels' : 'Instagram Feed & Creatives'}
            </h2>
          </div>

          <p className="text-xs font-semibold text-[#6B4E42]">
            {data.role} · {totalSlides} {totalSlides === 1 ? 'Work' : 'Works'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: INTERACTIVE UNCROPPED MEDIA STAGE */}
          <div className="lg:col-span-7">
            <div
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${projectTitle} interactive creative carousel`}
              onKeyDown={handleViewerKeyDown}
              className="border border-[#B79E8C]/60 bg-[#F7F3EE] focus:outline-2 focus:outline-[#5B0F1A]"
            >
              {/* Viewer Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5B0F1A]">
                  {activeSlide.mediaType === 'video' ? (
                    <Film className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                  )}
                  <span>
                    {activeSlide.formatLabel}
                    {activeSlide.durationLabel ? ` · ${activeSlide.durationLabel}` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    aria-live="polite"
                    data-testid="vilasa-slide-counter"
                    className="font-mono text-xs font-semibold text-[#5B0F1A] tabular-nums"
                  >
                    {formatPaddedSlideCounter(activeIndex, totalSlides)}
                  </span>

                  {activeSlide.mediaType === 'image' && (
                    <button
                      type="button"
                      onClick={() => setInlineZoom((prev) => nextZoomLevel(prev))}
                      aria-label={
                        inlineZoom > 1
                          ? `Adjust image zoom (${inlineZoom.toFixed(2).replace(/\.00$/, '')}x)`
                          : 'Zoom into creative'
                      }
                      className="inline-flex min-h-[34px] items-center gap-1 border border-[#B79E8C]/70 bg-[#F7F3EE] px-2.5 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#EFE0C9]"
                    >
                      {inlineZoom >= 2.25 ? (
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : inlineZoom > 1 ? (
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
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
                      pauseAllVideos();
                      setFullscreenZoom(1);
                      setIsFullscreenOpen(true);
                    }}
                    aria-label="Open creative fullscreen"
                    className="inline-flex min-h-[34px] items-center gap-1 border border-[#3A1014] bg-[#3A1014] px-2.5 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Fullscreen</span>
                  </button>
                </div>
              </div>

              {/* Uncropped Media Canvas with Touch/Pointer Swipe */}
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
                className="relative flex min-h-[360px] sm:min-h-[520px] items-center justify-center overflow-auto bg-[#23140E] p-3 sm:p-5 select-none"
              >
                {activeSlide.mediaType === 'video' ? (
                  <video
                    key={activeSlide.src}
                    ref={(el) => {
                      inlineVideoRefs.current[activeSlide.slideNumber] = el;
                    }}
                    src={activeSlide.src}
                    poster={activeSlide.posterUrl}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={activeSlide.alt}
                    className="max-h-[68vh] w-auto max-w-full bg-black object-contain shadow-lg"
                  />
                ) : (
                  <div
                    className={`flex items-center justify-center transition-transform duration-300 ${
                      inlineZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                    onClick={() => setInlineZoom((prev) => nextZoomLevel(prev))}
                    style={
                      inlineZoom > 1
                        ? {
                            transform: `scale(${inlineZoom})`,
                            transformOrigin: 'center top',
                          }
                        : undefined
                    }
                  >
                    <img
                      key={activeSlide.src}
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      draggable={false}
                      className="max-h-[68vh] w-auto max-w-full object-contain shadow-lg"
                    />
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => stepSlide('prev')}
                    aria-label="Previous creative"
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === totalSlides - 1}
                    onClick={() => stepSlide('next')}
                    aria-label="Next creative"
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Pagination Dots / Tablist */}
                <div
                  role="tablist"
                  aria-label="Select creative slide"
                  className="flex flex-wrap items-center gap-2"
                >
                  {slides.map((slide, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={`${slide.slideNumber}-${slide.src}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`View slide ${slide.slideNumber}: ${slide.title}`}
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

            {/* Thumbnail Strip for Quick Jumping */}
            {totalSlides > 1 && (
              <div
                className={`mt-4 grid gap-2.5 ${
                  totalSlides <= 6
                    ? 'grid-cols-3 sm:grid-cols-6'
                    : totalSlides <= 8
                      ? 'grid-cols-4 sm:grid-cols-8'
                      : 'grid-cols-4 sm:grid-cols-6'
                }`}
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`thumb-${slide.slideNumber}-${slide.src}`}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Jump to ${slide.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative overflow-hidden border p-1 transition-colors ${
                        isActive
                          ? 'border-[#3A1014] bg-[#3A1014]'
                          : 'border-[#B79E8C]/60 bg-[#FBF6EE] hover:border-[#3A1014]'
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#23140E]">
                        {slide.mediaType === 'video' && slide.posterUrl ? (
                          <>
                            <img
                              src={slide.posterUrl}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-cover"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 flex items-center justify-center bg-[#1B0E0A]/30 text-[#F7EFE2]"
                            >
                              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E7CBA4]/80 bg-[#3A1014]/85">
                                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            </span>
                          </>
                        ) : slide.mediaType === 'video' ? (
                          <div className="flex h-full w-full items-center justify-center bg-[#3A1014] text-[#E7CBA4]">
                            <Film className="h-5 w-5" aria-hidden="true" />
                          </div>
                        ) : (
                          <img
                            src={slide.src}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-contain"
                          />
                        )}
                      </div>
                      <span
                        className={`mt-1 block text-center font-mono text-[10px] font-semibold ${
                          isActive ? 'text-[#E7CBA4]' : 'text-[#5C3924]'
                        }`}
                      >
                        {String(slide.slideNumber).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: SHORT CREATIVE EXPLANATION & PROJECT SNAPSHOT */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#B79E8C]/50 bg-[#F7F3EE] p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3713E]">
                Slide {String(activeSlide.slideNumber).padStart(2, '0')} · {activeSlide.formatLabel}
              </p>
              <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
                {activeSlide.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#422515]">
                {activeSlide.creativeNote}
              </p>

              {activeSlide.creativeDetails && (
                <dl className="mt-4 space-y-2.5 border-t border-[#B79E8C]/35 pt-4 text-xs sm:text-sm leading-relaxed text-[#422515]">
                  <div>
                    <dt className="font-semibold text-[#3A1014]">Creative Concept</dt>
                    <dd className="mt-0.5">{activeSlide.creativeDetails.creativeConcept}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#3A1014]">Visual Storytelling</dt>
                    <dd className="mt-0.5">{activeSlide.creativeDetails.visualStorytelling}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#3A1014]">Jewellery Presentation</dt>
                    <dd className="mt-0.5">{activeSlide.creativeDetails.jewelleryPresentation}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#3A1014]">Intended Purpose</dt>
                    <dd className="mt-0.5">{activeSlide.creativeDetails.intendedPurpose}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#3A1014]">Intended Brand Benefit</dt>
                    <dd className="mt-0.5">{activeSlide.creativeDetails.intendedBrandBenefit}</dd>
                  </div>
                </dl>
              )}

              {activeSlide.highlightTags && activeSlide.highlightTags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2 border-t border-[#B79E8C]/35 pt-4">
                  {activeSlide.highlightTags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-[#A3713E]/40 bg-[#FBF6EE] px-2.5 py-1 text-[11px] font-semibold text-[#3A1014]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border border-[#A3713E]/40 bg-[#F7EFE2] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                <Sparkles className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                <span>About This Work</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#422515]">
                {data.shortIntro}
              </p>
              <dl className="mt-4 space-y-2 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
                <div className="flex justify-between gap-3">
                  <dt className="font-semibold text-[#3A1014]">Brand</dt>
                  <dd className="text-right">{data.brandName}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-semibold text-[#3A1014]">Industry</dt>
                  <dd className="text-right">{data.industry}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-semibold text-[#3A1014]">My Role</dt>
                  <dd className="text-right font-semibold text-[#3A1014]">{data.role}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-semibold text-[#3A1014]">Platform</dt>
                  <dd className="text-right">{data.platform}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE CONCEPT & VISUAL DIRECTION */}
      <section
        aria-labelledby="creative-concept-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Creative Concept &amp; Visual Direction
            </p>
            <h2
              id="creative-concept-heading"
              className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              {data.creativeTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#422515]">
              {data.creativeConceptParagraphs.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {data.paletteSwatches && data.paletteSwatches.length > 0 && (
              <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                  <Palette className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                  <span>Observed Visual Palette</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {data.paletteSwatches.map((swatch) => (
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
            )}

            <div className="border border-[#A3713E]/35 bg-[#3A1014] p-5 text-[#E7CBA4]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E7CBA4]/75">
                Visual Storytelling Approach
              </p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#F7EFE2]">
                {data.visualDirectionSummary}
              </p>
            </div>
          </div>
        </div>

        {data.creativePillars && data.creativePillars.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#A3713E]/30 pt-8 md:grid-cols-3">
            {data.creativePillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5"
              >
                <p className="font-mono text-xs font-semibold text-[#A3713E]">
                  0{idx + 1}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SUBTLE CLOSING CTA */}
      <section className="flex flex-wrap items-center justify-between gap-4 border border-[#A3713E]/40 bg-[#3A1014] p-6 sm:p-8 text-[#E7CBA4]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E7CBA4]/80">
            {data.brandName} · {data.role}
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#F7EFE2]">
            Looking for cohesive visual storytelling for your brand?
          </p>
        </div>
        <button
          type="button"
          onClick={onLetsWorkTogether}
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#E7CBA4] px-6 py-2.5 text-sm font-semibold text-[#3A1014] hover:bg-[#F7EFE2] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Let’s Work Together</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>

      {/* FULLSCREEN LIGHTBOX PORTAL */}
      {isFullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} fullscreen viewer`}
            className="fixed inset-0 z-[100] flex flex-col bg-[#1B0E0A]/96 text-[#F7EFE2]"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7CBA4]/20 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#E7CBA4] tabular-nums">
                  {formatPaddedSlideCounter(activeIndex, totalSlides)} · {activeSlide.formatLabel}
                </p>
                <p className="truncate font-serif text-lg font-semibold text-[#F7EFE2]">
                  {activeSlide.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeSlide.mediaType === 'image' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setFullscreenZoom((prev) => (prev > 1 ? 1 : 1.75))
                      }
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
                  </>
                )}

                <button
                  ref={fullscreenCloseBtnRef}
                  type="button"
                  onClick={closeFullscreen}
                  aria-label="Close fullscreen viewer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#E7CBA4]/50 bg-[#E7CBA4] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#F7EFE2]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Modal Media Stage */}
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
              {activeSlide.mediaType === 'video' ? (
                <video
                  key={`fs-${activeSlide.src}`}
                  ref={fullscreenVideoRef}
                  src={activeSlide.src}
                  poster={activeSlide.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={activeSlide.alt}
                  className="max-h-[78vh] w-auto max-w-full bg-black object-contain"
                />
              ) : (
                <img
                  key={`fs-${activeSlide.src}`}
                  src={activeSlide.src}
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
                  className={`max-h-[78vh] w-auto max-w-full object-contain transition-transform duration-300 ${
                    fullscreenZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                />
              )}

              {totalSlides > 1 && (
                <>
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => stepSlide('prev')}
                    aria-label="Previous slide in fullscreen"
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#E7CBA4]/40 bg-[#1B0E0A]/80 text-[#E7CBA4] hover:bg-[#3A1014] disabled:opacity-30"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === totalSlides - 1}
                    onClick={() => stepSlide('next')}
                    aria-label="Next slide in fullscreen"
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#E7CBA4]/40 bg-[#1B0E0A]/80 text-[#E7CBA4] hover:bg-[#3A1014] disabled:opacity-30"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-[#E7CBA4]/20 px-4 py-3 text-center text-xs text-[#E7CBA4]/90 sm:px-6">
              {activeSlide.creativeNote}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
