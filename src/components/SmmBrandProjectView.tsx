import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Film } from 'lucide-react';
import {
  getSmmBrandProjectVideos,
  resolveSmmBrandVideo,
  SMM_SERIES_BRAND_PROJECTS,
} from '../data/smmBrandVideosSeries';
import type { SmmBrandSlug, SmmBrandVideoEntry } from '../utils/smmBrandVideos';
import { HowIdMeasurePanel } from './HowIdMeasurePanel';

interface SmmBrandProjectViewProps {
  brandSlug: SmmBrandSlug;
  activeVideoSlug: string | null;
  onSelectVideo: (videoSlug: string) => void;
  onBackToBrand: () => void;
  onBackToSocialMedia: () => void;
  onLetsWorkTogether: () => void;
}

/**
 * Dedicated view for verified Professional Brand Work under Social Media Management
 * (SONATURA, Sana Barreja, SHANTI).
 * - When `activeVideoSlug` is null: renders the Brand Overview + video entries list with "View video" links.
 * - When `activeVideoSlug` resolves to a video: renders strictly ONE uncropped native video player at a time
 *   with its requested copy blocks and a collapsed "How I’d measure this post" panel directly below.
 */
export function SmmBrandProjectView({
  brandSlug,
  activeVideoSlug,
  onSelectVideo,
  onBackToBrand,
  onBackToSocialMedia,
  onLetsWorkTogether,
}: SmmBrandProjectViewProps) {
  const brandMeta = SMM_SERIES_BRAND_PROJECTS[brandSlug];
  const brandVideos = getSmmBrandProjectVideos(brandSlug);
  const activeVideo: SmmBrandVideoEntry | null = resolveSmmBrandVideo(brandSlug, activeVideoSlug);

  const [copiedLink, setCopiedLink] = useState(false);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const savedBrandScrollRef = useRef<number>(0);

  useEffect(() => {
    const vid = videoElRef.current;
    let rafId = 0;
    if (activeVideo) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (savedBrandScrollRef.current > 0) {
      const targetY = savedBrandScrollRef.current;
      rafId = window.requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
      }
    };
  }, [brandSlug, activeVideo]);

  const handleOpenVideo = (slug: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e && (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
      return;
    }
    e?.preventDefault();
    if (typeof window !== 'undefined' && !activeVideo) {
      savedBrandScrollRef.current = window.scrollY;
    }
    onSelectVideo(slug);
  };

  const handleReturnToBrand = (e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e && (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
      return;
    }
    e?.preventDefault();
    if (videoElRef.current) {
      videoElRef.current.pause();
      videoElRef.current.currentTime = 0;
    }
    onBackToBrand();
  };

  const handleCopyCurrentUrl = async () => {
    try {
      if (typeof window !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // Ignore sandboxed clipboard failures
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const brandOverviewHref = `${import.meta.env.BASE_URL}?project=${encodeURIComponent(brandSlug)}`;

  if (activeVideo) {
    const isFourByFive = activeVideo.aspectRatio === '4:5';
    const aspectBoxClass = isFourByFive
      ? 'mx-auto aspect-[4/5] w-full max-w-[440px]'
      : 'mx-auto aspect-[9/16] w-full max-w-[360px]';

    return (
      <div className="min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]">
        {/* Sticky Action Bar */}
        <header className="sticky top-0 z-40 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={brandOverviewHref}
                onClick={handleReturnToBrand}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to {brandMeta.brandName}</span>
              </a>

              <span aria-hidden="true" className="hidden text-[#A3713E]/60 sm:inline">
                ·
              </span>

              <a
                href="#section-projects"
                onClick={(e) => {
                  e.preventDefault();
                  if (videoElRef.current) {
                    videoElRef.current.pause();
                    videoElRef.current.currentTime = 0;
                  }
                  onBackToSocialMedia();
                }}
                className="font-sans text-xs font-semibold text-[#5C3924] hover:text-[#3A1014] hover:underline underline-offset-4"
              >
                Back to Social Media Management
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCurrentUrl}
                aria-label={`Copy link for ${activeVideo.title}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 font-sans text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onLetsWorkTogether}
                className="inline-flex min-h-[38px] items-center bg-[#3A1014] px-3.5 py-1.5 font-sans text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
              >
                Let’s Work Together
              </button>
            </div>
          </div>
        </header>

        <main data-no-reveal="true" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          {/* Brand Credit Header */}
          <div className="border-b border-[#A3713E]/35 pb-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs">
              <span className="font-semibold text-[#3A1014]">{activeVideo.creditLine}</span>
              <span aria-hidden="true" className="text-[#A3713E]">
                ·
              </span>
              <span className="font-semibold text-[#5C3924]">{brandMeta.brandName}</span>
              {activeVideo.collectionContext && (
                <>
                  <span aria-hidden="true" className="text-[#A3713E]">
                    ·
                  </span>
                  <span className="font-medium text-[#5C3924]">
                    {activeVideo.brandSlug === 'sana-barreja'
                      ? 'Ahalya · Festive 2022'
                      : activeVideo.collectionContext}
                  </span>
                </>
              )}
              {activeVideo.brandSlug === 'shanti' && activeVideo.brandTagline && (
                <>
                  <span aria-hidden="true" className="text-[#A3713E]">
                    ·
                  </span>
                  <span className="font-medium text-[#5C3924]">{activeVideo.brandTagline}</span>
                </>
              )}
              {activeVideo.originalVideoCredit && (
                <>
                  <span aria-hidden="true" className="text-[#A3713E]">
                    ·
                  </span>
                  <span className="font-semibold text-[#3A1014]">
                    {activeVideo.originalVideoCredit}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3A1014] sm:text-5xl">
              {activeVideo.title}
            </h1>

            <p className="mt-3 font-serif text-lg italic leading-relaxed text-[#422515] sm:text-xl">
              “{activeVideo.hook}”
            </p>

            {/* Three Focus Tags */}
            <ul aria-label="Focus areas" className="mt-4 flex flex-wrap gap-2">
              {activeVideo.focus.map((tag) => (
                <li
                  key={tag}
                  className="border border-[#A3713E]/60 bg-[#FBF6EE] px-3 py-1 font-sans text-xs font-semibold text-[#3A1014]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Single-Video Player + Scoped Copy */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="border border-[#A3713E]/45 bg-[#1B1310] p-3 sm:p-4 shadow-md">
                <div className={`${aspectBoxClass} overflow-hidden bg-black`}>
                  <video
                    key={activeVideo.slug}
                    ref={videoElRef}
                    src={activeVideo.assetPath}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={(e) => {
                      const current = e.currentTarget;
                      document.querySelectorAll('video').forEach((other) => {
                        if (other !== current && !other.paused) {
                          other.pause();
                        }
                      });
                    }}
                    aria-label={`${brandMeta.brandName} — ${activeVideo.title}`}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                  Hook
                </h2>
                <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#3A1014] sm:text-xl">
                  {activeVideo.hook}
                </p>
              </section>

              {activeVideo.goal &&
              activeVideo.idea &&
              activeVideo.approachBullets &&
              activeVideo.whatILearnt ? (
                <>
                  <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                      The goal
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#422515] sm:text-base">
                      {activeVideo.goal}
                    </p>
                  </section>

                  <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                      The idea
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#422515] sm:text-base">
                      {activeVideo.idea}
                    </p>
                  </section>

                  <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                      My approach
                    </h2>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-[#422515] sm:text-base">
                      {activeVideo.approachBullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>

                  <section className="border border-[#3A1014]/35 bg-[#3A1014] p-5 text-[#E7CBA4] sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E7CBA4]/80">
                      What I learnt
                    </h2>
                    <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#F7EFE2]">
                      {activeVideo.whatILearnt}
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                      Social strategy
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#422515] sm:text-base">
                      {activeVideo.socialStrategy}
                    </p>
                  </section>

                  <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                      Proposed follow-up
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#422515] sm:text-base">
                      {activeVideo.proposedFollowUp}
                    </p>
                  </section>

                  <section className="border border-[#3A1014]/35 bg-[#3A1014] p-5 text-[#E7CBA4] sm:p-6">
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E7CBA4]/80">
                      Takeaway
                    </h2>
                    <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#F7EFE2]">
                      {activeVideo.takeaway}
                    </p>
                  </section>
                </>
              )}

              <section className="border border-[#A3713E]/35 bg-[#EFE0C9]/55 p-4 sm:p-5">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C3924]">
                  Credits &amp; Scope Note
                </h2>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#422515] sm:text-sm">
                  {activeVideo.productionCreditNote}
                </p>
              </section>
            </div>
          </div>

          {/* Optional Follow-Up: Illustrative Measurement Panel (Collapsed by Default) */}
          <HowIdMeasurePanel key={activeVideo.slug} video={activeVideo} />
        </main>
      </div>
    );
  }

  // Brand Overview View (?project=<brandSlug>)
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]">
      <header className="sticky top-0 z-40 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3">
          <a
            href="#section-projects"
            onClick={(e) => {
              e.preventDefault();
              onBackToSocialMedia();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Social Media Management</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCurrentUrl}
              aria-label={`Copy project link for ${brandMeta.brandName}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 font-sans text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="inline-flex min-h-[38px] items-center bg-[#3A1014] px-3.5 py-1.5 font-sans text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              Let’s Work Together
            </button>
          </div>
        </div>
      </header>

      <main data-no-reveal="true" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <section className="border-b border-[#A3713E]/35 pb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs">
            <span className="font-semibold text-[#3A1014]">{brandMeta.creditLine}</span>
            <span aria-hidden="true" className="text-[#A3713E]">
              ·
            </span>
            <span className="font-medium text-[#5C3924]">Professional Brand Work</span>
            <span aria-hidden="true" className="text-[#A3713E]">
              ·
            </span>
            <span className="font-medium text-[#5C3924]">{brandMeta.industry}</span>
          </div>

          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3A1014] sm:text-5xl">
            {brandMeta.brandName}
          </h1>

          <p className="mt-1.5 font-serif text-lg italic text-[#5C3924] sm:text-xl">
            {brandMeta.subtitle}
          </p>

          <p className="mt-4 max-w-3xl font-sans text-sm leading-relaxed text-[#422515] sm:text-base">
            {brandMeta.overview}
          </p>

          <div className="mt-5 border border-[#A3713E]/40 bg-[#EFE0C9]/55 p-4 text-xs leading-relaxed text-[#422515]">
            <strong className="font-semibold text-[#3A1014]">Credit &amp; Ownership Clarification: </strong>
            {brandMeta.productionCreditNote}
          </div>
        </section>

        {/* Brand Video Directory */}
        <section aria-labelledby="brand-videos-heading" className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              <Film className="h-5 w-5 text-[#3A1014]" aria-hidden="true" />
              <h2
                id="brand-videos-heading"
                className="font-serif text-2xl font-semibold text-[#3A1014]"
              >
                Video Content ({brandVideos.length})
              </h2>
            </div>
            <p className="font-sans text-xs text-[#5C3924]">
              Select a video to watch independently with full social strategy and measurement notes.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-7">
            {brandVideos.map((vid) => {
              const videoHref = `${import.meta.env.BASE_URL}?project=${encodeURIComponent(brandSlug)}&video=${encodeURIComponent(vid.slug)}`;
              const isFourByFive = vid.aspectRatio === '4:5';
              const previewSecond =
                vid.slug === 'a-shade-in-the-dark'
                  ? 11
                  : vid.slug === 'before-the-first-twirl'
                    ? 3
                    : vid.slug === 'pleat-by-pleat'
                      ? 16
                      : vid.slug === 'blush-in-motion'
                        ? 5
                        : vid.slug === 'a-second-look-at-the-flowers'
                          ? 9
                          : vid.slug === 'the-colour-you-remember'
                            ? 1
                            : vid.slug === 'inside-the-carved-box'
                              ? 20
                              : vid.slug === 'follow-the-lines'
                                ? 2
                                : vid.slug === 'the-sketch-inside-the-box'
                                  ? 2
                                  : vid.slug === 'room-for-a-turn'
                                    ? 15
                                    : 2;
              return (
                <article
                  key={vid.id}
                  data-brand-video-card={`${brandSlug}/${vid.slug}`}
                  className="grid grid-cols-1 border border-[#A3713E]/45 bg-[#FBF6EE] lg:grid-cols-12"
                >
                  <div className="flex items-center justify-center border-b border-[#A3713E]/30 bg-[#1B1310] p-4 sm:p-5 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div
                      className={`overflow-hidden bg-black ${
                        isFourByFive
                          ? 'aspect-[4/5] w-full max-w-[300px]'
                          : 'aspect-[9/16] w-full max-w-[230px]'
                      }`}
                    >
                      <video
                        muted
                        playsInline
                        preload="metadata"
                        aria-label={`${brandMeta.brandName} preview: ${vid.title}`}
                        src={`${vid.assetPath}#t=${previewSecond}`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-sans text-xs font-semibold text-[#5C3924]">
                        <span>{brandMeta.brandName}</span>
                        {vid.brandTagline && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{vid.brandTagline}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3A1014] sm:text-3xl">
                        <a
                          href={videoHref}
                          onClick={(e) => handleOpenVideo(vid.slug, e)}
                          className="hover:underline underline-offset-4"
                        >
                          {vid.title}
                        </a>
                      </h3>

                      <p className="mt-3 font-serif text-base italic leading-relaxed text-[#422515] sm:text-lg">
                        “{vid.hook}”
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#A3713E]/25 pt-5">
                      <a
                        href={videoHref}
                        onClick={(e) => handleOpenVideo(vid.slug, e)}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 font-sans text-xs font-semibold text-[#E7CBA4] transition-colors hover:bg-[#4E181D] sm:text-sm"
                      >
                        <span>View video</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
