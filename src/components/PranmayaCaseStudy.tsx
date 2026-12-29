import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Columns,
  Copy,
  Layers,
  Palette,
  RotateCw,
} from 'lucide-react';

interface PranmayaCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

const PALETTE_SWATCHES = [
  {
    name: 'Warm Sand',
    hex: '#E7CDA6',
    textColor: '#3A1014',
    border: '#CBB28C',
    usage: 'Tag paper base & card background tone',
  },
  {
    name: 'Deep Brown',
    hex: '#5C3105',
    textColor: '#FFFFFF',
    border: '#452403',
    usage: 'Line-drawn hand emblem, stem & care icons',
  },
  {
    name: 'White',
    hex: '#FFFFFF',
    textColor: '#3A1014',
    border: '#D9D0C3',
    usage: 'High-clarity serif wordmark & negative space',
  },
];

const CARE_INSTRUCTIONS = [
  { heading: 'Dry Cleaning', note: 'Dry clean gently, avoiding harsh chemicals to preserve fabric beauty.' },
  { heading: 'Avoid Bleach', note: 'Avoid using bleach or harsh chemicals to protect fabric color and delicate detailing.' },
  { heading: 'Hanging Clothes', note: 'Hang clothes to dry or use a dryer on low heat setting to prevent shrinkage.' },
  { heading: 'Low Iron', note: 'Iron clothes on the appropriate heat setting for the fabric type with a pressing cloth.' },
];

