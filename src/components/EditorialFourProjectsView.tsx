import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  FROSTED_EDGE_DATA,
  LANGUAGES_CAROUSEL_DATA,
  MAAZA_VIDEO_DATA,
  SPA_BROCHURE_DATA,
  buildMediaAssetUrl,
  clampPageIndex,
  formatSimpleCounter,
  formatVideoTime,
  stepPageIndex,
  type EditorialFourSlug,
  type EditorialPdfPage,
} from '../data/editorialFourProjectsData';
import {
  computeCounterRollDirection,
  computeFocalZoomPan,
  computeRailScrollLeft,
} from '../utils/viewerMath';

interface EditorialFourProjectsViewProps {
  projectSlug: EditorialFourSlug;
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 2.5;
const ZOOM_STEP = 0.5;

function clampZoom(z: number): number {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Number(z.toFixed(2))));
}

/**
 * Shared accessible fullscreen image lightbox with zoom, pan, keyboard arrows,
 * Escape close, and exact focus return to the trigger button.
 */
function PdfPageLightbox({
  items,
  activeIndex,
  counterPrefix = '',
  onChangeIndex,
  onClose,
}: {
  items: EditorialPdfPage[];
  activeIndex: number;
  counterPrefix?: string;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}) {
  const item = items[clampPageIndex(activeIndex, items.length)];
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const zoomAreaRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const applyLightboxZoom = useCallback(
    (nextZoom: number, clientX?: number, clientY?: number) => {
      const clamped = clampZoom(nextZoom);
      if (clamped <= 1) {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        return;
      }
      const el = zoomAreaRef.current;
      if (el && clientX !== undefined && clientY !== undefined) {
        const rect = el.getBoundingClientRect();
        setPan((prev) => computeFocalZoomPan(clientX, clientY, rect, zoom, clamped, prev));
      }
      setZoom(clamped);
    },
    [zoom],
  );

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLoadError(false);
  }, [activeIndex]);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (zoom > 1) {
          setPan((p) => ({ ...p, x: p.x + 32 }));
        } else if (activeIndex > 0) {
          onChangeIndex(activeIndex - 1);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoom > 1) {
          setPan((p) => ({ ...p, x: p.x - 32 }));
        } else if (activeIndex < items.length - 1) {
          onChangeIndex(activeIndex + 1);
        }
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((z) => clampZoom(z + ZOOM_STEP));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom((z) => {
          const next = clampZoom(z - ZOOM_STEP);
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, zoom, onChangeIndex, onClose]);

  if (!item || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen view: ${item.label}`}
      className="fixed inset-0 z-[110] flex flex-col bg-black/94 text-[#F7F3EE]"
      onClick={onClose}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-[#1B1310] px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-semibold text-[#E7CBA4] tabular-nums shrink-0">
            {formatSimpleCounter(activeIndex, items.length, counterPrefix)}
          </span>
          <span className="truncate font-serif text-sm sm:text-base font-semibold text-[#F7F3EE]">
            {item.label}
          </span>
          <span className="hidden md:inline font-mono text-xs text-[#E7CBA4]/80 tabular-nums shrink-0">
            {Math.round(zoom * 100)}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
          {items.length > 1 && (
            <>
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => onChangeIndex(stepPageIndex(activeIndex, 'prev', items.length))}
                aria-label="Previous page"
                className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                type="button"
                disabled={activeIndex === items.length - 1}
                onClick={() => onChangeIndex(stepPageIndex(activeIndex, 'next', items.length))}
                aria-label="Next page"
                className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              setZoom((z) => {
                const next = clampZoom(z - ZOOM_STEP);
                if (next === 1) setPan({ x: 0, y: 0 });
                return next;
              });
            }}
            disabled={zoom <= ZOOM_MIN}
            aria-label="Zoom out"
            className="inline-flex min-h-[36px] items-center justify-center border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
            disabled={zoom >= ZOOM_MAX}
            aria-label="Zoom in"
            className="inline-flex min-h-[36px] items-center justify-center border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {zoom > 1 && (
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset zoom"
              className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen view"
            className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/60 bg-[#5B0F1A] px-3 py-1 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>

      <div
        ref={zoomAreaRef}
        data-focal-zoom-area
        className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6 select-none"
        style={{ cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in', touchAction: zoom > 1 ? 'none' : 'pan-y' }}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (zoom > 1) applyLightboxZoom(1);
          else applyLightboxZoom(1.75, e.clientX, e.clientY);
        }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          dragRef.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y };
        }}
        onPointerMove={(e) => {
          if (!dragging || !dragRef.current) return;
          setPan({
            x: dragRef.current.ox + (e.clientX - dragRef.current.x),
            y: dragRef.current.oy + (e.clientY - dragRef.current.y),
          });
        }}
        onPointerUp={(e) => {
          if (!dragging) return;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
          setDragging(false);
          dragRef.current = null;
        }}
        onTouchStart={(e) => {
          if (zoom > 1 || e.touches.length !== 1) return;
          touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (zoom > 1 || !touchRef.current || e.changedTouches.length !== 1) {
            touchRef.current = null;
            return;
          }
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          const dy = e.changedTouches[0].clientY - touchRef.current.y;
          touchRef.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0 && activeIndex < items.length - 1) onChangeIndex(activeIndex + 1);
            if (dx > 0 && activeIndex > 0) onChangeIndex(activeIndex - 1);
          }
        }}
      >
        {loadError ? (
          <div className="border border-white/25 bg-[#241A16] p-6 text-center text-sm">
            Preview image could not be loaded. Please use “Open original PDF” on the project page.
          </div>
        ) : (
          <img
            src={buildMediaAssetUrl(item.previewFile)}
            alt={item.alt}
            draggable={false}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            onError={() => setLoadError(true)}
            className="max-h-[82vh] max-w-[94vw] object-contain motion-reduce:transition-none"
          />
        )}
      </div>
    </div>,
    document.body,
  );
}

/**
 * Fallback panel when an inline preview image fails to load, always pointing to the real PDF.
 */
function PdfPreviewFallback({
  pdfUrl,
  label,
}: {
  pdfUrl: string;
  label: string;
}) {
  return (
    <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-[#EFE7DB] p-6 text-center text-[#422515]">
      <FileText className="h-8 w-8 text-[#5B0F1A]" aria-hidden="true" />
      <p className="font-serif text-lg font-semibold text-[#5B0F1A]">
        Inline preview unavailable for {label}
      </p>
      <p className="max-w-sm text-xs leading-relaxed text-[#5C3924]">
        You can open the complete original PDF directly in a new tab.
      </p>
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014]"
      >
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Open original PDF</span>
      </a>
    </div>
  );
}

/**
 * 1. The World Speaks More Than English — 6-slide portrait educational carousel
 *    No auto-advance, no enrolment link, controls strictly outside artwork.
 */
function LanguagesCarouselViewer() {
  const data = LANGUAGES_CAROUSEL_DATA;
  const pdfUrl = buildMediaAssetUrl(data.sourceFile);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevIndexRef = useRef<number>(0);

  const rollDir = computeCounterRollDirection(prevIndexRef.current, activeIndex);
  useEffect(() => {
    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  const activeSlide = data.slides[activeIndex];

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
    window.setTimeout(() => triggerBtnRef.current?.focus(), 0);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (lightboxOpen) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((i) => stepPageIndex(i, 'prev', data.slides.length));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((i) => stepPageIndex(i, 'next', data.slides.length));
    }
  };

  return (
    <section
      aria-labelledby="languages-viewer-heading"
      onKeyDown={handleKeyDown}
      ref={containerRef}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
            {data.categoryHeading}
          </p>
          <h2 id="languages-viewer-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]">
            Six-Slide Carousel Sequence
          </h2>
        </div>

        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A]/45 bg-[#FBF6EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open original PDF</span>
          <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
        </a>
      </div>

      <div className="mx-auto max-w-[540px]">
        {/* Artwork frame — strictly zero overlaid controls */}
        <div
          className="border border-[#A3713E]/45 bg-[#FBF6EE] p-3 sm:p-4"
          onTouchStart={(e) => {
            if (e.touches.length !== 1) return;
            touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current || e.changedTouches.length !== 1) {
              touchStartRef.current = null;
              return;
            }
            const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
            const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
            touchStartRef.current = null;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              setActiveIndex((i) => stepPageIndex(i, dx < 0 ? 'next' : 'prev', data.slides.length));
            }
          }}
        >
          <button
            ref={triggerBtnRef}
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open slide ${activeSlide.pageNumber} of ${data.slides.length} fullscreen: ${activeSlide.label}`}
            style={{ aspectRatio: activeSlide.aspectRatioCss }}
            className="block w-full overflow-hidden bg-[#EFE7DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A]"
          >
            {failedPages[activeSlide.pageNumber] ? (
              <PdfPreviewFallback pdfUrl={pdfUrl} label={`Slide ${activeSlide.pageNumber}`} />
            ) : (
              <img
                key={activeSlide.previewFile}
                src={buildMediaAssetUrl(activeSlide.previewFile)}
                alt={activeSlide.alt}
                loading={activeSlide.pageNumber === 1 ? 'eager' : 'lazy'}
                decoding="async"
                onError={() =>
                  setFailedPages((prev) => ({ ...prev, [activeSlide.pageNumber]: true }))
                }
                className="animate-curtain-split h-full w-full object-contain"
              />
            )}
          </button>
        </div>

        {/* Navigation and caption strictly outside the artwork */}
        <div className="mt-4 space-y-4 border border-[#A3713E]/35 bg-[#FBF6EE] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                aria-live="polite"
                data-carousel-counter
                className="inline-flex items-baseline overflow-hidden font-mono text-sm font-semibold text-[#5B0F1A] tabular-nums"
              >
                <span
                  key={activeIndex}
                  className={
                    rollDir === 'up'
                      ? 'animate-counter-roll-up'
                      : rollDir === 'down'
                        ? 'animate-counter-roll-down'
                        : 'inline-block'
                  }
                >
                  {activeIndex + 1}
                </span>
                <span>&nbsp;of {data.slides.length}</span>
              </span>
              {/* A133: Six-leaf paper accordion index synced with A86 */}
              <div
                aria-hidden="true"
                data-testid="a133-six-leaf-accordion"
                className="flex items-center gap-[3px]"
              >
                {data.slides.map((s, idx) => {
                  const isActiveLeaf = idx === activeIndex;
                  return (
                    <span
                      key={s.pageNumber}
                      style={{
                        transform: isActiveLeaf
                          ? `perspective(80px) rotateY(${rollDir === 'down' ? -18 : 18}deg) scaleY(1.22)`
                          : 'perspective(80px) rotateY(0deg) scaleY(1)',
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease',
                      }}
                      className={`h-4 w-2 rounded-[1px] border ${
                        isActiveLeaf
                          ? 'border-[#5B0F1A] bg-[#5B0F1A]'
                          : idx < activeIndex
                            ? 'border-[#A3713E]/60 bg-[#E7CBA4]'
                            : 'border-[#B79E8C]/70 bg-[#F7F3EE]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => stepPageIndex(i, 'prev', data.slides.length))}
                aria-label="Previous slide"
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#5B0F1A]/40 bg-[#F7F3EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={activeIndex === data.slides.length - 1}
                onClick={() => setActiveIndex((i) => stepPageIndex(i, 'next', data.slides.length))}
                aria-label="Next slide"
                className="inline-flex min-h-[40px] items-center gap-1 bg-[#5B0F1A] px-3.5 py-2 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#A3713E]/25 pt-3">
            <div>
              <p className="font-serif text-lg font-semibold text-[#5B0F1A]">{activeSlide.label}</p>
              <p className="text-xs text-[#5C3924]">
                Slide {activeSlide.pageNumber} · Swipe on touch screens or use arrow keys
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#5B0F1A] hover:underline underline-offset-4"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fullscreen</span>
            </button>
          </div>

          {/* Slide selector row */}
          <div className="flex flex-wrap gap-1.5 pt-1" role="group" aria-label="Jump to slide">
            {data.slides.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.pageNumber}
                  type="button"
                  aria-current={selected ? 'page' : undefined}
                  aria-label={`Show slide ${slide.pageNumber}: ${slide.label}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[36px] min-w-[38px] border px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                    selected
                      ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                      : 'border-[#A3713E]/40 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#EFE0C9]'
                  }`}
                >
                  {slide.pageNumber}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Defer loading remaining slide previews via thumbnail gallery below */}
      <div className="border-t border-[#A3713E]/25 pt-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
          All Six Slides in Order
        </p>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
          {data.slides.map((slide, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={`thumb-${slide.pageNumber}`}
                type="button"
                aria-current={selected ? 'page' : undefined}
                aria-label={`Select slide ${slide.pageNumber}: ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col border p-1.5 text-left transition-colors ${
                  selected
                    ? 'border-[#5B0F1A] bg-[#EFE0C9]'
                    : 'border-[#A3713E]/35 bg-[#FBF6EE] hover:border-[#5B0F1A]'
                }`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EE]">
                  <img
                    src={buildMediaAssetUrl(slide.previewFile)}
                    alt={`Thumbnail of ${slide.label}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="mt-1.5 block truncate font-mono text-[10px] font-semibold text-[#5B0F1A]">
                  {slide.pageNumber}. {slide.label.replace(/^Card \d+ — /, '')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxOpen && (
        <PdfPageLightbox
          items={data.slides}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          onClose={handleCloseLightbox}
        />
      )}
    </section>
  );
}

/**
 * 2. Spa & Wellness — Tri-fold brochure (Outside & Inside landscape sheets)
 *    All 3 panels intact, inline zoom & pan to read small type, Open original PDF link.
 */
function SpaBrochureViewer() {
  const data = SPA_BROCHURE_DATA;
  const pdfUrl = buildMediaAssetUrl(data.sourceFile);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const [creaseAnimKey, setCreaseAnimKey] = useState(0);
  const [showCreaseOverlay, setShowCreaseOverlay] = useState(false);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const zoomAreaRef = useRef<HTMLDivElement | null>(null);
  const creaseTimerRef = useRef<number | null>(null);
  const fullscreenBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeSheet = data.sheets[activeIndex];

  const triggerCreaseEffect = useCallback(() => {
    if (creaseTimerRef.current !== null) window.clearTimeout(creaseTimerRef.current);
    setCreaseAnimKey((k) => k + 1);
    setShowCreaseOverlay(true);
    creaseTimerRef.current = window.setTimeout(() => {
      setShowCreaseOverlay(false);
      creaseTimerRef.current = null;
    }, 290);
  }, []);

  useEffect(() => {
    return () => {
      if (creaseTimerRef.current !== null) window.clearTimeout(creaseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [activeIndex]);

  useEffect(() => {
    if (zoom > 1 || dragging) {
      setShowCreaseOverlay(false);
      if (creaseTimerRef.current !== null) {
        window.clearTimeout(creaseTimerRef.current);
        creaseTimerRef.current = null;
      }
    }
  }, [zoom, dragging]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
    window.setTimeout(() => fullscreenBtnRef.current?.focus(), 0);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (lightboxOpen) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (zoom > 1) setPan((p) => ({ ...p, x: p.x + 32 }));
      else setActiveIndex(0);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (zoom > 1) setPan((p) => ({ ...p, x: p.x - 32 }));
      else setActiveIndex(1);
    }
  };

  return (
    <section
      aria-labelledby="spa-viewer-heading"
      onKeyDown={handleKeyDown}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
            {data.categoryHeading}
          </p>
          <h2 id="spa-viewer-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]">
            Complete Six-Panel Tri-Fold Sheets
          </h2>
        </div>

        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A]/45 bg-[#FBF6EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open original PDF</span>
          <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
        </a>
      </div>

      {/* Outside / Inside toggle & Zoom controls above/outside artwork */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#A3713E]/35 bg-[#FBF6EE] p-3.5 sm:p-4">
        <div className="flex items-center gap-2" role="group" aria-label="Brochure side">
          {data.sheets.map((sheet, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={sheet.side}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  if (idx !== activeIndex) {
                    setActiveIndex(idx);
                    triggerCreaseEffect();
                  }
                }}
                className={`inline-flex min-h-[40px] items-center gap-1.5 border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  selected
                    ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                    : 'border-[#A3713E]/45 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#EFE0C9]'
                }`}
              >
                <span>{sheet.side}</span>
                <span className="font-mono text-[11px] opacity-80">({sheet.pageNumber})</span>
              </button>
            );
          })}
          {/* A135: Thumbnail-size three-panel folding brochure miniature synced with A87 */}
          <div
            aria-hidden="true"
            data-testid="a135-trifold-miniature"
            className="ml-1 hidden items-center gap-[2px] sm:flex"
          >
            {[0, 1, 2].map((panelIdx) => {
              const angle =
                panelIdx === 0
                  ? activeIndex === 0
                    ? 24
                    : -24
                  : panelIdx === 2
                    ? activeIndex === 0
                      ? -24
                      : 24
                    : 0;
              return (
                <span
                  key={panelIdx}
                  style={{
                    transform: `perspective(80px) rotateY(${angle}deg)`,
                    transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className={`h-5 w-2.5 border ${
                    activeIndex === 0
                      ? 'border-[#5B0F1A]/50 bg-[#F7F3EE]'
                      : 'border-[#A3713E]/70 bg-[#3B2A24]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="font-mono text-xs font-semibold text-[#5B0F1A] tabular-nums pr-1">
            {formatSimpleCounter(activeIndex, data.sheets.length, 'Sheet')} · {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            disabled={zoom <= ZOOM_MIN}
            onClick={() =>
              setZoom((z) => {
                const next = clampZoom(z - ZOOM_STEP);
                if (next === 1) setPan({ x: 0, y: 0 });
                return next;
              })
            }
            aria-label="Zoom out brochure"
            className="inline-flex min-h-[38px] items-center justify-center border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={zoom >= ZOOM_MAX}
            onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
            aria-label="Zoom in brochure"
            className="inline-flex min-h-[38px] items-center justify-center border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset brochure zoom"
              className="inline-flex min-h-[38px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
          <button
            ref={fullscreenBtnRef}
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open ${activeSheet.side} sheet fullscreen`}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#5B0F1A] bg-[#F7F3EE] px-3 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>
      </div>

      {/* Landscape sheet viewport — supports focal zoom & pan cleanly */}
      <div
        ref={zoomAreaRef}
        data-spa-sheet-viewport
        data-focal-zoom-area
        className="relative overflow-hidden border border-[#A3713E]/45 bg-[#2A1D18] p-2 sm:p-4 select-none"
        style={{
          cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in',
          touchAction: zoom > 1 ? 'none' : 'pan-y',
        }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          dragRef.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y };
        }}
        onPointerMove={(e) => {
          if (!dragging || !dragRef.current) return;
          setPan({
            x: dragRef.current.ox + (e.clientX - dragRef.current.x),
            y: dragRef.current.oy + (e.clientY - dragRef.current.y),
          });
        }}
        onPointerUp={(e) => {
          if (!dragging) return;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
          setDragging(false);
          dragRef.current = null;
        }}
        onClick={(e) => {
          if (zoom === 1) {
            const rect = e.currentTarget.getBoundingClientRect();
            const nextZoom = 1.5;
            setPan(computeFocalZoomPan(e.clientX, e.clientY, rect, 1, nextZoom, { x: 0, y: 0 }));
            setZoom(nextZoom);
          }
        }}
      >
        <div style={{ aspectRatio: activeSheet.aspectRatioCss }} className="relative mx-auto w-full overflow-hidden">
          {failedPages[activeSheet.pageNumber] ? (
            <PdfPreviewFallback pdfUrl={pdfUrl} label={activeSheet.label} />
          ) : (
            <img
              key={activeSheet.previewFile}
              src={buildMediaAssetUrl(activeSheet.previewFile)}
              alt={activeSheet.alt}
              draggable={false}
              loading={activeSheet.pageNumber === 1 ? 'eager' : 'lazy'}
              onError={() =>
                setFailedPages((prev) => ({ ...prev, [activeSheet.pageNumber]: true }))
              }
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="h-full w-full object-contain motion-reduce:transition-none"
            />
          )}

          {/* A87: Soft vertical tri-fold crease shadows at 33.33% & 66.66% on Outside ↔ Inside switch */}
          {showCreaseOverlay && zoom <= 1 && !dragging && (
            <div
              key={creaseAnimKey}
              aria-hidden="true"
              data-testid="spa-crease-overlay"
              className="brochure-crease-overlay pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent 28%, rgba(42,29,24,0.34) 33.33%, transparent 39%, transparent 61%, rgba(42,29,24,0.34) 66.66%, transparent 72%)',
              }}
            />
          )}
        </div>
      </div>

      {/* Caption below artwork */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#A3713E]/30 bg-[#FBF6EE] px-4 py-3 text-xs text-[#5C3924]">
        <p>
          <span className="font-semibold text-[#5B0F1A]">{activeSheet.label}:</span> Click the
          sheet or use zoom controls to magnify and drag across the smaller body copy.
        </p>
        <span className="font-mono text-[11px] text-[#5B0F1A]">11 × 8.5 in landscape sheet</span>
      </div>

      {lightboxOpen && (
        <PdfPageLightbox
          items={data.sheets}
          activeIndex={activeIndex}
          counterPrefix="Sheet"
          onChangeIndex={setActiveIndex}
          onClose={handleCloseLightbox}
        />
      )}
    </section>
  );
}

/**
 * 3. Frosted Edge | March 2025 — 12 PDF views (views 1 & 12 portrait covers; 2–11 wide spreads)
 *    Shows ONE complete PDF view at a time preserving natural proportions, with thumbnail strip & labelled jumps.
 */
function FrostedEdgeMagazineViewer() {
  const data = FROSTED_EDGE_DATA;
  const pdfUrl = buildMediaAssetUrl(data.sourceFile);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedPages, setFailedPages] = useState<Record<number, boolean>>({});
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenBtnRef = useRef<HTMLButtonElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [bookmarkRect, setBookmarkRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  const activeView = data.views[activeIndex];

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    const rail = railRef.current;
    const thumb = thumbRefs.current[activeIndex];
    if (rail && thumb) {
      setBookmarkRect({
        left: thumb.offsetLeft,
        top: thumb.offsetTop,
        width: thumb.offsetWidth,
        height: thumb.offsetHeight,
      });
      const targetLeft = computeRailScrollLeft(
        rail.scrollLeft,
        rail.clientWidth,
        thumb.offsetLeft,
        thumb.offsetWidth,
        24,
      );
      if (targetLeft !== rail.scrollLeft) {
        rail.scrollTo({ left: targetLeft, behavior: 'smooth' });
      }
    }
  }, [activeIndex]);

  useEffect(() => {
    const syncBookmark = () => {
      const thumb = thumbRefs.current[activeIndex];
      if (!thumb) return;
      setBookmarkRect({
        left: thumb.offsetLeft,
        top: thumb.offsetTop,
        width: thumb.offsetWidth,
        height: thumb.offsetHeight,
      });
    };
    window.addEventListener('resize', syncBookmark);
    return () => window.removeEventListener('resize', syncBookmark);
  }, [activeIndex]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
    window.setTimeout(() => fullscreenBtnRef.current?.focus(), 0);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (lightboxOpen) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (zoom > 1) setPan((p) => ({ ...p, x: p.x + 32 }));
      else setActiveIndex((i) => stepPageIndex(i, 'prev', data.views.length));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (zoom > 1) setPan((p) => ({ ...p, x: p.x - 32 }));
      else setActiveIndex((i) => stepPageIndex(i, 'next', data.views.length));
    }
  };

  return (
    <section
      aria-labelledby="frosted-viewer-heading"
      onKeyDown={handleKeyDown}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
            {data.categoryHeading}
          </p>
          <h2 id="frosted-viewer-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]">
            Issue Reader · 12 Complete PDF Views
          </h2>
        </div>

        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A]/45 bg-[#FBF6EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open original PDF</span>
          <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
        </a>
      </div>

      {/* Controls bar outside artwork: View counter, quick jumps, prev/next, zoom */}
      <div className="space-y-3 border border-[#A3713E]/35 bg-[#FBF6EE] p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            aria-live="polite"
            data-magazine-counter
            className="font-mono text-sm font-semibold text-[#5B0F1A] tabular-nums"
          >
            {formatSimpleCounter(activeIndex, data.views.length, 'View')}
          </span>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => stepPageIndex(i, 'prev', data.views.length))}
              aria-label="Previous magazine view"
              className="inline-flex min-h-[38px] items-center gap-1 border border-[#5B0F1A]/40 bg-[#F7F3EE] px-3 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              disabled={activeIndex === data.views.length - 1}
              onClick={() => setActiveIndex((i) => stepPageIndex(i, 'next', data.views.length))}
              aria-label="Next magazine view"
              className="inline-flex min-h-[38px] items-center gap-1 bg-[#5B0F1A] px-3 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={zoom <= ZOOM_MIN}
              onClick={() =>
                setZoom((z) => {
                  const next = clampZoom(z - ZOOM_STEP);
                  if (next === 1) setPan({ x: 0, y: 0 });
                  return next;
                })
              }
              aria-label="Zoom out magazine view"
              className="inline-flex min-h-[38px] items-center justify-center border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={zoom >= ZOOM_MAX}
              onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
              aria-label="Zoom in magazine view"
              className="inline-flex min-h-[38px] items-center justify-center border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>

            {zoom > 1 && (
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                aria-label="Reset magazine zoom"
                className="inline-flex min-h-[38px] items-center gap-1 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{Math.round(zoom * 100)}%</span>
              </button>
            )}

            <button
              ref={fullscreenBtnRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open ${activeView.label} fullscreen`}
              className="inline-flex min-h-[38px] items-center gap-1 border border-[#5B0F1A] bg-[#F7F3EE] px-2.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        {/* Labelled Quick Jumps: Contents (2), Coffee & Walnut Cake (4), Back cover (12) */}
        <div
          className="flex flex-wrap items-center gap-2 border-t border-[#A3713E]/20 pt-3"
          role="group"
          aria-label="Quick jumps"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C3924]">
            Jump to:
          </span>
          {data.quickJumps.map((jump) => {
            const targetIdx = jump.pageNumber - 1;
            const selected = activeIndex === targetIdx;
            return (
              <button
                key={jump.pageNumber}
                type="button"
                aria-current={selected ? 'page' : undefined}
                onClick={() => setActiveIndex(targetIdx)}
                className={`inline-flex min-h-[34px] items-center gap-1 border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selected
                    ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                    : 'border-[#A3713E]/45 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#EFE0C9]'
                }`}
              >
                <span>{jump.label}</span>
                <span className="font-mono text-[10px] opacity-80">({jump.pageNumber})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single complete PDF view preserving natural portrait (1 & 12) or wide spread (2–11) proportions */}
      <div
        data-focal-zoom-area
        className="overflow-hidden border border-[#A3713E]/45 bg-[#241A16] p-2 sm:p-5 select-none"
        style={{
          cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in',
          touchAction: zoom > 1 ? 'none' : 'pan-y',
        }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          dragRef.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y };
        }}
        onPointerMove={(e) => {
          if (!dragging || !dragRef.current) return;
          setPan({
            x: dragRef.current.ox + (e.clientX - dragRef.current.x),
            y: dragRef.current.oy + (e.clientY - dragRef.current.y),
          });
        }}
        onPointerUp={(e) => {
          if (!dragging) return;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
          setDragging(false);
          dragRef.current = null;
        }}
        onTouchStart={(e) => {
          if (zoom > 1 || e.touches.length !== 1) return;
          touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (zoom > 1 || !touchRef.current || e.changedTouches.length !== 1) {
            touchRef.current = null;
            return;
          }
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          const dy = e.changedTouches[0].clientY - touchRef.current.y;
          touchRef.current = null;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            setActiveIndex((i) => stepPageIndex(i, dx < 0 ? 'next' : 'prev', data.views.length));
          }
        }}
        onClick={(e) => {
          if (zoom === 1) {
            const rect = e.currentTarget.getBoundingClientRect();
            const nextZoom = 1.5;
            setPan(computeFocalZoomPan(e.clientX, e.clientY, rect, 1, nextZoom, { x: 0, y: 0 }));
            setZoom(nextZoom);
          }
        }}
      >
        <div className="relative mx-auto flex w-full items-stretch justify-center">
          {/* A134: Dynamic left/right paper block thickness reflecting view 1–12 (hidden during zoom/pan) */}
          {zoom <= 1 && !dragging && (
            <span
              aria-hidden="true"
              data-testid="a134-left-block"
              style={{
                width: `${Math.max(2, Math.round((activeIndex / Math.max(1, data.views.length - 1)) * 14))}px`,
                transition: 'width 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="hidden sm:block shrink-0 bg-[repeating-linear-gradient(90deg,#F7F3EE_0,#F7F3EE_1px,#D8C8B3_2px)] border-y border-l border-[#A3713E]/40"
            />
          )}
          <div
            style={{ aspectRatio: activeView.aspectRatioCss }}
            className={`w-full overflow-hidden ${
              activeView.isSpread ? 'max-w-[1040px]' : 'max-w-[520px]'
            }`}
          >
            {failedPages[activeView.pageNumber] ? (
              <PdfPreviewFallback pdfUrl={pdfUrl} label={activeView.label} />
            ) : (
              <img
                key={activeView.previewFile}
                src={buildMediaAssetUrl(activeView.previewFile)}
                alt={activeView.alt}
                draggable={false}
                loading={activeView.pageNumber === 1 ? 'eager' : 'lazy'}
                decoding="async"
                onError={() =>
                  setFailedPages((prev) => ({ ...prev, [activeView.pageNumber]: true }))
                }
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="animate-curtain-split h-full w-full object-contain motion-reduce:transition-none"
              />
            )}
          </div>
          {zoom <= 1 && !dragging && (
            <span
              aria-hidden="true"
              data-testid="a134-right-block"
              style={{
                width: `${Math.max(2, Math.round(((data.views.length - 1 - activeIndex) / Math.max(1, data.views.length - 1)) * 14))}px`,
                transition: 'width 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="hidden sm:block shrink-0 bg-[repeating-linear-gradient(90deg,#F7F3EE_0,#F7F3EE_1px,#D8C8B3_2px)] border-y border-r border-[#A3713E]/40"
            />
          )}
        </div>
      </div>

      {/* Caption below artwork */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#A3713E]/30 bg-[#FBF6EE] px-4 py-3 text-xs text-[#5C3924]">
        <p>
          <span className="font-semibold text-[#5B0F1A]">{activeView.label}</span> —{' '}
          {activeView.isSpread
            ? 'Complete two-page spread displayed intact.'
            : 'Single portrait cover page.'}
        </p>
        <span className="font-mono text-[11px] text-[#5B0F1A]">
          {activeView.isSpread ? 'Two-page spread' : 'Portrait cover'}
        </span>
      </div>

      {/* Scrollable thumbnail strip covering all 12 views, reachable on phones */}
      <div className="border-t border-[#A3713E]/25 pt-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
          All 12 Views (Scroll on smaller screens)
        </p>
        <div
          ref={railRef}
          className="relative flex gap-2.5 overflow-x-auto pb-2"
          role="list"
          aria-label="Magazine thumbnail strip"
        >
          {/* A88: Gliding burgundy active thumbnail bookmark outline */}
          {bookmarkRect && (
            <div
              aria-hidden="true"
              data-testid="magazine-thumb-bookmark"
              style={{
                transform: `translate3d(${bookmarkRect.left}px, ${bookmarkRect.top}px, 0)`,
                width: `${bookmarkRect.width}px`,
                height: `${bookmarkRect.height}px`,
                transition:
                  'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1), height 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute left-0 top-0 z-10 border-2 border-[#5B0F1A] shadow-[0_0_0_1px_rgba(231,203,164,0.45)] motion-reduce:transition-none"
            />
          )}
          {data.views.map((view, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={view.pageNumber}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                role="listitem"
                aria-current={selected ? 'page' : undefined}
                aria-label={`View ${view.pageNumber}: ${view.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`flex shrink-0 flex-col border p-1.5 text-left transition-colors ${
                  selected
                    ? 'border-transparent bg-[#EFE0C9]'
                    : 'border-[#A3713E]/35 bg-[#FBF6EE] hover:border-[#5B0F1A]'
                }`}
              >
                <div
                  className={`flex h-20 items-center justify-center overflow-hidden bg-[#241A16] ${
                    view.isSpread ? 'w-[124px]' : 'w-[62px]'
                  }`}
                >
                  <img
                    src={buildMediaAssetUrl(view.previewFile)}
                    alt={`Thumbnail for view ${view.pageNumber}: ${view.shortLabel ?? view.label}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="mt-1.5 block max-w-[124px] truncate font-mono text-[10px] font-semibold text-[#5B0F1A]">
                  {view.pageNumber}. {view.shortLabel ?? view.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxOpen && (
        <PdfPageLightbox
          items={data.views}
          activeIndex={activeIndex}
          counterPrefix="View"
          onChangeIndex={setActiveIndex}
          onClose={handleCloseLightbox}
        />
      )}
    </section>
  );
}

/**
 * 4. Maaza | Mango in Motion — 9:16 vertical inline video player with original audio
 *    Preload metadata only, starts on user action, pauses on unmount, visible custom controls bar below.
 */
function MaazaVideoViewer() {
  const data = MAAZA_VIDEO_DATA;
  const videoUrl = buildMediaAssetUrl(data.sourceFile);
  const posterUrl = buildMediaAssetUrl(data.posterFile);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [posterHidden, setPosterHidden] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(data.durationSeconds);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sunburstActive, setSunburstActive] = useState(false);
  const hasPlayedSunburstRef = useRef(false);
  const sunburstTimerRef = useRef<number | null>(null);

  const revealFirstVideoFrame = useCallback(() => {
    const el = videoRef.current as (HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
    }) | null;
    if (el && typeof el.requestVideoFrameCallback === 'function') {
      el.requestVideoFrameCallback(() => {
        setPosterHidden(true);
      });
    } else {
      setPosterHidden(true);
    }
    // A136: One-shot mango sunburst crown around outer frame margin on first confirmed play
    if (!hasPlayedSunburstRef.current && !isFullscreen) {
      hasPlayedSunburstRef.current = true;
      setSunburstActive(true);
      if (sunburstTimerRef.current !== null) window.clearTimeout(sunburstTimerRef.current);
      sunburstTimerRef.current = window.setTimeout(() => {
        setSunburstActive(false);
        sunburstTimerRef.current = null;
      }, 400);
    }
  }, [isFullscreen]);

  // Always pause on unmount / navigation away
  useEffect(() => {
    const el = videoRef.current;
    return () => {
      if (el && !el.paused) {
        el.pause();
      }
    };
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
      } catch {
        // Ignore playback interruption
      }
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (nextVal: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.volume = nextVal;
    el.muted = nextVal === 0;
    setVolume(nextVal);
    setIsMuted(nextVal === 0);
  };

  const handleSeek = (nextTime: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const toggleFullscreen = async () => {
    const target = containerRef.current ?? videoRef.current;
    if (!target) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (target.requestFullscreen) {
        await target.requestFullscreen();
      } else if (videoRef.current && 'webkitEnterFullscreen' in videoRef.current) {
        (videoRef.current as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted contexts
    }
  };

  return (
    <section aria-labelledby="maaza-viewer-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
            {data.categoryHeading}
          </p>
          <h2 id="maaza-viewer-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]">
            Vertical 9:16 Spot · Original Audio
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#5C3924]">
          <Volume2 className="h-3.5 w-3.5 text-[#5B0F1A]" aria-hidden="true" />
          <span>1080 × 1920 · ~8s with audio</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="relative lg:col-span-6">
          {/* A136: Gold mango sunburst rays around outer margin on first confirmed playing event */}
          {sunburstActive && !isFullscreen && (
            <div
              aria-hidden="true"
              data-testid="a136-mango-sunburst"
              className="animate-mango-sunburst pointer-events-none absolute -inset-4 mx-auto max-w-[392px] rounded-sm border-2 border-[#E5B76D]/75 shadow-[0_0_32px_6px_rgba(229,183,109,0.45)]"
            />
          )}
          <div
            ref={containerRef}
            className="mx-auto w-full max-w-[360px] border border-[#A3713E]/45 bg-[#1B1310]"
          >
            {/* True 9:16 uncropped video frame with A89 poster-to-playback 140ms fade */}
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#1B1310]">
              <video
                ref={videoRef}
                src={videoUrl}
                poster={posterUrl}
                preload="metadata"
                playsInline
                aria-label={data.alt}
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPlaying={revealFirstVideoFrame}
                onPause={() => {
                  setIsPlaying(false);
                  setSunburstActive(false);
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  setPosterHidden(false);
                  setSunburstActive(false);
                }}
                onLoadedMetadata={(e) => {
                  if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
                    setDuration(e.currentTarget.duration);
                  }
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onVolumeChange={(e) => {
                  setIsMuted(e.currentTarget.muted);
                  setVolume(e.currentTarget.volume);
                }}
                className="h-full w-full cursor-pointer object-contain"
              />
              <img
                src={posterUrl}
                alt=""
                aria-hidden="true"
                data-testid="maaza-poster-overlay"
                style={{
                  opacity: posterHidden ? 0 : 1,
                  transition: 'opacity 140ms ease-out',
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain motion-reduce:transition-none"
              />
            </div>

            {/* Visible controls strictly below the artwork */}
            <div
              className="space-y-3 border-t border-white/15 bg-[#241A16] p-3.5 text-[#F7F3EE]"
              data-maaza-controls
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] tabular-nums text-[#E7CBA4] shrink-0">
                  {formatVideoTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || data.durationSeconds}
                  step={0.05}
                  value={Math.min(currentTime, duration || data.durationSeconds)}
                  aria-label="Seek video position"
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  className="h-1.5 flex-1 cursor-pointer accent-[#E7CBA4]"
                />
                <span className="font-mono text-[11px] tabular-nums text-[#E7CBA4] shrink-0">
                  {formatVideoTime(duration)}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#5B0F1A] px-3.5 py-1.5 text-xs font-semibold text-[#F7F3EE] hover:bg-[#731826]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-white/20 bg-white/10 text-[#F7F3EE] hover:bg-white/20"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    aria-label="Volume"
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="h-1.5 w-16 cursor-pointer accent-[#E7CBA4]"
                  />
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-white/20 bg-white/10 text-[#F7F3EE] hover:bg-white/20"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
              Visual Direction Notes
            </p>
            <p className="text-base leading-relaxed text-[#422515]">{data.cardCopy}</p>
            <ul className="space-y-2 border-t border-[#A3713E]/20 pt-4 text-sm text-[#422515]">
              <li>— Native 9:16 vertical framing (1080 × 1920) displayed uncropped.</li>
              <li>— Original audio preserved with play, pause, seek, volume, and fullscreen controls.</li>
              <li>— Poster frame captured from the product reveal near 7.1 seconds.</li>
              <li>— Playback starts strictly on user action and pauses automatically when leaving the view.</li>
            </ul>
            <p className="border border-[#A3713E]/25 bg-[#F7F3EE] p-3 text-xs text-[#5C3924]">
              Product ad concept created for portfolio presentation — not presented as an official brand commission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EditorialFourProjectsView({
  projectSlug,
  onBackToProjects,
  onLetsWorkTogether,
}: EditorialFourProjectsViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const meta =
    projectSlug === 'the-world-speaks-more-than-english'
      ? LANGUAGES_CAROUSEL_DATA
      : projectSlug === 'spa-and-wellness-trifold-brochure'
        ? SPA_BROCHURE_DATA
        : projectSlug === 'frosted-edge-march-2025'
          ? FROSTED_EDGE_DATA
          : MAAZA_VIDEO_DATA;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [projectSlug]);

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

  return (
    <div className="animate-case-study-enter motion-reduce:animate-none min-h-screen overflow-x-clip bg-[#F7F3EE] text-[#422515]">
      {/* Sub-Navigation Bar */}
      <div className="relative z-20 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5B0F1A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy project link"
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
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
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#5B0F1A] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main data-no-reveal="true" className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12 space-y-10">
        <header className="animate-perspective-fold border-b border-[#A3713E]/30 pb-6 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5B0F1A]">
            {meta.categoryHeading}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#5B0F1A] text-balance">
            {meta.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-[17px] leading-relaxed text-[#422515]">
            {meta.cardCopy}
          </p>
          <p className="mt-2 text-xs sm:text-sm text-[#5C3924]">{meta.designNote}</p>
        </header>

        {projectSlug === 'the-world-speaks-more-than-english' && <LanguagesCarouselViewer />}
        {projectSlug === 'spa-and-wellness-trifold-brochure' && <SpaBrochureViewer />}
        {projectSlug === 'frosted-edge-march-2025' && <FrostedEdgeMagazineViewer />}
        {projectSlug === 'maaza-mango-in-motion' && <MaazaVideoViewer />}

        <footer className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
              {meta.title}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#422515]">
              All artwork, typography, and source files preserved in their original proportions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackToProjects}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A] bg-[#F7F3EE] px-4 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#E7CBA4] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] whitespace-nowrap"
            >
              <span>Collaborate</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
