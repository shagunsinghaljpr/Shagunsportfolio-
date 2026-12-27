import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { ProductShowcaseData } from '../data/projectTemplates';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { BespokeProjectArtwork } from './ProjectArtwork';

export function ProductMagnifierShowcase({ data }: { data: ProductShowcaseData }) {
  const [activeZoneId, setActiveZoneId] = useState<string>(data.zoomZones[0]?.id ?? 'full');
  const [lensEnabled, setLensEnabled] = useState(false);
  const [cursorOrigin, setCursorOrigin] = useState('50% 50%');
  const stageRef = useRef<HTMLDivElement>(null);

  const uploaded = resolveUploadedAsset(data.assetFileName);
  const activeZone =
    data.zoomZones.find((z) => z.id === activeZoneId) ?? data.zoomZones[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lensEnabled || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setCursorOrigin(`${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`);
  };

  const activeOrigin = lensEnabled ? cursorOrigin : activeZone?.origin ?? '50% 50%';
  const activeScale = lensEnabled ? 2 : activeZone?.scale ?? 1;

  const isCarouselLocked =
    data.mode === 'carousel-cover' && !data.enableCarouselNavigation;

  return (
    <section
      aria-label="Product Creative Inspection & Magnification Showcase"
      className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-5">
        <div>
          <p className="text-xs font-semibold text-[#5C3924]">
            {data.badgeCredit ?? 'Interactive Creative Inspection'}
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
            {data.mode === 'carousel-cover'
              ? 'Ingredient Zoom & Carousel Cover Analysis'
              : 'Cinematic Magnification & Hierarchy Inspection'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setLensEnabled((prev) => !prev)}
          aria-pressed={lensEnabled}
          className={`inline-flex min-h-[40px] items-center gap-1.5 border px-4 py-2 text-xs font-semibold transition-colors ${
            lensEnabled
              ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
              : 'border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]'
          }`}
        >
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lensEnabled ? 'Interactive Lens Active' : 'Enable Hover Magnifier (2x)'}</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-6">
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            className="relative aspect-[4/5] w-full overflow-hidden border border-[#A3713E]/45 bg-[#EFE0C9]"
          >
            <div
              style={{
                transform: `scale(${activeScale})`,
                transformOrigin: activeOrigin,
                transition: lensEnabled
                  ? 'transform 120ms ease-out'
                  : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="h-full w-full"
            >
              {uploaded.available && uploaded.url ? (
                <img
                  src={uploaded.url}
                  alt={data.badgeCredit ?? 'Interactive product creative'}
                  className="h-full w-full object-contain"
                />
              ) : (
                <BespokeProjectArtwork
                  artworkKey={data.artworkKey}
                  title={data.badgeCredit ?? 'Product Visual'}
                  assetLabel={data.assetFileName}
                />
              )}
            </div>
          </div>

          {/* Preset Focus Zoom Controls */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Focal zoom presets">
            {data.zoomZones.map((zone) => {
              const selected = !lensEnabled && activeZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => {
                    setLensEnabled(false);
                    setActiveZoneId(zone.id);
                  }}
                  aria-pressed={selected}
                  className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selected
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014]'
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>

          {/* Carousel Cover Single-Slide Honesty Control */}
          {data.mode === 'carousel-cover' && (
            <div className="flex flex-wrap items-center justify-between gap-2 border border-[#A3713E]/35 bg-[#F7EFE2] px-4 py-3 text-xs text-[#422515]">
              <span>
                Slide 1 of {data.carouselSlideCount ?? 1} (Carousel Cover)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isCarouselLocked}
                  aria-label="Previous carousel slide (disabled until additional slides are supplied)"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#3A1014]/25 bg-[#FBF6EE] text-[#3A1014] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={isCarouselLocked}
                  aria-label="Next carousel slide (disabled until additional slides are supplied)"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#3A1014]/25 bg-[#FBF6EE] text-[#3A1014] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Visual Breakdown */}
        <div className="space-y-5 lg:col-span-6">
          {activeZone && (
            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                Magnification Detail
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                {lensEnabled ? 'Custom Hover Magnifier' : activeZone.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                {lensEnabled
                  ? 'Move across the creative artwork to inspect highlights, contrast, edge blending, and call-to-action polish.'
                  : activeZone.detail}
              </p>
            </div>
          )}

          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Visible Design Elements Highlighted
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#422515]">
              {data.designElements.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs leading-relaxed text-[#5C3924]">{data.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
