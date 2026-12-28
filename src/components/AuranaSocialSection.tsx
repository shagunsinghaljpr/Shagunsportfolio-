import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Eye, MessageSquarePlus, ShieldAlert } from 'lucide-react';
import {
  SAMPLE_CAROUSELS,
  SOCIAL_CALENDAR_30_DAYS,
  SOCIAL_FEED_GRID_POSITIONS,
  SOCIAL_HIGHLIGHTS,
  getGalleryByPosition,
} from '../data/auranaCaseStudyData';
import type { AuranaArtworkItem } from '../data/auranaData';

interface AuranaSocialSectionProps {
  onOpenArtwork: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
  onJumpToFinder: () => void;
  onJumpToAnalytics: () => void;
  onJumpToStoryboards: () => void;
}

export const AuranaSocialSection: React.FC<AuranaSocialSectionProps> = ({
  onOpenArtwork,
  onJumpToFinder,
  onJumpToAnalytics,
  onJumpToStoryboards,
}) => {
  const [showAllDays, setShowAllDays] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4 | 5 | 'all'>(1);
  const [showOfflineLayer, setShowOfflineLayer] = useState(false);
  const [draftQuestion, setDraftQuestion] = useState('');
  const [savedDrafts, setSavedDrafts] = useState<string[]>([]);

  const feedItems = useMemo(
    () =>
      SOCIAL_FEED_GRID_POSITIONS.map((pos) => getGalleryByPosition(pos)).filter(
        (item): item is AuranaArtworkItem => Boolean(item),
      ),
    [],
  );

  const visibleDays = useMemo(() => {
    if (!showAllDays) {
      return SOCIAL_CALENDAR_30_DAYS.slice(0, 7);
    }
    if (selectedWeek === 'all') {
      return SOCIAL_CALENDAR_30_DAYS;
    }
    return SOCIAL_CALENDAR_30_DAYS.filter((entry) => entry.week === selectedWeek);
  }, [showAllDays, selectedWeek]);

  const calendarBoard = getGalleryByPosition(59);
  const gridBoard = getGalleryByPosition(4);

  const handleCreateCarouselDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftQuestion.trim();
    if (trimmed.length < 6) return;
    setSavedDrafts((prev) => [trimmed, ...prev.slice(0, 4)]);
    setDraftQuestion('');
  };

  return (
    <div className="mt-8 space-y-12">
      {/* Live Instagram Concept Profile Card */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4D7C5] pb-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#899A7E] bg-[#899A7E] text-sm font-medium tracking-[0.06em] text-[#F5F4EA]"
                style={{ fontFamily: "'Playfair Display', serif" }}
                aria-hidden="true"
              >
                AA
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#382419]">AURANA</h3>
                <p className="text-xs text-[#747956]">Beauty · Instagram concept</p>
              </div>
            </div>
            <span className="border border-[#D9C6AF] bg-[#EFE8DB] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#444B35]">
              Preview only · no live account
            </span>
          </div>

          <p className="mt-4 text-[13.5px] leading-relaxed text-[#382419]">
            Light, colour and everyday rituals. Find your finish.
          </p>
          <button
            type="button"
            onClick={onJumpToFinder}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#444B35] underline underline-offset-4 hover:text-[#382419]"
          >
            <span>Find your finish</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>

          {/* Highlights */}
          <div className="mt-5 flex flex-wrap gap-3">
            {SOCIAL_HIGHLIGHTS.map((label) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9C6AF] bg-[#EFE8DB] text-[10px] font-semibold uppercase text-[#444B35]">
                  {label.slice(0, 2)}
                </span>
                <span className="text-[10.5px] text-[#5D4B3D]">{label}</span>
              </div>
            ))}
          </div>

          {/* 3x3 Feed Grid */}
          <div className="mt-6">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
              Three-column feed study (arrangement independent of publishing dates)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {feedItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => onOpenArtwork(item, e.currentTarget)}
                  className="group relative aspect-square overflow-hidden border border-[#D9C6AF] bg-[#EFE8DB] p-1.5 transition-colors hover:border-[#747956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35]"
                  aria-label={`Open full preview of ${item.title}`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Original Supplied Social Boards */}
        <div className="space-y-5 lg:col-span-5">
          {[gridBoard, calendarBoard].map((board) =>
            board ? (
              <figure key={board.id} className="border border-[#D9C6AF] bg-[#FBF8F2] p-3">
                <button
                  type="button"
                  onClick={(e) => onOpenArtwork(board, e.currentTarget)}
                  className="block w-full overflow-hidden border border-[#E4D7C5] bg-[#EFE8DB] p-2"
                  aria-label={`Open full view of ${board.title}`}
                >
                  <img
                    src={board.imageUrl}
                    alt={board.altText}
                    loading="lazy"
                    className="mx-auto max-h-[260px] w-full object-contain"
                  />
                </button>
                <figcaption className="mt-2.5 text-[11.5px] leading-relaxed text-[#5D4B3D]">
                  <span className="font-semibold text-[#382419]">{board.title}</span> — Supplied
                  concept board with illustrative follower counts and mock calendar layout.
                </figcaption>
              </figure>
            ) : null,
          )}
          <p className="text-[11.5px] leading-relaxed text-[#6E5C4D]">
            <strong className="font-semibold text-[#382419]">Content pillars:</strong> Finish
            education · Shade comparison · Product craft · Everyday routines · Community questions.
          </p>
        </div>
      </div>

      {/* Expandable 30-Day Calendar with Week Selector & Optional Jaipur Offline Layer */}
      <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4D7C5] pb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#444B35]" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-[#382419]">
                {showAllDays ? 'Proposed 30-day content calendar' : 'A week in the feed (Days 01–07 preview)'}
              </h3>
              <p className="text-[11.5px] text-[#6E5C4D]">
                All entries are planned proposals. Review days are internal tasks.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-[11.5px] font-medium text-[#444B35]">
              <input
                type="checkbox"
                checked={showOfflineLayer}
                onChange={(e) => setShowOfflineLayer(e.target.checked)}
                className="h-4 w-4 accent-[#444B35]"
              />
              <span>Show Jaipur pilot offline layer</span>
            </label>
            <button
              type="button"
              onClick={() => {
                setShowAllDays((v) => !v);
                setSelectedWeek('all');
              }}
              className="border border-[#444B35] bg-[#444B35] px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA] transition-colors hover:bg-[#382419]"
            >
              {showAllDays ? 'Show 7-day preview' : 'View all 30 days'}
            </button>
          </div>
        </div>

        {showAllDays && (
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter 30-day calendar by week"
          >
            {(['all', 1, 2, 3, 4, 5] as const).map((w) => (
              <button
                key={String(w)}
                type="button"
                role="tab"
                aria-selected={selectedWeek === w}
                onClick={() => setSelectedWeek(w)}
                className={`border px-3 py-1 text-[11px] font-medium transition-colors ${
                  selectedWeek === w
                    ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                    : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419] hover:border-[#747956]'
                }`}
              >
                {w === 'all' ? 'All 30 days' : w === 5 ? 'Days 29–30' : `Week 0${w}`}
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-[12.5px]">
            <thead className="border-b border-[#D9C6AF] bg-[#EFE8DB] text-[10px] font-semibold tracking-[0.14em] uppercase text-[#444B35]">
              <tr>
                <th className="px-3.5 py-2.5">Day</th>
                <th className="px-3.5 py-2.5">Format</th>
                <th className="px-3.5 py-2.5">Working copy / brief</th>
                <th className="px-3.5 py-2.5">Artwork link</th>
                <th className="px-3.5 py-2.5">Action / measure</th>
                {showOfflineLayer && <th className="px-3.5 py-2.5">Jaipur offline pilot</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4D7C5] text-[#5D4B3D]">
              {visibleDays.map((entry) => {
                const primaryArt = getGalleryByPosition(entry.artworkPositions[0]);
                return (
                  <tr key={entry.day} className="align-top">
                    <td className="px-3.5 py-3 font-semibold text-[#382419]">
                      {String(entry.day).padStart(2, '0')}
                    </td>
                    <td className="px-3.5 py-3 text-[#444B35]">{entry.format}</td>
                    <td className="px-3.5 py-3 text-[#382419]">{entry.copy}</td>
                    <td className="px-3.5 py-3">
                      {primaryArt ? (
                        <button
                          type="button"
                          onClick={(e) => onOpenArtwork(primaryArt, e.currentTarget)}
                          className="inline-flex items-center gap-1 text-left text-[11.5px] font-medium text-[#444B35] underline underline-offset-2 hover:text-[#382419]"
                        >
                          <Eye className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{primaryArt.title}</span>
                        </button>
                      ) : (
                        'Concept asset'
                      )}
                    </td>
                    <td className="px-3.5 py-3">
                      <span className="block text-[#382419]">{entry.intendedAction}</span>
                      <span className="text-[11px] text-[#747956]">{entry.measure}</span>
                    </td>
                    {showOfflineLayer && (
                      <td className="px-3.5 py-3 text-[11.5px] text-[#444B35]">
                        {entry.offlineWindow ?? '—'}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Carousels, Creator Brief, Community Reply & Private Question-to-Carousel Draft */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6">
          <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
            Sample Carousel Copy
          </p>
          <div className="mt-4 space-y-5">
            {SAMPLE_CAROUSELS.map((carousel) => (
              <div key={carousel.id} className="border-t border-[#E4D7C5] pt-3.5 first:border-t-0 first:pt-0">
                <h4 className="text-sm font-semibold text-[#382419]">{carousel.title}</h4>
                <ol className="mt-2 space-y-1 text-[12.5px] text-[#5D4B3D]">
                  {carousel.slides.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={onJumpToStoryboards}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#444B35] underline underline-offset-4 hover:text-[#382419]"
          >
            <span>Open timed Reel storyboards (Days 04 & 13)</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6">
            <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
              Creator & Community Protocol
            </p>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#5D4B3D]">
              <strong className="font-semibold text-[#382419]">Creator brief (proposed):</strong>{' '}
              15-second daylight texture comparison, two Story frames and a tagged link. Confirm fit,
              disclosure, fee, usage rights, editing rights, delivery and approval before outreach.
            </p>
            <div className="mt-3 border-l-2 border-[#747956] bg-[#F7F3EA] p-3 text-[12px] text-[#382419]">
              <p className="font-semibold">Sample reply · “Does the tint look the same on everyone?”</p>
              <p className="mt-1 text-[#5D4B3D]">
                “The same colour can look different in different light. Would you like to compare the
                swatch with the cheek view?”
              </p>
            </div>
            <p className="mt-2.5 flex items-start gap-2 text-[11.5px] text-[#6E5C4D]">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B35D53]" aria-hidden="true" />
              <span>
                Suitability, reactions, order issues or disputes route to a human via simulated
                handoff. Keep private details out of public comments.
              </span>
            </p>
            <button
              type="button"
              onClick={onJumpToAnalytics}
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#444B35] underline underline-offset-4"
            >
              <span>See projected performance scenario</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleCreateCarouselDraft} className="border border-[#D9C6AF] bg-[#EFE8DB] p-5">
            <label
              htmlFor="private-question-draft"
              className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#444B35]"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Private planning draft · Question to Carousel</span>
            </label>
            <p className="mt-1 text-[11px] text-[#5D4B3D]">
              Local planning note only (nothing is posted or stored outside this browser session).
            </p>
            <div className="mt-3 flex gap-2">
              <input
                id="private-question-draft"
                type="text"
                value={draftQuestion}
                onChange={(e) => setDraftQuestion(e.target.value)}
                placeholder="e.g. Where do I apply Glow Veil?"
                className="min-w-0 flex-1 border border-[#D9C6AF] bg-[#FBF8F2] px-3 py-2 text-xs text-[#382419] focus:border-[#444B35] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#444B35] px-4 py-2 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#F7F3EA] hover:bg-[#382419]"
              >
                Save draft
              </button>
            </div>
            {savedDrafts.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-xs text-[#382419]">
                {savedDrafts.map((d, idx) => (
                  <li key={`${d}-${idx}`} className="border border-[#D9C6AF] bg-[#FBF8F2] px-3 py-1.5">
                    Draft carousel topic: “{d}”
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
