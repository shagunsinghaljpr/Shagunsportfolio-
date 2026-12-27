import React, { useState } from 'react';
import { Eye, Grid, Maximize2, Sparkles } from 'lucide-react';
import type { InstagramShowcaseData } from '../data/projectTemplates';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { BespokeProjectArtwork } from './ProjectArtwork';

export function HangrrInstagramShowcase({
  data,
  onOpenFullscreen,
}: {
  data: InstagramShowcaseData;
  onOpenFullscreen?: () => void;
}) {
  const [activeViewId, setActiveViewId] = useState<'post' | 'grid' | 'explore'>('post');
  const uploaded = resolveUploadedAsset(data.assetFileName);
  const activeView = data.views.find((v) => v.id === activeViewId) ?? data.views[0];

  const viewTransform =
    activeViewId === 'post'
      ? `perspective(1000px) rotateY(4deg) scale(${activeView.zoomScale})`
      : activeViewId === 'grid'
        ? `perspective(1000px) rotateY(0deg) scale(${activeView.zoomScale})`
        : `perspective(1000px) rotateY(-4deg) scale(${activeView.zoomScale})`;

  const iconMap = {
    post: Eye,
    grid: Grid,
    explore: Sparkles,
  };

  return (
    <section
      aria-label="HANGRR India Interactive Instagram Presentation"
      className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-5">
        <div>
          <p className="text-xs font-semibold text-[#5C3924]">
            Interactive Instagram Ecosystem · Zoomable Focus Switcher
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
            The Art of Modern Tailoring — View Switcher
          </h2>
        </div>

        <div
          role="group"
          aria-label="Switch Instagram mockup view"
          className="inline-flex flex-wrap gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] p-1"
        >
          {data.views.map((view) => {
            const Icon = iconMap[view.id];
            const active = activeViewId === view.id;
            return (
              <button
                key={view.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveViewId(view.id)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#3A1014] text-[#E7CBA4]'
                    : 'text-[#422515] hover:text-[#3A1014]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{view.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* 3D Zoomable Presentation Stage */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#A3713E]/45 bg-[#EFE0C9]">
            <div
              style={{
                transform: viewTransform,
                transformOrigin: activeView.focalOrigin,
                transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="h-full w-full"
            >
              {uploaded.available && uploaded.url ? (
                <img
                  src={uploaded.url}
                  alt={`HANGRR India Instagram presentation (${activeView.label})`}
                  className="h-full w-full object-contain"
                />
              ) : (
                <BespokeProjectArtwork
                  artworkKey={data.artworkKey}
                  title={`HANGRR India — ${activeView.label}`}
                  assetLabel={data.assetFileName}
                />
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C3924]">
            <span>
              Focused View: <strong className="text-[#3A1014]">{activeView.label}</strong> —{' '}
              {activeView.caption}
            </span>
            {onOpenFullscreen && (
              <button
                type="button"
                onClick={onOpenFullscreen}
                className="inline-flex items-center gap-1 font-semibold text-[#3A1014] underline underline-offset-4"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Full Mockup</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Strategic Breakdown & 8 Highlights */}
        <div className="space-y-5 lg:col-span-5">
          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Active Lens Observation
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
              {activeView.label} Focus
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#422515]">
              {activeView.focusDescription}
            </p>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Creative &amp; Strategy Highlights
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-xs sm:text-sm text-[#422515]">
              {data.highlights.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs leading-relaxed text-[#5C3924]">{data.metricsNote}</p>
        </div>
      </div>
    </section>
  );
}
