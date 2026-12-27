import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { CreditOrigin, VerticalReelItem } from '../data/projectTemplates';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { BespokeProjectArtwork } from './ProjectArtwork';

interface VerticalReelsGalleryProps {
  reels: VerticalReelItem[];
  reviewNote?: string;
  compactMode?: boolean;
}

export function VerticalReelsGallery({
  reels,
  reviewNote,
  compactMode = false,
}: VerticalReelsGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [editableCredits, setEditableCredits] = useState<Record<string, CreditOrigin>>({});

  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const swipeStartXRef = useRef<number | null>(null);

  const activeReel = reels[activeIndex] ?? reels[0];
  const resolvedVideo = resolveUploadedAsset(activeReel?.assetFileName);
  const currentCredit = editableCredits[activeReel?.id] ?? activeReel?.creditStatus;

  // Pause automatically when scrolled out of viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (!visible) {
          setIsPlaying(false);
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset playback state when switching reels
  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [activeIndex]);

  // Simulated beat progression timer when raw MP4 is not yet uploaded on disk
  useEffect(() => {
    if (resolvedVideo.available || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying, resolvedVideo.available]);

  const togglePlay = () => {
    if (resolvedVideo.available && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextPct = Number(e.target.value);
    setProgress(nextPct);
    if (resolvedVideo.available && videoRef.current && Number.isFinite(videoRef.current.duration)) {
      videoRef.current.currentTime = (nextPct / 100) * videoRef.current.duration;
    }
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reels.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % reels.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null || reels.length <= 1) return;
    const deltaX = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (deltaX > 48) goPrev();
    else if (deltaX < -48) goNext();
  };

  if (!activeReel) return null;

  const beatIndex = Math.min(
    activeReel.storyboardBeats.length - 1,
    Math.floor((progress / 100) * activeReel.storyboardBeats.length),
  );

  return (
    <div ref={sectionRef} className="space-y-6">
      {reviewNote && (
        <div className="flex items-start gap-3 border border-[#A3713E]/55 bg-[#EFE0C9]/70 p-4 text-xs sm:text-sm text-[#3A1014]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A3713E]" aria-hidden="true" />
          <p className="leading-relaxed">{reviewNote}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: 9:16 Vertical Instagram Reels Frame */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative w-full max-w-[300px] overflow-hidden border-2 border-[#3A1014] bg-[#23120B] shadow-xl select-none"
          >
            <div className="relative aspect-[9/16] w-full bg-[#1C0E08]">
              {resolvedVideo.available && resolvedVideo.url ? (
                <video
                  ref={videoRef}
                  src={resolvedVideo.url}
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onTimeUpdate={() => {
                    if (videoRef.current && videoRef.current.duration > 0) {
                      setProgress(
                        (videoRef.current.currentTime / videoRef.current.duration) * 100,
                      );
                    }
                  }}
                  onEnded={() => setIsPlaying(false)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full flex-col justify-between p-5 text-[#E7CBA4]">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span>{activeReel.code}</span>
                    <span>{activeReel.aspectLabel}</span>
                  </div>

                  <div className="my-auto space-y-4">
                    <div className="aspect-[4/3] overflow-hidden border border-[#A3713E]/45">
                      <BespokeProjectArtwork
                        artworkKey={activeReel.artworkKey}
                        title={activeReel.title}
                        assetLabel={activeReel.assetFileName}
                      />
                    </div>
                    <div className="border border-[#A3713E]/40 bg-[#311B0E] p-3 text-center">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A3713E]">
                        {isPlaying ? 'Playing Concept Beat' : 'Paused · Preview Beat'}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[#F7EFE2]">
                        {activeReel.storyboardBeats[beatIndex] ?? activeReel.description}
                      </p>
                    </div>
                  </div>

                  <p className="text-center text-[10px] text-[#E7CBA4]/75">
                    MP4 upload slot: {activeReel.assetFileName}
                  </p>
                </div>
              )}
            </div>

            {/* Interactive Control Footer cleanly below 9:16 Stage */}
            <div className="border-t border-[#A3713E]/40 bg-[#311B0E] px-3 py-2.5 text-[#E7CBA4]">
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(progress)}
                onChange={handleScrub}
                aria-label={`Seek progress for ${activeReel.title}`}
                className="w-full accent-[#E7CBA4]"
              />
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? `Pause ${activeReel.title}` : `Play ${activeReel.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#A3713E]/50 bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#A3713E]/50 bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setFullscreenOpen(true)}
                  aria-label={`Fullscreen view for ${activeReel.title}`}
                  className="inline-flex h-9 items-center gap-1 border border-[#A3713E]/50 bg-[#3A1014] px-2.5 text-[11px] font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>
          </div>

          {reels.length > 1 && (
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-xs font-semibold text-[#5C3924] tabular-nums">
                {activeIndex + 1} / {reels.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Reel Context, Beats, Credit Verification & Thumbnails */}
        <div className="space-y-5 lg:col-span-7">
          <div className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-semibold text-[#5C3924]">
                {activeReel.code} · {activeReel.brand}
              </p>
              <span className="text-xs font-semibold text-[#3A1014]">
                Credit: {currentCredit}
              </span>
            </div>

            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              {activeReel.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {activeReel.description}
            </p>

            {!compactMode && (
              <div className="mt-4 border-t border-[#A3713E]/25 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  Sequence Beats
                </p>
                <ul className="mt-2 space-y-2 text-xs sm:text-sm text-[#422515]">
                  {activeReel.storyboardBeats.map((beat) => (
                    <li key={beat}>— {beat}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Editable Credit Clarification Control before publication */}
            <div className="mt-5 border-t border-[#A3713E]/25 pt-4">
              <label className="block text-xs font-semibold text-[#3A1014]">
                Editable Attribution Classification (Flagged for Pre-Publish Review)
                <select
                  value={currentCredit}
                  onChange={(e) =>
                    setEditableCredits((prev) => ({
                      ...prev,
                      [activeReel.id]: e.target.value as CreditOrigin,
                    }))
                  }
                  className="mt-1.5 block w-full border border-[#A3713E]/55 bg-[#F7EFE2] px-3 py-2 text-xs font-semibold text-[#3A1014]"
                >
                  <option value="Original Work">Original Work</option>
                  <option value="Collaborative Agency Work">Collaborative Work</option>
                  <option value="Creative Reference">Creative Reference</option>
                  <option value="Pending Verification">Pending Verification</option>
                </select>
              </label>
              <p className="mt-1.5 text-[11px] text-[#5C3924]">{activeReel.reviewFlag}</p>
            </div>
          </div>

          {/* Thumbnail Selector Strip */}
          {reels.length > 1 && (
            <div>
              <p className="text-xs font-semibold text-[#5C3924]">Select Video ({reels.length})</p>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {reels.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={selected}
                      className={`flex items-center gap-3 border p-3 text-left transition-colors ${
                        selected
                          ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                          : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#EFE0C9]'
                      }`}
                    >
                      <div className="h-14 w-12 shrink-0 overflow-hidden border border-[#A3713E]/40">
                        <BespokeProjectArtwork artworkKey={item.artworkKey} title={item.title} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                          {item.code} · {item.brand}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] opacity-85">{item.title}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Vertical Video Modal */}
      {fullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen reel player: ${activeReel.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#311B0E]/94 p-4 sm:p-8"
            onClick={() => setFullscreenOpen(false)}
          >
            <div
              className="relative flex w-full max-w-md flex-col border border-[#A3713E]/60 bg-[#23120B] p-4 text-[#E7CBA4] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#A3713E]/35 pb-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#E7CBA4]/80">
                    {activeReel.code} · {activeReel.brand}
                  </p>
                  <h4 className="truncate font-serif text-lg font-semibold">{activeReel.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(false)}
                  aria-label="Close fullscreen reel player"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#A3713E]/45 bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 aspect-[9/16] max-h-[70vh] w-full overflow-hidden border border-[#A3713E]/35">
                {resolvedVideo.available && resolvedVideo.url ? (
                  <video
                    src={resolvedVideo.url}
                    controls
                    muted={isMuted}
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <BespokeProjectArtwork
                    artworkKey={activeReel.artworkKey}
                    title={activeReel.title}
                    assetLabel={activeReel.assetFileName}
                  />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
