import React, { useEffect, useId, useRef, useState } from 'react';
import {
  computePinnedPrintGeometry,
  getFolderToneForProject,
  renderFolder,
  type FolderTone,
} from './FolderArt';
import './ProjectFolder.css';

export interface ProjectFolderProps {
  title: string;
  category: string;
  src?: string;
  ratio?: number;
  tone?: FolderTone;
  projectKey?: string;
  tabMeta?: string;
  previews?: string[];
  /** A127: Up to 3 distinct image URLs for horizontal scrub-through-shoot cards (replaces fan). */
  scrubImages?: string[];
  /** Optional HTML media node (e.g. <video>) placed accurately inside the pinned print rect. */
  overlayMedia?: React.ReactNode;
  aspectClass?: string;
  className?: string;
  viewTransitionName?: string;
  isDragging?: boolean;
  /** A130: Shows brief burgundy bookmark ribbon peeking out on Back to Projects. */
  showReturnRibbon?: boolean;
  /** A124: Briefly stamps the SS seal inside the folder. */
  sealPress?: boolean;
}

/**
 * Interactive inline SVG wordmark folder cover matching the approved luxury editorial design.
 * The parent card owns `data-ss-card`, stable `data-project-id`, link/button semantics,
 * visible accessible title, and drag logic. This artwork stays purely decorative (`aria-hidden`).
 */
export function ProjectFolder({
  title,
  category,
  src,
  ratio,
  tone,
  projectKey,
  tabMeta,
  previews = [],
  scrubImages = [],
  overlayMedia,
  aspectClass = 'aspect-[4/3]',
  className = '',
  viewTransitionName,
  isDragging = false,
  showReturnRibbon = false,
  sealPress = false,
}: ProjectFolderProps) {
  const uid = useId();
  const shellRef = useRef<HTMLDivElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [naturalRatio, setNaturalRatio] = useState<number | null>(null);
  const [scrubIndex, setScrubIndex] = useState(0);

  const uniqueScrub = Array.from(
    new Set(scrubImages.filter((u): u is string => typeof u === 'string' && u.length > 0)),
  ).slice(0, 3);
  const scrubEnabled = uniqueScrub.length >= 2 && !isDragging;

  const activeSrc = scrubEnabled
    ? uniqueScrub[Math.min(scrubIndex, uniqueScrub.length - 1)]
    : src;
  const effectiveSrc = activeSrc && activeSrc !== failedSrc ? activeSrc : undefined;

  // Measure real natural proportions once without flashing broken images or retrying errors.
  useEffect(() => {
    if (!effectiveSrc || typeof Image === 'undefined') {
      setNaturalRatio(null);
      return;
    }
    let cancelled = false;
    const probe = new Image();
    probe.decoding = 'async';
    probe.onload = () => {
      if (cancelled) return;
      if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
        setNaturalRatio(probe.naturalWidth / probe.naturalHeight);
      }
    };
    probe.onerror = () => {
      if (cancelled) return;
      setFailedSrc(effectiveSrc);
    };
    probe.src = effectiveSrc;
    return () => {
      cancelled = true;
    };
  }, [effectiveSrc]);

  const resolvedRatio =
    naturalRatio && Number.isFinite(naturalRatio) && naturalRatio > 0
      ? naturalRatio
      : ratio && Number.isFinite(ratio) && ratio > 0
        ? ratio
        : 1;

  const resolvedTone: FolderTone =
    tone ?? getFolderToneForProject(projectKey ?? title, category);

  // When A127 scrub is active on a card, suppress the A84 fan so only one focal gesture runs.
  const fanUrls =
    scrubEnabled || isDragging
      ? []
      : Array.from(new Set(previews)).filter(
          (u) => typeof u === 'string' && u.length > 0 && u !== effectiveSrc,
        );

  const printBox = computePinnedPrintGeometry(resolvedRatio);

  // A127: Scrub through 3 horizontal zones with fine pointer only (never steals vertical scroll).
  const handleScrubPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubEnabled || e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = (e.clientX - rect.left) / rect.width;
    const zone = relX < 0.36 ? 0 : relX < 0.68 ? 1 : 2;
    const clamped = Math.min(uniqueScrub.length - 1, Math.max(0, zone));
    if (clamped !== scrubIndex) {
      setScrubIndex(clamped);
    }
  };

  const handleScrubPointerLeave = () => {
    if (scrubEnabled && scrubIndex !== 0) {
      setScrubIndex(0);
    }
  };

  // Overlay placement inside 1000×750 SVG coordinate frame
  const hasOverlay = Boolean(overlayMedia) && !effectiveSrc;

  return (
    <div
      ref={shellRef}
      data-folder-cover="true"
      data-ss-seal-press={sealPress ? 'true' : undefined}
      onPointerMove={scrubEnabled ? handleScrubPointerMove : undefined}
      onPointerLeave={scrubEnabled ? handleScrubPointerLeave : undefined}
      style={viewTransitionName ? { viewTransitionName } : undefined}
      className={`ss-folder-shell ${aspectClass} ${className}`}
    >
      {renderFolder(React.createElement, {
        uid,
        title,
        category,
        src: effectiveSrc,
        ratio: resolvedRatio,
        tone: resolvedTone,
        tabMeta,
        previews: fanUrls,
        hasOverlayMedia: hasOverlay,
        onError: effectiveSrc ? () => setFailedSrc(effectiveSrc) : undefined,
      })}

      {/* Video / custom media overlay framed precisely inside the pinned print mat */}
      {hasOverlay && (
        <div
          aria-hidden="true"
          className="ss-folder-overlay-print"
          style={{
            left: `${((printBox.cx - printBox.w / 2) / 1000) * 100}%`,
            top: `${((printBox.cy - printBox.h / 2) / 750) * 100}%`,
            width: `${(printBox.w / 1000) * 100}%`,
            height: `${(printBox.h / 750) * 100}%`,
            transform: `rotate(${printBox.rotateDeg}deg)`,
          }}
        >
          {overlayMedia}
        </div>
      )}

      {/* A127: Minimal dot indicator when scrubbing multiple real shots */}
      {scrubEnabled && (
        <div className="ss-scrub-dots" aria-hidden="true">
          {uniqueScrub.map((_, i) => (
            <span
              key={i}
              className={`ss-scrub-dot ${i === scrubIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>
      )}

      {/* A130: Burgundy bookmark ribbon with gold tip on Back to Projects */}
      {showReturnRibbon && (
        <div
          aria-hidden="true"
          className="ss-return-ribbon pointer-events-none absolute top-0 left-[44%] z-30 h-14 w-3.5 bg-[#5B0F1A] shadow-md"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
          }}
        >
          <div className="absolute inset-x-0 bottom-0 h-2.5 bg-[#E5B76D]" />
        </div>
      )}
    </div>
  );
}

export default ProjectFolder;
