import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Film,
  Image as ImageIcon,
  Layers,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { HospitalityCollectionData, VerticalReelItem } from '../data/projectTemplates';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { BespokeProjectArtwork } from './ProjectArtwork';
import { VerticalReelsGallery } from './VerticalReelsGallery';

type HospitalityTabId =
  | 'overview'
  | 'static'
  | 'stories'
  | 'showcases'
  | 'presentation';

interface HospitalityCollectionShowcaseProps {
  data: HospitalityCollectionData;
  onInspectAsset?: (assetFile: string, artworkKey: VerticalReelItem['artworkKey'], title: string) => void;
}

export function HospitalityCollectionShowcase({
  data,
  onInspectAsset,
}: HospitalityCollectionShowcaseProps) {
  const [activeTab, setActiveTab] = useState<HospitalityTabId>('overview');
  const [pdfPageIndex, setPdfPageIndex] = useState(0);
  const [pdfZoom, setPdfZoom] = useState<number>(100);
  const [pdfFullscreen, setPdfFullscreen] = useState(false);

  const resolvedPdf = resolveUploadedAsset(data.pdfPresentation.pdfFileName);
  const pages = data.pdfPresentation.pages;
  const activePdfPage = pages[pdfPageIndex] ?? pages[0];

  const venueReels: VerticalReelItem[] = data.venues.map((v) => ({
    id: `${v.code.toLowerCase()}-${v.videoAssetFile}`,
    code: `Property ${v.code}`,
    title: `${v.name} — Animated Promotional Story`,
    brand: v.name,
    assetFileName: v.videoAssetFile,
    artworkKey: v.artworkKey,
    creditStatus: 'Original Work',
    reviewFlag: `Paired static asset: ${v.staticAssetFile}`,
    description: v.subtitle,
    storyboardBeats: v.highlights,
    aspectLabel: `9:16 Vertical Motion · ${v.videoAssetFile}`,
  }));

  const tabs: Array<{ id: HospitalityTabId; label: string; Icon: typeof Layers }> = [
    { id: 'overview', label: 'Project Overview', Icon: Layers },
    { id: 'static', label: 'Static Creatives', Icon: ImageIcon },
    { id: 'stories', label: 'Animated Stories', Icon: Film },
    { id: 'showcases', label: 'Brand Showcases', Icon: FileText },
    { id: 'presentation', label: 'Complete Presentation', Icon: Maximize2 },
  ];

  return (
    <section
      aria-label="Elite Hospitality Multi-Venue Interactive Showcase"
      className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
    >
      <div className="border-b border-[#A3713E]/30 pb-5">
        <p className="text-xs font-semibold text-[#5C3924]">
          Primary Hospitality Collection · Five Venues Unified
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
          Elite Hospitality Ecosystem
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#422515]">
          {data.collectionNote}
        </p>

        {/* Pre-Publication Discrepancy Notice */}
        <div className="mt-4 flex items-start gap-3 border border-[#A3713E]/55 bg-[#EFE0C9]/75 p-4 text-xs sm:text-sm text-[#3A1014]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A3713E]" aria-hidden="true" />
          <p className="leading-relaxed">{data.reviewFlag}</p>
        </div>
      </div>

      {/* 5 Interactive Collection Tabs */}
      <div
        role="tablist"
        aria-label="Elite Hospitality collection sections"
        className="mt-6 flex flex-wrap gap-2 border-b border-[#A3713E]/30 pb-4"
      >
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                  : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014] hover:text-[#3A1014]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Project Overview */}
      {activeTab === 'overview' && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.venues.map((venue) => (
            <div
              key={venue.code}
              className="flex flex-col justify-between border border-[#A3713E]/35 bg-[#F7EFE2] p-5"
            >
              <div>
                <p className="text-xs font-semibold text-[#5C3924]">
                  Venue {venue.code} · {venue.staticAssetFile} + {venue.videoAssetFile}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                  {venue.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#5C3924]">{venue.subtitle}</p>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#422515]">
                  {venue.highlights.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
              {venue.variationNote && (
                <p className="mt-3 border-t border-[#A3713E]/25 pt-2.5 text-[11px] font-medium text-[#3A1014]">
                  {venue.variationNote}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Static Creatives */}
      {activeTab === 'static' && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.venues.map((venue) => {
            const uploaded = resolveUploadedAsset(venue.staticAssetFile);
            return (
              <div
                key={venue.code}
                className="flex flex-col justify-between border border-[#A3713E]/40 bg-[#F7EFE2]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden border-b border-[#A3713E]/30 bg-[#EFE0C9]">
                  {uploaded.available && uploaded.url ? (
                    <img
                      src={uploaded.url}
                      alt={`${venue.name} static creative`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <BespokeProjectArtwork
                      artworkKey={venue.artworkKey}
                      title={venue.name}
                      assetLabel={venue.staticAssetFile}
                    />
                  )}
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold text-[#5C3924]">
                    {venue.code} · {venue.staticAssetFile}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                    {venue.name}
                  </h3>
                  {onInspectAsset && (
                    <button
                      type="button"
                      onClick={() => onInspectAsset(venue.staticAssetFile, venue.artworkKey, venue.name)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] underline underline-offset-4 hover:text-[#4E181D]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Fullscreen Artwork</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: Animated Stories */}
      {activeTab === 'stories' && (
        <div className="mt-6">
          <VerticalReelsGallery
            reels={venueReels}
            reviewNote="Animated Story Clips (1.mp4 – 5.mp4): Muted by default with interactive Play/Pause, Mute/Unmute, timeline scrubbing, and viewport auto-pause."
          />
        </div>
      )}

      {/* TAB 4: Brand Showcases */}
      {activeTab === 'showcases' && (
        <div className="mt-6 space-y-6">
          {data.venues.map((venue) => {
            const uploaded = resolveUploadedAsset(venue.staticAssetFile);
            return (
              <article
                key={venue.code}
                className="grid grid-cols-1 gap-6 border border-[#A3713E]/35 bg-[#F7EFE2] p-5 lg:grid-cols-12 lg:items-center"
              >
                <div className="aspect-[4/3] overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9] lg:col-span-5">
                  {uploaded.available && uploaded.url ? (
                    <img
                      src={uploaded.url}
                      alt={`${venue.name} visual showcase`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <BespokeProjectArtwork
                      artworkKey={venue.artworkKey}
                      title={venue.name}
                      assetLabel={`${venue.staticAssetFile} · ${venue.videoAssetFile}`}
                    />
                  )}
                </div>
                <div className="space-y-3 lg:col-span-7">
                  <p className="text-xs font-semibold text-[#5C3924]">
                    Showcase {venue.code} · Files: {venue.staticAssetFile} &amp; {venue.videoAssetFile}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#3A1014]">
                    {venue.name}
                  </h3>
                  <p className="text-sm font-medium text-[#5C3924]">{venue.subtitle}</p>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#422515]">
                    {venue.highlights.map((bullet) => (
                      <li key={bullet}>— {bullet}</li>
                    ))}
                  </ul>
                  {venue.variationNote && (
                    <p className="border-t border-[#A3713E]/25 pt-2.5 text-xs font-medium text-[#3A1014]">
                      {venue.variationNote}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 5: Complete 5-Page Presentation (PDF) */}
      {activeTab === 'presentation' && activePdfPage && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#A3713E]/35 bg-[#F7EFE2] p-4">
            <div>
              <p className="text-xs font-semibold text-[#5C3924]">
                5-Page Hospitality Presentation · {data.pdfPresentation.openingQuote}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#3A1014]">
                Page {activePdfPage.pageNumber} of {pages.length} — {activePdfPage.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPdfZoom((z) => Math.max(75, z - 25))}
                aria-label="Zoom out presentation page"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[48px] text-center text-xs font-semibold text-[#3A1014] tabular-nums">
                {pdfZoom}%
              </span>
              <button
                type="button"
                onClick={() => setPdfZoom((z) => Math.min(150, z + 25))}
                aria-label="Zoom in presentation page"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setPdfFullscreen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-3 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fullscreen</span>
              </button>

              {resolvedPdf.available && resolvedPdf.url ? (
                <a
                  href={resolvedPdf.url}
                  download={data.pdfPresentation.pdfFileName}
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <span className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#A3713E]/45 bg-[#EFE0C9] px-3 py-2 text-[11px] font-semibold text-[#3A1014]">
                  PDF Slot: {data.pdfPresentation.pdfFileName}
                </span>
              )}
            </div>
          </div>

          {/* Interactive PDF Viewport */}
          <div className="overflow-auto border border-[#A3713E]/45 bg-[#EFE0C9] p-4 sm:p-6">
            {resolvedPdf.available && resolvedPdf.url ? (
              <div
                style={{
                  transform: `scale(${pdfZoom / 100})`,
                  transformOrigin: 'top center',
                }}
                className="mx-auto w-full max-w-4xl transition-transform duration-200"
              >
                <iframe
                  title={data.pdfPresentation.title}
                  src={`${resolvedPdf.url}#page=${activePdfPage.pageNumber}`}
                  className="h-[560px] w-full border border-[#3A1014]/30 bg-white"
                />
              </div>
            ) : (
              <div
                style={{
                  transform: `scale(${pdfZoom / 100})`,
                  transformOrigin: 'top center',
                }}
                className="mx-auto grid max-w-4xl grid-cols-1 gap-6 border border-[#3A1014]/35 bg-[#FBF6EE] p-6 shadow-md transition-transform duration-200 lg:grid-cols-12 lg:items-center"
              >
                <div className="aspect-[4/3] overflow-hidden border border-[#A3713E]/35 lg:col-span-6">
                  <BespokeProjectArtwork
                    artworkKey={activePdfPage.artworkKey}
                    title={activePdfPage.title}
                    assetLabel={`Page ${activePdfPage.pageNumber} / ${pages.length}`}
                  />
                </div>
                <div className="space-y-3 lg:col-span-6">
                  <p className="text-xs font-semibold text-[#5C3924]">
                    Slide {activePdfPage.pageNumber} / {pages.length} · Kurki Heritage Deck
                  </p>
                  <h4 className="font-serif text-2xl font-semibold text-[#3A1014]">
                    {activePdfPage.headline}
                  </h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-[#422515]">
                    {activePdfPage.highlights.map((pt) => (
                      <li key={pt}>— {pt}</li>
                    ))}
                  </ul>
                  {activePdfPage.variationNote && (
                    <p className="border-t border-[#A3713E]/25 pt-2.5 text-xs font-semibold text-[#3A1014]">
                      {activePdfPage.variationNote}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Page Stepper */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPdfPageIndex((prev) => (prev === 0 ? pages.length - 1 : prev - 1))}
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Page</span>
              </button>
              <button
                type="button"
                onClick={() => setPdfPageIndex((prev) => (prev + 1) % pages.length)}
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <span>Next Page</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Jump to presentation page">
              {pages.map((pg, idx) => (
                <button
                  key={pg.pageNumber}
                  type="button"
                  onClick={() => setPdfPageIndex(idx)}
                  aria-pressed={idx === pdfPageIndex}
                  className={`h-9 w-9 border text-xs font-semibold tabular-nums transition-colors ${
                    idx === pdfPageIndex
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]'
                  }`}
                >
                  {pg.pageNumber}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen PDF Modal */}
      {pdfFullscreen &&
        activePdfPage &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen presentation page ${activePdfPage.pageNumber}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#311B0E]/92 p-4 sm:p-8"
            onClick={() => setPdfFullscreen(false)}
          >
            <div
              className="flex w-full max-w-5xl flex-col border border-[#A3713E]/60 bg-[#FBF6EE] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-3">
                <div>
                  <p className="text-xs font-semibold text-[#5C3924] tabular-nums">
                    Page {activePdfPage.pageNumber} / {pages.length} · {data.pdfPresentation.openingQuote}
                  </p>
                  <h4 className="font-serif text-xl font-semibold text-[#3A1014]">
                    {activePdfPage.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPdfFullscreen(false)}
                  aria-label="Close fullscreen presentation"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#3A1014]/35 bg-[#F7EFE2] text-[#3A1014] hover:bg-[#3A1014] hover:text-[#E7CBA4]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 aspect-[16/10] w-full overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9]">
                {resolvedPdf.available && resolvedPdf.url ? (
                  <iframe
                    title={data.pdfPresentation.title}
                    src={`${resolvedPdf.url}#page=${activePdfPage.pageNumber}`}
                    className="h-full w-full"
                  />
                ) : (
                  <BespokeProjectArtwork
                    artworkKey={activePdfPage.artworkKey}
                    title={activePdfPage.title}
                    assetLabel={`Page ${activePdfPage.pageNumber} of ${pages.length}`}
                  />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
