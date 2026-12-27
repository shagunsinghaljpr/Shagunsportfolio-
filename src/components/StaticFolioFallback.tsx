import React from 'react';
import { BlockPrintPatternDefs } from './ScarfArtwork';

interface StaticFolioFallbackProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  onOpenAndGoToWork: () => void;
}

export function StaticFolioFallback({
  isOpen,
  onToggleOpen,
  onOpenAndGoToWork,
}: StaticFolioFallbackProps) {
  return (
    <div
      className="relative mx-auto w-full max-w-[440px] select-none"
      data-testid="static-folio-fallback"
      data-folio-open={isOpen ? 'true' : 'false'}
    >
      {/* Subtle contact shadow */}
      <div
        className="mx-auto w-[92%] rounded-[24px] bg-[#311B0E]/20 p-2 sm:p-3 transition-transform duration-500"
        style={{
          boxShadow: '0 24px 48px -18px rgba(49, 27, 14, 0.42)',
        }}
      >
        <div className="relative flex overflow-hidden rounded-[18px] border border-[#311B0E] bg-[#F7EFE2]">
          {/* Spine */}
          <div className="flex w-6 sm:w-8 shrink-0 flex-col justify-between bg-[#311B0E] py-8 border-r border-[#A3713E]/45">
            <span className="h-1.5 w-full bg-[#A3713E]" />
            <span className="h-1.5 w-full bg-[#A3713E]" />
            <span className="h-1.5 w-full bg-[#A3713E]" />
          </div>

          {/* Interior Spread (revealed when open) */}
          <div className="relative flex-1 bg-[#F7EFE2] p-5 sm:p-6">
            {isOpen ? (
              <div className="space-y-4 text-left">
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
                    className="bg-[#3A1014] px-3.5 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
                  >
                    Inspect work
                  </button>
                </div>
              </div>
            ) : (
              /* Closed Wine Cover with Arched Cutout + Embossed SS Monogram */
              <div className="relative rounded-r-xl bg-[#3A1014] p-5 sm:p-6 text-center text-[#E7CBA4] border border-[#A3713E]/55">
                <div className="border border-[#A3713E]/45 p-4">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#E7CBA4]">
                    THE SOCIAL EDIT
                  </p>

                  {/* Arched cutout revealing the repeating block-print scarf */}
                  <div className="mx-auto mt-4 w-44 sm:w-48 overflow-hidden arch-frame border-2 border-[#A3713E] bg-[#E7CBA4] shadow-inner">
                    <svg
                      viewBox="0 0 180 180"
                      className="h-36 sm:h-40 w-full"
                      role="img"
                      aria-label="Arched cutout revealing repeating Jaipur four-petal block-print scarf motif"
                    >
                      <BlockPrintPatternDefs id="static-folio-cutout" />
                      <rect width="180" height="180" fill="url(#static-folio-cutout)" />
                    </svg>
                  </div>

                  {/* Embossed Gold SS Monogram */}
                  <div className="mt-4 flex flex-col items-center">
                    <span className="font-serif text-3xl italic font-semibold tracking-tight text-[#E7CBA4]">
                      SS
                    </span>
                    <span className="mt-1 h-[1px] w-14 bg-[#A3713E]" />
                    <span className="mt-2 text-xs font-medium tracking-[0.16em] text-[#E7CBA4]/90">
                      ONE SCARF, THREE PLANS
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenAndGoToWork}
                    className="mt-5 inline-flex items-center justify-center bg-[#E7CBA4] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#F7EFE2] transition-colors"
                  >
                    Open folio &amp; view work
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
