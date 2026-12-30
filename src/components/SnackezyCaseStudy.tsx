import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react';
import { resolveUploadedAsset } from '../utils/uploadedAssets';

export interface SnackezyYogurtView {
  id: 'front' | 'lid' | 'angled';
  label: 'Front' | 'Lid' | 'Angled';
  title: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

export interface SnackezyPackFormat {
  id: 'chips' | 'namkeen' | 'biscuit';
  label: string;
  title: string;
  assetFileName: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

export const SNACKEZY_LOGO = {
  src: '/assets/snackezy/snackezy-logo.webp',
  fallbackSrc: '/assets/snackezy/snackezy-logo.jpg',
  alt: 'SNACKEZY circular pink brand mark featuring a bite cut-out along the lower edge and a half-bitten white biscuit above crisp white lettering.',
};

export const SNACKEZY_BRIEF_QUESTION =
  'How can a snack brand stay recognisable when the shape of the pack changes?';

export const SNACKEZY_DESIGN_NOTE =
  'The pink circle carries the bite motif from the cup lid to the pouches and wrapper. Strawberries wrap around the white yogurt cup, while the same mark stands out against the blue namkeen pouch. On the clear biscuit wrapper, the biscuit itself becomes the background.';

export const SNACKEZY_YOGURT_VIEWS: SnackezyYogurtView[] = [
  {
    id: 'front',
    label: 'Front',
    title: 'Yogurt Cup — Front',
    src: '/assets/snackezy/snackezy-yogurt-front.webp',
    fallbackSrc: '/assets/snackezy/snackezy-yogurt-front.jpg',
    alt: 'Front view of the white SNACKEZY strawberry yogurt cup mockup featuring the pink bite-shaped mark above bold serif lettering and fresh strawberries.',
    caption: 'Front wrap pairing the pink bite mark with strawberry photography around the cup.',
  },
  {
    id: 'lid',
    label: 'Lid',
    title: 'Yogurt Cup — Lid',
    src: '/assets/snackezy/snackezy-yogurt-lid.webp',
    fallbackSrc: '/assets/snackezy/snackezy-yogurt-lid.jpg',
    alt: 'Top-down angled view of the SNACKEZY yogurt cup lid printed with the full pink bite-shaped brand mark.',
    caption: 'Printed pink bite emblem scaled across the textured foil pull-tab lid.',
  },
  {
    id: 'angled',
    label: 'Angled',
    title: 'Yogurt Cup — Angled',
    src: '/assets/snackezy/snackezy-yogurt-angled.webp',
    fallbackSrc: '/assets/snackezy/snackezy-yogurt-angled.jpg',
    alt: 'Tilted SNACKEZY strawberry yogurt cup mockup showing the pink bite-shaped mark on both the lid and cup front.',
    caption: 'Angled view showing how the lid seal and cup wrap work together as one piece.',
  },
];

export const SNACKEZY_PACK_FORMATS: SnackezyPackFormat[] = [
  {
    id: 'chips',
    label: 'Chips',
    title: 'Chips Pouch Mockup',
    assetFileName: 'snackezy-chips.webp',
    src: '/assets/snackezy/snackezy-chips.webp',
    fallbackSrc: '/assets/snackezy/snackezy-chips.jpg',
    alt: 'White SNACKEZY chips pouch mockup resting on a dark green surface against a warm yellow backdrop, featuring the pink bite mark above green packaging typography.',
    caption: 'Vertical foil pouch carrying the pink bite mark above bold green display typography.',
  },
  {
    id: 'namkeen',
    label: 'Namkeen',
    title: 'Namkeen Pouch Mockup',
    assetFileName: 'snackezy-namkeen.webp',
    src: '/assets/snackezy/snackezy-namkeen.webp',
    fallbackSrc: '/assets/snackezy/snackezy-namkeen.jpg',
    alt: 'SNACKEZY blue namkeen pouch mockup carrying the pink bite-shaped brand mark.',
    caption: 'Blue namkeen pouch pairing high-contrast savoury packaging with the pink circle mark.',
  },
  {
    id: 'biscuit',
    label: 'Biscuit',
    title: 'Biscuit Wrapper Mockup',
    assetFileName: 'snackezy-biscuit.webp',
    src: '/assets/snackezy/snackezy-biscuit.webp',
    fallbackSrc: '/assets/snackezy/snackezy-biscuit.jpg',
    alt: 'Clear SNACKEZY biscuit wrapper mockup where the baked biscuit acts as the natural background behind the pink brand mark.',
    caption: 'Transparent biscuit flow-pack where the biscuit itself creates the warm background behind the logo.',
  },
];

export function getAvailableSnackezyPacks(): SnackezyPackFormat[] {
  return SNACKEZY_PACK_FORMATS.filter((pack) => resolveUploadedAsset(pack.assetFileName).available);
}

interface LightboxSlide {
  id: string;
  title: string;
  category: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

interface SnackezyCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

export function SnackezyCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: SnackezyCaseStudyProps) {
  const [selectedYogurtId, setSelectedYogurtId] = useState<SnackezyYogurtView['id']>('front');
  const [copiedLink, setCopiedLink] = useState(false);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const lastFocusRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);

