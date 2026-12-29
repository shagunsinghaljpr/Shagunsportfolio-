import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  Compass,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export interface RevoraDesignNote {
  id: '01' | '02' | '03';
  number: string;
  label: string;
  explanation: string;
  focusDescription: string;
  // Percentages locked to the 1080x1350 (4:5) artwork coordinate space, padded outward so borders never touch lettering
  outline: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
  marginAnchorTop: string;
}

export const REVORA_DESIGN_NOTES: RevoraDesignNote[] = [
  {
    id: '01',
    number: '01',
    label: 'The R',
    explanation: 'Thick and thin strokes give the initial its shape, even at thumbnail size.',
    focusDescription: 'Upper curve of the R',
    outline: {
      left: '21%',
      top: '13.5%',
      width: '55.5%',
      height: '35.2%',
    },
    marginAnchorTop: '31%',
  },
  {
    id: '02',
    number: '02',
    label: 'The reading space',
    explanation: 'The paragraph sits in a gap in the letter. Bold phrases make the service list easy to find.',
    focusDescription: 'Paragraph in the lower left',
    outline: {
      left: '4.5%',
      top: '49%',
      width: '55.5%',
      height: '19.8%',
    },
    marginAnchorTop: '59%',
  },
  {
    id: '03',
    number: '03',
    label: 'The signature',
    explanation:
      "The small REVORA wordmark and ‘House of Branding and Marketing’ line close the poster.",
    focusDescription: 'Wordmark at the bottom centre',
    outline: {
      left: '29.5%',
      top: '87.8%',
      width: '41%',
      height: '10.8%',
    },
    marginAnchorTop: '93%',
  },
];

export const REVORA_COLORS = [
  {
    name: 'Deep Burgundy',
    hex: '#430103',
    needsBorder: false,
  },
  {
    name: 'White',
    hex: '#FFFFFF',
    needsBorder: true,
  },
];

export const REVORA_POSTER_SRC = '/assets/revora/revora-poster.webp';
export const REVORA_POSTER_FALLBACK_SRC = '/assets/revora/revora-poster.png';
export const REVORA_POSTER_ALT =
  'Revora poster with an oversized white R surrounding the agency introduction on a deep burgundy background.';

interface RevoraCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

