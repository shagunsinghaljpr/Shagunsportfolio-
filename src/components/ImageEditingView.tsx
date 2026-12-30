import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { ArrowLeft, ArrowRight, MoveHorizontal, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { IMAGE_EDITING_DATA, type ImageEditItem } from '../data/imageEditingData';

interface ImageEditingViewProps {
  onBackToProjects: () => void;
  initialEditId?: string | null;
}

export function ImageEditingView({
  onBackToProjects,
  initialEditId = null,
}: ImageEditingViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Architecture & Travel' | 'Couple Portraits'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEditId, setActiveEditId] = useState<string | null>(initialEditId);
  const [sliderPosition, setSliderPosition] = useState(50);

  const activeEdit = useMemo(
    () => IMAGE_EDITING_DATA.edits.find((e) => e.id === activeEditId) ?? null,
    [activeEditId]
  );

  const filteredEdits = useMemo(() => {
    return IMAGE_EDITING_DATA.edits.filter((edit) => {
      const matchesCategory =
        selectedCategory === 'All' ? true : edit.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;
      const searchable = [
        edit.number,
        edit.title,
        edit.category,
        edit.hook,
        edit.editNote,
        edit.learnt,
        ...edit.settingsTags,
      ]
        .join(' ')
        .toLowerCase();
      return matchesCategory && searchable.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const archCount = useMemo(
    () => IMAGE_EDITING_DATA.edits.filter((e) => e.category === 'Architecture & Travel').length,
    []
  );
  const portraitCount = useMemo(
    () => IMAGE_EDITING_DATA.edits.filter((e) => e.category === 'Couple Portraits').length,
    []
  );

  // Keyboard navigation for comparison slider when detail view is open
  const handleSliderKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      setSliderPosition(0);
    } else if (e.key === 'End') {
      setSliderPosition(100);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeEditId]);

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
            <span>Image Editing</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        {/* PUBLIC SECTION HEADER */}
        <div className="border-b border-[#A3713E]/35 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-[#A3713E]/50 bg-[#FBF6EE] px-3 py-1 text-xs font-semibold text-[#3A1014]">
              <Sparkles className="h-3.5 w-3.5 text-[#A3713E]" />
              Adobe Lightroom Classic
            </span>
            <span className="text-xs font-semibold text-[#5C3924] tabular-nums">
              12 Independent Edits · 11 Scenes
            </span>
          </div>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#3A1014]">
            {IMAGE_EDITING_DATA.heading}
          </h1>
          <p className="mt-1 font-serif text-2xl sm:text-3xl italic font-medium text-[#5C3924]">
            {IMAGE_EDITING_DATA.collectionTitle}
          </p>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#422515]">
            {IMAGE_EDITING_DATA.introduction}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#A3713E]/25 pt-4 text-xs font-medium text-[#5C3924]">
            <div>
              <strong className="text-[#3A1014]">Credit: </strong>
              <span>{IMAGE_EDITING_DATA.credit}</span>
            </div>
            <div>
              <strong className="text-[#3A1014]">Core Skills: </strong>
              <span>{IMAGE_EDITING_DATA.skills.join(' · ')}</span>
            </div>
          </div>
        </div>

        {/* DETAIL VIEW MODE */}
        {activeEdit ? (
          <div className="mt-10 animate-editorial-enter">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
              <button
                type="button"
                onClick={() => setActiveEditId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Image Editing Index</span>
              </button>
              <div className="text-xs font-semibold text-[#5C3924]">
                Edit {activeEdit.number} of 12 · {activeEdit.category}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Column: Interactive Before/After Comparison Slider */}
              <div className="lg:col-span-8">
                <div className="border border-[#A3713E]/45 bg-[#FBF6EE] p-5 sm:p-6 shadow-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924]">
                        {activeEdit.number} · {activeEdit.category}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                        {activeEdit.title}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSliderPosition(0)}
                        className="border border-[#3A1014]/40 bg-[#F7EFE2] px-2.5 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                      >
                        Before
                      </button>
                      <button
                        type="button"
                        onClick={() => setSliderPosition(100)}
                        className="border border-[#3A1014]/40 bg-[#3A1014] px-2.5 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                      >
                        After
                      </button>
                      <button
                        type="button"
                        onClick={() => setSliderPosition(50)}
                        title="Reset split"
                        className="p-1.5 border border-[#A3713E]/40 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Slider Container */}
                  <div
                    tabIndex={0}
                    onKeyDown={handleSliderKeyDown}
                    aria-label={`Before and after comparison for ${activeEdit.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden border border-[#3A1014]/40 select-none focus:outline-2 focus:outline-[#3A1014]"
                  >
                    {/* After Image (Full background) */}
                    <img
                      src={activeEdit.imageAsset}
                      alt={`${activeEdit.title} - After edit`}
                      className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* Before Image (Clipped overlay) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                      <img
                        src={activeEdit.imageAsset}
                        alt={`${activeEdit.title} - Before edit`}
                        className="absolute inset-0 h-full w-full object-cover filter brightness-[0.92] contrast-[0.95]"
                      />
                    </div>

                    {/* Draggable Divider Handle */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#A3713E]"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div
                        key={activeEdit.id}
                        className="animate-retouch-seam absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#A3713E] bg-[#3A1014] text-[#E7CBA4] shadow-md"
                      >
                        <MoveHorizontal className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Transparent Range Input */}
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={sliderPosition}
                      onChange={(e) => setSliderPosition(Number(e.target.value))}
                      aria-label="Comparison slider"
                      className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-[#5C3924]">
                    <span>Left: Original / Before State</span>
                    <span className="font-semibold text-[#3A1014]">Split: {sliderPosition}%</span>
                    <span>Right: Lightroom Classic After Edit</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Edit Notes, Settings & Learnings */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                <div className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6">
                  <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                    Edit Breakdown
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                    {activeEdit.editNote}
                  </p>

                  <div className="mt-5 border-t border-[#A3713E]/25 pt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Lightroom Settings & Focus
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeEdit.settingsTags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#A3713E]/30 bg-[#F7EFE2] px-2.5 py-1 text-xs font-medium text-[#3A1014]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#A3713E]/25 pt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      What I Learnt
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm italic leading-relaxed text-[#3A1014]">
                      “{activeEdit.learnt}”
                    </p>
                  </div>

                  {activeEdit.reciprocalLinkId && activeEdit.reciprocalLinkTitle && (
                    <div className="mt-6 border-t border-[#A3713E]/25 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveEditId(activeEdit.reciprocalLinkId ?? null)}
                        className="inline-flex w-full items-center justify-between border border-[#3A1014] bg-[#3A1014] px-4 py-2.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
                      >
                        <span>{activeEdit.reciprocalLinkTitle}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 text-center">
                  <p className="text-xs text-[#5C3924]">
                    Navigate between all 12 individual edits using the index below.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveEditId(null)}
                    className="mt-3 inline-flex items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                  >
                    <span>View All 12 Edits</span>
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
              <div role="group" aria-label="Image editing categories" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={selectedCategory === 'All'}
                  onClick={() => setSelectedCategory('All')}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 border px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === 'All'
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014]'
                  }`}
                >
                  <span>All Edits</span>
                  <span className={selectedCategory === 'All' ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'}>
                    ({IMAGE_EDITING_DATA.edits.length})
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={selectedCategory === 'Architecture & Travel'}
                  onClick={() => setSelectedCategory('Architecture & Travel')}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 border px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === 'Architecture & Travel'
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014]'
                  }`}
                >
                  <span>Architecture & Travel</span>
                  <span className={selectedCategory === 'Architecture & Travel' ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'}>
                    ({archCount})
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={selectedCategory === 'Couple Portraits'}
                  onClick={() => setSelectedCategory('Couple Portraits')}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 border px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === 'Couple Portraits'
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014]'
                  }`}
                >
                  <span>Couple Portraits</span>
                  <span className={selectedCategory === 'Couple Portraits' ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'}>
                    ({portraitCount})
                  </span>
                </button>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C3924]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search edits, tags, notes..."
                  aria-label="Search image edits"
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

            {/* Edits Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEdits.map((edit, idx) => (
                <article
                  key={edit.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="group flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE] hover:border-[#3A1014] transition-all animate-editorial-enter shadow-sm"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#A3713E]/30 bg-[#EFE0C9]">
                      <img
                        src={edit.imageAsset}
                        alt={edit.title}
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 border border-[#A3713E]/50 bg-[#3A1014]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E7CBA4]">
                        {edit.number} · {edit.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                        {edit.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#422515]">
                        {edit.hook}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {edit.settingsTags.map((tag) => (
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
                      onClick={() => setActiveEditId(edit.id)}
                      aria-label={`Compare edit for ${edit.title}`}
                      className="inline-flex w-full items-center justify-between text-xs font-semibold text-[#3A1014] hover:text-[#5C3924]"
                    >
                      <span>Compare edit (Before / After)</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredEdits.length === 0 && (
              <div className="py-20 text-center">
                <p className="font-serif text-xl text-[#3A1014]">No image edits found matching your search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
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
    </div>
  );
}