  const availablePacks = useMemo(() => getAvailableSnackezyPacks(), []);

  const allLightboxSlides = useMemo<LightboxSlide[]>(() => {
    const yogurtSlides: LightboxSlide[] = SNACKEZY_YOGURT_VIEWS.map((view) => ({
      id: `yogurt-${view.id}`,
      title: view.title,
      category: 'Yogurt Cup Study',
      src: view.src,
      fallbackSrc: view.fallbackSrc,
      alt: view.alt,
      caption: view.caption,
    }));

    const packSlides: LightboxSlide[] = availablePacks.map((pack) => ({
      id: `pack-${pack.id}`,
      title: pack.title,
      category: 'Pack Comparison',
      src: pack.src,
      fallbackSrc: pack.fallbackSrc,
      alt: pack.alt,
      caption: pack.caption,
    }));

    return [
      {
        id: 'snackezy-logo',
        title: 'SNACKEZY — Brand Mark',
        category: 'Primary Mark',
        src: SNACKEZY_LOGO.src,
        fallbackSrc: SNACKEZY_LOGO.fallbackSrc,
        alt: SNACKEZY_LOGO.alt,
        caption: SNACKEZY_BRIEF_QUESTION,
      },
      ...yogurtSlides,
      ...packSlides,
    ];
  }, [availablePacks]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeYogurt =
    SNACKEZY_YOGURT_VIEWS.find((view) => view.id === selectedYogurtId) ?? SNACKEZY_YOGURT_VIEWS[0];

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

  const openLightboxById = (id: string, trigger?: HTMLButtonElement | null) => {
    if (trigger) {
      lastFocusRef.current = trigger;
    }
    const idx = allLightboxSlides.findIndex((slide) => slide.id === id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    window.setTimeout(() => {
      lastFocusRef.current?.focus();
    }, 0);
  }, []);

  const goPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? allLightboxSlides.length - 1 : prev - 1;
    });
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, [allLightboxSlides.length]);

  const goNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % allLightboxSlides.length;
    });
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, [allLightboxSlides.length]);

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
          goPrevLightbox();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x - 28 }));
        } else {
          goNextLightbox();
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
  }, [lightboxIndex, zoomLevel, closeLightbox, goPrevLightbox, goNextLightbox]);

  const activeLightbox = lightboxIndex !== null ? allLightboxSlides[lightboxIndex] : null;

  return (
    <div className="animate-case-study-enter motion-reduce:animate-none min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]">
      {/* Top Sub-Navigation Bar */}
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
        {/* Opening Header */}
        <header className="border-b border-[#A3713E]/30 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
            Packaging Design · Brand Applications
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#3A1014]">
                SNACKEZY
              </h1>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#5C3924]">
                Food Packaging Mockups
              </p>
            </div>

            <div className="text-xs sm:text-sm text-[#422515] sm:text-right">
              <p className="font-semibold text-[#3A1014]">Packaging mockup series by Shagun Singhal</p>
              <p className="text-xs text-[#5C3924]">Concept mockups · Brand mark &amp; pack studies</p>
            </div>
          </div>

          {/* Modest-sized Logo (keeps 500 px artwork crisp) + Brief & Design Note */}
          <div className="mt-8 grid grid-cols-1 gap-6 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-7 md:grid-cols-12 md:items-center">
            <div className="flex justify-center md:col-span-4 lg:col-span-3">
              <button
                type="button"
                onClick={(e) => openLightboxById('snackezy-logo', e.currentTarget)}
                aria-label="Inspect full view of the SNACKEZY brand mark"
                className="group relative aspect-square w-full max-w-[180px] overflow-hidden border border-[#A3713E]/35 bg-[#FBF9F6] p-2 transition-colors hover:border-[#3A1014]"
              >
                <img
                  src={SNACKEZY_LOGO.src}
                  alt={SNACKEZY_LOGO.alt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.endsWith(SNACKEZY_LOGO.fallbackSrc)) {
                      target.src = SNACKEZY_LOGO.fallbackSrc;
                    }
                  }}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </button>
            </div>

            <div className="space-y-4 md:col-span-8 lg:col-span-9">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                  The Design Question
                </p>
                <h2 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
                  “{SNACKEZY_BRIEF_QUESTION}”
                </h2>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                  Design Note
                </p>
                <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#422515]">
                  {SNACKEZY_DESIGN_NOTE}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Yogurt Cup Multi-Angle Viewer (Three Still Views — No Simulated Spin) */}
        <section aria-labelledby="snackezy-yogurt-heading" className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                Packaging Study 01
              </p>
              <h2
                id="snackezy-yogurt-heading"
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Yogurt Cup Mockups
              </h2>
            </div>

            <div
              role="group"
              aria-label="Select yogurt cup mockup view"
              className="flex flex-wrap gap-2"
            >
              {SNACKEZY_YOGURT_VIEWS.map((view) => {
                const active = activeYogurt.id === view.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedYogurtId(view.id)}
                    className={`inline-flex min-h-[40px] items-center border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                        : 'border-[#A3713E]/45 bg-[#FBF6EE] text-[#3A1014] hover:border-[#3A1014] hover:bg-[#EFE0C9]'
                    }`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border border-[#A3713E]/40 bg-[#FBF6EE] p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-9">
                <div className="relative flex aspect-[16/13] w-full items-center justify-center overflow-hidden bg-[#F7EFE2] p-1 sm:p-2">
                  {/* A132: Moving soft desk shadow during packaging turntable view switches */}
                  <div
                    key={`shadow-${activeYogurt.id}`}
                    aria-hidden="true"
                    data-testid="snackezy-turntable-shadow"
                    className="animate-turntable-shadow pointer-events-none absolute bottom-5 left-1/2 h-5 w-1/2 -translate-x-1/2 rounded-full bg-[#3A1014]/20 blur-md"
                  />
                  <img
                    key={activeYogurt.id}
                    src={activeYogurt.src}
                    alt={activeYogurt.alt}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.endsWith(activeYogurt.fallbackSrc)) {
                        target.src = activeYogurt.fallbackSrc;
                      }
                    }}
                    className="relative z-10 h-full w-full object-contain block"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 border border-[#5B0F1A]/25 bg-[#FBF6EE]/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5B0F1A]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C83E4D]" />
                    <span>{activeYogurt.label}</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-5 lg:col-span-3">
                {/* Labelled thumbnail switcher */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 lg:grid-cols-1">
                  {SNACKEZY_YOGURT_VIEWS.map((view) => {
                    const active = activeYogurt.id === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        aria-pressed={active}
                        aria-label={`View yogurt cup: ${view.label}`}
                        onClick={() => setSelectedYogurtId(view.id)}
                        className={`group flex min-w-0 flex-col items-center justify-center gap-1.5 border p-2 text-center transition-colors lg:flex-row lg:justify-start lg:gap-3 lg:text-left ${
                          active
                            ? 'border-[#3A1014] bg-[#F7EFE2]'
                            : 'border-[#A3713E]/30 bg-white/70 hover:border-[#3A1014]/60'
                        }`}
                      >
                        <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden border border-[#A3713E]/25 bg-[#F7EFE2]">
                          <img
                            src={view.src}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (!target.src.endsWith(view.fallbackSrc)) {
                                target.src = view.fallbackSrc;
                              }
                            }}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="min-w-0 truncate text-xs font-semibold text-[#3A1014]">
                          {view.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-[#A3713E]/25 pt-4">
                  <p className="text-xs font-semibold text-[#3A1014]">{activeYogurt.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#422515]">
                    {activeYogurt.caption}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => openLightboxById(`yogurt-${activeYogurt.id}`, e.currentTarget)}
                    className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom mockup</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Below Yogurt Viewer: Additional Pack Mockups for Side-by-Side Format Comparison */}
        {availablePacks.length > 0 && (
          <section aria-labelledby="snackezy-packs-heading" className="mt-12">
            <div className="border-b border-[#A3713E]/30 pb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                Packaging Study 02
              </p>
              <h2
                id="snackezy-packs-heading"
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Pack Format Comparison
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#5C3924]">
                Carrying the same circular bite mark across pouches and wrappers.
              </p>
            </div>

            <div
              className={`mt-6 grid grid-cols-1 gap-6 ${
                availablePacks.length === 1
                  ? 'max-w-2xl'
                  : availablePacks.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
              }`}
            >
              {availablePacks.map((pack) => (
                <article
                  key={pack.id}
                  data-snackezy-pack={pack.id}
                  className="flex flex-col border border-[#A3713E]/35 bg-[#FBF6EE]"
                >
                  <button
                    type="button"
                    onClick={(e) => openLightboxById(`pack-${pack.id}`, e.currentTarget)}
                    aria-label={`Open full view for ${pack.title}`}
                    className={`group block w-full overflow-hidden border-b border-[#A3713E]/25 bg-[#F7EFE2] ${
                      availablePacks.length === 1 ? 'aspect-[1600/1524]' : 'aspect-square'
                    }`}
                  >
                    <img
                      src={pack.src}
                      alt={pack.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.endsWith(pack.fallbackSrc)) {
                          target.src = pack.fallbackSrc;
                        }
                      }}
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C3924]">
                        {pack.label}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                        {pack.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#422515]">
                        {pack.caption}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#A3713E]/20 pt-3">
                      <button
                        type="button"
                        onClick={(e) => openLightboxById(`pack-${pack.id}`, e.currentTarget)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect mockup</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Quiet Scope Footer */}
        <footer className="mt-10 flex flex-col gap-4 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              Project Scope
            </p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#422515]">
              Visual identity and packaging mockup presentation demonstrating mark consistency across pack shapes.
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

      {/* Portal Lightbox */}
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
                  {lightboxIndex + 1} of {allLightboxSlides.length}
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
                  onClick={goPrevLightbox}
                  aria-label="Previous mockup"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNextLightbox}
                  aria-label="Next mockup"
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
                dragStartRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  originX: panOffset.x,
                  originY: panOffset.y,
                };
              }}
              onPointerMove={(e) => {
                if (!isDragging || !dragStartRef.current) return;
                setPanOffset({
                  x: dragStartRef.current.originX + (e.clientX - dragStartRef.current.x),
                  y: dragStartRef.current.originY + (e.clientY - dragStartRef.current.y),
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
                dragStartRef.current = null;
              }}
              onPointerCancel={() => {
                setIsDragging(false);
                dragStartRef.current = null;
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
              <p className="font-medium text-[#E7CBA4]">
                {activeLightbox.category} · {activeLightbox.caption}
              </p>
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
