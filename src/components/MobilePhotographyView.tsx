import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Expand, Search, Sparkles, X } from 'lucide-react';
import { MOBILE_PHOTOGRAPHY_DATA, type MobilePhotoItem } from '../data/mobilePhotographyData';

interface MobilePhotographyViewProps {
  onBackToProjects: () => void;
  initialPhotoId?: string | null;
}

export function MobilePhotographyView({
  onBackToProjects,
  initialPhotoId = null,
}: MobilePhotographyViewProps) {
  const [selectedTheme, setSelectedTheme] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(initialPhotoId);
  const [isFullModalOpen, setIsFullModalOpen] = useState(false);

  useEffect(() => {
    setActivePhotoId(initialPhotoId ?? null);
  }, [initialPhotoId]);

  const activePhoto = useMemo(
    () => MOBILE_PHOTOGRAPHY_DATA.photos.find((p) => p.id === activePhotoId) ?? null,
    [activePhotoId]
  );

  const themeCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MOBILE_PHOTOGRAPHY_DATA.photos.length };
    for (const p of MOBILE_PHOTOGRAPHY_DATA.photos) {
      counts[p.theme] = (counts[p.theme] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredPhotos = useMemo(() => {
    return MOBILE_PHOTOGRAPHY_DATA.photos.filter((photo) => {
      const matchesTheme = selectedTheme === 'All' ? true : photo.theme === selectedTheme;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesTheme;
      const searchable = [
        photo.number,
        photo.title,
        photo.theme,
        photo.behindTheFrame,
        photo.whatILearnt,
        ...photo.focusTags,
      ]
        .join(' ')
        .toLowerCase();
      return matchesTheme && searchable.includes(query);
    });
  }, [selectedTheme, searchQuery]);

  // Handle ESC key for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullModalOpen) {
          setIsFullModalOpen(false);
        } else if (activePhotoId) {
          setActivePhotoId(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullModalOpen, activePhotoId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePhotoId]);

  return (
    <div className="min-h-screen bg-[#F7EFE2] text-[#422515]">
      {/* Top Action Bar */}
      <header className="relative z-20 border-b border-[#A3713E]/35 bg-[#F7EFE2]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex items-center gap-2 font-serif text-sm font-semibold text-[#3A1014] hover:text-[#5C3924] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Projects</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            <span>Shagun Singhal</span>
            <span>·</span>
            <span>Mobile Photography</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        {/* PUBLIC SECTION INTRODUCTION */}
        <div className="border-b border-[#A3713E]/35 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-[#A3713E]/50 bg-[#FBF6EE] px-3 py-1 text-xs font-semibold text-[#3A1014]">
              <Sparkles className="h-3.5 w-3.5 text-[#A3713E]" />
              Mobile Photography Collection
            </span>
            <span className="text-xs font-semibold text-[#5C3924] tabular-nums">
              {MOBILE_PHOTOGRAPHY_DATA.photos.length} Photographs · {Object.keys(themeCounts).length - 1} Themes
            </span>
          </div>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#3A1014]">
            {MOBILE_PHOTOGRAPHY_DATA.heading}
          </h1>
          <p className="mt-1 font-serif text-2xl sm:text-3xl italic font-medium text-[#5C3924]">
            {MOBILE_PHOTOGRAPHY_DATA.collectionTitle}
          </p>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#422515]">
            {MOBILE_PHOTOGRAPHY_DATA.introduction}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#A3713E]/25 pt-4 text-xs font-medium text-[#5C3924]">
            <div>
              <strong className="text-[#3A1014]">Credit: </strong>
              <span>{MOBILE_PHOTOGRAPHY_DATA.credit}</span>
            </div>
            <div>
              <strong className="text-[#3A1014]">Focus: </strong>
              <span>{MOBILE_PHOTOGRAPHY_DATA.skillsText}</span>
            </div>
          </div>
        </div>

        {/* DETAIL VIEW MODE */}
        {activePhoto ? (
          <div className="mt-10 animate-editorial-enter">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
              <button
                type="button"
                onClick={() => setActivePhotoId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Mobile Photography</span>
              </button>
              <div className="text-xs font-semibold text-[#5C3924]">
                Photograph {activePhoto.number} of {MOBILE_PHOTOGRAPHY_DATA.photos.length} · {activePhoto.theme}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Neutral Surround Image View */}
              <div className="lg:col-span-7 flex flex-col items-center border border-[#A3713E]/45 bg-[#1B1310] p-4 sm:p-6">
                <div className="relative w-full overflow-hidden flex items-center justify-center min-h-[420px] max-h-[70vh]">
                  <img
                    src={activePhoto.imageAsset}
                    alt={activePhoto.altText}
                    className="max-h-[68vh] w-auto max-w-full object-contain"
                  />
                </div>
                <div className="mt-4 flex w-full items-center justify-between border-t border-white/15 pt-3 text-xs text-[#E7CBA4]/80">
                  <span>{activePhoto.title}</span>
                  <button
                    type="button"
                    onClick={() => setIsFullModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E7CBA4] hover:underline"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>View full image</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Title, Theme, Focus Tags, Behind the Frame, What I Learnt */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      {activePhoto.number} · {activePhoto.theme}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                    {activePhoto.title}
                  </h2>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activePhoto.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#A3713E]/30 bg-[#F7EFE2] px-2.5 py-1 text-xs font-medium text-[#3A1014]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[#A3713E]/25 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Behind the frame
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                      {activePhoto.behindTheFrame}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#A3713E]/25 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      What I learnt
                    </h3>
                    <p className="mt-2 text-sm italic leading-relaxed text-[#3A1014]">
                      “{activePhoto.whatILearnt}”
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border border-[#A3713E]/35 bg-[#FBF6EE] p-4 text-xs font-semibold text-[#3A1014]">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = MOBILE_PHOTOGRAPHY_DATA.photos.findIndex((p) => p.id === activePhoto.id);
                      const prev = idx > 0 ? MOBILE_PHOTOGRAPHY_DATA.photos[idx - 1] : MOBILE_PHOTOGRAPHY_DATA.photos[MOBILE_PHOTOGRAPHY_DATA.photos.length - 1];
                      setActivePhotoId(prev.id);
                    }}
                    className="inline-flex items-center gap-1 hover:text-[#5C3924]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = MOBILE_PHOTOGRAPHY_DATA.photos.findIndex((p) => p.id === activePhoto.id);
                      const next = idx < MOBILE_PHOTOGRAPHY_DATA.photos.length - 1 ? MOBILE_PHOTOGRAPHY_DATA.photos[idx + 1] : MOBILE_PHOTOGRAPHY_DATA.photos[0];
                      setActivePhotoId(next.id);
                    }}
                    className="inline-flex items-center gap-1 hover:text-[#5C3924]"
                  >
                    <span>Next Photo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* INDEX VIEW MODE */
          <div className="mt-10">
            {/* Filter Tabs & Search Bar */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#A3713E]/35 pb-6">
              <div role="group" aria-label="Photography themes" className="flex flex-wrap gap-2">
                {[
                  'All',
                  'Footprints & Ridges',
                  'Camp Life',
                  'Camels & Horses',
                  'Dusk & Water',
                  'Architecture & Detail',
                  'Everyday Colour',
                ].map((theme) => {
                  const isSelected = selectedTheme === theme;
                  const count = themeCounts[theme] ?? 0;
                  return (
                    <button
                      key={theme}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTheme(theme)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-all ${
                        isSelected
                          ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                          : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014]'
                      }`}
                    >
                      <span>{theme}</span>
                      <span className={isSelected ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'}>
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C3924]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search titles, themes, tags..."
                  aria-label="Search photographs"
                  className="min-h-[44px] w-full border border-[#A3713E]/55 bg-[#FBF6EE] py-2 pr-9 pl-10 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#5C3924] hover:text-[#3A1014]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Compact Index Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, idx) => (
                <article
                  key={photo.id}
                  style={{ animationDelay: `${idx * 30}ms` }}
                  className="group flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE] hover:border-[#3A1014] transition-all animate-editorial-enter shadow-sm"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#A3713E]/30 bg-[#1B1310]">
                      <img
                        src={photo.imageAsset}
                        alt={photo.altText}
                        className="h-full w-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 border border-[#A3713E]/50 bg-[#3A1014]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E7CBA4]">
                        {photo.number} · {photo.theme}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                        {photo.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#422515] line-clamp-2">
                        {photo.behindTheFrame}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {photo.focusTags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#A3713E]/25 bg-[#F7EFE2] px-2 py-0.5 text-[11px] font-medium text-[#5C3924]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#A3713E]/25 px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => setActivePhotoId(photo.id)}
                      aria-label={`View photograph: ${photo.title}`}
                      className="inline-flex w-full items-center justify-between text-xs font-semibold text-[#3A1014] hover:text-[#5C3924]"
                    >
                      <span>View photograph</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredPhotos.length === 0 && (
              <div className="py-20 text-center">
                <p className="font-serif text-xl text-[#3A1014]">No photographs found matching your search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTheme('All');
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 border border-[#3A1014] bg-[#3A1014] px-5 py-2.5 text-xs font-semibold text-[#E7CBA4]"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FULL IMAGE MODAL */}
      {isFullModalOpen && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/9onda p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setIsFullModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-[90vw] overflow-hidden bg-[#1B1310] border border-[#A3713E]/50 p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsFullModalOpen(false)}
              aria-label="Close full image"
              className="absolute top-4 right-4 z-10 p-2 rounded-full border border-[#A3713E]/60 bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={activePhoto.imageAsset}
              alt={activePhoto.altText}
              className="max-h-[82vh] max-w-full object-contain mx-auto"
            />
            <div className="mt-3 flex items-center justify-between text-xs text-[#E7CBA4]/80 px-2">
              <span>{activePhoto.title} ({activePhoto.dimensions})</span>
              <span>Press Escape to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
