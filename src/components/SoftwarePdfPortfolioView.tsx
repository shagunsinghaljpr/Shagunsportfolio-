import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  buildPortfolioAssetUrl,
  clampPortfolioPage,
  formatChapterRange,
  formatPortfolioPageCounter,
  getActivePortfolioChapter,
  getPortfolioAspectClass,
  parseDirectPageInput,
  stepPortfolioPage,
  type SoftwarePdfPortfolioConfig,
} from '../data/softwarePdfPortfoliosData';

interface SoftwarePdfPortfolioViewProps {
  portfolio: SoftwarePdfPortfolioConfig;
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 2.5;
const ZOOM_STEP = 0.5;

function clampZoom(z: number): number {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Number(z.toFixed(2))));
}

function PortfolioPdfLightbox({
  portfolio,
  activeIndex,
  onChangeIndex,
  onClose,
}: {
  portfolio: SoftwarePdfPortfolioConfig;
  activeIndex: number;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}) {
  const safeIndex = clampPortfolioPage(activeIndex, portfolio.pages.length);
  const page = portfolio.pages[safeIndex];
  const pdfUrl = buildPortfolioAssetUrl(portfolio.pdfPath);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLoading(true);
    setError(false);
  }, [safeIndex]);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (zoom > 1) {
          setPan((p) => ({ ...p, x: p.x + 36 }));
        } else if (safeIndex > 0) {
          onChangeIndex(safeIndex - 1);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoom > 1) {
          setPan((p) => ({ ...p, x: p.x - 36 }));
        } else if (safeIndex < portfolio.pages.length - 1) {
          onChangeIndex(safeIndex + 1);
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
  }, [safeIndex, portfolio.pages.length, zoom, onChangeIndex, onClose]);

  if (!page || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${portfolio.title} fullscreen viewer: ${page.label}`}
      className="fixed inset-0 z-[110] flex flex-col bg-black/95 text-[#F7F3EE]"
      onClick={onClose}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-[#1B1310] px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 font-mono text-xs font-semibold text-[#E7CBA4] tabular-nums">
            {formatPortfolioPageCounter(safeIndex, portfolio.totalPages)}
          </span>
          <span className="truncate font-serif text-sm font-semibold text-[#F7F3EE] sm:text-base">
            {page.label}
          </span>
          <span className="hidden shrink-0 font-mono text-xs text-[#E7CBA4]/80 tabular-nums md:inline">
            {Math.round(zoom * 100)}%
          </span>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => onChangeIndex(stepPortfolioPage(safeIndex, 'prev', portfolio.totalPages))}
            aria-label="Previous page"
            className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Prev</span>
          </button>
          <button
            type="button"
            disabled={safeIndex === portfolio.totalPages - 1}
            onClick={() => onChangeIndex(stepPortfolioPage(safeIndex, 'next', portfolio.totalPages))}
            aria-label="Next page"
            className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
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
            aria-label="Zoom out"
            className="inline-flex min-h-[36px] items-center justify-center border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={zoom >= ZOOM_MAX}
            onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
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

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 md:inline-flex"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open PDF</span>
          </a>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen viewer"
            className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/60 bg-[#5B0F1A] px-3 py-1 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>

      <div
        className="relative flex flex-1 select-none items-center justify-center overflow-hidden p-3 sm:p-6"
        style={{
          cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'default',
          touchAction: zoom > 1 ? 'none' : 'pan-y',
        }}
        onClick={(e) => e.stopPropagation()}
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
            // Ignore capture release errors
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
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            onChangeIndex(
              stepPortfolioPage(safeIndex, dx < 0 ? 'next' : 'prev', portfolio.totalPages),
            );
          }
        }}
      >
        {loading && !error && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-[#E7CBA4]" aria-hidden="true" />
          </div>
        )}

        {error ? (
          <div className="max-w-md border border-[#E7CBA4]/40 bg-[#241A16] p-6 text-center">
            <FileText className="mx-auto h-8 w-8 text-[#E7CBA4]" aria-hidden="true" />
            <p className="mt-3 text-sm text-[#F7F3EE]">
              Preview image could not load for {page.label}.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Original PDF</span>
              </a>
              <a
                href={pdfUrl}
                download={portfolio.downloadFilename}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E7CBA4]/60 px-4 py-2 text-xs font-semibold text-[#E7CBA4]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        ) : (
          <img
            src={buildPortfolioAssetUrl(page.previewUrl)}
            alt={page.alt}
            draggable={false}
            onLoad={() => setLoading(false)}
            onError={() => {
              setLoading(false);
              setError(true);
            }}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: dragging ? 'none' : 'transform 160ms ease-out',
            }}
            className="max-h-full max-w-full object-contain shadow-2xl"
          />
        )}
      </div>
    </div>,
    document.body,
  );
}

export function SoftwarePdfPortfolioView({
  portfolio,
  onBackToProjects,
  onLetsWorkTogether,
}: SoftwarePdfPortfolioViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [jumpInput, setJumpInput] = useState('1');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const navigateToPage = useCallback(
    (nextIdx: number, direction?: 'next' | 'prev') => {
      setSlideDirection(direction ?? (nextIdx >= activeIndex ? 'next' : 'prev'));
      setActiveIndex(nextIdx);
    },
    [activeIndex],
  );

  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenBtnRef = useRef<HTMLButtonElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const pdfUrl = buildPortfolioAssetUrl(portfolio.pdfPath);
  const safeIndex = clampPortfolioPage(activeIndex, portfolio.pages.length);
  const currentPage = portfolio.pages[safeIndex];
  const activeChapter = getActivePortfolioChapter(portfolio.chapters, safeIndex);
  const aspectClass = getPortfolioAspectClass(portfolio.aspectRatio);
  const aspectLabel = portfolio.aspectLabel ?? '16:9';
  const chapterRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!activeChapter) return;
    const btn = chapterRefs.current[activeChapter.id];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }, [activeChapter?.id]);

  useEffect(() => {
    setActiveIndex(0);
    setJumpInput('1');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLoading(true);
    setLoadError(false);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [portfolio.slug]);

  useEffect(() => {
    setJumpInput(String(safeIndex + 1));
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLoading(true);
    setLoadError(false);
    const activeThumb = thumbRefs.current[safeIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [safeIndex]);

  useEffect(() => {
    if (lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideDirection('prev');
        setActiveIndex((prev) => stepPortfolioPage(prev, 'prev', portfolio.totalPages));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSlideDirection('next');
        setActiveIndex((prev) => stepPortfolioPage(prev, 'next', portfolio.totalPages));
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
  }, [lightboxOpen, portfolio.totalPages]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
    window.setTimeout(() => fullscreenBtnRef.current?.focus(), 0);
  }, []);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseDirectPageInput(jumpInput, portfolio.totalPages);
    if (target !== null) {
      navigateToPage(target);
    } else {
      setJumpInput(String(safeIndex + 1));
    }
  };

  const handleCopyLink = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}?project=${portfolio.slug}`
        : `?project=${portfolio.slug}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Ignore clipboard permission errors inside sandboxed iframes
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F3EE] text-[#422515]">
      {/* Top Action Bar */}
      <div className="sticky top-[65px] z-30 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#5B0F1A] underline-offset-4 hover:underline sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy portfolio link"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#5B0F1A]/35 bg-[#F7F3EE] px-2.5 py-1.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] sm:min-h-[40px] sm:px-3"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Copied</span>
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
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap bg-[#5B0F1A] px-3 py-1.5 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] sm:min-h-[40px] sm:px-4"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="space-y-4 border-b border-[#A3713E]/35 pb-7">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#5B0F1A]">
            {portfolio.softwareName} · {portfolio.categoryLabel}
          </p>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <h1 className="font-serif text-3xl font-semibold leading-tight text-[#5B0F1A] sm:text-5xl">
                {portfolio.title}
              </h1>
              <p className="text-sm leading-relaxed text-[#422515] sm:text-base">
                {portfolio.description}
              </p>
              <p className="font-mono text-xs text-[#5C3924]">
                {portfolio.totalPages} pages · {portfolio.dimensionsLabel} · {portfolio.fileSizeLabel}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#5B0F1A] bg-[#FBF6EE] px-4 py-2 text-xs font-semibold text-[#5B0F1A] transition-colors hover:bg-[#EFE0C9] whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Original PDF</span>
              </a>
              <a
                href={pdfUrl}
                download={portfolio.downloadFilename}
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] transition-colors hover:bg-[#3A1014] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </header>

        {/* Interactive Page Viewer */}
        <section
          aria-label={`${portfolio.title} interactive page viewer`}
          className="space-y-5"
        >
          {/* Interactive Chapter Navigation */}
          {portfolio.chapters && portfolio.chapters.length > 0 && (
            <nav
              aria-label={`${portfolio.title} chapters`}
              className="border border-[#A3713E]/40 bg-[#FBF6EE] p-3 sm:px-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  Chapters ({portfolio.chapters.length})
                </p>
                {activeChapter && (
                  <p className="font-mono text-[11px] font-semibold text-[#5C3924] tabular-nums">
                    {activeChapter.label} · {formatChapterRange(activeChapter)}
                  </p>
                )}
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {portfolio.chapters.map((chapter) => {
                  const isActive = activeChapter?.id === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      ref={(el) => {
                        chapterRefs.current[chapter.id] = el;
                      }}
                      type="button"
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => navigateToPage(chapter.startPage - 1)}
                      className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                          : 'border-[#A3713E]/40 bg-[#F7F3EE] text-[#422515] hover:border-[#5B0F1A] hover:bg-[#EFE0C9]'
                      }`}
                    >
                      <span>{chapter.label}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isActive ? 'text-[#E7CBA4]' : 'text-[#6B4E42]'
                        }`}
                      >
                        {chapter.startPage === chapter.endPage
                          ? `p.${chapter.startPage}`
                          : `${chapter.startPage}–${chapter.endPage}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}

          {/* Toolbar above stage (never overlaid on artwork) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[#A3713E]/40 bg-[#FBF6EE] p-3 sm:px-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => navigateToPage(stepPortfolioPage(safeIndex, 'prev', portfolio.totalPages), 'prev')}
                aria-label="Previous page"
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#5B0F1A]/40 bg-[#F7F3EE] px-3 py-1.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40 whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span
                aria-live="polite"
                className="min-w-[104px] text-center font-mono text-xs font-semibold text-[#5B0F1A] tabular-nums"
              >
                {formatPortfolioPageCounter(safeIndex, portfolio.totalPages)}
              </span>

              <button
                type="button"
                disabled={safeIndex === portfolio.totalPages - 1}
                onClick={() => navigateToPage(stepPortfolioPage(safeIndex, 'next', portfolio.totalPages), 'next')}
                aria-label="Next page"
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#5B0F1A]/40 bg-[#F7F3EE] px-3 py-1.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40 whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Direct page selector dropdown */}
              <label htmlFor="portfolio-page-select" className="sr-only">
                Jump to page
              </label>
              <select
                id="portfolio-page-select"
                value={safeIndex}
                onChange={(e) => navigateToPage(Number(e.target.value))}
                className="min-h-[40px] max-w-[180px] border border-[#A3713E]/50 bg-[#F7F3EE] px-2.5 py-1.5 text-xs font-medium text-[#422515] sm:max-w-[240px]"
              >
                {portfolio.pages.map((p, idx) => (
                  <option key={p.pageNumber} value={idx}>
                    {p.pageNumber}. {p.shortLabel}
                  </option>
                ))}
              </select>

              <form onSubmit={handleJumpSubmit} className="hidden items-center gap-1 sm:flex">
                <label htmlFor="portfolio-page-jump" className="sr-only">
                  Go to page number
                </label>
                <input
                  id="portfolio-page-jump"
                  type="number"
                  min={1}
                  max={portfolio.totalPages}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  className="h-[40px] w-14 border border-[#A3713E]/50 bg-[#F7F3EE] px-2 text-center font-mono text-xs text-[#422515]"
                />
                <button
                  type="submit"
                  className="min-h-[40px] border border-[#5B0F1A]/40 bg-[#F7F3EE] px-2.5 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9]"
                >
                  Go
                </button>
              </form>

              <div className="flex items-center gap-1">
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
                  aria-label="Zoom out"
                  className="inline-flex min-h-[40px] w-[40px] items-center justify-center border border-[#5B0F1A]/40 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-xs font-semibold text-[#422515] tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  disabled={zoom >= ZOOM_MAX}
                  onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
                  aria-label="Zoom in"
                  className="inline-flex min-h-[40px] w-[40px] items-center justify-center border border-[#5B0F1A]/40 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#EFE0C9] disabled:opacity-40"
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
                    aria-label="Reset zoom"
                    className="inline-flex min-h-[40px] w-[40px] items-center justify-center border border-[#5B0F1A]/40 bg-[#F7F3EE] text-[#5B0F1A] hover:bg-[#EFE0C9]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                ref={fullscreenBtnRef}
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Open page ${currentPage.pageNumber} fullscreen: ${currentPage.label}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A] bg-[#5B0F1A] px-3 py-1.5 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] whitespace-nowrap"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Stage preserving exact original artwork proportions */}
          <div
            className={`relative mx-auto flex ${aspectClass} w-full select-none items-center justify-center overflow-hidden border border-[#A3713E]/45 bg-[#1B1310]`}
            style={{
              viewTransitionName: 'active-project-cover',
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
                // Ignore capture release errors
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
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
                const dir = dx < 0 ? 'next' : 'prev';
                navigateToPage(
                  stepPortfolioPage(safeIndex, dir, portfolio.totalPages),
                  dir,
                );
              }
            }}
            onDoubleClick={() => {
              if (zoom === 1) {
                setZoom(2);
              } else {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }
            }}
          >
            {loading && !loadError && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#1B1310]/80 text-[#E7CBA4]">
                <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
                <span className="text-xs font-medium">
                  Loading {formatPortfolioPageCounter(safeIndex, portfolio.totalPages)}…
                </span>
              </div>
            )}

            {loadError ? (
              <div className="max-w-md border border-[#A3713E]/50 bg-[#241A16] p-6 text-center text-[#F7F3EE]">
                <FileText className="mx-auto h-8 w-8 text-[#E7CBA4]" aria-hidden="true" />
                <p className="mt-3 text-sm leading-relaxed">
                  Unable to display this preview page right now. You can open or download the
                  original PDF directly.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Original PDF</span>
                  </a>
                  <a
                    href={pdfUrl}
                    download={portfolio.downloadFilename}
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E7CBA4]/60 px-4 py-2 text-xs font-semibold text-[#E7CBA4]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ) : (
              <div
                key={currentPage.pageNumber}
                className={`flex h-full w-full items-center justify-center ${
                  slideDirection === 'next' ? 'animate-slide-next' : 'animate-slide-prev'
                }`}
              >
                <img
                  src={buildPortfolioAssetUrl(currentPage.previewUrl)}
                  alt={currentPage.alt}
                  draggable={false}
                  onLoad={() => setLoading(false)}
                  onError={() => {
                    setLoading(false);
                    setLoadError(true);
                  }}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transition: dragging ? 'none' : 'transform 180ms ease-out',
                  }}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>

          {/* Caption bar below artwork */}
          <div className="flex flex-wrap items-center justify-between gap-2 border border-[#A3713E]/35 bg-[#FBF6EE] px-4 py-3 text-xs sm:text-sm">
            <p className="font-serif font-semibold text-[#5B0F1A]">{currentPage.label}</p>
            <p className="text-xs text-[#5C3924]">
              Swipe left/right on mobile, use arrow keys, or double-click to zoom.
            </p>
          </div>

          {/* Scrollable Thumbnail Strip for All Pages */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              All {portfolio.totalPages} Pages (scroll horizontally to browse)
            </p>
            <div
              role="list"
              aria-label={`${portfolio.title} page thumbnails`}
              className="flex gap-2.5 overflow-x-auto pb-2"
            >
              {portfolio.pages.map((page, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={page.pageNumber}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={`View page ${page.pageNumber}: ${page.label}`}
                    onClick={() => navigateToPage(idx)}
                    className={`w-[128px] shrink-0 border p-1.5 text-left transition-colors sm:w-[144px] ${
                      isActive
                        ? 'border-[#5B0F1A] bg-[#EFE0C9]'
                        : 'border-[#A3713E]/35 bg-[#FBF6EE] hover:border-[#5B0F1A]/70'
                    }`}
                  >
                    <div className={`${aspectClass} w-full overflow-hidden bg-[#1B1310]`}>
                      <img
                        src={buildPortfolioAssetUrl(page.previewUrl)}
                        alt={`Thumbnail for page ${page.pageNumber}: ${page.shortLabel}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="mt-1.5 block truncate font-mono text-[11px] font-semibold text-[#422515]">
                      {page.pageNumber}. {page.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Optional Project Overview & Skills Summary */}
        {(portfolio.overviewNote || (portfolio.skills && portfolio.skills.length > 0)) && (
          <section
            aria-label={`${portfolio.title} project overview`}
            className="grid gap-6 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-7 md:grid-cols-3"
          >
            <div className="md:col-span-2">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                Project Overview
              </p>
              {portfolio.overviewNote && (
                <p className="mt-2.5 text-sm leading-relaxed text-[#422515] sm:text-base">
                  {portfolio.overviewNote}
                </p>
              )}
              {portfolio.subcategoryLabel && (
                <p className="mt-3 font-mono text-xs text-[#6B4E42]">
                  {portfolio.softwareName} · {portfolio.subcategoryLabel}
                </p>
              )}
              {portfolio.toolsUsed && portfolio.toolsUsed.length > 0 && (
                <div className="mt-4 border-t border-[#A3713E]/25 pt-3">
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                    Tools Used
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#422515]">
                    {portfolio.toolsUsed.join(' · ')}
                  </p>
                </div>
              )}
            </div>
            {portfolio.skills && portfolio.skills.length > 0 && (
              <div className="border-t border-[#A3713E]/25 pt-4 md:border-t-0 md:border-l md:pl-6 md:pt-0">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                  {portfolio.detailSections && portfolio.detailSections.length > 0
                    ? 'Skills Demonstrated'
                    : 'Focus Areas'}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[#3B2A24] sm:text-sm">
                  {portfolio.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="text-[#A3713E]" aria-hidden="true">—</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Optional Structured Case-Study Breakdown */}
        {portfolio.detailSections && portfolio.detailSections.length > 0 && (
          <section
            aria-label={`${portfolio.title} design breakdown`}
            className="grid gap-4 sm:grid-cols-2"
          >
            {portfolio.detailSections.map((section) => (
              <article
                key={section.id}
                className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 transition-colors hover:border-[#5B0F1A]/55 sm:last:odd:col-span-2"
              >
                <h2 className="font-serif text-lg font-semibold text-[#5B0F1A]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                  {section.body}
                </p>
              </article>
            ))}
          </section>
        )}

        {/* Bottom CTA Footer */}
        <footer className="flex flex-col items-start justify-between gap-4 border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
              {portfolio.title}
            </p>
            <p className="mt-1 text-xs text-[#5C3924] sm:text-sm">
              All {portfolio.totalPages} original PDF pages preserved in native {aspectLabel} proportions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#5B0F1A] bg-[#F7F3EE] px-4 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#EFE0C9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014]"
            >
              <span>Collaborate</span>
            </button>
          </div>
        </footer>
      </main>

      {lightboxOpen && (
        <PortfolioPdfLightbox
          portfolio={portfolio}
          activeIndex={safeIndex}
          onChangeIndex={(next) => navigateToPage(next)}
          onClose={handleCloseLightbox}
        />
      )}
    </div>
  );
}
