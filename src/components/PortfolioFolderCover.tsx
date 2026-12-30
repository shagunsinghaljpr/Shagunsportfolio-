import React from 'react';
import { ProjectFolder } from './ProjectFolder';
import { parseAspectRatioHint, type FolderTone } from './FolderArt';

export interface PortfolioFolderCoverProps {
  /** Category label displayed on the burgundy folder tab (Montserrat). */
  categoryLabel: string;
  /** Project title displayed as the Playfair Display wordmark on the folder face. */
  title: string;
  /** Aspect ratio utility class matching the card media area (e.g., aspect-[4/3], aspect-square). */
  aspectClass?: string;
  /** Explicit image URL for the pinned print (preferred). */
  src?: string;
  /** Natural width / height ratio of the pinned print. */
  ratio?: number;
  /** Hint string like "4:5" or "16:10" when exact pixel ratio isn't passed yet. */
  ratioHint?: string | null;
  /** Folder face tone: wine (burgundy), espresso, or ivory. */
  tone?: FolderTone;
  /** Stable project id/slug for deterministic tone assignment. */
  projectKey?: string;
  /** Whether a real image, video poster, or PDF page asset is rendered inside. */
  hasAsset?: boolean;
  /** Legacy artwork element (img, video poster, PDF preview, etc.) used for video overlays or img extraction. */
  children?: React.ReactNode;
  /** Subtle dark backdrop hint (maps to espresso tone if no explicit tone supplied). */
  sheetTone?: 'ivory' | 'espresso';
  /** Optional subtle top-right indicator inside the tab row (e.g. "52p PDF" or "2 Videos"). */
  tabMeta?: string;
  /** Optional unique view-transition-name for cover-to-detail transition. */
  viewTransitionName?: string;
  /** Optional extra className for the outer frame. */
  className?: string;
  /** A84: Optional up to 2 real gallery preview images fanned behind the cover sheet. */
  fanPreviews?: Array<{ src: string; alt: string }>;
  /** A127: Up to 3 real distinct shots for horizontal scrub-through-shoot cards. */
  scrubImages?: string[];
  /** Disables hover fan while the card is actively dragged (A79). */
  isDragging?: boolean;
  /** A130: Burgundy bookmark ribbon on Back to Projects. */
  showReturnRibbon?: boolean;
  /** A124: Local SS seal stamp impression. */
  sealPress?: boolean;
}

/**
 * Replaces the previous CSS pocket folder with the new inline SVG project wordmark
 * folder cover design across every project card variant.
 */
export function PortfolioFolderCover({
  categoryLabel,
  title,
  aspectClass = 'aspect-[4/3]',
  src,
  ratio,
  ratioHint,
  tone,
  projectKey,
  hasAsset = true,
  children,
  sheetTone,
  tabMeta,
  viewTransitionName,
  className = '',
  fanPreviews = [],
  scrubImages = [],
  isDragging = false,
  showReturnRibbon = false,
  sealPress = false,
}: PortfolioFolderCoverProps) {
  const resolvedRatio = ratio ?? (ratioHint ? parseAspectRatioHint(ratioHint) : undefined);

  // Extract direct <img src="..."> if caller passed a legacy img child without explicit `src`.
  let resolvedSrc = src;
  let overlayMedia: React.ReactNode = undefined;

  if (!resolvedSrc && hasAsset && children) {
    if (React.isValidElement(children)) {
      const childProps = children.props as { src?: unknown };
      if (children.type === 'img' && typeof childProps.src === 'string' && childProps.src.length > 0) {
        resolvedSrc = childProps.src;
      } else {
        overlayMedia = children;
      }
    } else {
      overlayMedia = children;
    }
  }

  return (
    <ProjectFolder
      title={title}
      category={categoryLabel}
      src={hasAsset ? resolvedSrc : undefined}
      ratio={resolvedRatio}
      tone={tone ?? (sheetTone === 'espresso' ? 'espresso' : undefined)}
      projectKey={projectKey}
      tabMeta={tabMeta}
      previews={fanPreviews.map((p) => p.src)}
      scrubImages={scrubImages}
      overlayMedia={overlayMedia}
      aspectClass={aspectClass}
      className={className}
      viewTransitionName={viewTransitionName}
      isDragging={isDragging}
      showReturnRibbon={showReturnRibbon}
      sealPress={sealPress}
    />
  );
}

export default PortfolioFolderCover;
