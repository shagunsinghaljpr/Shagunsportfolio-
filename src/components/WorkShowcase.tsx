import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  BlockPrintPatternDefs,
  CarouselSlideIllustration,
  CompanionPostIllustration,
} from './ScarfArtwork';

const POLL_OPTIONS = [
  { id: 'office', label: '9 AM · Loose neck knot at my desk' },
  { id: 'coffee', label: '4 PM · Tied onto a café tote bag' },
  { id: 'dinner', label: '8 PM · Woven as an evening hair ribbon' },
] as const;

export function WorkShowcase() {
  // Creative vs My thinking toggle for each of the 3 Section 05 samples
  const [thinkingMode, setThinkingMode] = useState<Record<string, boolean>>({
    'sample-carousel': false,
    'sample-reel': false,
    'sample-story-poll': false,
  });

  // Interactive Story Poll selection (Piece C)
  const [selectedPollOption, setSelectedPollOption] = useState<string | null>(null);

  // Swipeable 5-slide 4:5 Instagram Carousel state (Section 06)
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const swipeStartX = useRef<number | null>(null);

  // Reel Opening Hook A/B switcher (Section 07)
  const [reelHookVariant, setReelHookVariant] = useState<'A' | 'B'>('A');

  const slides = PORTFOLIO_DATA.instagramDesigns.slides;
  const totalSlides = slides.length;

  const goToPrevSlide = () => {
    setSlideDirection('prev');
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setSlideDirection('next');
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const delta = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goToNextSlide();
      else goToPrevSlide();
    }
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrevSlide();
    }
  };

  const activeOpeningLine =
    reelHookVariant === 'A'
      ? PORTFOLIO_DATA.reelStoryboard.openingLines.optionA
      : PORTFOLIO_DATA.reelStoryboard.openingLines.optionB;

  return (
    <>
      {/* 05 / CONTENT CREATION SAMPLES */}
      <section
        id="section-05-work"
        aria-labelledby="samples-heading"
        data-spotlight-surface
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#F7EFE2]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-4 border-b border-[#A3713E]/35 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
                05 · Content Creation Samples · {PORTFOLIO_DATA.brand.campaignBadge}
              </p>
              <h2
                id="samples-heading"
                data-split-flap
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
              >
                {PORTFOLIO_DATA.brand.campaignName} —{' '}
                <em className="italic font-medium">three core formats</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#422515]">
              {PORTFOLIO_DATA.contentSamples.authorshipBanner}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PORTFOLIO_DATA.contentSamples.pieces.map((piece) => {
              const isThinking = Boolean(thinkingMode[piece.id]);
              return (
                <article
                  key={piece.id}
                  id={piece.anchorId}
                  className="flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE] p-6 transition-colors hover:border-[#5B0F1A]/55"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs font-semibold text-[#5C3924]">
                        {piece.badgeLabel}
                      </p>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3A1014]">
                      {piece.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#5C3924]">
                      {piece.subtitle}
                    </p>

                    {/* Creative / My thinking switch */}
                    <div
                      role="group"
                      aria-label={`View mode for ${piece.title}`}
                      className="mt-4 inline-flex border border-[#3A1014]/25 bg-[#F7EFE2] p-1"
                    >
                      <button
                        type="button"
                        aria-pressed={!isThinking}
                        onClick={() =>
                          setThinkingMode((prev) => ({ ...prev, [piece.id]: false }))
                        }
                        className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          !isThinking
                            ? 'bg-[#3A1014] text-[#E7CBA4]'
                            : 'text-[#422515] hover:text-[#3A1014]'
                        }`}
                      >
                        Creative
                      </button>
                      <button
                        type="button"
                        aria-pressed={isThinking}
                        onClick={() =>
                          setThinkingMode((prev) => ({ ...prev, [piece.id]: true }))
                        }
                        className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isThinking
                            ? 'bg-[#3A1014] text-[#E7CBA4]'
                            : 'text-[#422515] hover:text-[#3A1014]'
                        }`}
                      >
                        My thinking
                      </button>
                    </div>

                    {!isThinking ? (
                      <div key="creative" className="animate-panel-fade mt-5 space-y-4">
                        {piece.id === 'sample-carousel' && (
                          <div data-scroll-crop className="mx-auto aspect-[4/5] max-w-[240px] overflow-hidden border border-[#3A1014]/25">
                            <CarouselSlideIllustration
                              sceneType="cover"
                              headline="One scarf. Three plans."
                            />
                          </div>
                        )}

                        {piece.id === 'sample-reel' && (
                          <div data-scroll-crop className="mx-auto flex aspect-[9/16] max-h-[300px] w-full max-w-[180px] flex-col justify-between border border-[#3A1014]/35 bg-[#3A1014] p-4 text-[#E7CBA4]">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E7CBA4]/85">
                              Storyboard · 0–2s
                            </span>
                            <div className="my-auto text-center">
                              <div className="mx-auto mb-3 h-20 w-20 overflow-hidden arch-frame border border-[#A3713E]">
                                <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
                                  <BlockPrintPatternDefs id="sample-reel-thumb" />
                                  <rect width="80" height="80" fill="url(#sample-reel-thumb)" />
                                </svg>
                              </div>
                              <p className="font-serif text-base italic leading-snug">
                                “Would you wear this scarf three times in one day?”
                              </p>
                            </div>
                            <span className="text-[11px] text-[#E7CBA4]/80">
                              No video supplied · Concept frame
                            </span>
                          </div>
                        )}

                        {piece.id === 'sample-story-poll' && (
                          <div className="border border-[#3A1014]/30 bg-[#3A1014] p-4 text-[#E7CBA4]">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/85">
                              Monday Story Poll · Interactive Prototype
                            </p>
                            <p className="mt-2 font-serif text-lg font-medium">
                              Same beige shirt. One scarf. Which plan wins?
                            </p>
                            <div className="mt-3 space-y-2">
                              {POLL_OPTIONS.map((opt) => {
                                const isChosen = selectedPollOption === opt.id;
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    aria-pressed={isChosen}
                                    onClick={() => setSelectedPollOption(opt.id)}
                                    className={`w-full border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                                      isChosen
                                        ? 'border-[#E7CBA4] bg-[#E7CBA4] text-[#3A1014]'
                                        : 'border-[#A3713E]/60 bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              })}
                            </div>
                            <p className="mt-3 text-xs text-[#E7CBA4]/85">
                              {selectedPollOption
                                ? `Selected: "${
                                    POLL_OPTIONS.find((o) => o.id === selectedPollOption)?.label
                                  }" (Illustrative prototype — no live votes recorded)`
                                : 'Tap any option to preview the Story sticker flow.'}
                            </p>
                          </div>
                        )}

                        <div className="border-t border-[#A3713E]/25 pt-3">
                          <p className="text-xs font-semibold text-[#5C3924]">Caption</p>
                          <p className="mt-1 text-sm leading-relaxed text-[#422515]">
                            {piece.caption}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <dl key="thinking" className="animate-panel-fade mt-5 space-y-3 text-sm">
                        <div>
                          <dt className="font-semibold text-[#3A1014]">Audience Question</dt>
                          <dd className="mt-0.5 text-[#422515]">
                            {piece.thinking.audienceQuestion}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#3A1014]">Hook</dt>
                          <dd className="mt-0.5 text-[#422515]">{piece.thinking.hook}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#3A1014]">Format Choice</dt>
                          <dd className="mt-0.5 text-[#422515]">
                            {piece.thinking.formatChoice}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#3A1014]">Call to Action</dt>
                          <dd className="mt-0.5 text-[#422515]">
                            {piece.thinking.callToAction}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#3A1014]">One Success Metric</dt>
                          <dd className="mt-0.5 text-[#422515]">
                            {piece.thinking.successMetric}
                          </dd>
                        </div>
                        <div className="border-t border-[#A3713E]/25 pt-2 text-xs text-[#5C3924]">
                          {piece.thinking.authorshipNote}
                        </div>
                      </dl>
                    )}
                  </div>

                  <a
                    href={piece.deepLinkHref}
                    className="editorial-link-arrow mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
                  >
                    <span>{piece.deepLinkLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 / INSTAGRAM POST DESIGNS */}
      <section
        id="section-06-designs"
        aria-labelledby="designs-heading"
        data-spotlight-surface
        className="border-b border-[#A3713E]/30 bg-[#FBF6EE]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
              06 · Instagram Post Designs · {PORTFOLIO_DATA.brand.campaignBadge}
            </p>
            <h2
              id="designs-heading"
              data-split-flap
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              Five-slide styling carousel &amp;{' '}
              <em className="italic font-medium">companion feed posts</em>
            </h2>
          </div>

          {/* Swipeable 5-slide 4:5 Carousel */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 border border-[#A3713E]/40 bg-[#F7EFE2] p-6 lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-5">
              <div
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="One scarf, three plans five-slide Instagram carousel"
                onKeyDown={handleCarouselKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                data-scroll-crop
                className="relative mx-auto aspect-[4/5] w-full max-w-[360px] cursor-grab overflow-hidden border border-[#3A1014]/35 bg-[#FBF6EE] active:cursor-grabbing touch-pan-y"
              >
                <div
                  key={slides[activeSlide].slideNumber}
                  className={`h-full w-full ${
                    slideDirection === 'next' ? 'animate-slide-next' : 'animate-slide-prev'
                  }`}
                >
                  <CarouselSlideIllustration
                    sceneType={slides[activeSlide].sceneType}
                    headline={slides[activeSlide].headline}
                  />
                </div>
              </div>

              {/* Carousel Controls: Prev / Dots / Next */}
              <div className="mx-auto mt-4 flex max-w-[360px] items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goToPrevSlide}
                  aria-label="Previous carousel slide"
                  className="btn-press elastic-icon-btn inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
                  {slides.map((s, idx) => (
                    <button
                      key={s.slideNumber}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`Slide ${s.slideNumber}: ${s.headline}`}
                      onClick={() => {
                        setSlideDirection(idx >= activeSlide ? 'next' : 'prev');
                        setActiveSlide(idx);
                      }}
                      className={`h-2.5 transition-all ${
                        idx === activeSlide
                          ? 'w-6 bg-[#3A1014]'
                          : 'w-2.5 bg-[#A3713E]/45 hover:bg-[#A3713E]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goToNextSlide}
                  aria-label="Next carousel slide"
                  className="btn-press elastic-icon-btn inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div key={activeSlide} className="animate-panel-fade">
                <p className="text-sm font-semibold text-[#5C3924] tabular-nums">
                  {slides[activeSlide].beatLabel} ({activeSlide + 1} / {totalSlides})
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                  {slides[activeSlide].headline}
                </h3>
                <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-[#422515]">
                  {slides[activeSlide].subline}
                </p>
                <p className="mt-2 text-sm text-[#5C3924]">
                  Visual note: {slides[activeSlide].visualCaption}
                </p>
              </div>

              {/* Quick Beat List */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                {slides.map((s, idx) => (
                  <button
                    key={s.slideNumber}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`border px-2.5 py-2 text-left text-xs transition-colors ${
                      idx === activeSlide
                        ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                        : 'border-[#A3713E]/35 bg-[#FBF6EE] text-[#422515] hover:bg-[#EFE0C9]'
                    }`}
                  >
                    <span className="block font-semibold tabular-nums">0{s.slideNumber}</span>
                    <span className="block truncate">{s.beatLabel.split('·')[1]?.trim()}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-4 border-t border-[#A3713E]/30 pt-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    Instagram Caption
                  </h4>
                  <p className="mt-1.5 text-base leading-relaxed text-[#3A1014]">
                    “{PORTFOLIO_DATA.instagramDesigns.carouselCaption}”
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Why This Design
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#422515]">
                      {PORTFOLIO_DATA.instagramDesigns.carouselReason}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Alt Text
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#422515]">
                      {PORTFOLIO_DATA.instagramDesigns.carouselAltText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Companion 4:5 Posts: Print-Detail & Styling Question */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PORTFOLIO_DATA.instagramDesigns.companionPosts.map((post) => (
              <article
                key={post.id}
                id={post.anchorId}
                className="grid grid-cols-1 gap-6 border border-[#A3713E]/40 bg-[#F7EFE2] p-6 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <div data-scroll-crop className="aspect-[4/5] overflow-hidden border border-[#3A1014]/30">
                    <CompanionPostIllustration variant={post.variant} />
                  </div>
                </div>

                <div className="flex flex-col justify-between space-y-4 sm:col-span-7">
                  <div>
                    <p className="text-xs font-semibold text-[#5C3924]">{post.type}</p>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#422515]">
                      <strong className="font-semibold text-[#3A1014]">Caption: </strong>
                      {post.caption}
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-[#A3713E]/25 pt-3 text-xs leading-relaxed text-[#5C3924]">
                    <p>
                      <strong className="text-[#3A1014]">Design reason: </strong>
                      {post.designReason}
                    </p>
                    <p>
                      <strong className="text-[#3A1014]">Alt text: </strong>
                      {post.altText}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 07 / REELS & VIDEO CONTENT */}
      <section
        id="section-07-reels"
        aria-labelledby="reels-heading"
        className="border-b border-[#A3713E]/30 bg-[#F7EFE2]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-6 border-b border-[#A3713E]/35 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
                07 · Reels &amp; Video Content · {PORTFOLIO_DATA.reelStoryboard.statusLabel}
              </p>
              <h2
                id="reels-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
              >
                9:16 Transformation Reel{' '}
                <em className="italic font-medium">Storyboard</em>
              </h2>
              <p className="mt-2 text-base text-[#422515]">
                15-second pacing plan ({PORTFOLIO_DATA.reelStoryboard.aspectRatio}). Displayed as
                an editorial storyboard—no video clip supplied, so playback controls are omitted.
              </p>
            </div>

            {/* Opening Line A / B Switcher */}
            <div className="shrink-0">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                Compare 0–2s Opening Line
              </p>
              <div
                role="group"
                aria-label="Test opening line variation"
                className="inline-flex border border-[#3A1014]/30 bg-[#FBF6EE] p-1"
              >
                <button
                  type="button"
                  aria-pressed={reelHookVariant === 'A'}
                  onClick={() => setReelHookVariant('A')}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    reelHookVariant === 'A'
                      ? 'bg-[#3A1014] text-[#E7CBA4]'
                      : 'text-[#422515] hover:text-[#3A1014]'
                  }`}
                >
                  Line A · Question
                </button>
                <button
                  type="button"
                  aria-pressed={reelHookVariant === 'B'}
                  onClick={() => setReelHookVariant('B')}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    reelHookVariant === 'B'
                      ? 'bg-[#3A1014] text-[#E7CBA4]'
                      : 'text-[#422515] hover:text-[#3A1014]'
                  }`}
                >
                  Line B · Action
                </button>
              </div>
            </div>
          </div>

          <div
            key={reelHookVariant}
            className="animate-panel-fade mt-6 border border-[#A3713E]/35 bg-[#FBF6EE] p-4 sm:p-5"
          >
            <p className="text-sm font-semibold text-[#3A1014]">
              Active {activeOpeningLine.label}:{' '}
              <span className="font-serif text-lg italic">“{activeOpeningLine.text}”</span>
            </p>
            <p className="mt-1 text-sm text-[#422515]">{activeOpeningLine.rationale}</p>
          </div>

          {/* 5-Beat 9:16 Storyboard Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PORTFOLIO_DATA.reelStoryboard.beats.map((beat) => {
              const overlayText =
                beat.step === 1 && reelHookVariant === 'B' && beat.overlayOptionB
                  ? beat.overlayOptionB
                  : beat.overlayOptionA;

              return (
                <article
                  key={beat.step}
                  className="flex flex-col border border-[#A3713E]/40 bg-[#FBF6EE]"
                >
                  {/* 9:16 Storyboard Frame (No play button) */}
                  <div data-scroll-crop className="relative flex aspect-[9/16] max-h-[300px] flex-col justify-between overflow-hidden bg-[#3A1014] p-4 text-[#E7CBA4]">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="tabular-nums">{beat.timing}</span>
                      <span className="text-[#E7CBA4]/80">Storyboard</span>
                    </div>

                    <div className="my-auto text-center">
                      <div className="mx-auto mb-3 h-16 w-16 overflow-hidden arch-frame border border-[#A3713E] bg-[#E7CBA4]">
                        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                          <BlockPrintPatternDefs id={`reel-beat-${beat.step}`} />
                          <rect width="64" height="64" fill={`url(#reel-beat-${beat.step})`} />
                          {beat.sceneType === 'office' && (
                            <rect x="20" y="38" width="24" height="18" fill="#3A1014" rx="2" />
                          )}
                          {beat.sceneType === 'coffee' && (
                            <circle cx="32" cy="44" r="9" fill="#3A1014" />
                          )}
                          {beat.sceneType === 'dinner' && (
                            <polygon points="32,32 42,50 22,50" fill="#3A1014" />
                          )}
                        </svg>
                      </div>
                      <p className="font-serif text-base font-medium leading-snug text-[#E7CBA4]">
                        “{overlayText}”
                      </p>
                    </div>

                    <div className="border-t border-[#E7CBA4]/25 pt-2 text-[11px] font-medium text-[#E7CBA4]/85">
                      {beat.label}
                    </div>
                  </div>

                  {/* Shot direction */}
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Shot Direction
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                      {beat.shotDirection}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
