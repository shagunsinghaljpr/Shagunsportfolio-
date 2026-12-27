import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Film,
  Image as ImageIcon,
  Maximize2,
  Palette,
  RotateCcw,
  Target,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { SingleBrandCaseStudyData } from '../data/projectTemplates';
import {
  clampSlideIndex,
  formatPaddedSlideCounter,
  nextZoomLevel,
  resolveHorizontalSwipe,
  stepCarouselSlide,
} from '../utils/carouselState';

interface SingleBrandSocialCaseStudyProps {
  data: SingleBrandCaseStudyData;
  projectTitle: string;
  projectSlug: string;
  initialSection?: '01' | '05' | null;
  initialSlide?: number;
  onLetsWorkTogether: () => void;
}

export function SingleBrandSocialCaseStudy({
  data,
  projectTitle,
  projectSlug,
  initialSection = null,
  initialSlide = 1,
  onLetsWorkTogether,
}: SingleBrandSocialCaseStudyProps) {
  const { slides } = data;
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState(() =>
    clampSlideIndex(initialSlide - 1, totalSlides),
  );
  const [inlineEnlarged, setInlineEnlarged] = useState(1);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [fullscreenZoom, setFullscreenZoom] = useState(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedPollOption, setSelectedPollOption] = useState<string | null>(null);

  const section05Ref = useRef<HTMLElement>(null);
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

  // Reset independent per-brand carousel state on open, brand switch, or deep-link section
  useEffect(() => {
    const nextIdx = clampSlideIndex(initialSlide - 1, totalSlides);
    pauseAllVideos();
    setActiveIndex(nextIdx);
    setInlineEnlarged(1);
    setFullscreenZoom(1);
    setIsFullscreenOpen(false);
    setSelectedPollOption(null);

    if (initialSection === '05') {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        section05Ref.current?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  }, [projectSlug, initialSection, initialSlide, totalSlides, pauseAllVideos]);

  // Pause videos cleanly when unmounting or navigating away
  useEffect(() => {
    return () => {
      pauseAllVideos();
    };
  }, [pauseAllVideos]);

  const goToSlide = useCallback(
    (index: number) => {
      pauseAllVideos();
      setActiveIndex(clampSlideIndex(index, totalSlides));
      setInlineEnlarged(1);
      setFullscreenZoom(1);
    },
    [totalSlides, pauseAllVideos],
  );

  const stepSlide = useCallback(
    (direction: 'prev' | 'next') => {
      pauseAllVideos();
      setActiveIndex((prev) => stepCarouselSlide(prev, direction, totalSlides));
      setInlineEnlarged(1);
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

  const jumpToSection05Slide = useCallback(
    (slideIndex: number) => {
      goToSlide(slideIndex);
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section05Ref.current?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [goToSlide],
  );

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Clipboard permission ignored silently
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* ===================================================================== */}
      {/* 05 · CONTENT GALLERY (ISOLATED PER-BRAND CAROUSEL — TOP PLACEMENT)    */}
      {/* ===================================================================== */}
      <section
        ref={section05Ref}
        id="section-05-gallery"
        aria-labelledby="brand-sec-05"
        className="scroll-mt-20 border border-[#5B0F1A]/40 bg-[#FBF6EE] p-5 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B79E8C]/40 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
              Content Gallery · Independent Carousel
            </p>
            <h2
              id="brand-sec-05"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
            >
              {data.brandName} · Media Carousel
            </h2>
          </div>

          <p className="text-xs font-semibold text-[#6B4E42]">{data.contentScope}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: INDEPENDENT SLIDE VIEWER */}
          <div className="lg:col-span-6">
            <div
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${projectTitle} interactive media carousel`}
              onKeyDown={handleViewerKeyDown}
              className="border border-[#B79E8C]/60 bg-[#F7F3EE] focus:outline-2 focus:outline-[#5B0F1A]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span
                    data-testid="brand-slide-counter"
                    aria-live="polite"
                    className="border border-[#5B0F1A]/30 bg-[#EFE0C9] px-2.5 py-1 text-xs font-semibold text-[#5B0F1A] tabular-nums"
                  >
                    {formatPaddedSlideCounter(activeIndex, totalSlides)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B4E42]">
                    {activeSlide.mediaType === 'video' ? (
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{activeSlide.formatLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {activeSlide.mediaType === 'image' && (
                    <button
                      type="button"
                      onClick={() => setInlineEnlarged((z) => nextZoomLevel(z))}
                      aria-label={
                        inlineEnlarged > 1
                          ? `Zoom image (currently ${inlineEnlarged}x)`
                          : 'Enlarge current slide for readability'
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 py-1 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] transition-colors"
                    >
                      {inlineEnlarged > 1 ? (
                        <>
                          <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{inlineEnlarged}×</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Zoom</span>
                        </>
                      )}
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
                    aria-label={`Open full-screen viewer on Slide ${activeSlide.slideNumber} of ${totalSlides}`}
                    className="inline-flex min-h-[36px] items-center gap-1 bg-[#5B0F1A] px-3 py-1 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] transition-colors"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fullscreen</span>
                  </button>
                </div>
              </div>

              {/* Uncropped Portrait Media Stage */}
              <div
                data-testid="brand-slide-stage"
                onTouchStart={(e) => {
                  if (inlineEnlarged > 1 || e.touches.length !== 1) return;
                  inlineSwipeStartRef.current = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                  };
                }}
                onTouchEnd={(e) => {
                  if (inlineEnlarged > 1 || !inlineSwipeStartRef.current) return;
                  const touch = e.changedTouches[0];
                  const dir = resolveHorizontalSwipe(
                    touch.clientX - inlineSwipeStartRef.current.x,
                    touch.clientY - inlineSwipeStartRef.current.y,
                  );
                  inlineSwipeStartRef.current = null;
                  if (dir) stepSlide(dir);
                }}
                onPointerDown={(e) => {
                  if (inlineEnlarged > 1 || e.pointerType === 'touch') return;
                  const target = e.target as HTMLElement;
                  if (target.closest('video, button, a')) return;
                  inlineSwipeStartRef.current = { x: e.clientX, y: e.clientY };
                }}
                onPointerUp={(e) => {
                  if (
                    inlineEnlarged > 1 ||
                    e.pointerType === 'touch' ||
                    !inlineSwipeStartRef.current
                  ) {
                    return;
                  }
                  const dir = resolveHorizontalSwipe(
                    e.clientX - inlineSwipeStartRef.current.x,
                    e.clientY - inlineSwipeStartRef.current.y,
                  );
                  inlineSwipeStartRef.current = null;
                  if (dir) stepSlide(dir);
                }}
                className={`relative aspect-[9/14] max-h-[600px] w-full bg-[#241A16] select-none ${
                  inlineEnlarged > 1 ? 'overflow-auto' : 'overflow-hidden touch-pan-y'
                }`}
              >
                <div
                  data-testid="brand-carousel-track"
                  style={{
                    transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
                  }}
                  className="flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
                >
                  {slides.map((slide, idx) => (
                    <div
                      key={`${projectSlug}-slide-${slide.slideNumber}`}
                      aria-hidden={idx !== activeIndex}
                      className="flex h-full w-full shrink-0 items-center justify-center bg-[#241A16]"
                    >
                      {slide.mediaType === 'video' ? (
                        <video
                          ref={(el) => {
                            inlineVideoRefs.current[slide.slideNumber] = el;
                          }}
                          src={slide.src}
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={slide.alt}
                          className="h-full w-full object-contain bg-[#241A16]"
                        />
                      ) : (
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          draggable={false}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          style={{
                            transform:
                              idx === activeIndex && inlineEnlarged > 1
                                ? `scale(${inlineEnlarged})`
                                : undefined,
                            transformOrigin: 'center center',
                          }}
                          className="h-full w-full object-contain transition-transform duration-200 ease-out motion-reduce:transition-none"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Footer Controls */}
              <div className="border-t border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-3.5">
                <div
                  role="tablist"
                  aria-label={`Choose slide from 1 to ${totalSlides} for ${data.brandName}`}
                  className="flex w-full items-center justify-center gap-2"
                >
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={slide.slideNumber}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Slide ${String(slide.slideNumber).padStart(2, '0')} of ${String(totalSlides).padStart(2, '0')}`}
                        onClick={() => goToSlide(idx)}
                        className="inline-flex h-8 w-8 items-center justify-center focus:outline-2 focus:outline-[#5B0F1A]"
                      >
                        <span
                          className={`block rounded-full transition-all duration-150 ${
                            isCurrent
                              ? 'h-2.5 w-6 bg-[#5B0F1A]'
                              : 'h-2 w-2 bg-[#B79E8C] hover:bg-[#5B0F1A]/75'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => stepSlide('prev')}
                    disabled={activeIndex === 0}
                    aria-label="Previous slide"
                    className="inline-flex min-h-[42px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-4 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <span className="hidden sm:inline text-[11px] font-medium text-[#6B4E42]">
                    Swipe or use left/right arrow keys
                  </span>

                  <button
                    type="button"
                    onClick={() => stepSlide('next')}
                    disabled={activeIndex === totalSlides - 1}
                    aria-label="Next slide"
                    className="inline-flex min-h-[42px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-4 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {inlineEnlarged > 1 && (
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setInlineEnlarged(1)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B0F1A] underline underline-offset-2"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset zoom</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: ACTIVE SLIDE EDITORIAL NOTE & LOCAL SLIDE INDEX */}
          <aside
            aria-live="polite"
            aria-label="Active slide notes"
            className="lg:col-span-6 space-y-5"
          >
            <div className="border border-[#B79E8C]/50 bg-[#F7F3EE] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B79E8C]/40 pb-3.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4E42] tabular-nums">
                  Slide {formatPaddedSlideCounter(activeIndex, totalSlides)}
                </span>
                <span className="border border-[#5B0F1A]/30 bg-[#EFE0C9] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B0F1A]">
                  {activeSlide.formatLabel}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]">
                {data.brandName}
              </h3>

              <p
                data-testid="active-slide-editorial-note"
                className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#3B2A24]"
              >
                {activeSlide.editorialNote}
              </p>

              {activeSlide.videoDescription && (
                <div className="mt-4 border-t border-[#B79E8C]/35 pt-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
                    Video Details
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#3B2A24]">
                    {activeSlide.videoDescription}
                  </p>
                </div>
              )}

              {activeSlide.snapshotNote && (
                <div className="mt-4 border border-[#5B0F1A]/30 bg-[#FBF6EE] p-3.5">
                  <p className="text-xs font-semibold text-[#5B0F1A]">
                    {activeSlide.snapshotNote}
                  </p>
                </div>
              )}
            </div>

            <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-4">
              <p className="text-xs font-semibold text-[#6B4E42]">
                Select Slide ({formatPaddedSlideCounter(activeIndex, totalSlides)})
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {slides.map((s, idx) => {
                  const isActive = idx === activeIndex;
                  const num = String(s.slideNumber).padStart(2, '0');
                  return (
                    <button
                      key={s.slideNumber}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Open Slide ${num}: ${s.formatLabel}`}
                      className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors ${
                        isActive
                          ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                          : 'border-[#B79E8C]/55 bg-[#FBF6EE] text-[#3B2A24] hover:border-[#5B0F1A] hover:text-[#5B0F1A]'
                      }`}
                    >
                      <span>{num}</span>
                      <span className="opacity-85">· {s.formatLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 01 · PROJECT OVERVIEW                                                 */}
      {/* ===================================================================== */}
      <section
        id="section-01-overview"
        aria-labelledby="brand-sec-01"
        className="border border-[#B79E8C]/50 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#B79E8C]/40 pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
            01 · Project Overview
          </p>
          <h2
            id="brand-sec-01"
            className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
          >
            {data.brandName} · {data.sector}
          </h2>
        </div>

        <blockquote className="mt-6 border-l-2 border-[#5B0F1A] bg-[#F7F3EE] p-5 font-serif text-lg sm:text-xl italic leading-relaxed text-[#3B2A24]">
          “{data.audienceQuestion}”
        </blockquote>

        <div className="mt-5 border border-[#B79E8C]/40 bg-[#F7F3EE] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
            Creative Objective
          </p>
          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#3B2A24]">
            {data.creativeObjective}
          </p>
        </div>

        {/* Core Metadata Grid (unconfirmed My role / Project duration kept hidden) */}
        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#B79E8C]/40 py-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Brand
            </dt>
            <dd className="mt-1 font-semibold text-[#3B2A24]">{data.brandName}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Sector
            </dt>
            <dd className="mt-1 font-semibold text-[#3B2A24]">{data.sector}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Platform
            </dt>
            <dd className="mt-1 font-semibold text-[#3B2A24]">{data.platform}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Content Deliverables
            </dt>
            <dd className="mt-1 font-medium text-[#3B2A24]">{data.contentScope}</dd>
          </div>
          {data.myRole && data.myRole.trim().length > 0 && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
                My role
              </dt>
              <dd className="mt-1 font-medium text-[#3B2A24]">{data.myRole}</dd>
            </div>
          )}
          {data.projectDuration && data.projectDuration.trim().length > 0 && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
                Project duration
              </dt>
              <dd className="mt-1 font-medium text-[#3B2A24]">{data.projectDuration}</dd>
            </div>
          )}
        </dl>
      </section>

      {/* ===================================================================== */}
      {/* 02 · CREATIVE DIRECTION & MOODBOARD                                   */}
      {/* ===================================================================== */}
      <section
        id="section-02-moodboard"
        aria-labelledby="brand-sec-02"
        className="border border-[#B79E8C]/50 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#B79E8C]/40 pb-5">
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-[#6B4E42]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
              02 · Creative Direction &amp; Moodboard
            </p>
          </div>
          <h2
            id="brand-sec-02"
            className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
          >
            {data.creativeDirection.paletteLabel}
          </h2>
        </div>

        {/* Observed Brand Swatches (Interactive Copy-to-Clipboard) */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {data.creativeDirection.swatches.map((swatch) => (
            <button
              key={swatch.hex + swatch.label}
              type="button"
              onClick={() => handleCopyHex(swatch.hex)}
              title={`Copy ${swatch.label} (${swatch.hex})`}
              className="group border border-[#B79E8C]/50 bg-[#F7F3EE] p-3 text-left transition-colors hover:border-[#5B0F1A] focus:outline-2 focus:outline-[#5B0F1A]"
            >
              <span
                className="block h-12 w-full border border-[#3B2A24]/25 transition-transform duration-150 group-hover:scale-[1.02]"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="truncate text-xs font-semibold text-[#3B2A24]">
                  {swatch.label}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#6B4E42]">
                  {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Typography Observation
            </p>
            <p className="mt-2 font-serif text-base font-semibold text-[#5B0F1A]">
              {data.creativeDirection.typographySample}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#3B2A24]">
              {data.creativeDirection.typographyNotes}
            </p>
          </div>

          <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Lighting &amp; Framing
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#3B2A24]">
              {data.creativeDirection.lightingAndFraming}
            </p>
          </div>

          <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              How Design Supports Positioning
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#3B2A24]">
              {data.creativeDirection.positioningChoice}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 03 · SOCIAL MEDIA STRATEGY                                            */}
      {/* ===================================================================== */}
      <section
        id="section-03-strategy"
        aria-labelledby="brand-sec-03"
        className="border border-[#B79E8C]/50 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B79E8C]/40 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#6B4E42]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
                03 · Social Media Strategy
              </p>
            </div>
            <h2
              id="brand-sec-03"
              className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
            >
              Audience, Positioning &amp; Content Pillars
            </h2>
          </div>
          <span className="border border-[#5B0F1A]/35 bg-[#F7F3EE] px-3 py-1 text-xs font-semibold text-[#5B0F1A]">
            {data.sector}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Intended Audience
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#3B2A24]">
              {data.strategy.intendedAudience}
            </p>
          </div>

          <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
              Brand Positioning
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#3B2A24]">
              {data.strategy.positioning}
            </p>
          </div>
        </div>

        <div className="mt-5 border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E42]">
            Content Pillars
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 text-sm font-medium text-[#3B2A24]">
            {data.strategy.contentPillars.map((pillar, idx) => (
              <li
                key={pillar}
                className="border border-[#B79E8C]/40 bg-[#FBF6EE] px-4 py-3 leading-snug"
              >
                <span className="block text-[11px] font-semibold text-[#6B4E42] tabular-nums">
                  Pillar 0{idx + 1}
                </span>
                <span className="mt-1 block font-serif text-base font-semibold text-[#5B0F1A]">
                  {pillar}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Proposed content plan (Monday / Wednesday / Friday) */}
        <div className="mt-8 border-t border-[#B79E8C]/40 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#6B4E42]" aria-hidden="true" />
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#5B0F1A]">
                {data.strategy.proposedPlanLabel}
              </h3>
            </div>
            <p className="text-xs font-semibold text-[#6B4E42]">
              Monday · Wednesday · Friday Cadence
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {data.strategy.calendarPlan.map((day, idx) => (
              <article
                key={day.dayLabel}
                className={`flex flex-col justify-between border p-5 ${
                  idx === 1
                    ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                    : 'border-[#B79E8C]/50 bg-[#F7F3EE] text-[#3B2A24]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className={idx === 1 ? 'text-[#E7CBA4]' : 'text-[#6B4E42]'}>
                      {day.dayLabel}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                        idx === 1
                          ? 'bg-[#E7CBA4] text-[#5B0F1A]'
                          : 'border border-[#B79E8C]/60 bg-[#FBF6EE] text-[#5B0F1A]'
                      }`}
                    >
                      {day.format}
                    </span>
                  </div>

                  <h4
                    className={`mt-2 font-serif text-lg sm:text-xl font-semibold ${
                      idx === 1 ? 'text-[#F7F3EE]' : 'text-[#5B0F1A]'
                    }`}
                  >
                    {day.title}
                  </h4>

                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      idx === 1 ? 'text-[#F7F3EE]/90' : 'text-[#3B2A24]'
                    }`}
                  >
                    {day.purpose}
                  </p>

                  {day.pollQuestion && day.pollOptions && (
                    <div className="mt-4 border border-[#B79E8C]/50 bg-[#FBF6EE] p-3.5 text-[#3B2A24]">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4E42]">
                        Interactive Story Poll Concept
                      </p>
                      <p className="mt-1 font-serif text-base font-semibold text-[#5B0F1A]">
                        “{day.pollQuestion}”
                      </p>
                      <div className="mt-2.5 grid grid-cols-1 gap-1.5">
                        {day.pollOptions.map((opt) => {
                          const picked = selectedPollOption === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={picked}
                              onClick={() => setSelectedPollOption(opt)}
                              className={`border px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                                picked
                                  ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                                  : 'border-[#B79E8C]/50 bg-[#F7F3EE] text-[#3B2A24] hover:border-[#5B0F1A]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <p
                  className={`mt-4 border-t pt-3 text-xs leading-relaxed ${
                    idx === 1
                      ? 'border-[#F7F3EE]/25 text-[#E7CBA4]'
                      : 'border-[#B79E8C]/40 text-[#6B4E42]'
                  }`}
                >
                  <strong className={idx === 1 ? 'text-[#F7F3EE]' : 'text-[#5B0F1A]'}>
                    Call to action:{' '}
                  </strong>
                  {day.callToAction}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 04 · CONTENT CREATION & EXECUTION                                     */}
      {/* ===================================================================== */}
      <section
        id="section-04-execution"
        aria-labelledby="brand-sec-04"
        className="border border-[#B79E8C]/50 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#B79E8C]/40 pb-5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#6B4E42]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
              04 · Content Creation &amp; Execution
            </p>
          </div>
          <h2
            id="brand-sec-04"
            className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
          >
            Visual Sequence &amp; Future Production Ideas
          </h2>
        </div>

        <p className="mt-6 border-l-2 border-[#5B0F1A] pl-4 text-sm sm:text-base leading-relaxed text-[#3B2A24]">
          {data.execution.whatViewerShowsAndWhy}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-5">
            <span className="inline-block border border-[#5B0F1A]/30 bg-[#EFE0C9] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B0F1A]">
              Completed Deliverables
            </span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#5B0F1A]">
              Supplied Portfolio Creatives
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B2A24]">
              {data.execution.completedWorkNote}
            </p>
          </div>

          <div className="border border-[#5B0F1A]/35 bg-[#F7F3EE] p-5">
            <span className="inline-block border border-[#6B4E42]/45 bg-[#FBF6EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#6B4E42]">
              Suggested Future Production (Not Yet Shot)
            </span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#5B0F1A]">
              Future Shoot, Reel, Story &amp; Highlight Ideas
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B2A24]">
              {data.execution.futureShootSuggestions}
            </p>
          </div>
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#B79E8C]/35 pt-4 text-xs sm:text-sm text-[#3B2A24] sm:grid-cols-3">
          {data.execution.productionChecklist.map((item) => (
            <li key={item}>— {item}</li>
          ))}
        </ul>
      </section>

      {/* ===================================================================== */}
      {/* 06 · PERFORMANCE & RESULTS                                            */}
      {/* ===================================================================== */}
      <section
        id="section-06-performance"
        aria-labelledby="brand-sec-06"
        className="border border-[#B79E8C]/50 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#B79E8C]/40 pb-5">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#6B4E42]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
              06 · Performance &amp; Results
            </p>
          </div>
          <h2
            id="brand-sec-06"
            className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
          >
            Observed Evidence &amp; Measurement Plan
          </h2>
        </div>

        {/* Rendered ONLY for brands that carry a single-post observation (Hair Masters Slide 03) */}
        {data.performance.singlePostObservation && (
          <div className="mt-6 border border-[#5B0F1A]/35 bg-[#F7F3EE] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B0F1A]">
                {data.performance.singlePostObservation.label}
              </p>
              <button
                type="button"
                onClick={() =>
                  jumpToSection05Slide(
                    (data.performance.singlePostObservation?.slideNumber ?? 3) - 1,
                  )
                }
                className="text-xs font-semibold text-[#5B0F1A] underline underline-offset-4 hover:text-[#3B2A24]"
              >
                View Slide 0{data.performance.singlePostObservation.slideNumber}
              </button>
            </div>
            <p className="mt-2 text-sm font-medium text-[#3B2A24]">
              {data.performance.singlePostObservation.detail}
            </p>
            <p className="mt-1 text-xs text-[#6B4E42]">
              {data.performance.singlePostObservation.scopeNote}
            </p>
          </div>
        )}

        <p className="mt-6 border-l-2 border-[#5B0F1A] pl-4 font-serif text-lg sm:text-xl font-semibold text-[#5B0F1A]">
          {data.performance.unavailableStatement}
        </p>

        <div className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B4E42]">
              {data.performance.whatIdMeasureHeading}
            </h3>
            <p className="text-sm font-semibold text-[#5B0F1A]">
              Primary focus: {data.performance.primaryMeasure}
            </p>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {data.performance.goalSignals.map((item) => (
              <div
                key={item.signal}
                className="border border-[#B79E8C]/45 bg-[#F7F3EE] p-4"
              >
                <p className="font-serif text-lg font-semibold text-[#5B0F1A]">
                  {item.signal}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#3B2A24]">
                  {item.intendedGoal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 07 · FINAL CASE STUDY                                                 */}
      {/* ===================================================================== */}
      <section
        id="section-07-final"
        aria-labelledby="brand-sec-07"
        className="border border-[#B79E8C]/50 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#B79E8C]/40 pb-5">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-[#6B4E42]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
              07 · Final Case Study
            </p>
          </div>
          <h2
            id="brand-sec-07"
            className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
          >
            {data.brandName} Summary &amp; Next Test
          </h2>
        </div>

        <dl className="mt-6 space-y-4">
          {[
            { label: 'Challenge', copy: data.finalCaseStudy.challenge },
            { label: 'Strategy', copy: data.finalCaseStudy.strategy },
            { label: 'Execution', copy: data.finalCaseStudy.execution },
            { label: 'Outcome', copy: data.finalCaseStudy.outcome },
            { label: 'Learnings', copy: data.finalCaseStudy.learnings },
          ].map((line) => (
            <div
              key={line.label}
              className="grid grid-cols-1 gap-2 border-b border-[#B79E8C]/35 pb-4 sm:grid-cols-12 sm:gap-5"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B0F1A] sm:col-span-2 sm:pt-1">
                {line.label}
              </dt>
              <dd className="text-sm sm:text-base leading-relaxed text-[#3B2A24] sm:col-span-10">
                {line.copy}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#B79E8C]/50 bg-[#F7F3EE] p-5">
          <p className="text-sm font-medium text-[#3B2A24]">
            Want to build strategic Instagram visuals and campaign sequences for {data.sector}?
          </p>
          <button
            type="button"
            onClick={onLetsWorkTogether}
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#5B0F1A] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F3EE] hover:bg-[#3A1014] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{data.finalCaseStudy.closingCtaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FULLSCREEN CAROUSEL MODAL (STRICTLY SCOPED TO ACTIVE BRAND)           */}
      {/* ===================================================================== */}
      {isFullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Full-screen viewer: ${data.brandName} — Slide ${activeSlide.slideNumber} of ${totalSlides}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#241A16]/95 p-3 sm:p-6"
            onClick={closeFullscreen}
          >
            <div
              className="animate-case-study-enter relative flex max-h-[96vh] w-full max-w-5xl flex-col border border-[#B79E8C]/60 bg-[#FBF6EE] p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B79E8C]/40 pb-3">
                <div>
                  <p
                    data-testid="brand-fullscreen-counter"
                    className="text-xs font-semibold text-[#6B4E42] tabular-nums"
                  >
                    {formatPaddedSlideCounter(activeIndex, totalSlides)} · {activeSlide.formatLabel}
                  </p>
                  <h3 className="font-serif text-lg sm:text-2xl font-semibold text-[#5B0F1A]">
                    {data.brandName}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {activeSlide.mediaType === 'image' && (
                    <button
                      type="button"
                      onClick={() => setFullscreenZoom((z) => nextZoomLevel(z))}
                      aria-label="Toggle full-screen slide zoom"
                      className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-3 py-1.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] transition-colors"
                    >
                      {fullscreenZoom > 1 ? (
                        <>
                          <ZoomOut className="h-4 w-4" aria-hidden="true" />
                          <span>Zoom {fullscreenZoom}×</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="h-4 w-4" aria-hidden="true" />
                          <span>Zoom In</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    ref={fullscreenCloseBtnRef}
                    type="button"
                    onClick={closeFullscreen}
                    aria-label="Close full-screen viewer"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#5B0F1A]/35 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#5B0F1A] hover:text-[#F7F3EE] transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                onTouchStart={(e) => {
                  if (fullscreenZoom > 1 || e.touches.length !== 1) return;
                  fullscreenSwipeStartRef.current = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                  };
                }}
                onTouchEnd={(e) => {
                  if (fullscreenZoom > 1 || !fullscreenSwipeStartRef.current) return;
                  const touch = e.changedTouches[0];
                  const dir = resolveHorizontalSwipe(
                    touch.clientX - fullscreenSwipeStartRef.current.x,
                    touch.clientY - fullscreenSwipeStartRef.current.y,
                  );
                  fullscreenSwipeStartRef.current = null;
                  if (dir) stepSlide(dir);
                }}
                className={`mt-4 flex flex-1 min-h-0 items-center justify-center border border-[#B79E8C]/40 bg-[#241A16] ${
                  fullscreenZoom > 1 ? 'overflow-auto' : 'overflow-hidden touch-pan-y'
                }`}
              >
                <div className="flex h-[54vh] sm:h-[64vh] w-full items-center justify-center">
                  {activeSlide.mediaType === 'video' ? (
                    <video
                      ref={fullscreenVideoRef}
                      key={`fs-${projectSlug}-${activeSlide.slideNumber}`}
                      src={activeSlide.src}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={activeSlide.alt}
                      className="h-full w-full object-contain bg-[#241A16]"
                    />
                  ) : (
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      draggable={false}
                      style={{
                        transform: fullscreenZoom > 1 ? `scale(${fullscreenZoom})` : undefined,
                        transformOrigin: 'center center',
                      }}
                      className="h-full w-full object-contain transition-transform duration-200 ease-out motion-reduce:transition-none"
                    />
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-[#B79E8C]/35 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-[#3B2A24]">
                  {activeSlide.editorialNote}
                </p>

                <div className="flex items-center justify-between gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepSlide('prev')}
                    disabled={activeIndex === 0}
                    aria-label="Full-screen previous slide"
                    className="inline-flex min-h-[42px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => stepSlide('next')}
                    disabled={activeIndex === totalSlides - 1}
                    aria-label="Full-screen next slide"
                    className="inline-flex min-h-[42px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
