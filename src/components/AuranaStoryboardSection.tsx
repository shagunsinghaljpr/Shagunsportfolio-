import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import {
  REEL_STORYBOARDS,
  SHOOT_LIST_SPECS,
  getGalleryByPosition,
} from '../data/auranaCaseStudyData';
import type { AuranaArtworkItem } from '../data/auranaData';

interface AuranaStoryboardSectionProps {
  onOpenArtwork: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
}

const MOODBOARD_POSITIONS = [14, 15, 16, 18, 24, 33, 37, 41, 42, 43, 57];

export const AuranaStoryboardSection: React.FC<AuranaStoryboardSectionProps> = ({
  onOpenArtwork,
}) => {
  const [selectedReelId, setSelectedReelId] = useState<string>(REEL_STORYBOARDS[0].id);
  const [beatIndex, setBeatIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeReel = REEL_STORYBOARDS.find((r) => r.id === selectedReelId) ?? REEL_STORYBOARDS[0];
  const activeBeat = activeReel.beats[beatIndex] ?? activeReel.beats[0];
  const beatArt = getGalleryByPosition(activeBeat.artworkPos);

  useEffect(() => {
    if (!isPlaying) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (beatIndex < activeReel.beats.length - 1) {
        setBeatIndex((i) => i + 1);
      } else {
        setIsPlaying(false);
      }
    }, Math.max(1800, activeBeat.durationSec * 700));
    return () => window.clearTimeout(timer);
  }, [isPlaying, beatIndex, activeBeat.durationSec, activeReel.beats.length]);

  const handleSelectReel = (id: string) => {
    setSelectedReelId(id);
    setBeatIndex(0);
    setIsPlaying(false);
  };

  return (
    <div className="mt-8 space-y-10">
      {/* Visual Direction & Shot List */}
      <div className="grid gap-6 md:grid-cols-3">
        {SHOOT_LIST_SPECS.map((item) => (
          <div key={item.product} className="border border-[#D9C6AF] bg-[#FBF8F2] p-5">
            <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
              Proposed shot plan
            </p>
            <h3
              className="mt-1.5 text-lg font-medium text-[#382419]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {item.product}
            </h3>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#5D4B3D]">{item.setups}</p>
            <p className="mt-3 border-t border-[#E4D7C5] pt-2.5 text-[11px] font-medium text-[#444B35]">
              Crop plan: {item.ratios}
            </p>
          </div>
        ))}
      </div>

      {/* Moodboard Reference Strip */}
      <div>
        <p className="mb-3 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
          Shoot moodboard & lighting references (open any frame full-size)
        </p>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {MOODBOARD_POSITIONS.slice(0, 6).map((pos) => {
            const art = getGalleryByPosition(pos);
            if (!art) return null;
            return (
              <button
                key={art.id}
                type="button"
                onClick={(e) => onOpenArtwork(art, e.currentTarget)}
                className="aspect-[4/5] overflow-hidden border border-[#D9C6AF] bg-[#EFE8DB] p-1.5 transition-colors hover:border-[#747956]"
                aria-label={`Open moodboard reference: ${art.title}`}
              >
                <img
                  src={art.imageUrl}
                  alt={art.altText}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Storyboard Preview (No fake video player) */}
      <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D7C5] pb-4">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#B35D53]">
              Storyboard preview · Final edit planned
            </p>
            <h3
              className="mt-1 text-2xl font-medium text-[#382419]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {activeReel.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#6E5C4D]">
              {activeReel.duration} · Linked to {activeReel.linkedDay} · Designed to read with sound off
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select Reel storyboard">
            {REEL_STORYBOARDS.map((r) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={r.id === selectedReelId}
                onClick={() => handleSelectReel(r.id)}
                className={`border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  r.id === selectedReelId
                    ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                    : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419] hover:border-[#747956]'
                }`}
              >
                {r.title.split(' · ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            {beatArt && (
              <button
                type="button"
                onClick={(e) => onOpenArtwork(beatArt, e.currentTarget)}
                className="mx-auto block w-full max-w-[340px] border border-[#D9C6AF] bg-[#EFE8DB] p-3"
                aria-label={`Inspect storyboard frame: ${beatArt.title}`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                  <img
                    src={beatArt.imageUrl}
                    alt={beatArt.altText}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#444B35]">
                  {activeBeat.time} · Frame {beatIndex + 1} of {activeReel.beats.length}
                </p>
              </button>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="border-l-2 border-[#747956] bg-[#F7F3EA] p-5">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#747956]">
                On-screen / spoken line ({activeBeat.time})
              </p>
              <p
                className="mt-2 text-2xl font-medium text-[#382419]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                “{activeBeat.line}”
              </p>
              <p className="mt-3 text-[13px] text-[#5D4B3D]">
                <strong className="font-semibold text-[#382419]">Visual:</strong> {activeBeat.visual}
              </p>
              <p className="mt-1 text-[13px] text-[#5D4B3D]">
                <strong className="font-semibold text-[#382419]">Transition:</strong>{' '}
                {activeBeat.transition}
              </p>
            </div>

            {/* User Controls */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setBeatIndex((i) => Math.max(0, i - 1));
                }}
                disabled={beatIndex === 0}
                className="inline-flex items-center gap-1 border border-[#D9C6AF] bg-[#F7F3EA] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#382419] disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (beatIndex === activeReel.beats.length - 1 && !isPlaying) {
                    setBeatIndex(0);
                    setIsPlaying(true);
                  } else {
                    setIsPlaying((p) => !p);
                  }
                }}
                className="inline-flex items-center gap-1.5 bg-[#444B35] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA] hover:bg-[#382419]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play preview</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setBeatIndex((i) => Math.min(activeReel.beats.length - 1, i + 1));
                }}
                disabled={beatIndex >= activeReel.beats.length - 1}
                className="inline-flex items-center gap-1 border border-[#D9C6AF] bg-[#F7F3EA] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#382419] disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setBeatIndex(0);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#747956] hover:text-[#382419]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay</span>
              </button>
            </div>

            {/* Beat Strip */}
            <div className="mt-5 grid grid-cols-5 gap-1.5">
              {activeReel.beats.map((b, idx) => (
                <button
                  key={b.time}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setBeatIndex(idx);
                  }}
                  className={`border px-2 py-2 text-center text-[10.5px] transition-colors ${
                    idx === beatIndex
                      ? 'border-[#382419] bg-[#382419] font-semibold text-[#F7F3EA]'
                      : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#5D4B3D] hover:border-[#747956]'
                  }`}
                >
                  {b.time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