export function PranmayaCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: PranmayaCaseStudyProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showBothSides, setShowBothSides] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Ignore sandbox limitations
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const toggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div className="animate-case-study-enter min-h-screen bg-[#F7EFE2] text-[#422515]">
      {/* Top Action Bar */}
      <div className="sticky top-[64px] z-30 border-b border-[#A3713E]/35 bg-[#FBF6EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy project link"
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#5C3105]" aria-hidden="true" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#3A1014] px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8 py-10 lg:py-16">
        {/* 01 PRANMAYA — Hero Header & Opening Square Artwork */}
        <section aria-labelledby="section-01-heading" className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Opening complete square artwork (1080x1080) */}
            <div className="lg:col-span-6 flex justify-center">
              <figure className="aspect-square w-full max-w-[420px] overflow-hidden border border-[#A3713E]/40 bg-[#E7CDA6] shadow-md">
                <img
                  src="/assets/pranmaya/pranmaya-logo.webp"
                  alt="PRANMAYA brand logo artwork: hand holding flower bud inside ornamental arch with white serif wordmark on warm sand"
                  className="h-full w-full object-contain"
                />
              </figure>
            </div>

            {/* Introduction Copy outside image */}
            <div className="space-y-4 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                01 · Brand Identity &amp; Garment Hang Tag
              </p>
              <h1 id="section-01-heading" className="font-serif text-3xl sm:text-5xl font-semibold text-[#3A1014]">
                PRANMAYA
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-[#5C3924]">
                Brand Identity &amp; Garment Hang Tag
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3A1014] border-l-2 border-[#A3713E] pl-3 py-0.5">
                Designed by Shagun Singhal
              </p>

              <blockquote className="mt-4 border-l-2 border-[#5C3105] pl-4 text-base sm:text-lg leading-relaxed text-[#422515]">
                “An illustrated identity for a garment tag that carries the brand on one side and care instructions on the other.”
              </blockquote>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#A3713E]/30 pt-4 text-xs sm:text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Format</dt>
                  <dd className="mt-0.5 font-medium text-[#3A1014]">Square Identity &amp; Two-Sided Tag</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Role</dt>
                  <dd className="mt-0.5 font-medium text-[#3A1014]">Brand &amp; Graphic Designer</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 02 The design brief */}
        <section aria-labelledby="section-02-heading" className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            02 · The Design Brief
          </p>
          <h2 id="section-02-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
            Two Sides, Two Jobs
          </h2>
          <div className="mt-4 max-w-3xl border-l-2 border-[#A3713E] pl-4 sm:pl-6 py-1">
            <p className="text-base sm:text-lg leading-relaxed text-[#422515]">
              “How can a small garment tag introduce a brand and still make room for care instructions? I gave each side a separate job. The front gives the emblem and name space. The reverse groups four care instructions so readers can scan them quickly.”
            </p>
          </div>
        </section>

        {/* 03 The mark and the palette */}
        <section aria-labelledby="section-03-heading" className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            03 · The Mark and the Palette
          </p>
          <h2 id="section-03-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
            Fine Line Drawing &amp; Sampled Colour Identity
          </h2>

          <div className="mt-4 max-w-3xl border-l-2 border-[#A3713E] pl-4 sm:pl-6 py-1">
            <p className="text-base sm:text-lg leading-relaxed text-[#422515]">
              “A fine brown line traces a hand holding a flower bud. The curve of the stem continues into an ornamental frame. Below it, wide spacing gives the white serif letters room to breathe.”
            </p>
          </div>

          <div className="mt-8 border-t border-[#A3713E]/30 pt-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              <Palette className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
              <span>Sampled Palette from Original Logo</span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PALETTE_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="group flex flex-col justify-between border border-[#A3713E]/35 bg-[#F7EFE2] p-4 text-left transition-all hover:border-[#3A1014] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A1014]"
                >
                  <div
                    className="h-16 w-full border shadow-sm transition-transform duration-200 group-hover:scale-[1.02]"
                    style={{ backgroundColor: swatch.hex, borderColor: swatch.border }}
                  />
                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="font-serif text-base font-semibold text-[#3A1014]">
                      {swatch.name}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#5C3924]">
                      {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C3924]">{swatch.usage}</p>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#5C3924]">
              Sampled directly from the PRANMAYA original identity artwork. Click any swatch to copy the hex code.
            </p>
          </div>
        </section>

        {/* 04 Turn the tag over — Interactive 3D Flip Hang Tag */}
        <section aria-labelledby="section-04-heading" className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                04 · Turn the Tag Over
              </p>
              <h2 id="section-04-heading" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                Two-Sided Garment Tag Interaction
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowBothSides((prev) => !prev)}
                className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <Columns className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showBothSides ? 'Interactive Flip' : 'View Both Sides'}</span>
              </button>
              {!showBothSides && (
                <button
                  type="button"
                  onClick={toggleFlip}
                  className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#3A1014] px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isFlipped ? 'Show front' : 'Show back'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Tag Stage Area */}
            <div className="lg:col-span-6 flex flex-col items-center">
              {showBothSides ? (
                /* Side-by-side comparison */
                <div className="flex w-full flex-col sm:flex-row items-center justify-center gap-6 rounded border border-[#A3713E]/30 bg-white p-6 shadow-sm">
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Front · Emblem &amp; Wordmark
                    </span>
                    <div className="w-[192px] h-[288px] flex items-center justify-center">
                      <img
                        src="/assets/pranmaya/pranmaya-tag-front.webp"
                        alt="PRANMAYA garment hang tag front showing hand emblem and wordmark"
                        className="w-[192px] h-[288px] object-contain drop-shadow-md select-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Reverse · Care Instructions
                    </span>
                    <div className="w-[192px] h-[288px] flex items-center justify-center">
                      <img
                        src="/assets/pranmaya/pranmaya-tag-back.webp"
                        alt="PRANMAYA garment hang tag reverse showing four care instructions and icons"
                        className="w-[192px] h-[288px] object-contain drop-shadow-md select-none"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Interactive Flip Card */
                <div className="flex w-full flex-col items-center justify-center rounded border border-[#A3713E]/30 bg-white p-8 sm:p-10 shadow-sm min-h-[380px]">
                  {/* Screen reader announcement */}
                  <div aria-live="polite" className="sr-only">
                    {isFlipped
                      ? 'Currently viewing reverse of garment tag with care instructions'
                      : 'Currently viewing front of garment tag with brand emblem'}
                  </div>

                  {/* 3D Perspective Flip Container */}
                  <div
                    tabIndex={0}
                    role="button"
                    aria-pressed={isFlipped}
                    aria-label={
                      isFlipped
                        ? 'Garment hang tag reverse showing care instructions. Click or press Enter to show front'
                        : 'Garment hang tag front showing brand emblem. Click or press Enter to show back'
                    }
                    onClick={toggleFlip}
                    onKeyDown={handleTagKeyDown}
                    style={{ perspective: '1000px' }}
                    className="relative cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3A1014] focus-visible:ring-offset-8"
                  >
                    <div
                      style={{
                        width: '192px',
                        height: '288px',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                        transformStyle: 'preserve-3d',
                        transition: prefersReducedMotion ? 'none' : 'transform 400ms ease-in-out',
                      }}
                      className="relative"
                    >
                      {/* Front face */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <img
                          src="/assets/pranmaya/pranmaya-tag-front.webp"
                          alt="PRANMAYA garment hang tag front"
                          className="w-[192px] h-[288px] object-contain drop-shadow-lg select-none"
                        />
                      </div>

                      {/* Back face (upright and readable) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <img
                          src="/assets/pranmaya/pranmaya-tag-back.webp"
                          alt="PRANMAYA garment hang tag reverse"
                          className="w-[192px] h-[288px] object-contain drop-shadow-lg select-none"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-center text-xs text-[#5C3924]">
                    Click or tap the tag, or use the button above to flip between front and back.
                  </p>
                </div>
              )}
            </div>

            {/* Dynamic Captions & Information */}
            <div className="lg:col-span-6 space-y-6">
              {!isFlipped || showBothSides ? (
                <div className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    <Layers className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                    <span>Front Artwork</span>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-[#3A1014] font-serif italic">
                    “The pointed tag echoes the upward shape of the flower bud. Open space around the mark keeps the front simple.”
                  </p>
                  <p className="mt-2 text-xs text-[#5C3924]">
                    The front focuses entirely on identity: the fine-line hand emblem holding a lotus bud, and the spaced PRANMAYA serif wordmark.
                  </p>
                </div>
              ) : null}

              {isFlipped || showBothSides ? (
                <div className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    <Layers className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                    <span>Reverse Artwork</span>
                  </div>
                  <p className="text-base leading-relaxed text-[#3A1014] font-serif italic">
                    “Four line icons guide the eye down the tag, each paired with a short care heading.”
                  </p>

                  <ul className="space-y-2 border-t border-[#A3713E]/25 pt-3 text-sm text-[#422515]">
                    {CARE_INSTRUCTIONS.map((item) => (
                      <li key={item.heading} className="flex items-start gap-2">
                        <span className="text-[#5C3105] font-bold mt-0.5">•</span>
                        <div>
                          <strong className="text-[#3A1014]">{item.heading}</strong>
                          <span className="text-xs text-[#5C3924] block">{item.note}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* 05 Final artwork */}
        <section aria-labelledby="section-05-heading" className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            05 · Final Artwork
          </p>
          <h2 id="section-05-heading" className="mt-1 font-serif text-2xl font-semibold text-[#3A1014]">
            Identity &amp; Print Completion
          </h2>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#422515]">
            “The finished set brings the PRANMAYA wordmark, illustrated emblem and two-sided garment tag together.”
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#A3713E]/30 pt-6">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#F7EFE2] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
            >
              <span>Let’s Work Together</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