export function RevoraCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: RevoraCaseStudyProps) {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [activeNoteId, setActiveNoteId] = useState<'01' | '02' | '03' | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Zoom modal state
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeZoomBtnRef = useRef<HTMLButtonElement | null>(null);

  const artworkContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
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

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Ignore clipboard sandbox restrictions
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const handleToggleExplore = () => {
    setExploreOpen((prev) => {
      const next = !prev;
      if (next && !activeNoteId) {
        setActiveNoteId('01');
      } else if (!next) {
        setActiveNoteId(null);
      }
      return next;
    });
  };

  const openZoomModal = () => {
    setZoomOpen(true);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const closeZoomModal = useCallback(() => {
    setZoomOpen(false);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    window.setTimeout(() => {
      zoomTriggerRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    if (!zoomOpen) return;
    closeZoomBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeZoomModal();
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
      } else if (zoomLevel > 1 && e.key === 'ArrowLeft') {
        e.preventDefault();
        setPanOffset((p) => ({ ...p, x: p.x + 28 }));
      } else if (zoomLevel > 1 && e.key === 'ArrowRight') {
        e.preventDefault();
        setPanOffset((p) => ({ ...p, x: p.x - 28 }));
      } else if (zoomLevel > 1 && e.key === 'ArrowUp') {
        e.preventDefault();
        setPanOffset((p) => ({ ...p, y: p.y + 28 }));
      } else if (zoomLevel > 1 && e.key === 'ArrowDown') {
        e.preventDefault();
        setPanOffset((p) => ({ ...p, y: p.y - 28 }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomOpen, zoomLevel, closeZoomModal]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomLevel <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: panOffset.x,
      originY: panOffset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPanOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was released
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const activeNote = exploreOpen && activeNoteId
    ? REVORA_DESIGN_NOTES.find((n) => n.id === activeNoteId) ?? null
    : null;

  return (
    <div className="animate-case-study-enter min-h-screen bg-[#F7EFE2] text-[#422515]">
      {/* Top Action Bar */}
      <div className="sticky top-[64px] z-30 border-b border-[#A3713E]/35 bg-[#FBF6EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy project link"
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#5C3105]" aria-hidden="true" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#3A1014] px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
            >
              <span>Let's Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: DOM Order = Title -> Artwork -> Controls -> Notes (matches Mobile single-column sequence & accessible reading order) */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        {/* 1. Title & Header */}
        <header className="border-b border-[#A3713E]/30 pb-6 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
            Graphic Design · Editorial Typography
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#3A1014]">
                REVORA
              </h1>
              <p className="mt-1 font-serif text-lg sm:text-2xl italic text-[#5C3924]">
                Brand Introduction Poster
              </p>
            </div>
            <div className="text-xs sm:text-sm text-[#422515] sm:text-right">
              <p className="font-semibold text-[#3A1014]">Poster design by Shagun Singhal</p>
              <p className="text-xs text-[#5C3924] tabular-nums">4:5 Portrait Poster · 1080 × 1350 px</p>
            </div>
          </div>
        </header>

        {/* Two-column layout on desktop (lg:grid-cols-12): Left = Artwork + Controls, Right = Concise Design Story + Swatches */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* LEFT COLUMN (Mobile: Artwork then Controls) */}
          <div className="space-y-5 lg:col-span-6">
            {/* 2. Complete 4:5 Artwork Frame (quiet frame, object-contain, external margin markers outside lettering) */}
            <figure className="border border-[#A3713E]/35 bg-[#FBF6EE] p-4 sm:p-6">
              <div className="flex items-stretch justify-center">
                {/* External Margin Rail (shown only when Explore the design is active) */}
                {exploreOpen && (
                  <div
                    aria-hidden="true"
                    className="relative mr-2 w-8 shrink-0 select-none sm:mr-3 sm:w-9"
                  >
                    {REVORA_DESIGN_NOTES.map((note) => {
                      const isActive = activeNoteId === note.id;
                      return (
                        <div
                          key={note.id}
                          style={{ top: note.marginAnchorTop }}
                          className={`absolute right-0 -translate-y-1/2 flex items-center gap-1 transition-opacity duration-200 ${
                            isActive ? 'opacity-100' : 'opacity-45'
                          }`}
                        >
                          <span
                            className={`inline-flex h-6 w-6 items-center justify-center font-mono text-[11px] font-bold border ${
                              isActive
                                ? 'border-[#430103] bg-[#430103] text-white shadow-xs'
                                : 'border-[#A3713E]/50 bg-[#F7EFE2] text-[#422515]'
                            }`}
                          >
                            {note.number}
                          </span>
                          <span
                            className={`h-px w-2 sm:w-3 ${
                              isActive ? 'bg-[#430103]' : 'bg-[#A3713E]/40'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Exact 4:5 Poster Frame synchronized to image proportions */}
                <div
                  ref={artworkContainerRef}
                  className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden bg-[#430103] shadow-sm"
                >
                  <img
                    src={REVORA_POSTER_SRC}
                    alt={REVORA_POSTER_ALT}
                    className="h-full w-full object-contain block select-none"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.endsWith('revora-poster.png')) {
                        target.src = REVORA_POSTER_FALLBACK_SRC;
                      }
                    }}
                  />

                  {/* Subtle Outline Overlay (NEVER placed over lettering; stays strictly in burgundy margin) */}
                  {activeNote && (
                    <div
                      aria-hidden="true"
                      style={{
                        left: activeNote.outline.left,
                        top: activeNote.outline.top,
                        width: activeNote.outline.width,
                        height: activeNote.outline.height,
                      }}
                      className="pointer-events-none absolute rounded-xs border-2 border-[#E7CBA4]/90 shadow-[0_0_0_1px_rgba(67,1,3,0.45)] transition-all duration-200 motion-reduce:transition-none"
                    />
                  )}
                </div>
              </div>

              <figcaption className="mt-3 text-center text-xs text-[#5C3924]">
                Complete 4:5 portrait poster shown uncropped ({exploreOpen && activeNote ? `Note ${activeNote.number}: ${activeNote.focusDescription}` : 'Untouched artwork'}).
              </figcaption>
            </figure>

            {/* 3. Controls (placed strictly outside the artwork) */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleToggleExplore}
                  aria-expanded={exploreOpen}
                  aria-controls="revora-design-notes-panel"
                  className={`btn-press inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    exploreOpen
                      ? 'border-[#430103] bg-[#430103] text-white'
                      : 'border-[#3A1014] bg-[#FBF6EE] text-[#3A1014] hover:bg-[#E7CBA4]'
                  }`}
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{exploreOpen ? 'Hide design notes' : 'Explore the design'}</span>
                </button>

                <button
                  ref={zoomTriggerRef}
                  type="button"
                  onClick={openZoomModal}
                  aria-label="Open zoom viewer for Revora poster"
                  className="btn-press inline-flex min-h-[42px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Zoom poster</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  aria-expanded={showTranscript}
                  aria-controls="revora-poster-transcript"
                  className="btn-press inline-flex min-h-[42px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Read poster text</span>
                  {showTranscript ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Expanded "Explore the design" three focusable buttons & explanation */}
              {exploreOpen && (
                <div
                  id="revora-design-notes-panel"
                  className="border border-[#A3713E]/40 bg-[#FBF6EE] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#A3713E]/25">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                      Interactive Design Notes
                    </p>
                    <button
                      type="button"
                      onClick={handleToggleExplore}
                      className="text-xs font-semibold text-[#3A1014] underline underline-offset-4 hover:text-[#4E181D]"
                    >
                      Return to full poster
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Select a poster design detail"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {REVORA_DESIGN_NOTES.map((note) => {
                      const isSelected = activeNoteId === note.id;
                      return (
                        <button
                          key={note.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setActiveNoteId(note.id)}
                          className={`inline-flex items-center gap-2 border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus:outline-2 focus:outline-[#3A1014] whitespace-nowrap ${
                            isSelected
                              ? 'border-[#430103] bg-[#430103] text-white'
                              : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#3A1014] hover:border-[#430103]'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] ${
                              isSelected ? 'text-[#E7CBA4]' : 'text-[#5C3924]'
                            }`}
                          >
                            {note.number}
                          </span>
                          <span>{note.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeNote && (
                    <div className="mt-4 border-l-2 border-[#430103] bg-[#F7EFE2] px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                        {activeNote.number} · {activeNote.label}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#3A1014]">
                        {activeNote.explanation}
                      </p>
                      <p className="mt-1 text-[11px] text-[#5C3924]">
                        Highlighted area: {activeNote.focusDescription}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Collapsible "Read poster text" accessible HTML block */}
              {showTranscript && (
                <section
                  id="revora-poster-transcript"
                  aria-label="Poster text transcript"
                  className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 text-sm leading-relaxed text-[#3A1014]"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                    Poster Text Transcript
                  </p>
                  <p>
                    “<strong>Revora</strong> is a{' '}
                    <strong>branding &amp; digital agency</strong> helping brands shine in the luxury
                    space. We craft signature identities that command attention, build trust, and turn
                    desire into demand.
                  </p>
                  <p className="mt-3">
                    From <strong>Logo Design, Branding, and Social Media</strong> to{' '}
                    <strong>Website</strong> Creation, Revora transforms visions into experiences that
                    feel bespoke, rare, and premium.”
                  </p>
                  <div className="mt-4 border-t border-[#A3713E]/25 pt-3 text-xs tracking-widest uppercase text-[#3A1014]">
                    <p className="font-semibold text-sm tracking-[0.18em]">REVORA</p>
                    <p className="mt-0.5 text-[11px] tracking-[0.12em] text-[#5C3924]">
                      HOUSE OF BRANDING AND MARKETING
                    </p>
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (Mobile: 4. Notes) */}
          <div className="space-y-6 lg:col-span-6">
            <article className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-8 space-y-7">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                  The brief
                </h2>
                <p className="mt-2 font-serif text-base sm:text-lg leading-relaxed text-[#3A1014]">
                  “Introduce Revora and its services in a single portrait post, with a clear reading
                  order from the first glance to the final line.”
                </p>
              </div>

              <div className="border-t border-[#A3713E]/25 pt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                  The idea
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                  “I used the R in Revora as the frame for the introduction. A break in the upright
                  stroke makes space for the copy, while the long curved leg draws the eye towards
                  the wordmark.”
                </p>
              </div>

              <div className="border-t border-[#A3713E]/25 pt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                  Colour and type
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                  “White on deep burgundy gives the letter its shape. The smaller serif text changes
                  weight to pick out the agency’s services, and the narrow wordmark signs off the
                  composition.”
                </p>

                {/* Two small labelled colour samples */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {REVORA_COLORS.map((swatch) => (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      aria-label={`Copy ${swatch.name} hex ${swatch.hex}`}
                      className="flex items-center gap-3 border border-[#A3713E]/30 bg-[#F7EFE2] p-3 text-left transition-colors hover:border-[#3A1014]"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: swatch.hex }}
                        className={`h-8 w-8 shrink-0 rounded-xs ${
                          swatch.needsBorder
                            ? 'border border-[#430103]/30'
                            : 'border border-transparent'
                        }`}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold text-[#3A1014]">
                          {swatch.name}
                        </span>
                        <span className="block font-mono text-[11px] text-[#5C3924]">
                          {copiedHex === swatch.hex ? 'Copied!' : swatch.hex}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </article>

            {/* Bottom Call to Action inside column / page */}
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                  Scope Note
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#422515]">
                  Single 4:5 editorial poster showcasing typography, layout framing, and reading flow.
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
            </div>
          </div>
        </div>
      </main>

      {/* UNOBTRUSIVE ZOOM VIEWER WITH PAN, RESET, CLOSE, ESCAPE & FOCUS RETURN */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoom viewer: REVORA Brand Introduction Poster"
          className="fixed inset-0 z-50 flex flex-col bg-black/88 backdrop-blur-xs"
          onClick={closeZoomModal}
        >
          {/* External Controls Bar (strictly outside the artwork) */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#1B1310] px-4 py-3 text-white sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-serif text-sm sm:text-base font-semibold text-[#F7EFE2]">
                REVORA — Brand Introduction Poster
              </span>
              <span className="hidden sm:inline text-xs text-[#E7CBA4]/80 tabular-nums">
                {Math.round(zoomLevel * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-2">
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
                aria-label="Reset zoom and pan"
                className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>

              <button
                ref={closeZoomBtnRef}
                type="button"
                onClick={closeZoomModal}
                aria-label="Close zoom viewer"
                className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/50 bg-[#3A1014] px-3 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Interactive Pan & Zoom Viewport */}
          <div
            className={`relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8 ${
              zoomLevel > 1
                ? isDragging
                  ? 'cursor-grabbing'
                  : 'cursor-grab'
                : 'cursor-zoom-in'
            }`}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <img
              src={REVORA_POSTER_SRC}
              alt={REVORA_POSTER_ALT}
              draggable={false}
              onClick={() => {
                if (zoomLevel === 1) {
                  setZoomLevel(1.75);
                }
              }}
              style={{
                transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
              }}
              className="max-h-[80vh] max-w-full aspect-[4/5] object-contain shadow-2xl transition-transform duration-150 ease-out motion-reduce:transition-none select-none"
            />
          </div>

          {/* Footer helper outside artwork */}
          <div
            className="border-t border-white/15 bg-[#1B1310] px-4 py-2 text-center text-[11px] text-[#E7CBA4]/80"
            onClick={(e) => e.stopPropagation()}
          >
            {zoomLevel > 1
              ? 'Drag poster to pan · Press 0 or Reset to restore · Esc to close'
              : 'Click poster or press + to zoom · Esc to close'}
          </div>
        </div>
      )}
    </div>
  );
}
