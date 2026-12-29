import React from 'react';

export interface PortfolioFolderCoverProps {
  /** Short category label displayed on the burgundy folder tab (Montserrat). */
  categoryLabel: string;
  /** Project title used strictly when no artwork asset is available (title-only cover). */
  title: string;
  /** Aspect ratio utility class matching the card media area (e.g., aspect-[4/3], aspect-square). */
  aspectClass?: string;
  /** Whether a real image, video poster, or PDF page asset is rendered inside. */
  hasAsset?: boolean;
  /** Artwork element (img, video poster, PDF preview, etc.). */
  children?: React.ReactNode;
  /** Subtle dark backdrop behind transparent/contain artwork sheets (e.g. dark videos). */
  sheetTone?: 'ivory' | 'espresso';
  /** Optional subtle top-right indicator inside the tab row (e.g. "52p PDF" or "2 Videos"). */
  tabMeta?: string;
  /** Optional unique view-transition-name for cover-to-detail transition. */
  viewTransitionName?: string;
  /** Optional extra className for the outer frame. */
  className?: string;
}

/**
 * Reusable physical portfolio folder cover engineered to scale proportionally
 * with its container width across desktop, tablet, and mobile breakpoints.
 *
 * Palette:
 *   Burgundy #5B0F1A | Ivory #F7F3EE | Espresso #3B2A24 | Mocha #6B4E42 | Taupe #B79E8C
 *
 * Zero duplicate title overlays: when `hasAsset` is true, only the category tab
 * and original artwork appear inside the folder. When `hasAsset` is false, a clean
 * Playfair Display title-only cover is rendered with no upload hints or filenames.
 */
export function PortfolioFolderCover({
  categoryLabel,
  title,
  aspectClass = 'aspect-[4/3]',
  hasAsset = true,
  children,
  sheetTone = 'ivory',
  tabMeta,
  viewTransitionName,
  className = '',
}: PortfolioFolderCoverProps) {
  const shortTabLabel =
    categoryLabel.length > 28
      ? categoryLabel.replace('Social Media Management', 'Social Media')
          .replace('Branding & Art Direction', 'Branding')
          .replace('Reels & Video Content', 'Reels & Video')
          .replace('Full Stack Development', 'Full Stack')
          .replace('Artificial Intelligence', 'AI & Tech')
          .replace('Instagram Creatives', 'Instagram')
      : categoryLabel;

  return (
    <div
      className={`folder-cover-stage relative w-full select-none overflow-hidden bg-[#EFE7DC] ${aspectClass} ${className}`}
      style={viewTransitionName ? { viewTransitionName } : undefined}
      data-folder-cover="true"
    >
      {/* Inner scalable folder assembly keyed to container width */}
      <div className="folder-cover-inner relative flex h-full min-h-0 w-full flex-col justify-end p-[clamp(0.45rem,3.6%,0.95rem)] pt-[clamp(0.5rem,4%,1.05rem)]">
        {/* Back folder body & burgundy top tab */}
        <div
          aria-hidden="true"
          className="folder-back-panel relative flex h-full min-h-0 w-full flex-col"
        >
          {/* Tab row sitting flush along top edge of the folder */}
          <div className="relative z-10 flex shrink-0 items-end justify-between gap-2 pr-[clamp(0.25rem,2%,0.65rem)]">
            <div
              className="folder-tab inline-flex max-w-[82%] items-center gap-1.5 rounded-t-[6px] border border-b-0 border-[#4A0B14] bg-[#5B0F1A] px-[clamp(0.5rem,3%,0.85rem)] py-[clamp(0.22rem,1.4%,0.38rem)] text-[#F7F3EE] shadow-[0_-1px_0_rgba(183,158,140,0.35)_inset]"
            >
              <span className="truncate font-sans text-[clamp(0.5625rem,2.4cqi,0.6875rem)] font-semibold uppercase tracking-[0.1em] leading-none">
                {shortTabLabel}
              </span>
            </div>

            {tabMeta && (
              <span className="folder-tab-meta hidden truncate pb-[2px] font-sans text-[clamp(0.5625rem,2.2cqi,0.65rem)] font-semibold uppercase tracking-[0.08em] text-[#6B4E42] @[240px]:inline">
                {tabMeta}
              </span>
            )}
          </div>

          {/* Folder back jacket with subtle inner depth */}
          <div className="relative flex min-h-0 flex-1 flex-col overflow-visible rounded-[2px] rounded-tl-none border border-[#B79E8C] bg-[#3B2A24] p-[clamp(0.2rem,1.4%,0.42rem)] pb-[clamp(0.45rem,3%,0.7rem)] shadow-[0_10px_22px_-12px_rgba(59,42,36,0.42)]">
            {/* Decorative rear offset sheet (simplified on narrow cards) */}
            <div
              aria-hidden="true"
              className="folder-rear-sheet pointer-events-none absolute inset-x-[4.5%] -top-[3px] bottom-[8px] hidden rounded-[1px] border border-[#B79E8C]/75 bg-[#EDE4D8] @[280px]:block"
            />

            {/* Primary Ivory / Espresso Artwork Sheet (lifts 6-8px on hover/focus) */}
            <div
              className={`folder-artwork-sheet relative z-20 flex h-full min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-[1px] border border-[#B79E8C]/85 shadow-[0_4px_12px_-4px_rgba(59,42,36,0.28)] ${
                sheetTone === 'espresso' ? 'bg-[#221814]' : 'bg-[#F7F3EE]'
              }`}
            >
              {hasAsset && children ? (
                <div className="flex h-full min-h-0 w-full items-center justify-center p-[clamp(0.18rem,1.4%,0.4rem)]">
                  {children}
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F3EE] px-[clamp(0.75rem,8%,2rem)] text-center">
                  <span
                    aria-hidden="true"
                    className="mb-2.5 h-[1px] w-10 bg-[#B79E8C]"
                  />
                  <p className="font-serif text-[clamp(1rem,5.2cqi,1.5rem)] font-semibold leading-snug text-[#3B2A24]">
                    {title}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-[1px] w-10 bg-[#5B0F1A]/50"
                  />
                </div>
              )}
            </div>

            {/* Subtle Front Folder Flap / Pocket Lip (gently opens on hover/focus) */}
            <div
              aria-hidden="true"
              className="folder-front-flap pointer-events-none absolute inset-x-[-1px] bottom-[-1px] z-30 h-[clamp(10px,7%,18px)] rounded-b-[2px] border border-[#B79E8C] bg-gradient-to-t from-[#E8DCCE] via-[#F3ECE2] to-[#F7F3EE] shadow-[0_-3px_10px_-4px_rgba(59,42,36,0.26)]"
            >
              {/* Delicate crease highlight along the pocket lip */}
              <div className="mx-auto mt-[3px] h-[1px] w-[92%] bg-[#B79E8C]/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
