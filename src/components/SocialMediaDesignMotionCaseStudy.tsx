import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Maximize2,
  Minimize2,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ALL_SOCIAL_MOTION_STATIC_PIECES,
  CAMPUS_VIDEO_PIECES,
  INTERIORS_GROUP_PIECES,
  PAV_BHAJI_LAYOUT_COMPARISON_NOTE,
  SOCIAL_MOTION_COLLECTION_TITLE,
  SOCIAL_MOTION_GROUPS,
  WELLNESS_GROUP_PIECES,
  resolveAvailableFoodGroupPieces,
  resolveGroupForProjectSlug,
  resolvePavBhajiLayoutPairing,
  type SocialMotionGroupId,
  type SocialMotionImagePiece,
  type SocialMotionProjectSlug,
  type SocialMotionVideoPiece,
} from '../data/socialMediaDesignMotionData';
import { resolveUploadedAsset } from '../utils/uploadedAssets';

interface SocialMediaDesignMotionCaseStudyProps {
  projectSlug: SocialMotionProjectSlug;
  initialVideoSlug?: string | null;
  onSelectProject: (slug: string, options?: { video?: string | null }) => void;
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

const isDiskAssetAvailable = (fileName: string): boolean =>
  resolveUploadedAsset(`social-motion/${fileName}`).available;

export function SocialMediaDesignMotionCaseStudy({
  projectSlug,
  initialVideoSlug = null,
  onSelectProject,
  onBackToProjects,
  onLetsWorkTogether,
}: SocialMediaDesignMotionCaseStudyProps) {
  const activeGroupId: SocialMotionGroupId = useMemo(
    () => resolveGroupForProjectSlug(projectSlug),
    [projectSlug],
  );

  const activeGroupMeta = useMemo(
    () => SOCIAL_MOTION_GROUPS.find((g) => g.id === activeGroupId) ?? SOCIAL_MOTION_GROUPS[0],
    [activeGroupId],
  );

  const availableFoodPieces = useMemo(
    () => resolveAvailableFoodGroupPieces(isDiskAssetAvailable),
    [],
  );

  const pavBhajiPairing = useMemo(
    () => resolvePavBhajiLayoutPairing(isDiskAssetAvailable),
    [],
  );

  const visibleGroupPieces = useMemo<SocialMotionImagePiece[]>(() => {
    if (activeGroupId === 'food') return availableFoodPieces;
    if (activeGroupId === 'wellness') return WELLNESS_GROUP_PIECES;
    if (activeGroupId === 'interiors') return INTERIORS_GROUP_PIECES;
    return ALL_SOCIAL_MOTION_STATIC_PIECES.filter((p) => p.groupId === 'campus');
  }, [activeGroupId, availableFoodPieces]);

  // All lightbox-navigable static pieces from the active group
  const lightboxPieces = visibleGroupPieces;

  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const touchSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastFocusedBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const pauseAllVideos = useCallback(() => {
    for (const videoEl of Object.values(videoRefs.current)) {
      if (videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    }
    setActiveVideoId(null);
  }, []);

  const pauseOtherVideos = useCallback((playingId: string) => {
    for (const [id, videoEl] of Object.entries(videoRefs.current)) {
      if (id !== playingId && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    }
    setActiveVideoId(playingId);
  }, []);

  useEffect(() => {
    pauseAllVideos();
    setLightboxIndex(null);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });

    if (initialVideoSlug && activeGroupId === 'campus') {
      const targetEl = document.getElementById(`campus-video-${initialVideoSlug}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [projectSlug, initialVideoSlug, activeGroupId, pauseAllVideos]);

  // Pause all playing videos on unmount / viewer exit
  useEffect(() => {
    return () => {
      pauseAllVideos();
    };
  }, [pauseAllVideos]);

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

  const handleBack = () => {
    pauseAllVideos();
    onBackToProjects();
  };

  const handleGroupSwitch = (nextSlug: SocialMotionProjectSlug) => {
    if (nextSlug === projectSlug) return;
    pauseAllVideos();
    onSelectProject(nextSlug);
  };

  const openLightboxById = (pieceId: string, triggerBtn?: HTMLButtonElement | null) => {
    const idx = lightboxPieces.findIndex((p) => p.id === pieceId);
    if (idx < 0) return;
    pauseAllVideos();
    if (triggerBtn) {
      lastFocusedBtnRef.current = triggerBtn;
    }
    setLightboxIndex(idx);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const closeLightbox = useCallback(() => {
    const triggerEl = lastFocusedBtnRef.current;
    setLightboxIndex(null);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    window.setTimeout(() => {
      triggerEl?.focus();
    }, 0);
  }, []);

  const goPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || lightboxPieces.length === 0) return null;
      return prev === 0 ? lightboxPieces.length - 1 : prev - 1;
    });
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, [lightboxPieces.length]);

  const goNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || lightboxPieces.length === 0) return null;
      return (prev + 1) % lightboxPieces.length;
    });
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, [lightboxPieces.length]);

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
        } else if (lightboxPieces.length > 1) {
          goPrevLightbox();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x - 28 }));
        } else if (lightboxPieces.length > 1) {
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
  }, [lightboxIndex, zoomLevel, lightboxPieces.length, closeLightbox, goPrevLightbox, goNextLightbox]);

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
      // Ignore pointer capture errors
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoomLevel > 1 || e.touches.length !== 1) return;
    touchSwipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoomLevel > 1 || !touchSwipeStartRef.current || e.changedTouches.length !== 1) {
      touchSwipeStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchSwipeStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchSwipeStartRef.current.y;
    touchSwipeStartRef.current = null;

    if (lightboxPieces.length > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNextLightbox();
      else goPrevLightbox();
    }
  };

  const activeLightboxPiece = lightboxIndex !== null ? lightboxPieces[lightboxIndex] ?? null : null;

  return (
    <div className="animate-case-study-enter motion-reduce:animate-none min-h-screen overflow-x-clip bg-[#F7F3EE] text-[#422515]">
      {/* Sub-Navigation Bar */}
      <div className="relative z-20 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={handleBack}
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
              onClick={() => {
                pauseAllVideos();
                onLetsWorkTogether();
              }}
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#5B0F1A] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main data-no-reveal="true" className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        {/* Collection Header & 4-Group Switcher */}
        <header className="border-b border-[#A3713E]/30 pb-6 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5B0F1A]">
            {SOCIAL_MOTION_COLLECTION_TITLE} ·{' '}
            <span className="whitespace-nowrap">Group {activeGroupMeta.indexLabel}</span>
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#5B0F1A] text-balance">
                {activeGroupMeta.indexLabel} {activeGroupMeta.heading}
              </h1>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#5C3924]">
                {activeGroupMeta.subheading}
              </p>
            </div>

            <div className="text-xs sm:text-sm text-[#422515] sm:text-right">
              <p className="font-semibold text-[#5B0F1A]">Curated Portfolio Work · Shagun Singhal</p>
              <p className="text-xs text-[#5C3924]">Original compositions preserved uncropped</p>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-base sm:text-[17px] leading-relaxed text-[#422515]">
            {activeGroupMeta.intro}
          </p>

          {/* Group Switcher across 01 Food, 02 Wellness, 03 Interiors, 04 Campus */}
          <nav
            aria-label="Social Media Design and Motion groups"
            className="mt-6 flex flex-wrap gap-2"
          >
            {SOCIAL_MOTION_GROUPS.map((group) => {
              const selected = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-current={selected ? 'page' : undefined}
                  onClick={() => handleGroupSwitch(group.projectSlug)}
                  className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'border-[#5B0F1A] bg-[#5B0F1A] text-[#F7F3EE]'
                      : 'border-[#A3713E]/45 bg-[#FBF6EE] text-[#5B0F1A] hover:border-[#5B0F1A] hover:bg-[#EFE0C9]'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-80">{group.indexLabel}</span>
                  <span>{group.heading}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* GROUP 01: FOOD */}
        {activeGroupId === 'food' && (
          <div className="mt-8 sm:mt-10 space-y-12">
            <section aria-labelledby="food-collection-heading">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="food-collection-heading"
                  className="font-serif text-2xl font-semibold text-[#5B0F1A]"
                >
                  Tell-a-Tale Studios &amp; Culinary Series
                </h2>
                <p className="text-xs text-[#5C3924]">
                  Click or tap any image to open fullscreen inspection
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {availableFoodPieces.map((piece) => (
                  <article
                    key={piece.id}
                    data-social-piece={piece.id}
                    className="flex flex-col border border-[#A3713E]/40 bg-[#FBF6EE]"
                  >
                    <button
                      type="button"
                      onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                      aria-label={`Open full view for ${piece.title} (${piece.formatLabel})`}
                      style={{ aspectRatio: piece.aspectRatioCss }}
                      className="group relative flex w-full items-center justify-center overflow-hidden border-b border-[#A3713E]/25 bg-[#F7F3EE] p-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                    >
                      <img
                        src={piece.src}
                        alt={piece.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B0F1A]">
                          {piece.formatLabel}
                          {piece.brandCredit ? ` · ${piece.brandCredit}` : ' · Standalone design'}
                        </p>
                        <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#5B0F1A]">
                          {piece.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#422515]">{piece.caption}</p>
                        {piece.extraNote && (
                          <p className="mt-2 text-xs text-[#5C3924]">{piece.extraNote}</p>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#A3713E]/20 pt-3">
                        <span className="text-xs text-[#5C3924]">{piece.aspectBadge}</span>
                        <button
                          type="button"
                          onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#5B0F1A] hover:underline underline-offset-4"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Full view</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Required Section: "One dish, two layouts" */}
            {pavBhajiPairing.length > 0 && (
              <section
                aria-labelledby="pav-bhaji-pairing-heading"
                className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
              >
                <div className="border-b border-[#A3713E]/25 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                    Composition Study
                  </p>
                  <h2
                    id="pav-bhaji-pairing-heading"
                    className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
                  >
                    One dish, two layouts
                  </h2>
                </div>

                <div
                  className={`mt-6 grid grid-cols-1 gap-6 ${
                    pavBhajiPairing.length > 1 ? 'md:grid-cols-2' : 'max-w-md mx-auto'
                  }`}
                >
                  {pavBhajiPairing.map((piece) => (
                    <article
                      key={`pair-${piece.id}`}
                      data-pav-bhaji-layout={piece.id}
                      className="flex flex-col border border-[#A3713E]/30 bg-[#F7F3EE]"
                    >
                      <button
                        type="button"
                        onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                        aria-label={`Inspect ${piece.formatLabel} of ${piece.title}`}
                        style={{ aspectRatio: piece.aspectRatioCss }}
                        className="group flex w-full items-center justify-center overflow-hidden border-b border-[#A3713E]/25 bg-[#FBF6EE] p-2 focus-visible:outline-2 focus-visible:outline-[#5B0F1A]"
                      >
                        <img
                          src={piece.src}
                          alt={piece.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </button>
                      <div className="p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B0F1A]">
                          {piece.formatLabel}
                        </p>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-[#5B0F1A]">
                          {piece.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#422515]">
                          {piece.brandCredit ?? 'Standalone design · no assumed brand credit'}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <p className="mt-6 border-t border-[#A3713E]/25 pt-4 font-serif text-base sm:text-lg italic leading-relaxed text-[#5B0F1A]">
                  “{PAV_BHAJI_LAYOUT_COMPARISON_NOTE}”
                </p>
              </section>
            )}
          </div>
        )}

        {/* GROUP 02: WELLNESS */}
        {activeGroupId === 'wellness' && (
          <section aria-labelledby="wellness-section-heading" className="mt-8 sm:mt-10">
            {WELLNESS_GROUP_PIECES.map((piece) => (
              <div
                key={piece.id}
                className="grid grid-cols-1 gap-8 border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                    aria-label={`Open full view for ${piece.title}`}
                    style={{ aspectRatio: piece.aspectRatioCss }}
                    className="group mx-auto block w-full max-w-[440px] overflow-hidden border border-[#A3713E]/30 bg-[#14291E] focus-visible:outline-2 focus-visible:outline-[#5B0F1A]"
                  >
                    <img
                      src={piece.src}
                      alt={piece.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>
                </div>

                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                      {piece.formatLabel} · {piece.brandCredit}
                    </p>
                    <h2
                      id="wellness-section-heading"
                      className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
                    >
                      {piece.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#422515]">{piece.caption}</p>
                  </div>

                  <div className="border-t border-[#A3713E]/25 pt-5 space-y-3 text-sm leading-relaxed text-[#422515]">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                      Visual Direction Observations
                    </p>
                    <ul className="space-y-2">
                      <li>— Deep forest green tones establish a calm backdrop for the emerald canister.</li>
                      <li>— Fine gold accent line separates cap detail cleanly from the brand mark.</li>
                      <li>— Dark tiered stone pedestal lifts the package into the center focal zone.</li>
                      <li>— Complete original artwork preserved with the Tell-a-Tale Studios emblem and printed badge intact.</li>
                    </ul>
                    {piece.extraNote && (
                      <p className="border border-[#A3713E]/30 bg-[#F7F3EE] p-3 text-xs text-[#5C3924]">
                        {piece.extraNote}
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#5B0F1A] bg-[#5B0F1A] px-5 py-2 text-xs sm:text-sm font-semibold text-[#F7F3EE] hover:bg-[#3A1014] transition-colors"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      <span>Open full 4×5 view</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* GROUP 03: INTERIORS */}
        {activeGroupId === 'interiors' && (
          <section aria-labelledby="interiors-section-heading" className="mt-8 sm:mt-10">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="interiors-section-heading"
                className="font-serif text-2xl font-semibold text-[#5B0F1A]"
              >
                Two Independent Interior Designs
              </h2>
              <p className="text-xs text-[#5C3924]">
                Both original compositions displayed uncropped in native aspect ratios
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
              {INTERIORS_GROUP_PIECES.map((piece) => (
                <article
                  key={piece.id}
                  data-social-piece={piece.id}
                  className="flex flex-col border border-[#A3713E]/40 bg-[#FBF6EE]"
                >
                  <button
                    type="button"
                    onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                    aria-label={`Open full view for ${piece.title}`}
                    style={{ aspectRatio: piece.aspectRatioCss }}
                    className="group flex w-full items-center justify-center overflow-hidden border-b border-[#A3713E]/25 bg-[#F7F3EE] p-3 focus-visible:outline-2 focus-visible:outline-[#5B0F1A]"
                  >
                    <img
                      src={piece.src}
                      alt={piece.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                        {piece.formatLabel} · Independent design
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#5B0F1A]">
                        {piece.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#422515]">
                        {piece.caption}
                      </p>
                      {piece.extraNote && (
                        <p className="mt-3 border border-[#A3713E]/25 bg-[#F7F3EE] p-3 text-xs leading-relaxed text-[#5C3924]">
                          {piece.extraNote}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#A3713E]/20 pt-3">
                      <span className="text-xs text-[#5C3924]">{piece.aspectBadge}</span>
                      <button
                        type="button"
                        onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#5B0F1A] hover:underline underline-offset-4"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect fullscreen</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* GROUP 04: CAMPUS */}
        {activeGroupId === 'campus' && (
          <div className="mt-8 sm:mt-10 space-y-12">
            {/* Past Campus Poster */}
            <section aria-labelledby="campus-poster-heading">
              {visibleGroupPieces.map((piece) => (
                <article
                  key={piece.id}
                  data-social-piece={piece.id}
                  className="grid grid-cols-1 gap-8 border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                      aria-label={`Open full view for ${piece.title}`}
                      style={{ aspectRatio: piece.aspectRatioCss }}
                      className="group mx-auto block w-full max-w-[440px] overflow-hidden border border-[#A3713E]/30 bg-[#F7F3EE] focus-visible:outline-2 focus-visible:outline-[#5B0F1A]"
                    >
                      <img
                        src={piece.src}
                        alt={piece.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </button>
                  </div>

                  <div className="space-y-4 lg:col-span-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
                      {piece.formatLabel} · {piece.brandCredit}
                    </p>
                    <h2
                      id="campus-poster-heading"
                      className="font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
                    >
                      {piece.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#422515]">{piece.caption}</p>
                    {piece.extraNote && (
                      <p className="border border-[#A3713E]/25 bg-[#F7F3EE] p-3 text-xs leading-relaxed text-[#5C3924]">
                        {piece.extraNote}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={(e) => openLightboxById(piece.id, e.currentTarget)}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#5B0F1A] bg-[#5B0F1A] px-5 py-2 text-xs sm:text-sm font-semibold text-[#F7F3EE] hover:bg-[#3A1014] transition-colors"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      <span>Open poster full view</span>
                    </button>
                  </div>
                </article>
              ))}
            </section>

            {/* Campus Vertical 9:16 Videos (Linked from Reels & Video Content without duplication) */}
            <section
              id="campus-reels-section"
              aria-labelledby="campus-videos-heading"
              className="border-t border-[#A3713E]/30 pt-10"
            >
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5B0F1A]">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reels &amp; Video Content · 9:16 Vertical Greetings</span>
                  </p>
                  <h2
                    id="campus-videos-heading"
                    className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5B0F1A]"
                  >
                    JECRC University &amp; JU Makerspace Club Motion Greetings
                  </h2>
                </div>
                <p className="text-xs text-[#5C3924]">
                  Click play on either vertical frame. Starting one pauses the other automatically.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:items-start">
                {CAMPUS_VIDEO_PIECES.map((vid: SocialMotionVideoPiece) => {
                  const isHighlighted = initialVideoSlug === vid.id || activeVideoId === vid.id;
                  return (
                    <article
                      key={vid.id}
                      id={`campus-video-${vid.id}`}
                      data-campus-video={vid.id}
                      className={`flex flex-col border bg-[#FBF6EE] p-5 transition-colors ${
                        isHighlighted ? 'border-[#5B0F1A] shadow-sm' : 'border-[#A3713E]/40'
                      }`}
                    >
                      <div className="mx-auto w-full max-w-[300px] overflow-hidden border border-[#5B0F1A]/35 bg-[#1B1310]">
                        <div className="aspect-[9/16] w-full">
                          <video
                            ref={(el) => {
                              videoRefs.current[vid.id] = el;
                            }}
                            src={vid.videoSrc}
                            poster={vid.posterSrc}
                            controls
                            playsInline
                            preload="metadata"
                            aria-label={vid.alt}
                            onPlay={() => pauseOtherVideos(vid.id)}
                            onEnded={() =>
                              setActiveVideoId((prev) => (prev === vid.id ? null : prev))
                            }
                            className="h-full w-full object-contain"
                          />
                        </div>
                      </div>

                      <div className="mt-5 flex-1 space-y-2 border-t border-[#A3713E]/25 pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5B0F1A]">
                          <span>{vid.organization}</span>
                          <span className="inline-flex items-center gap-1 text-[#5C3924]">
                            {vid.hasAudio ? (
                              <>
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Audio</span>
                              </>
                            ) : (
                              <>
                                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Silent</span>
                              </>
                            )}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#5B0F1A]">
                          {vid.title}
                        </h3>
                        <p className="text-xs font-medium text-[#5C3924]">{vid.subtitle}</p>
                        <p className="pt-1 text-sm leading-relaxed text-[#422515]">
                          {vid.caption}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Editorial Closing Band */}
        <footer className="mt-10 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B0F1A]">
              {SOCIAL_MOTION_COLLECTION_TITLE}
            </p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#422515]">
              Navigate cleanly across Food, Wellness, Interiors, and Campus work without duplicating project cards.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleBack}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 border border-[#5B0F1A] bg-[#F7F3EE] px-4 py-2 text-xs font-semibold text-[#5B0F1A] hover:bg-[#E7CBA4] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={() => {
                pauseAllVideos();
                onLetsWorkTogether();
              }}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014] whitespace-nowrap"
            >
              <span>Collaborate</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>

      {/* Fullscreen Accessible Lightbox via Portal */}
      {activeLightboxPiece &&
        lightboxIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Lightbox viewer: ${activeLightboxPiece.title}`}
            className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-xs"
            onClick={closeLightbox}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#1B1310] px-4 py-3 text-white sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-semibold text-[#E7CBA4] tabular-nums shrink-0">
                  {lightboxIndex + 1} of {lightboxPieces.length}
                </span>
                <span className="truncate font-serif text-sm sm:text-base font-semibold text-[#F7F3EE]">
                  {activeLightboxPiece.title}
                </span>
                <span className="hidden md:inline text-xs text-[#E7CBA4]/80 tabular-nums shrink-0">
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                {lightboxPieces.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrevLightbox}
                      aria-label="Previous image"
                      className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    <button
                      type="button"
                      onClick={goNextLightbox}
                      aria-label="Next image"
                      className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </>
                )}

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
                  className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/50 bg-[#5B0F1A] px-3 py-1 text-xs font-semibold text-[#F7F3EE] hover:bg-[#3A1014]"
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
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={activeLightboxPiece.src}
                alt={activeLightboxPiece.alt}
                draggable={false}
                onClick={() => {
                  if (zoomLevel === 1) setZoomLevel(1.75);
                }}
                style={{
                  aspectRatio: activeLightboxPiece.aspectRatioCss,
                  transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
                }}
                className="max-h-[76vh] max-w-full object-contain shadow-2xl transition-transform duration-150 ease-out motion-reduce:transition-none select-none"
              />
            </div>

            <div
              className="border-t border-white/15 bg-[#1B1310] px-4 py-2.5 text-center text-xs text-[#F7F3EE]/90"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-medium text-[#E7CBA4]">
                {activeLightboxPiece.formatLabel} · {activeLightboxPiece.caption}
              </p>
              <p className="mt-1 text-[11px] text-[#E7CBA4]/75">
                {lightboxPieces.length > 1 ? 'Use Left / Right arrows or swipe · ' : ''}
                + / - to zoom · Esc to close
              </p>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
