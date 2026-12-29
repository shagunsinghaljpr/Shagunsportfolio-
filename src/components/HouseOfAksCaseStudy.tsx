import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  MoveHorizontal,
  RotateCcw,
  X,
} from 'lucide-react';

export interface HouseOfAksTreatment {
  id: 'with-copy' | 'image-only';
  label: 'With copy' | 'Image only';
  title: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

export const HOUSE_OF_AKS_DESIGN_NOTE =
  'The open space between the standing figures gives the headline a natural home. The rose lettering picks up the colour of the sarees, and the smaller line of white type sits above the seated figure.';

export const HOUSE_OF_AKS_TREATMENTS: HouseOfAksTreatment[] = [
  {
    id: 'with-copy',
    label: 'With copy',
    title: 'Campaign Layout — With Copy (Lustrous Legacy)',
    src: '/assets/house-of-aks/aks-lustrous-legacy.webp',
    fallbackSrc: '/assets/house-of-aks/aks-lustrous-legacy.jpg',
    alt: 'House of Aks 1280 × 800 campaign banner featuring three draped silk saree poses around a central rose headline reading Lustrous Legacy — Banarasi silk, the fabric of timeless opulence.',
    caption:
      'Campaign banner with the rose “Lustrous Legacy” headline, subhead copy, and House of Aks mark.',
  },
  {
    id: 'image-only',
    label: 'Image only',
    title: 'Image-Led Layout — Without Copy',
    src: '/assets/house-of-aks/aks-image-led.webp',
    fallbackSrc: '/assets/house-of-aks/aks-image-led.jpg',
    alt: 'House of Aks 1280 × 800 image-led banner showing models draped in rose and gold Banarasi silk sarees against a warm umber studio ground with only the House of Aks logo in the top corner.',
    caption:
      'Image-led composition leaving the centre brown canvas clear with only the House of Aks emblem.',
  },
];

interface HouseOfAksCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

export function HouseOfAksCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: HouseOfAksCaseStudyProps) {
  // Default / open on campaign version ("With copy" = 100% revealed)
  const [splitPercent, setSplitPercent] = useState<number>(100);
  const [isDividerDragging, setIsDividerDragging] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isLightboxDragging, setIsLightboxDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const lightboxDragRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const campaignTreatment = HOUSE_OF_AKS_TREATMENTS[0];
  const imageLedTreatment = HOUSE_OF_AKS_TREATMENTS[1];

  const activeModeLabel: 'With copy' | 'Image only' | 'Split comparison' =
    splitPercent >= 98 ? 'With copy' : splitPercent <= 2 ? 'Image only' : 'Split comparison';

  const activeCaption =
    splitPercent >= 50 ? campaignTreatment.caption : imageLedTreatment.caption;

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.round(Math.min(100, Math.max(0, rawPct)));
    setSplitPercent(clamped);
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

  const openLightbox = (index: number, trigger?: HTMLButtonElement | null) => {
    if (trigger) {
      lastTriggerRef.current = trigger;
    }
    setLightboxIndex(index);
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
            prev === null ? null : prev === 0 ? HOUSE_OF_AKS_TREATMENTS.length - 1 : prev - 1,
          );
          setZoomLevel(1);
          setPanOffset({ x: 0, y: 0 });
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x - 28 }));
        } else {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % HOUSE_OF_AKS_TREATMENTS.length,
          );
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
  }, [lightboxIndex, zoomLevel, closeLightbox]);

  const activeLightbox =
    lightboxIndex !== null ? HOUSE_OF_AKS_TREATMENTS[lightboxIndex] : null;

  return (
    <div className="animate-case-study-enter motion-reduce:animate-none min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]">
      {/* Sub-Navigation Bar */}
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
        <header className="border-b border-[#A3713E]/30 pb-6 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
            Fashion Advertising · Banner Design
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#3A1014]">
                HOUSE OF AKS
              </h1>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#5C3924]">
                Lustrous Legacy
              </p>
            </div>

            <div className="text-xs sm:text-sm text-[#422515] sm:text-right">
              <p className="font-semibold text-[#3A1014]">Banner &amp; typography design by Shagun Singhal</p>
              <p className="text-xs text-[#5C3924] tabular-nums">
                Two 1280 × 800 banners · 8:5 format
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-base sm:text-[17px] leading-relaxed text-[#422515]">
            {HOUSE_OF_AKS_DESIGN_NOTE}
          </p>
        </header>

        {/* Interactive 8:5 Banner Comparison Frame */}
        <section aria-labelledby="aks-comparison-heading" className="mt-9">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                Banner Comparison (8:5)
              </p>
              <h2
                id="aks-comparison-heading"
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Image-Led vs Campaign Layout
              </h2>
            </div>

            {/* Primary Toggle Buttons + Quick Midpoint Split */}
            <div
              role="group"
              aria-label="Banner layout toggle"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={splitPercent <= 2}
                onClick={() => setSplitPercent(0)}
                className={`inline-flex min-h-[40px] items-center border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  splitPercent <= 2
                    ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                    : 'border-[#A3713E]/45 bg-[#FBF6EE] text-[#3A1014] hover:border-[#3A1014] hover:bg-[#EFE0C9]'
                }`}
              >
                Image only
              </button>

              <button
                type="button"
                aria-pressed={splitPercent > 2 && splitPercent < 98}
                onClick={() => setSplitPercent(50)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  splitPercent > 2 && splitPercent < 98
                    ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                    : 'border-[#A3713E]/45 bg-[#FBF6EE] text-[#3A1014] hover:border-[#3A1014] hover:bg-[#EFE0C9]'
                }`}
              >
                <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>50 / 50 Split</span>
              </button>

              <button
                type="button"
                aria-pressed={splitPercent >= 98}
                onClick={() => setSplitPercent(100)}
                className={`inline-flex min-h-[40px] items-center border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  splitPercent >= 98
                    ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                    : 'border-[#A3713E]/45 bg-[#FBF6EE] text-[#3A1014] hover:border-[#3A1014] hover:bg-[#EFE0C9]'
                }`}
              >
                With copy
              </button>
            </div>
          </div>

          <figure className="mt-5 border border-[#A3713E]/40 bg-[#FBF6EE] p-4 sm:p-6">
            {/* Single 8:5 Stage: Aligned Layers Clipped via clip-path without resizing either image */}
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsDividerDragging(true);
                updateSplitFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDividerDragging) return;
                updateSplitFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                if (!isDividerDragging) return;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {
                  // Ignore release error
                }
                setIsDividerDragging(false);
              }}
              onPointerCancel={() => setIsDividerDragging(false)}
              className="group relative aspect-[8/5] w-full overflow-hidden border border-[#A3713E]/30 bg-[#3B261C] select-none touch-none cursor-ew-resize"
            >
              {/* Base aligned layer: Image-only layout */}
              <img
                src={imageLedTreatment.src}
                alt={imageLedTreatment.alt}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith(imageLedTreatment.fallbackSrc)) {
                    target.src = imageLedTreatment.fallbackSrc;
                  }
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain block"
              />

              {/* Aligned top layer: Campaign layout (clipped horizontally — zero resize/reflow) */}
              <img
                src={campaignTreatment.src}
                alt={campaignTreatment.alt}
                draggable={false}
                referrerPolicy="no-referrer"
                style={{
                  clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                }}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith(campaignTreatment.fallbackSrc)) {
                    target.src = campaignTreatment.fallbackSrc;
                  }
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain block"
              />

              {/* Vertical Divider Line + Accessible Keyboard Slider Handle */}
              <div
                style={{ left: `${splitPercent}%` }}
                className={`pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 ${
                  splitPercent > 1 && splitPercent < 99 ? 'bg-[#E7CBA4]/95 shadow' : 'bg-transparent'
                }`}
              >
                <button
                  type="button"
                  role="slider"
                  aria-label="Comparison divider between With copy and Image only banners"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={splitPercent}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    stageRef.current?.setPointerCapture?.(e.pointerId);
                    setIsDividerDragging(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setSplitPercent((v) => Math.max(0, v - 5));
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setSplitPercent((v) => Math.min(100, v + 5));
                    } else if (e.key === 'Home') {
                      e.preventDefault();
                      setSplitPercent(0);
                    } else if (e.key === 'End') {
                      e.preventDefault();
                      setSplitPercent(100);
                    }
                  }}
                  className={`pointer-events-auto absolute top-1/2 left-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#3A1014] bg-[#FBF6EE] text-[#3A1014] shadow-md transition-opacity focus:opacity-100 focus:outline-2 focus:outline-[#E7CBA4] ${
                    splitPercent <= 2
                      ? 'translate-x-1 opacity-0'
                      : splitPercent >= 98
                        ? '-translate-x-10 opacity-0'
                        : '-translate-x-1/2 opacity-100'
                  }`}
                >
                  <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Readable caption placed cleanly below image */}
            <figcaption className="mt-4 flex flex-col gap-3 border-t border-[#A3713E]/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#3A1014]">
                  Active view: {activeModeLabel} ({splitPercent}% reveal)
                </p>
                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#422515]">
                  {activeCaption}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => openLightbox(splitPercent >= 50 ? 0 : 1, e.currentTarget)}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect full banner</span>
              </button>
            </figcaption>
          </figure>
        </section>

        {/* Quiet Scope Footer */}
        <footer className="mt-10 flex flex-col gap-4 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              Project Scope
            </p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#422515]">
              Two 1280 × 800 Banarasi silk banner treatments comparing typography placement against the clean photographic composition.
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
                  {lightboxIndex + 1} of {HOUSE_OF_AKS_TREATMENTS.length}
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
                      prev === null ? null : prev === 0 ? HOUSE_OF_AKS_TREATMENTS.length - 1 : prev - 1,
                    );
                    setZoomLevel(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Previous banner"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % HOUSE_OF_AKS_TREATMENTS.length,
                    );
                    setZoomLevel(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Next banner"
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
                  ? isLightboxDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => {
                if (zoomLevel <= 1) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsLightboxDragging(true);
                lightboxDragRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  originX: panOffset.x,
                  originY: panOffset.y,
                };
              }}
              onPointerMove={(e) => {
                if (!isLightboxDragging || !lightboxDragRef.current) return;
                setPanOffset({
                  x: lightboxDragRef.current.originX + (e.clientX - lightboxDragRef.current.x),
                  y: lightboxDragRef.current.originY + (e.clientY - lightboxDragRef.current.y),
                });
              }}
              onPointerUp={(e) => {
                if (!isLightboxDragging) return;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {
                  // Ignore release error
                }
                setIsLightboxDragging(false);
                lightboxDragRef.current = null;
              }}
              onPointerCancel={() => {
                setIsLightboxDragging(false);
                lightboxDragRef.current = null;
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
                className="max-h-[76vh] max-w-full aspect-[8/5] object-contain shadow-2xl transition-transform duration-150 ease-out motion-reduce:transition-none select-none"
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
