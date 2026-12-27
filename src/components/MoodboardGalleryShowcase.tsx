import React, { useState } from 'react';
import { Maximize2, Palette } from 'lucide-react';
import type { MoodboardCollectionData } from '../data/projectTemplates';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { BespokeProjectArtwork } from './ProjectArtwork';

export function MoodboardGalleryShowcase({
  data,
  onSelectFullscreenIndex,
}: {
  data: MoodboardCollectionData;
  onSelectFullscreenIndex?: (idx: number) => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeTheme = data.themes[selectedIndex] ?? data.themes[0];
  const uploaded = resolveUploadedAsset(activeTheme?.assetFileName);

  const copyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Ignore sandbox restriction
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  if (!activeTheme) return null;

  return (
    <section
      aria-label="Restaurant Visual Direction Moodboards"
      className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
    >
      <div className="border-b border-[#A3713E]/30 pb-5">
        <p className="text-xs font-semibold text-[#5C3924]">
          Moodboards &amp; Visual Research · Three Curated Directions
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
          The Art of Dining — Visual Theme Explorer
        </h2>
        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C3924]">
          {data.attributionPolicy}
        </p>
      </div>

      {/* 3 Moodboard Theme Selectors */}
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3" role="group" aria-label="Dining visual directions">
        {data.themes.map((theme, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={theme.indexLabel}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-pressed={active}
              className={`border p-4 text-left transition-colors ${
                active
                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                  : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#EFE0C9]'
              }`}
            >
              <p className={`text-xs font-semibold ${active ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'}`}>
                Theme {theme.indexLabel}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold">{theme.title}</p>
            </button>
          );
        })}
      </div>

      {/* Active Theme Deep View */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3 lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden border border-[#A3713E]/45 bg-[#EFE0C9]">
            {uploaded.available && uploaded.url ? (
              <img
                src={uploaded.url}
                alt={`${activeTheme.title} visual direction board`}
                className="h-full w-full object-contain"
              />
            ) : (
              <BespokeProjectArtwork
                artworkKey={activeTheme.artworkKey}
                title={activeTheme.title}
                assetLabel={activeTheme.assetFileName}
              />
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C3924]">
            <span>{activeTheme.attributionNote}</span>
            {onSelectFullscreenIndex && (
              <button
                type="button"
                onClick={() => onSelectFullscreenIndex(selectedIndex)}
                className="inline-flex items-center gap-1 font-semibold text-[#3A1014] underline underline-offset-4"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fullscreen Reference</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Moodboard {activeTheme.indexLabel} · Atmosphere &amp; Visual Cues
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3A1014]">
              {activeTheme.title}
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-[#422515] sm:grid-cols-2">
              {activeTheme.traits.map((trait) => (
                <li key={trait}>— {trait}</li>
              ))}
            </ul>
          </div>

          <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-5">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                Extracted Image Colour Palette
              </p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {activeTheme.extractedPalette.map((swatch) => (
                <button
                  key={swatch.hex + swatch.name}
                  type="button"
                  onClick={() => copyHex(swatch.hex)}
                  className="border border-[#A3713E]/35 bg-[#FBF6EE] p-2 text-left hover:border-[#3A1014]"
                >
                  <div
                    className="h-10 w-full border border-[#3A1014]/20"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="mt-1.5 truncate text-[11px] font-semibold text-[#3A1014]">
                    {swatch.name}
                  </p>
                  <p className="font-mono text-[10px] text-[#5C3924]">
                    {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4 text-xs sm:text-sm leading-relaxed text-[#422515]">
              <p className="font-semibold text-[#3A1014]">Visual Observation</p>
              <p className="mt-1">{activeTheme.visualObservation}</p>
            </div>
            <div className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4 text-xs sm:text-sm leading-relaxed text-[#422515]">
              <p className="font-semibold text-[#3A1014]">Proposed Content Direction</p>
              <p className="mt-1">{activeTheme.contentDirection}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
