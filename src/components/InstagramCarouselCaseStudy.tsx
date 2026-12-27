import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Hash,
  Layers,
  Maximize2,
  Palette,
  RotateCcw,
  Sparkles,
  Target,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { EditorialCarouselCaseStudyData } from '../data/projectTemplates';
import {
  clampSlideIndex,
  formatSlideCounter,
  nextZoomLevel,
  resolveHorizontalSwipe,
  stepCarouselSlide,
} from '../utils/carouselState';

import type { ConceptPerformanceScenario } from '../utils/conceptPerformance';
import { PerformanceAnalysisPanel } from './PerformanceAnalysisPanel';

interface InstagramCarouselCaseStudyProps {
  data: EditorialCarouselCaseStudyData;
  projectTitle: string;
  performanceScenario?: ConceptPerformanceScenario;
}

export function InstagramCarouselCaseStudy({
  data,
  projectTitle,
  performanceScenario,
}: InstagramCarouselCaseStudyProps) {
  const { slides } = data;
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [inlineZoom, setInlineZoom] = useState(1);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [fullscreenZoom, setFullscreenZoom] = useState(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedHashtags, setCopiedHashtags] = useState(false);
  const [selectedPollOption, setSelectedPollOption] = useState<string | null>(null);

  const carouselSectionRef = useRef<HTMLElement>(null);
  const inlineViewportRef = useRef<HTMLDivElement>(null);
  const inlineTouchStartRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenTouchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeSlide = slides[clampSlideIndex(activeIndex, totalSlides)] ?? slides[0];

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

  // Fullscreen keyboard navigation & Escape closing (preserves activeIndex on close)
  useEffect(() => {
    if (!isFullscreenOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setFullscreenZoom(1);
        setIsFullscreenOpen(false);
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
  }, [isFullscreenOpen, stepSlide, goToSlide, totalSlides]);

  const handleInlineKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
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

  const handleCopyText = async (
    value: string,
    onConfirm: () => void,
  ) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Ignore sandbox clipboard errors
    }
    onConfirm();
  };

  const jumpToCarouselSlide = (slideIdx: number) => {
    goToSlide(slideIdx);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    carouselSectionRef.current?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="space-y-14">
      {/* ===================================================================== */}
      {/* 6 · INTERACTIVE INSTAGRAM CAROUSEL + DYNAMIC CREATIVE EXPLANATION     */}
      {/* ===================================================================== */}
      <section
        ref={carouselSectionRef}
        id="interactive-carousel-viewer"
        aria-labelledby="carousel-showcase-heading"
        className="border border-[#A3713E]/45 bg-[#FBF6EE] p-5 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Interactive Instagram Carousel Viewer · 7 Complete Original Slides
            </p>
            <h2
              id="carousel-showcase-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
            >
              Swipe Through the 7-Slide Campaign
            </h2>
          </div>

          <p className="text-xs font-semibold text-[#5C3924]">
            Original 4:5 (1080 × 1350) Proportions · Zero Cropping · Manual Control
          </p>
        </div>

        {/* Desktop: Left Carousel / Right Dynamic Strategy | Mobile: Carousel First, Strategy Below */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: INTERACTIVE 4:5 INSTAGRAM CAROUSEL FRAME */}
          <div className="lg:col-span-6">
            <div
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${projectTitle} interactive 7-slide Instagram carousel`}
              onKeyDown={handleInlineKeyDown}
              className="border border-[#A3713E]/45 bg-[#F7EFE2] focus:outline-2 focus:outline-[#3A1014]"
            >
              {/* Instagram Post Header Bar (Strictly outside artwork area) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/30 bg-[#FBF6EE] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#3A1014] font-serif text-xs font-semibold italic text-[#E7CBA4]"
                  >
                    SS
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#3A1014]">
                      {data.instagramHandleLabel}
                    </p>
                    <p className="text-[11px] text-[#5C3924]">
                      {data.aspectRatioLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    data-testid="carousel-slide-counter"
                    aria-live="polite"
                    className="border border-[#A3713E]/40 bg-[#EFE0C9] px-2.5 py-1 text-xs font-semibold text-[#3A1014] tabular-nums"
                  >
                    {formatSlideCounter(activeIndex, totalSlides)}
                  </span>

                  <button
                    type="button"
                    onClick={() => setInlineZoom((z) => nextZoomLevel(z))}
                    aria-label={
                      inlineZoom > 1
                        ? `Reset or change zoom level (currently ${inlineZoom}x)`
                        : 'Zoom in on current slide'
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                  >
                    {inlineZoom > 1 ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{inlineZoom}×</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Zoom</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFullscreenZoom(1);
                      setIsFullscreenOpen(true);
                    }}
                    aria-label={`Open fullscreen preview on Slide ${activeIndex + 1}`}
                    className="inline-flex min-h-[36px] items-center gap-1 bg-[#3A1014] px-3 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fullscreen</span>
                  </button>
                </div>
              </div>

              {/* PURE 4:5 ARTWORK STAGE — Zero buttons or text overlaid inside the slide */}
              <div
                ref={inlineViewportRef}
                data-testid="carousel-artwork-stage"
                onTouchStart={(e) => {
                  if (inlineZoom > 1 || e.touches.length !== 1) return;
                  inlineTouchStartRef.current = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                  };
                }}
                onTouchEnd={(e) => {
                  if (inlineZoom > 1 || !inlineTouchStartRef.current) return;
                  const touch = e.changedTouches[0];
                  const swipe = resolveHorizontalSwipe(
                    touch.clientX - inlineTouchStartRef.current.x,
                    touch.clientY - inlineTouchStartRef.current.y,
                  );
                  inlineTouchStartRef.current = null;
                  if (swipe) stepSlide(swipe);
                }}
                onPointerDown={(e) => {
                  if (inlineZoom > 1 || e.pointerType === 'touch') return;
                  inlineTouchStartRef.current = { x: e.clientX, y: e.clientY };
                }}
                onPointerUp={(e) => {
                  if (inlineZoom > 1 || e.pointerType === 'touch' || !inlineTouchStartRef.current) {
                    return;
                  }
                  const swipe = resolveHorizontalSwipe(
                    e.clientX - inlineTouchStartRef.current.x,
                    e.clientY - inlineTouchStartRef.current.y,
                  );
                  inlineTouchStartRef.current = null;
                  if (swipe) stepSlide(swipe);
                }}
                className={`relative aspect-[4/5] w-full bg-[#3A1014] select-none ${
                  inlineZoom > 1 ? 'overflow-auto' : 'overflow-hidden touch-pan-y'
                }`}
              >
                <div
                  data-testid="carousel-slide-track"
                  style={{
                    transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
                  }}
                  className="flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
                >
                  {slides.map((slide, idx) => (
                    <div
                      key={slide.slideNumber}
                      aria-hidden={idx !== activeIndex}
                      className="h-full w-full shrink-0 flex items-center justify-center bg-[#3A1014]"
                    >
                      <img
                        src={slide.imageUrl}
                        alt={slide.alt}
                        draggable={false}
                        loading="eager"
                        decoding="async"
                        style={{
                          transform:
                            idx === activeIndex && inlineZoom > 1
                              ? `scale(${inlineZoom})`
                              : undefined,
                          transformOrigin: 'center center',
                        }}
                        className="h-full w-full object-contain transition-transform duration-200 ease-out motion-reduce:transition-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dedicated Carousel Control Footer Bar (Outside Artwork) */}
              <div className="border-t border-[#A3713E]/30 bg-[#FBF6EE] px-4 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => stepSlide('prev')}
                    disabled={activeIndex === 0}
                    aria-label="Previous slide"
                    className="order-2 sm:order-1 inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  {/* 7 Clickable Dots */}
                  <div
                    role="tablist"
                    aria-label="Choose carousel slide"
                    className="order-1 sm:order-2 flex w-full sm:w-auto items-center justify-center gap-1 sm:gap-1.5"
                  >
                    {slides.map((slide, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={slide.slideNumber}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Slide ${slide.slideNumber} of ${totalSlides}: ${slide.slideTitle}`}
                          onClick={() => goToSlide(idx)}
                          className="inline-flex h-9 w-8 items-center justify-center focus:outline-2 focus:outline-[#3A1014]"
                        >
                          <span
                            className={`block rounded-full transition-all duration-200 ${
                              isCurrent
                                ? 'h-2.5 w-6 bg-[#3A1014]'
                                : 'h-2.5 w-2.5 bg-[#A3713E]/45 hover:bg-[#3A1014]/70'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => stepSlide('next')}
                    disabled={activeIndex === totalSlides - 1}
                    aria-label="Next slide"
                    className="order-3 inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5C3924]">
                  <span>Swipe left or right, click dots, or use Left/Right arrow keys</span>
                  {inlineZoom > 1 && (
                    <button
                      type="button"
                      onClick={() => setInlineZoom(1)}
                      className="inline-flex items-center gap-1 font-semibold text-[#3A1014] underline underline-offset-2"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset zoom</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: DYNAMIC CREATIVE EXPLANATION SYNCED TO ACTIVE SLIDE */}
          <aside
            aria-live="polite"
            aria-label="Dynamic slide creative strategy explanation"
            data-testid="carousel-dynamic-explanation"
            className="lg:col-span-6 space-y-5"
          >
            <div
              key={activeSlide.slideNumber}
              className="animate-perspective-fade border border-[#A3713E]/40 bg-[#F7EFE2] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/30 pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                  {activeSlide.slideLabel} of {String(totalSlides).padStart(2, '0')} · Dynamic Strategy Panel
                </p>
                <span className="border border-[#3A1014]/25 bg-[#E7CBA4] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A1014]">
                  {activeSlide.relevantKpi}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                {activeSlide.slideTitle}
              </h3>

              <blockquote className="mt-3 border-l-2 border-[#3A1014] pl-4 font-serif text-lg italic text-[#422515]">
                “{activeSlide.printedHeadline}”
              </blockquote>

              <dl className="mt-6 space-y-4 text-sm leading-relaxed text-[#422515]">
                <div className="border-t border-[#A3713E]/25 pt-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                    Creative Objective
                  </dt>
                  <dd className="mt-1">{activeSlide.creativeObjective}</dd>
                </div>

                <div className="border-t border-[#A3713E]/25 pt-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                    Why This Slide Was Designed
                  </dt>
                  <dd className="mt-1">{activeSlide.designReasoning}</dd>
                </div>

                <div className="border-t border-[#A3713E]/25 pt-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                    Audience Psychology
                  </dt>
                  <dd className="mt-1">{activeSlide.audiencePsychology}</dd>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[#A3713E]/25 pt-3.5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                      Intended Audience Response
                    </dt>
                    <dd className="mt-1">{activeSlide.intendedAction}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                      Expected Brand Benefit
                    </dt>
                    <dd className="mt-1">{activeSlide.marketingBenefit}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Quick Slide Strip Selector (Text tabs cleanly outside image) */}
            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4">
              <p className="text-xs font-semibold text-[#5C3924]">
                Quick Sequence Navigator ({formatSlideCounter(activeIndex, totalSlides)})
              </p>
              <div className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.slideNumber}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Jump to Slide 0${slide.slideNumber}: ${slide.slideTitle}`}
                      className={`min-h-[40px] border text-xs font-semibold tabular-nums transition-colors ${
                        isActive
                          ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                          : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#E7CBA4]'
                      }`}
                    >
                      0{slide.slideNumber}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2 · PROJECT OVERVIEW                                                  */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="case-study-overview-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#A3713E]/30 pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
            Section 01 · Project Overview &amp; Editorial Scope
          </p>
          <h2
            id="case-study-overview-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
          >
            {data.projectOverviewSpec.projectName}
          </h2>
          <p className="mt-2 text-xs font-medium text-[#5C3924]">
            {data.projectOverviewSpec.editorialDisclaimer}
          </p>
        </div>

        {/* Structured Classification Grid */}
        <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#A3713E]/30 pb-6 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Content Category
            </dt>
            <dd className="mt-1 font-semibold text-[#3A1014]">
              {data.projectOverviewSpec.category}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Project Type &amp; Format
            </dt>
            <dd className="mt-1 font-semibold text-[#3A1014]">
              {data.projectOverviewSpec.projectType} · {data.projectOverviewSpec.contentFormat}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Platform &amp; Industry
            </dt>
            <dd className="mt-1 font-semibold text-[#3A1014]">
              {data.projectOverviewSpec.platform} · {data.projectOverviewSpec.industry}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              My Role
            </dt>
            <dd className="mt-1 font-medium text-[#3A1014]">{data.projectOverviewSpec.role}</dd>
          </div>
        </dl>

        {/* Core Strategy Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Project Objective
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {data.projectOverviewSpec.projectObjectiveSummary}
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs font-semibold text-[#3A1014]">
              {data.projectOverviewSpec.objectiveGoals.map((goal) => (
                <li key={goal}>— {goal}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                Target Audience &amp; Creative Concept
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                {data.projectOverviewSpec.targetAudienceSummary}
              </p>
              <p className="mt-2 font-serif text-base italic font-medium text-[#3A1014]">
                {data.projectOverviewSpec.creativeConcept}
              </p>
            </div>

            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                Content Strategy
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                {data.projectOverviewSpec.contentStrategySummary}
              </p>
            </div>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#EFE0C9]/55 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
              Marketing Challenge
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {data.projectOverviewSpec.marketingChallenge}
            </p>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#3A1014] p-6 text-[#E7CBA4]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/80">
              Proposed Solution
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F7EFE2]">
              {data.projectOverviewSpec.proposedSolution}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3 · CREATIVE DIRECTION & MOODBOARD                                    */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="creative-direction-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#A3713E]/30 pb-5">
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Section 02 · Creative Direction &amp; Moodboard
            </p>
          </div>
          <h2
            id="creative-direction-heading"
            className="mt-2 font-serif text-2xl sm:text-4xl italic font-semibold text-[#3A1014]"
          >
            {data.creativeDirectionSpec.manifestoQuote}
          </h2>
          <p className="mt-3 max-w-4xl text-sm sm:text-base leading-relaxed text-[#422515]">
            {data.creativeDirectionSpec.leadNarrative}
          </p>
          <p className="mt-2 max-w-4xl text-sm sm:text-base leading-relaxed text-[#422515]">
            {data.creativeDirectionSpec.brandBalanceNarrative}
          </p>
        </div>

        {/* 11 Visual Storytelling Pillars */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.creativeDirectionSpec.showcasePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="border border-[#A3713E]/30 bg-[#F7EFE2] p-4"
            >
              <h3 className="font-serif text-base font-semibold text-[#3A1014]">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#422515]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Palette Derived From Original Carousel Artwork (Click to Copy Hex) */}
        <div className="mt-8 border-t border-[#A3713E]/30 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
              Colour Palette &amp; Psychological Purpose
            </h3>
            <p className="text-xs text-[#5C3924]">Click any swatch to copy hex code</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {data.creativeDirectionSpec.paletteSwatches.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() =>
                  handleCopyText(swatch.hex, () => {
                    setCopiedHex(swatch.hex);
                    window.setTimeout(() => setCopiedHex(null), 1600);
                  })
                }
                className="group border border-[#A3713E]/40 bg-[#F7EFE2] p-3 text-left transition-colors hover:border-[#3A1014]"
              >
                <div
                  className="h-16 w-full border border-[#3A1014]/20 transition-transform duration-200 group-hover:scale-[1.02]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="mt-2.5 flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-[#3A1014]">{swatch.name}</span>
                  <span className="font-mono text-[11px] font-semibold text-[#5C3924]">
                    {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-snug text-[#422515]">{swatch.purpose}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Typography & Visual System Reasoning */}
        <div className="mt-8 border-t border-[#A3713E]/30 pt-6">
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
            Typography, Page Markers &amp; Editorial System
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.creativeDirectionSpec.typographyNotes.map((item) => (
              <div
                key={item.element}
                className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  {item.element}
                </p>
                <p className="mt-2 font-serif text-xl font-semibold text-[#3A1014]">
                  {item.sample}
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#422515]">
                  {item.reasoning}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs font-medium text-[#5C3924]">
            {data.creativeDirectionSpec.artworkPreservationNote}
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4 · SOCIAL MEDIA STRATEGY                                             */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="social-strategy-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#A3713E]/30 pb-5">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Section 03 · Social Media Strategy
            </p>
          </div>
          <h2
            id="social-strategy-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
          >
            Audience Architecture, Pillars &amp; 3-Day Rollout Plan
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Target Audience Segments */}
          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                Target Audience
              </h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 text-sm text-[#422515]">
              {data.socialStrategySpec.targetAudiences.map((aud) => (
                <li
                  key={aud}
                  className="border-b border-[#A3713E]/20 pb-1.5 last:border-b-0 font-medium"
                >
                  — {aud}
                </li>
              ))}
            </ul>
          </div>

          {/* 7 Content Pillars */}
          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                Content Pillars
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.socialStrategySpec.contentPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-[#A3713E]/25 bg-[#FBF6EE] p-3.5"
                >
                  <p className="text-xs font-semibold text-[#3A1014]">{pillar.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#422515]">
                    {pillar.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Strategy Levers */}
        <div className="mt-8 border-t border-[#A3713E]/30 pt-6">
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
            Content Strategy Mechanics
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.socialStrategySpec.strategyLevers.map((lever) => (
              <div
                key={lever.title}
                className="border border-[#A3713E]/30 bg-[#F7EFE2] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                  {lever.title}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#422515]">
                  {lever.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Proposed Three-Day Publishing Strategy */}
        <div className="mt-8 border-t border-[#A3713E]/30 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
              Proposed Three-Day Publishing Strategy
            </h3>
            <p className="text-xs font-semibold text-[#5C3924]">
              Day 01 &amp; Day 03 Stories are proposed supporting content (no separate project cards)
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {data.socialStrategySpec.publishingPlan.map((day) => (
              <article
                key={day.dayLabel}
                className={`flex flex-col justify-between border p-5 ${
                  day.isProposedSupporting
                    ? 'border-[#A3713E]/40 bg-[#F7EFE2]'
                    : 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        day.isProposedSupporting ? 'text-[#5C3924]' : 'text-[#E7CBA4]/85'
                      }`}
                    >
                      {day.dayLabel}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        day.isProposedSupporting
                          ? 'border border-[#A3713E]/45 bg-[#EFE0C9] text-[#3A1014]'
                          : 'bg-[#E7CBA4] text-[#3A1014]'
                      }`}
                    >
                      {day.format}
                    </span>
                  </div>

                  <h4
                    className={`mt-2 font-serif text-xl font-semibold ${
                      day.isProposedSupporting ? 'text-[#3A1014]' : 'text-[#F7EFE2]'
                    }`}
                  >
                    {day.title}
                  </h4>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      day.isProposedSupporting ? 'text-[#422515]' : 'text-[#E7CBA4]/90'
                    }`}
                  >
                    {day.description}
                  </p>

                  {day.pollQuestion && day.pollOptions && (
                    <div className="mt-4 border border-[#A3713E]/45 bg-[#FBF6EE] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924]">
                        Proposed Story Poll Preview
                      </p>
                      <p className="mt-1 font-serif text-base font-semibold text-[#3A1014]">
                        “{day.pollQuestion}”
                      </p>
                      <div className="mt-2.5 grid grid-cols-1 gap-2">
                        {day.pollOptions.map((opt) => {
                          const picked = selectedPollOption === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={picked}
                              onClick={() => setSelectedPollOption(opt)}
                              className={`border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                                picked
                                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                                  : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]'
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
                  className={`mt-4 border-t pt-3 text-xs font-semibold ${
                    day.isProposedSupporting
                      ? 'border-[#A3713E]/25 text-[#5C3924]'
                      : 'border-[#E7CBA4]/25 text-[#E7CBA4]'
                  }`}
                >
                  Focus: {day.focusSignals.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5 · CONTENT CREATION & EXECUTION (SLIDE-BY-SLIDE BREAKDOWN)           */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="slide-breakdown-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                Section 04 · Content Creation &amp; Execution
              </p>
            </div>
            <h2
              id="slide-breakdown-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
            >
              Complete 7-Slide Storytelling Breakdown
            </h2>
          </div>

          <p className="text-xs font-semibold text-[#5C3924]">
            Click any slide card to jump directly to it in the interactive carousel above
          </p>
        </div>

        <div className="mt-6 space-y-5">
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <article
                key={slide.slideNumber}
                className={`border transition-colors p-5 sm:p-6 ${
                  isSelected
                    ? 'border-[#3A1014] bg-[#F7EFE2] shadow-sm'
                    : 'border-[#A3713E]/35 bg-[#F7EFE2]/65 hover:border-[#A3713E]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#A3713E]/25 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      {slide.slideLabel} · Metric: {slide.relevantKpi}
                    </p>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
                      {slide.slideTitle}
                    </h3>
                    <p className="mt-1 font-serif text-base italic text-[#422515]">
                      “{slide.printedHeadline}”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToCarouselSlide(idx)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                        : 'border-[#3A1014]/35 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#E7CBA4]'
                    }`}
                  >
                    <span>Inspect {slide.slideLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3A1014] font-medium">
                  <strong>Purpose:</strong> {slide.purpose}
                </p>

                <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-sm leading-relaxed text-[#422515]">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Creative Objective
                    </dt>
                    <dd className="mt-1">{slide.creativeObjective}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Content Concept
                    </dt>
                    <dd className="mt-1">{slide.contentConcept}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Design Reasoning
                    </dt>
                    <dd className="mt-1">{slide.designReasoning}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Audience Psychology
                    </dt>
                    <dd className="mt-1">{slide.audiencePsychology}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Intended Audience Action
                    </dt>
                    <dd className="mt-1">{slide.intendedAction}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Marketing Benefit
                    </dt>
                    <dd className="mt-1">{slide.marketingBenefit}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7 · INSTAGRAM CAPTION & HASHTAG STRATEGY                              */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="caption-strategy-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#A3713E]/30 pb-5">
          <div className="flex items-center gap-2">
            <Hash className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Section 05 · Instagram Caption &amp; Hashtag Strategy
            </p>
          </div>
          <h2
            id="caption-strategy-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
          >
            Editorial Copywriting &amp; Searchable Discovery Architecture
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Suggested Caption Box */}
          <div className="border border-[#A3713E]/40 bg-[#F7EFE2] p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/25 pb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                Suggested Instagram Caption
              </p>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(data.captionHashtagSpec.captionText, () => {
                    setCopiedCaption(true);
                    window.setTimeout(() => setCopiedCaption(false), 2000);
                  })
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                {copiedCaption ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Caption Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Caption</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 whitespace-pre-line font-sans text-sm sm:text-base leading-relaxed text-[#3A1014]">
              {data.captionHashtagSpec.captionText}
            </div>
          </div>

          {/* Hashtags & Rationale */}
          <div className="space-y-5 lg:col-span-6">
            <div className="border border-[#A3713E]/40 bg-[#F7EFE2] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/25 pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3A1014]">
                  Suggested Hashtags ({data.captionHashtagSpec.hashtags.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(data.captionHashtagSpec.hashtags.join(' '), () => {
                      setCopiedHashtags(true);
                      window.setTimeout(() => setCopiedHashtags(false), 2000);
                    })
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                >
                  {copiedHashtags ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hashtags Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Hashtags</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-sm font-medium leading-relaxed text-[#3A1014]">
                {data.captionHashtagSpec.hashtags.join(' ')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.captionHashtagSpec.strategyBreakdown.map((item) => (
                <div
                  key={item.element}
                  className="border border-[#A3713E]/30 bg-[#F7EFE2] p-4"
                >
                  <p className="text-xs font-semibold text-[#3A1014]">{item.element}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#422515]">{item.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8 · PERFORMANCE MEASUREMENT STRATEGY (ZERO FAKE ANALYTICS)            */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="performance-measurement-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#A3713E]/30 pb-5">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Section 06 · Instagram Insights Framework
            </p>
          </div>
          <h2
            id="performance-measurement-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
          >
            {data.performanceMeasurementSpec.sectionHeading}
          </h2>
          <p className="mt-2 border-l-2 border-[#A3713E] pl-3 text-sm font-semibold text-[#3A1014]">
            {data.performanceMeasurementSpec.statusBanner}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#422515]">
            {data.performanceMeasurementSpec.distinctionNote}
          </p>
        </div>

        {/* Core Qualitative / Diagnostic Signals */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {data.performanceMeasurementSpec.coreIndicators.map((ind) => (
            <div
              key={ind.metric}
              className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                {ind.signalLabel}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                {ind.metric}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#422515]">
                {ind.evaluationExplanation}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Instagram Insights Scope Dimensions */}
        <div className="mt-6 border-t border-[#A3713E]/25 pt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            Additional Instagram Insights Dimensions Evaluated Upon Publication
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.performanceMeasurementSpec.supportingInsightsMetrics.map((m) => (
              <div
                key={m.metric}
                className="border border-[#A3713E]/30 bg-[#F7EFE2] p-3.5"
              >
                <p className="text-xs font-semibold text-[#3A1014]">{m.metric}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#422515]">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9 · FINAL CAMPAIGN CASE STUDY (CHALLENGE · STRATEGY · EXECUTION ...)  */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="final-case-study-heading"
        className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
      >
        <div className="border-b border-[#A3713E]/30 pb-5">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
              Section 07 · Final Campaign Case Study
            </p>
          </div>
          <h2
            id="final-case-study-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
          >
            From Challenge to Editorial Learnings
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Challenge
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {data.finalStorySpec.challenge}
            </p>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Strategy
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {data.finalStorySpec.strategy}
            </p>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Execution
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {data.finalStorySpec.execution}
            </p>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#3A1014] p-6 text-[#E7CBA4]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/80">
              Outcome (Editorial Deliverable &amp; Intended Value)
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F7EFE2]">
              {data.finalStorySpec.outcome}
            </p>
          </div>
        </div>

        {/* 7 Key Learnings */}
        <div className="mt-8 border-t border-[#A3713E]/30 pt-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
              Key Learnings
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {data.finalStorySpec.learnings.map((item, idx) => (
              <div
                key={item.title}
                className="border border-[#A3713E]/30 bg-[#F7EFE2] p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924] tabular-nums">
                  Learning 0{idx + 1}
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                  {item.title}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#422515]">
                  {item.insight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {performanceScenario && <PerformanceAnalysisPanel scenario={performanceScenario} />}

      {/* ===================================================================== */}
      {/* FULLSCREEN & IMAGE ZOOM CAROUSEL MODAL (PRESERVES CURRENT SLIDE)      */}
      {/* ===================================================================== */}
      {isFullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen carousel preview: ${activeSlide.slideLabel} — ${activeSlide.slideTitle}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#311B0E]/95 p-3 sm:p-6"
            onClick={() => {
              setFullscreenZoom(1);
              setIsFullscreenOpen(false);
            }}
          >
            <div
              className="animate-case-study-enter relative flex max-h-[96vh] w-full max-w-5xl flex-col border border-[#A3713E]/60 bg-[#FBF6EE] p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fullscreen Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-3">
                <div>
                  <p
                    data-testid="fullscreen-slide-counter"
                    className="text-xs font-semibold text-[#5C3924] tabular-nums"
                  >
                    {activeSlide.slideLabel} ({formatSlideCounter(activeIndex, totalSlides)}) ·{' '}
                    {data.aspectRatioLabel}
                  </p>
                  <h3 className="font-serif text-lg sm:text-2xl font-semibold text-[#3A1014]">
                    {activeSlide.slideTitle}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFullscreenZoom((z) => nextZoomLevel(z))}
                    aria-label="Toggle fullscreen image zoom"
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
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

                  <button
                    type="button"
                    onClick={() => {
                      setFullscreenZoom(1);
                      setIsFullscreenOpen(false);
                    }}
                    aria-label="Close fullscreen preview"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#3A1014] hover:text-[#E7CBA4] transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Fullscreen Pure 4:5 Stage */}
              <div
                onTouchStart={(e) => {
                  if (fullscreenZoom > 1 || e.touches.length !== 1) return;
                  fullscreenTouchStartRef.current = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                  };
                }}
                onTouchEnd={(e) => {
                  if (fullscreenZoom > 1 || !fullscreenTouchStartRef.current) return;
                  const touch = e.changedTouches[0];
                  const swipe = resolveHorizontalSwipe(
                    touch.clientX - fullscreenTouchStartRef.current.x,
                    touch.clientY - fullscreenTouchStartRef.current.y,
                  );
                  fullscreenTouchStartRef.current = null;
                  if (swipe) stepSlide(swipe);
                }}
                className={`mt-4 flex flex-1 min-h-0 items-center justify-center border border-[#A3713E]/30 bg-[#3A1014] ${
                  fullscreenZoom > 1 ? 'overflow-auto' : 'overflow-hidden touch-pan-y'
                }`}
              >
                <div className="h-[52vh] sm:h-[62vh] w-full flex items-center justify-center">
                  <img
                    src={activeSlide.imageUrl}
                    alt={activeSlide.alt}
                    draggable={false}
                    style={{
                      transform:
                        fullscreenZoom > 1 ? `scale(${fullscreenZoom})` : undefined,
                      transformOrigin: 'center center',
                    }}
                    className="h-full w-full object-contain transition-transform duration-200 ease-out motion-reduce:transition-none"
                  />
                </div>
              </div>

              {/* Fullscreen Controls & Strategy Summary */}
              <div className="mt-4 flex flex-col gap-3 border-t border-[#A3713E]/25 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-[#422515]">
                  <strong className="text-[#3A1014]">Creative Objective:</strong>{' '}
                  {activeSlide.creativeObjective}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 shrink-0 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => stepSlide('prev')}
                    disabled={activeIndex === 0}
                    aria-label="Fullscreen previous slide"
                    className="order-2 sm:order-1 inline-flex min-h-[42px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <div className="order-1 sm:order-2 flex w-full sm:w-auto items-center justify-center gap-1 px-1">
                    {slides.map((s, idx) => (
                      <button
                        key={s.slideNumber}
                        type="button"
                        aria-label={`Fullscreen go to slide ${s.slideNumber}`}
                        onClick={() => goToSlide(idx)}
                        className="inline-flex h-8 w-7 items-center justify-center"
                      >
                        <span
                          className={`block rounded-full transition-all ${
                            idx === activeIndex
                              ? 'h-2.5 w-5 bg-[#3A1014]'
                              : 'h-2 w-2 bg-[#A3713E]/45 hover:bg-[#3A1014]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => stepSlide('next')}
                    disabled={activeIndex === totalSlides - 1}
                    aria-label="Fullscreen next slide"
                    className="order-3 inline-flex min-h-[42px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] disabled:cursor-not-allowed disabled:opacity-40"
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
