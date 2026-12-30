import React, { useEffect, useState } from 'react';
import { BlockPrintPatternDefs } from './ScarfArtwork';

interface StaticFolioFallbackProps {
  isOpen: boolean;
  sealPressed?: boolean;
  peekActive?: boolean;
  entranceSkipped?: boolean;
  onToggleOpen: () => void;
  onOpenAndGoToWork: () => void;
}

const CAMPAIGN_LOOKS = [
  { label: '01 · Morning Wrap', time: '9 AM', bg: '#E7CBA4', ink: '#3A1014', accent: '#A3713E' },
  { label: '02 · Market Drape', time: '4 PM', bg: '#5B0F1A', ink: '#F7EFE2', accent: '#E5B76D' },
  { label: '03 · Evening Fold', time: '8 PM', bg: '#3B2A24', ink: '#E7CBA4', accent: '#D8B077' },
] as const;

export function StaticFolioFallback({
  isOpen,
  sealPressed = false,
  peekActive = false,
  entranceSkipped = false,
  onToggleOpen,
  onOpenAndGoToWork,
}: StaticFolioFallbackProps) {
  // A121: Once-per-visit Jaipur window shutter peek (200ms open, 380ms hold, 240ms close)
  const [shutterPhase, setShutterPhase] = useState<'closed' | 'open' | 'done'>('closed');
  // A122: Filmstrip index cycling 3 real campaign frames on hover/focus of "Peek inside folio"
  const [lookIndex, setLookIndex] = useState(0);
  // A123: 5-sheet gilded fore-edge ripple on pointer move across right edge
  const [edgeRippleActive, setEdgeRippleActive] = useState(false);

  useEffect(() => {
    if (entranceSkipped) {
      if (shutterPhase !== 'done') setShutterPhase('done');
      return;
    }
    if (isOpen || peekActive || shutterPhase === 'done') return;
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShutterPhase('done');
      return;
    }
    const openTimer = window.setTimeout(() => setShutterPhase('open'), 780);
    const closeTimer = window.setTimeout(() => setShutterPhase('closed'), 1300);
    const doneTimer = window.setTimeout(() => setShutterPhase('done'), 1540);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(closeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isOpen, peekActive, shutterPhase, entranceSkipped]);

  // Immediately end A121 when A122 takes control of the arch window
  useEffect(() => {
    if (peekActive && shutterPhase !== 'done') {
      setShutterPhase('done');
    }
  }, [peekActive, shutterPhase]);

  useEffect(() => {
    if (!peekActive || isOpen) {
      setLookIndex(0);
      return;
    }
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const interval = window.setInterval(() => {
      setLookIndex((prev) => (prev + 1) % CAMPAIGN_LOOKS.length);
    }, 850);
    return () => window.clearInterval(interval);
  }, [peekActive, isOpen]);

  const triggerForeEdgeRipple = () => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (edgeRippleActive) return;
    setEdgeRippleActive(true);
    window.setTimeout(() => setEdgeRippleActive(false), 680);
  };

  const activeLook = CAMPAIGN_LOOKS[lookIndex] ?? CAMPAIGN_LOOKS[0];

  return (
    <div
      className="animate-perspective-fold relative mx-auto w-full max-w-[440px] select-none"
      data-testid="static-folio-fallback"
      data-folio-open={isOpen ? 'true' : 'false'}
      data-a121-phase={shutterPhase}
      data-a122-active={peekActive ? 'true' : 'false'}
    >
      {/* Subtle contact shadow (A76 dynamic shadow scale/shift when opened) */}
      <div
        className={`mx-auto w-[92%] rounded-[24px] bg-[#311B0E]/20 p-2 sm:p-3 transition-transform duration-500 ${
          isOpen ? 'scale-[1.02] translate-y-0.5' : ''
        }`}
        style={{
          boxShadow: isOpen
            ? '0 30px 54px -20px rgba(49, 27, 14, 0.48)'
            : '0 24px 48px -18px rgba(49, 27, 14, 0.42)',
        }}
      >
        <div className="relative flex overflow-hidden rounded-[18px] border border-[#311B0E] bg-[#F7EFE2]">
          {/* Spine (A77 subtle flex on open — remains fixed during A123 edge ripple) */}
          <div
            className={`flex w-6 sm:w-8 shrink-0 flex-col justify-between bg-[#311B0E] py-8 border-r border-[#A3713E]/45 transition-transform duration-300 ${
              isOpen ? 'scale-x-105' : ''
            }`}
          >
            <span className="h-1.5 w-full bg-[#A3713E]" />
            <span className="h-1.5 w-full bg-[#A3713E]" />
            <span className="h-1.5 w-full bg-[#A3713E]" />
          </div>

          {/* Interior Spread (revealed when open via T06 circular seal wipe) */}
          <div className="relative min-w-0 flex-1 bg-[#F7EFE2] p-4 sm:p-6">
            {isOpen ? (
              <div className="animate-seal-wipe space-y-4 text-left">
                <div className="border-b border-[#A3713E]/40 pb-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    Inside Campaign Folio
                  </p>
                  <p className="font-serif text-xl italic font-semibold text-[#3A1014]">
                    One Scarf, Three Plans
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-[#3A1014]/20 bg-[#E7CBA4]/55 p-3">
                    <p className="text-xs font-semibold text-[#3A1014]">01 · Carousel</p>
                    <p className="mt-1 text-xs text-[#422515]">5 slides · 9 AM / 4 PM / 8 PM</p>
                  </div>
                  <div className="border border-[#3A1014]/20 bg-[#3A1014] p-3 text-[#E7CBA4]">
                    <p className="text-xs font-semibold">02 · Storyboard</p>
                    <p className="mt-1 text-xs text-[#E7CBA4]/85">15s Reel · 5 timed cuts</p>
                  </div>
                </div>

                <div className="border border-[#A3713E]/45 bg-[#FBF6EE] p-3">
                  <p className="text-xs font-semibold text-[#3A1014]">03 · Planning Sheet</p>
                  <p className="mt-1 text-xs text-[#422515]">
                    Mon Story Poll → Wed Carousel → Fri Reel → Sun Recap
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={onToggleOpen}
                    className="text-xs font-semibold text-[#3A1014] underline underline-offset-4 hover:text-[#4E181D]"
                  >
                    Close cover
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAndGoToWork}
                    className="btn-press bg-[#3A1014] px-3.5 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
                  >
                    Inspect work
                  </button>
                </div>
              </div>
            ) : (
              /* Closed Wine Cover with Arched Cutout + Embossed SS Monogram */
              <div className="relative rounded-r-xl bg-[#3A1014] p-4 sm:p-6 text-center text-[#E7CBA4] border border-[#A3713E]/55">
                <div className="border border-[#A3713E]/45 p-3 sm:p-4">
                  {/* A62: Subtle curved SVG motion-path arc label */}
                  <svg
                    viewBox="0 0 220 26"
                    className="mx-auto h-6 w-full max-w-[12rem] overflow-hidden"
                    aria-hidden="true"
                  >
                    <defs>
                      <path id="hero-folio-arc-path" d="M 14 22 Q 110 2 206 22" fill="none" />
                    </defs>
                    <text className="hero-motion-arc-text fill-[#E7CBA4] text-[10px] font-semibold">
                      <textPath href="#hero-folio-arc-path" startOffset="50%" textAnchor="middle">
                        THE SOCIAL EDIT
                      </textPath>
                    </text>
                  </svg>
                  <span className="sr-only">THE SOCIAL EDIT</span>

                  {/* Arched cutout: A17 gold trace, A81 jharokha wave, A121 shutters, A122 3-look filmstrip */}
                  <div className="relative mx-auto mt-3 w-full max-w-[11rem] sm:max-w-[12rem] overflow-hidden arch-frame border-2 border-[#A3713E] bg-[#E7CBA4] shadow-inner">
                    {/* Revealed interior campaign frame behind shutters (A121) & filmstrip (A122) */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-3 text-center transition-colors duration-300"
                      style={{
                        backgroundColor: peekActive ? activeLook.bg : '#FBF6EE',
                        color: peekActive ? activeLook.ink : '#3A1014',
                      }}
                    >
                      {!peekActive && (
                        <svg viewBox="0 0 180 180" className="pointer-events-none absolute inset-0 h-full w-full opacity-25">
                          <BlockPrintPatternDefs id="static-folio-backdrop" />
                          <rect width="180" height="180" fill="url(#static-folio-backdrop)" />
                        </svg>
                      )}
                      <span
                        className="relative z-10 font-sans text-[9px] font-bold uppercase tracking-[0.18em]"
                        style={{ color: peekActive ? activeLook.accent : '#6B4E42' }}
                      >
                        {peekActive ? activeLook.time : 'CAMPAIGN'}
                      </span>
                      <p className="relative z-10 mt-1 font-serif text-sm font-semibold leading-tight">
                        {peekActive ? activeLook.label : 'One Scarf, Three Plans'}
                      </p>
                      <span
                        className="mt-2 h-[1px] w-8"
                        style={{ backgroundColor: peekActive ? activeLook.accent : '#A3713E' }}
                      />
                      {peekActive && (
                        <div className="mt-2 flex items-center gap-1.5">
                          {CAMPAIGN_LOOKS.map((l, idx) => (
                            <span
                              key={l.label}
                              className="h-1.5 w-1.5 rounded-full transition-transform duration-200"
                              style={{
                                backgroundColor: idx === lookIndex ? activeLook.accent : 'rgba(247,243,238,0.45)',
                                transform: idx === lookIndex ? 'scale(1.3)' : 'scale(1)',
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* A121: Two narrow perspective shutters carrying the original Jaipur block-print motif */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 flex pointer-events-none ${
                        peekActive ? 'opacity-0' : 'opacity-100'
                      } transition-opacity duration-200`}
                    >
                      <div
                        className="h-full w-1/2 overflow-hidden origin-left border-r border-[#A3713E]/30 transition-transform"
                        style={{
                          transform:
                            shutterPhase === 'open'
                              ? 'perspective(260px) rotateY(-68deg)'
                              : 'perspective(260px) rotateY(0deg)',
                          transitionDuration: shutterPhase === 'open' ? '200ms' : '240ms',
                          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      >
                        <svg viewBox="0 0 90 180" className="h-36 sm:h-40 w-full block">
                          <BlockPrintPatternDefs id="static-folio-left" />
                          <rect width="90" height="180" fill="url(#static-folio-left)" />
                        </svg>
                      </div>
                      <div
                        className="h-full w-1/2 overflow-hidden origin-right border-l border-[#A3713E]/30 transition-transform"
                        style={{
                          transform:
                            shutterPhase === 'open'
                              ? 'perspective(260px) rotateY(68deg)'
                              : 'perspective(260px) rotateY(0deg)',
                          transitionDuration: shutterPhase === 'open' ? '200ms' : '240ms',
                          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      >
                        <svg viewBox="90 0 90 180" className="h-36 sm:h-40 w-full block">
                          <BlockPrintPatternDefs id="static-folio-right" />
                          <rect x="90" width="90" height="180" fill="url(#static-folio-right)" />
                        </svg>
                      </div>
                    </div>

                    {/* A17 gold arch trace highlight */}
                    <svg
                      viewBox="0 0 180 180"
                      className="pointer-events-none relative z-10 h-36 sm:h-40 w-full block"
                      role="img"
                      aria-label="Arched cutout revealing repeating Jaipur four-petal block-print scarf motif"
                    >
                      <path
                        d="M 8 176 L 8 92 A 82 82 0 0 1 172 92 L 172 176"
                        fill="none"
                        stroke="#F7EFE2"
                        strokeOpacity="0.65"
                        strokeWidth="1.5"
                        className="arch-trace-path animate-arch-trace"
                      />
                    </svg>

                    {/* A81: Staggered miniature arch light wave clipped to window (35ms stagger, 450ms) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                      data-testid="jharokha-wave-overlay"
                    >
                      {[0, 1, 2].map((idx) => (
                        <span
                          key={idx}
                          style={
                            {
                              '--jharokha-delay': `${idx * 35 + 160}ms`,
                            } as React.CSSProperties
                          }
                          className="jharokha-light-wave absolute inset-y-0 left-1/3 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,248,232,0.52),transparent)]"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Embossed Gold SS Monogram (A82 tactile seal press feedback) */}
                  <div className="mt-4 flex flex-col items-center">
                    <button
                      type="button"
                      onClick={onToggleOpen}
                      aria-label="Toggle campaign folio cover"
                      data-testid="ss-seal-button"
                      className={`ss-seal-emboss flex h-12 w-12 items-center justify-center rounded-full border border-[#A3713E]/70 bg-[#3A1014] shadow-sm ${
                        sealPressed ? 'is-pressed' : ''
                      }`}
                    >
                      <span className="font-serif text-2xl italic font-semibold tracking-tight text-[#E7CBA4]">
                        SS
                      </span>
                    </button>
                    <span className="mt-2 h-[1px] w-14 bg-[#A3713E]" />
                    <span className="mt-2 text-xs font-medium tracking-[0.16em] text-[#E7CBA4]/90">
                      ONE SCARF, THREE PLANS
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenAndGoToWork}
                    className="btn-press mt-5 inline-flex items-center justify-center bg-[#E7CBA4] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#F7EFE2] transition-colors"
                  >
                    Open folio &amp; view work
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* A123: Five fine ivory leaf edges on the fore-edge (first leaf gilded) */}
          {!isOpen && (
            <div
              aria-hidden="true"
              data-testid="folio-fore-edge"
              onPointerEnter={triggerForeEdgeRipple}
              onPointerMove={triggerForeEdgeRipple}
              className="relative flex w-3 sm:w-3.5 shrink-0 cursor-pointer flex-row items-stretch bg-[#E8DCCB] border-l border-[#B79E8C]/60 overflow-hidden"
            >
              {[0, 1, 2, 3, 4].map((sheetIdx) => (
                <span
                  key={sheetIdx}
                  className={`flex-1 ${
                    sheetIdx === 0
                      ? 'bg-[#E5B76D]/90 border-r border-[#9A6934]/40'
                      : 'bg-[#F7F3EE] border-r border-[#B79E8C]/45'
                  } ${edgeRippleActive ? 'folio-leaf-ripple' : ''}`}
                  style={
                    edgeRippleActive
                      ? ({
                          animationDelay: `${sheetIdx * 55}ms`,
                          '--leaf-shift': `${Math.max(1.5, 5 - sheetIdx * 0.85)}px`,
                        } as React.CSSProperties)
                      : undefined
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
