import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react';

export interface VedaTreatMockupScene {
  id: 'steps' | 'living-room' | 'floating';
  label: 'Sunlit steps' | 'Living room' | 'Floating laptops';
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

export interface VedaTreatCarouselSlide {
  slideNumber: number;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

export const VEDATREAT_ATTRIBUTION =
  'Website by Unixo Digital. Portfolio contribution shown here — launch graphics and mockup presentation.';

export const VEDATREAT_DESIGN_NOTE =
  'The green and cream homepage stays consistent as the scene changes. Sunlit steps bring out the laptop silhouette, the living room gives the screen a familiar scale, and the floating laptops show two parts of the page at once.';

export const VEDATREAT_MOCKUP_SCENES: VedaTreatMockupScene[] = [
  {
    id: 'steps',
    label: 'Sunlit steps',
    src: '/assets/vedatreat/vedatreat-steps.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-steps.jpg',
    alt: 'Laptop displaying the green and cream Veda Treat homepage resting on sunlit stone steps.',
    caption: 'Sunlit architectural steps highlight the crisp laptop silhouette and Ayurvedic hero banner.',
  },
  {
    id: 'living-room',
    label: 'Living room',
    src: '/assets/vedatreat/vedatreat-living-room.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-living-room.jpg',
    alt: 'Laptop showing the Veda Treat homepage open on a living room table beside a sofa and potted plant.',
    caption: 'An everyday living room setting places the homepage in familiar household scale.',
  },
  {
    id: 'floating',
    label: 'Floating laptops',
    src: '/assets/vedatreat/vedatreat-floating.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-floating.jpg',
    alt: 'Two angled white floating laptops displaying the Veda Treat hero screen and lower green trust-pillars section.',
    caption: 'Dual angled screens reveal both the top hero section and the lower brand story band simultaneously.',
  },
];

export const VEDATREAT_CAROUSEL_SLIDES: VedaTreatCarouselSlide[] = [
  {
    slideNumber: 1,
    src: '/assets/vedatreat/vedatreat-slide-01.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-slide-01.jpg',
    alt: 'Launch carousel slide 01: cover graphic showing both the Unixo Digital and Veda Treat logos with the laptop resting on sunlit steps.',
    caption: 'Slide 01 — Cover with both Unixo Digital and Veda Treat marks and the laptop on sunlit steps.',
  },
  {
    slideNumber: 2,
    src: '/assets/vedatreat/vedatreat-slide-02.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-slide-02.jpg',
    alt: 'Launch carousel slide 02: announcement reading Experience innovation! Vedatreat.com is live, crafted by Unixo Digital beneath the sunlit steps laptop mockup.',
    caption: 'Slide 02 — Launch announcement reading “Experience innovation! Vedatreat.com is live, crafted by Unixo Digital.”',
  },
  {
    slideNumber: 3,
    src: '/assets/vedatreat/vedatreat-slide-03.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-slide-03.jpg',
    alt: 'Launch carousel slide 03: living room laptop mockup paired with headline Elevate your digital presence Vedatreat.com by Unixo Digital is here!',
    caption: 'Slide 03 — Living room scene paired with “Elevate your digital presence. Vedatreat.com by Unixo Digital is here!”',
  },
  {
    slideNumber: 4,
    src: '/assets/vedatreat/vedatreat-slide-04.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-slide-04.jpg',
    alt: 'Launch carousel slide 04: laptop and tablet side by side on marble with headline Innovation unleashed! Vedatreat.com is live, thanks to Unixo Digital!',
    caption: 'Slide 04 — Laptop and tablet pairing reading “Innovation unleashed! Vedatreat.com is live, thanks to Unixo Digital!”',
  },
  {
    slideNumber: 5,
    src: '/assets/vedatreat/vedatreat-slide-05.webp',
    fallbackSrc: '/assets/vedatreat/vedatreat-slide-05.jpg',
    alt: 'Launch carousel slide 05: floating white laptops and closing copy reading Unixo Digital presents Vedatreat.com – where creativity meets functionality!',
    caption: 'Slide 05 — Closing slide with floating laptops reading “Unixo Digital presents Vedatreat.com – where creativity meets functionality!”',
  },
];

export const VEDATREAT_LAUNCH_PDF = {
  href: '/assets/vedatreat/vedatreat-launch.pdf',
  label: 'Open launch PDF · 5 pages',
};

interface LightboxItem {
  id: string;
  title: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

interface VedaTreatCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

export function VedaTreatCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: VedaTreatCaseStudyProps) {
  const [selectedSceneId, setSelectedSceneId] = useState<VedaTreatMockupScene['id']>('steps');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const carouselSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lightboxDragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeScene =
    VEDATREAT_MOCKUP_SCENES.find((s) => s.id === selectedSceneId) ?? VEDATREAT_MOCKUP_SCENES[0];
  const activeSlide = VEDATREAT_CAROUSEL_SLIDES[carouselIndex] ?? VEDATREAT_CAROUSEL_SLIDES[0];

  const allLightboxItems = useMemo<LightboxItem[]>(() => {
    return [
      ...VEDATREAT_MOCKUP_SCENES.map((scene) => ({
        id: `scene-${scene.id}`,
        title: `Device Mockup — ${scene.label}`,
        src: scene.src,
        fallbackSrc: scene.fallbackSrc,
        alt: scene.alt,
        caption: scene.caption,
      })),
      ...VEDATREAT_CAROUSEL_SLIDES.map((slide) => ({
        id: `slide-${slide.slideNumber}`,
        title: `Launch Carousel — Slide 0${slide.slideNumber} of ${VEDATREAT_CAROUSEL_SLIDES.length}`,
        src: slide.src,
        fallbackSrc: slide.fallbackSrc,
        alt: slide.alt,
        caption: slide.caption,
      })),
    ];
  }, []);

  const goPrevCarousel = useCallback(() => {
    setCarouselIndex((prev) => (prev === 0 ? VEDATREAT_CAROUSEL_SLIDES.length - 1 : prev - 1));
  }, []);

  const goNextCarousel = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % VEDATREAT_CAROUSEL_SLIDES.length);
  }, []);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const openLightbox = (id: string, trigger?: HTMLButtonElement | null) => {
    if (trigger) {
      lastTriggerRef.current = trigger;
    }
    const idx = allLightboxItems.findIndex((item) => item.id === id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeLightboxBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x + 28 }));
        } else {
          setLightboxIndex((prev) =>
            prev === null ? null : prev === 0 ? allLightboxItems.length - 1 : prev - 1,
          );
          setZoomLevel(1);
          setPanOffset({ x: 0, y: 0 });
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x - 28 }));
        } else {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allLightboxItems.length));
          setZoomLevel(1);
          setPanOffset({ x: 0, y: 0 });
        }
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoomLevel((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next === 1) setPanOffset({ x: 0, y: 0 });
          return next;
        });
      } else if (e.key === '0') {
        e.preventDefault();
        setZoomLevel(1);
        setPanOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, zoomLevel, closeLightbox, allLightboxItems.length]);

  const activeLightbox = lightboxIndex !== null ? allLightboxItems[lightboxIndex] : null;

  return (
    <div className="animate-case-study-enter motion-reduce:animate-none min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]">
      {/* Case Study Top Navigation Bar */}
      <div className="relative z-20 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy project link"
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#5C3105]" aria-hidden="true" />
                  <span className="hidden sm:inline">Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#3A1014] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main data-no-reveal="true" className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        <header className="border-b border-[#A3713E]/30 pb-6 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
            Digital Campaigns · Device Mockups
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#3A1014]">
                VEDA TREAT
              </h1>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#5C3924]">
                Website Launch Visuals
              </p>
            </div>

            <div className="text-xs sm:text-sm text-[#422515] sm:text-right">
              <p className="font-semibold text-[#3A1014]">3 Device Mockups · 5-Slide Carousel</p>
              <p className="text-xs text-[#5C3924]">Launch graphics by Shagun Singhal</p>
            </div>
          </div>

          <p className="mt-5 border-l-2 border-[#3A1014] bg-[#FBF6EE] px-4 py-3 text-sm font-medium text-[#3A1014]">
            {VEDATREAT_ATTRIBUTION}
          </p>

          <p className="mt-4 max-w-3xl text-base sm:text-[17px] leading-relaxed text-[#422515]">
            {VEDATREAT_DESIGN_NOTE}
          </p>
        </header>

        {/* Section 1: Wide Mockup Preview + Three-Option Scene Switcher */}
        <section aria-labelledby="vedatreat-mockups-heading" className="mt-9">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                Device Mockups
              </p>
              <h2
                id="vedatreat-mockups-heading"
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Three Launch Environments
              </h2>
            </div>

            <div
              role="group"
              aria-label="Choose device mockup scene"
              className="flex flex-wrap gap-2"
            >
              {VEDATREAT_MOCKUP_SCENES.map((scene) => {
                const active = activeScene.id === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSceneId(scene.id)}
                    className={`inline-flex min-h-[40px] items-center border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                        : 'border-[#A3713E]/45 bg-[#FBF6EE] text-[#3A1014] hover:border-[#3A1014] hover:bg-[#EFE0C9]'
                    }`}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          </div>

          <figure className="mt-5 border border-[#A3713E]/40 bg-[#FBF6EE] p-4 sm:p-6">
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#F7EFE2]">
              <img
                key={activeScene.id}
                src={activeScene.src}
                alt={activeScene.alt}
                referrerPolicy="no-referrer"
                loading="eager"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith(activeScene.fallbackSrc)) {
                    target.src = activeScene.fallbackSrc;
                  }
                }}
                className="h-full w-full object-contain block"
              />
            </div>

            <figcaption className="mt-4 flex flex-col gap-3 border-t border-[#A3713E]/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#3A1014]">{activeScene.label}</p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#422515]">{activeScene.caption}</p>
              </div>
              <button
                type="button"
                onClick={(e) => openLightbox(`scene-${activeScene.id}`, e.currentTarget)}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect full view</span>
              </button>
            </figcaption>
          </figure>
        </section>

        {/* Section 2: 5-Slide Launch Carousel (keyboard, swipe, Prev/Next, "1 of 5") + PDF link */}
        <section
          aria-labelledby="vedatreat-carousel-heading"
          className="mt-12 border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/25 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                Social Launch Sequence
              </p>
              <h2
                id="vedatreat-carousel-heading"
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Launch Carousel (5 Square Slides)
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                aria-live="polite"
                className="border border-[#A3713E]/35 bg-[#F7EFE2] px-3 py-1.5 font-mono text-xs font-semibold text-[#3A1014] tabular-nums"
              >
                {carouselIndex + 1} of {VEDATREAT_CAROUSEL_SLIDES.length}
              </span>

              <button
                type="button"
                onClick={goPrevCarousel}
                aria-label="Previous carousel slide"
                className="btn-press inline-flex min-h-[38px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={goNextCarousel}
                aria-label="Next carousel slide"
                className="btn-press inline-flex min-h-[38px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Carousel Focus Frame (supports Left/Right keyboard arrows and touch swipe) */}
          <div
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Veda Treat launch carousel slides"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goPrevCarousel();
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goNextCarousel();
              }
            }}
            onTouchStart={(e) => {
              if (e.touches.length !== 1) return;
              carouselSwipeStartRef.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            }}
            onTouchEnd={(e) => {
              if (!carouselSwipeStartRef.current || e.changedTouches.length !== 1) {
                carouselSwipeStartRef.current = null;
                return;
              }
              const dx = e.changedTouches[0].clientX - carouselSwipeStartRef.current.x;
              const dy = e.changedTouches[0].clientY - carouselSwipeStartRef.current.y;
              carouselSwipeStartRef.current = null;

              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                if (dx < 0) goNextCarousel();
                else goPrevCarousel();
              }
            }}
            className="mt-6 grid grid-cols-1 gap-6 focus:outline-2 focus:outline-[#3A1014] lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <div className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden border border-[#A3713E]/35 bg-[#F4F1EA] shadow-sm">
                <img
                  key={activeSlide.slideNumber}
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.endsWith(activeSlide.fallbackSrc)) {
                      target.src = activeSlide.fallbackSrc;
                    }
                  }}
                  className="h-full w-full object-contain block"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                  Slide 0{activeSlide.slideNumber} of 0{VEDATREAT_CAROUSEL_SLIDES.length}
                </p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                  {activeSlide.caption}
                </p>
              </div>

              {/* 5 Square Thumbnails for rapid jump */}
              <div>
                <p className="mb-2 text-xs font-semibold text-[#5C3924]">Jump to slide</p>
                <div className="grid grid-cols-5 gap-2">
                  {VEDATREAT_CAROUSEL_SLIDES.map((slide, idx) => {
                    const isActive = idx === carouselIndex;
                    return (
                      <button
                        key={slide.slideNumber}
                        type="button"
                        aria-pressed={isActive}
                        aria-label={`Show slide ${slide.slideNumber} of ${VEDATREAT_CAROUSEL_SLIDES.length}`}
                        onClick={() => setCarouselIndex(idx)}
                        className={`aspect-square overflow-hidden border p-0.5 transition-colors ${
                          isActive
                            ? 'border-[#3A1014] bg-[#3A1014]'
                            : 'border-[#A3713E]/35 bg-white hover:border-[#3A1014]'
                        }`}
                      >
                        <img
                          src={slide.src}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.src.endsWith(slide.fallbackSrc)) {
                              target.src = slide.fallbackSrc;
                            }
                          }}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#A3713E]/25 pt-4">
                <button
                  type="button"
                  onClick={(e) =>
                    openLightbox(`slide-${activeSlide.slideNumber}`, e.currentTarget)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom slide</span>
                </button>

                <a
                  href={VEDATREAT_LAUNCH_PDF.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{VEDATREAT_LAUNCH_PDF.label}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Footer */}
        <footer className="mt-10 flex flex-col gap-4 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              Project Scope
            </p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#422515]">
              Launch graphics and device mockup presentation created for the Vedatreat.com digital campaign.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackToProjects}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014] bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              <span>Collaborate</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>

      {/* Accessible Lightbox Portal */}
      {activeLightbox &&
        lightboxIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Lightbox viewer: ${activeLightbox.title}`}
            className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-xs"
            onClick={closeLightbox}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#1B1310] px-4 py-3 text-white sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-semibold text-[#E7CBA4] tabular-nums shrink-0">
                  {lightboxIndex + 1} of {allLightboxItems.length}
                </span>
                <span className="truncate font-serif text-sm sm:text-base font-semibold text-[#F7EFE2]">
                  {activeLightbox.title}
                </span>
                <span className="hidden md:inline text-xs text-[#E7CBA4]/80 tabular-nums shrink-0">
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex((prev) =>
                      prev === null ? null : prev === 0 ? allLightboxItems.length - 1 : prev - 1,
                    );
                    setZoomLevel(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Previous visual"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % allLightboxItems.length,
                    );
                    setZoomLevel(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Next visual"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel((z) => {
                      const next = Math.max(1, Number((z - 0.5).toFixed(2)));
                      if (next === 1) setPanOffset({ x: 0, y: 0 });
                      return next;
                    });
                  }}
                  disabled={zoomLevel <= 1}
                  aria-label="Zoom out"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
                >
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>-</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                  disabled={zoomLevel >= 2.5}
                  aria-label="Zoom in"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Reset zoom"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>

                <button
                  ref={closeLightboxBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/50 bg-[#3A1014] px-3 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div
              className={`relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8 ${
                zoomLevel > 1
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => {
                if (zoomLevel <= 1) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsDragging(true);
                lightboxDragStartRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  originX: panOffset.x,
                  originY: panOffset.y,
                };
              }}
              onPointerMove={(e) => {
                if (!isDragging || !lightboxDragStartRef.current) return;
                setPanOffset({
                  x: lightboxDragStartRef.current.originX + (e.clientX - lightboxDragStartRef.current.x),
                  y: lightboxDragStartRef.current.originY + (e.clientY - lightboxDragStartRef.current.y),
                });
              }}
              onPointerUp={(e) => {
                if (!isDragging) return;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {
                  // Ignore release error
                }
                setIsDragging(false);
                lightboxDragStartRef.current = null;
              }}
              onPointerCancel={() => {
                setIsDragging(false);
                lightboxDragStartRef.current = null;
              }}
            >
              <img
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                draggable={false}
                onClick={() => {
                  if (zoomLevel === 1) setZoomLevel(1.75);
                }}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith(activeLightbox.fallbackSrc)) {
                    target.src = activeLightbox.fallbackSrc;
                  }
                }}
                style={{
                  transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
                }}
                className="max-h-[76vh] max-w-full object-contain shadow-2xl transition-transform duration-150 ease-out motion-reduce:transition-none select-none"
              />
            </div>

            <div
              className="border-t border-white/15 bg-[#1B1310] px-4 py-2.5 text-center text-xs text-[#F7EFE2]/90"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-medium text-[#E7CBA4]">{activeLightbox.caption}</p>
              <p className="mt-1 text-[11px] text-[#E7CBA4]/75">
                Use Left / Right arrows to switch · + / - to zoom · Esc to close
              </p>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
