import React, { useState } from 'react';
import { ArrowRight, BookOpen, Eye, Layers, Sparkles } from 'lucide-react';
import {
  JAIPUR_OFFLINE_STRATEGIES,
  getGalleryByPosition,
  type OfflineStrategySpec,
} from '../data/auranaCaseStudyData';
import type { AuranaArtworkItem } from '../data/auranaData';
import type { FinishId } from '../utils/auranaShopEngine';

interface AuranaOfflineGrowthSectionProps {
  onOpenArtwork: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
  onTryComparison: (preset: FinishId) => void;
}

export const AuranaOfflineGrowthSection: React.FC<AuranaOfflineGrowthSectionProps> = ({
  onOpenArtwork,
  onTryComparison,
}) => {
  const [activeMockupNum, setActiveMockupNum] = useState<string>('01');
  const heroClosed = getGalleryByPosition(15);
  const heroSwatch = getGalleryByPosition(18);

  const selectedStrategy: OfflineStrategySpec =
    JAIPUR_OFFLINE_STRATEGIES.find((s) => s.num === activeMockupNum) ?? JAIPUR_OFFLINE_STRATEGIES[0];

  return (
    <section
      id="jaipur-offline-pilot"
      aria-labelledby="jaipur-offline-heading"
      className="mt-14 scroll-mt-24 border-t-2 border-[#747956] pt-12"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
            Organic Offline Growth · AURANA in Jaipur
          </p>
          <h3
            id="jaipur-offline-heading"
            className="mt-2 text-2xl font-medium text-[#382419] sm:text-3xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            How would someone discover AURANA without an ad?
          </h3>
        </div>
        <span className="border border-[#747956]/50 bg-[#EFE8DB] px-3 py-1 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#444B35]">
          Proposed Jaipur pilot · 30 days · no paid media
        </span>
      </div>

      {/* Opening copy beside compact print mockup */}
      <div className="mt-8 grid gap-8 border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-[15px] leading-[1.8] text-[#382419]">
            “How would someone discover AURANA if they never saw an ad? I’d start with a compact at
            a design meetup, a question at a mirror and a recommendation someone can take home to a
            friend. I’d look for a simple sign of word of mouth. Did someone new come back with a
            friend’s card?”
          </p>
          <p className="mt-4 text-[13px] leading-relaxed text-[#5D4B3D]">
            This is a <strong className="font-semibold text-[#382419]">proposed</strong> community
            pilot for a self-initiated concept using paper mockups and intact artwork only. No
            cosmetic samples, skin application, sales, invented customers or confirmed venue
            partners. Every activity works completely without a phone; digital links below are
            optional secondary previews.
          </p>
        </div>

        {/* Small Pocket Foldout Print Mockup */}
        <div className="lg:col-span-5">
          <div className="border border-[#D9C6AF] bg-[#EFE8DB] p-4">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
              Compact Foldout Concept · Paper Mockup
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {heroClosed && (
                <button
                  type="button"
                  onClick={(e) => onOpenArtwork(heroClosed, e.currentTarget)}
                  className="group flex flex-col border border-[#D9C6AF] bg-[#FBF8F2] p-2 text-left transition-colors hover:border-[#747956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35]"
                  aria-label={`Open full view of ${heroClosed.title}`}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                    <img
                      src={heroClosed.imageUrl}
                      alt={heroClosed.altText}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="mt-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#444B35]">
                    Outside · Lid
                  </span>
                </button>
              )}
              {heroSwatch && (
                <button
                  type="button"
                  onClick={(e) => onOpenArtwork(heroSwatch, e.currentTarget)}
                  className="group flex flex-col border border-[#D9C6AF] bg-[#FBF8F2] p-2 text-left transition-colors hover:border-[#747956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35]"
                  aria-label={`Open full view of ${heroSwatch.title}`}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                    <img
                      src={heroSwatch.imageUrl}
                      alt={heroSwatch.altText}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="mt-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#444B35]">
                    Inside · Swatch
                  </span>
                </button>
              )}
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-[#5D4B3D]">
              Folded pocket sheet — no QR code or tracking required.
            </p>
          </div>
        </div>
      </div>

      {/* Four Original Offline Strategies */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {JAIPUR_OFFLINE_STRATEGIES.map((strategy) => {
          const images = strategy.artworkPositions
            .map((pos) => getGalleryByPosition(pos))
            .filter((item): item is AuranaArtworkItem => Boolean(item));
          const isSelected = strategy.num === activeMockupNum;
          return (
            <article
              key={strategy.num}
              className={`flex flex-col border p-6 transition-colors ${
                isSelected ? 'border-[#444B35] bg-[#FBF8F2]' : 'border-[#D9C6AF] bg-[#FBF8F2]/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B35D53]">
                  {strategy.num} · {strategy.window}
                </span>
                <span className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#747956]">
                  {strategy.roleLabel}
                </span>
              </div>
              <h4
                className="mt-2 text-xl font-medium text-[#382419]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {strategy.title}
              </h4>
              <p className="mt-0.5 text-xs font-medium text-[#444B35]">{strategy.subtitle}</p>
              <p className="mt-3 text-[13px] leading-[1.7] text-[#5D4B3D]">{strategy.summary}</p>

              <dl className="mt-4 space-y-2.5 border-t border-[#E4D7C5] pt-4 text-[12.5px] leading-relaxed">
                <div>
                  <dt className="font-semibold text-[#382419]">Conversation starter</dt>
                  <dd className="text-[#5D4B3D]">{strategy.conversationStarter}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#382419]">What spreads</dt>
                  <dd className="text-[#5D4B3D]">{strategy.whatSpreads}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#382419]">What to count</dt>
                  <dd className="text-[#5D4B3D]">{strategy.whatToCount}</dd>
                </div>
              </dl>

              {images.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {images.map((img) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={(e) => onOpenArtwork(img, e.currentTarget)}
                      className="inline-flex items-center gap-1.5 border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1 text-[11px] text-[#382419] transition-colors hover:border-[#747956]"
                    >
                      <Eye className="h-3 w-3 text-[#747956]" aria-hidden="true" />
                      <span className="max-w-[160px] truncate">{img.title}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveMockupNum(strategy.num)}
                  className="inline-flex items-center gap-1.5 border border-[#444B35] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#444B35] transition-colors hover:bg-[#444B35] hover:text-[#F7F3EA]"
                >
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect print mockup</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTryComparison(strategy.finderPreset)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#747956] underline underline-offset-4 hover:text-[#382419]"
                >
                  <span>Try this comparison</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Print Concept Inspector (Paper-Only Formats) */}
      <div className="mt-10 border border-[#D9C6AF] bg-[#EFE8DB] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9C6AF] pb-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#444B35]" aria-hidden="true" />
            <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#444B35]">
              Proposed Print Concepts (Paper-only route)
            </h4>
          </div>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select print concept mockup">
            {JAIPUR_OFFLINE_STRATEGIES.map((s) => (
              <button
                key={s.num}
                type="button"
                role="tab"
                aria-selected={s.num === activeMockupNum}
                onClick={() => setActiveMockupNum(s.num)}
                className={`border px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  s.num === activeMockupNum
                    ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                    : 'border-[#D9C6AF] bg-[#FBF8F2] text-[#382419] hover:border-[#747956]'
                }`}
              >
                {s.num} · {s.printFormat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#747956]">
              {selectedStrategy.window} · {selectedStrategy.productFocus}
            </p>
            <h5
              className="mt-1.5 text-xl font-medium text-[#382419]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {selectedStrategy.printFormat}
            </h5>
            <p className="mt-2 text-[13px] leading-relaxed text-[#5D4B3D]">
              {selectedStrategy.printHint}
            </p>

            {/* Tear-off card live specimen when Strategy 04 selected */}
            {selectedStrategy.num === '04' && (
              <div className="mt-4 grid grid-cols-2 border border-dashed border-[#444B35] bg-[#FBF8F2] text-[11px]">
                <div className="border-r border-dashed border-[#444B35] p-3">
                  <p className="font-semibold uppercase tracking-[0.1em] text-[#747956]">
                    Your half
                  </p>
                  <p className="mt-1.5 text-[#382419]">Saved finish: [ ] Light [ ] Flush [ ] Tint</p>
                </div>
                <div className="p-3">
                  <p className="font-semibold uppercase tracking-[0.1em] text-[#B35D53]">
                    Guest half
                  </p>
                  <p className="mt-1.5 text-[#382419]">
                    “I picked ____ for you because ____.”
                  </p>
                  <p className="mt-1 text-[10px] text-[#6E5C4D]">Serial #JPR-__ (non-personal)</p>
                </div>
              </div>
            )}

            {selectedStrategy.num === '03' && (
              <div className="mt-4 border border-dashed border-[#444B35] bg-[#FBF8F2] p-3 text-[11.5px] text-[#382419]">
                <p className="font-semibold uppercase tracking-[0.1em] text-[#747956]">
                  Salon Comparison Slip Preview
                </p>
                <p className="mt-1">Venue code: S1 / S2 · Non-personal serial · Zero commission</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => onTryComparison(selectedStrategy.finderPreset)}
              className="mt-4 inline-flex items-center gap-1.5 border border-[#382419] bg-[#F7F3EA] px-4 py-2 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#382419] transition-colors hover:bg-[#382419] hover:text-[#F7F3EA]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try this comparison</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:col-span-7 lg:grid-cols-3">
            {selectedStrategy.artworkPositions.map((pos) => {
              const art = getGalleryByPosition(pos);
              if (!art) return null;
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={(e) => onOpenArtwork(art, e.currentTarget)}
                  className="flex flex-col border border-[#D9C6AF] bg-[#FBF8F2] p-2 text-left transition-colors hover:border-[#747956]"
                  aria-label={`Open full view of ${art.title}`}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                    <img
                      src={art.imageUrl}
                      alt={art.altText}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="mt-2 line-clamp-2 text-[11px] font-medium text-[#382419]">
                    {art.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
