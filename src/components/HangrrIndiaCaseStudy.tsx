import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  X,
  FileText,
  LayoutGrid,
  Layers,
  Sparkles,
} from 'lucide-react';

export interface HangrrCreativePost {
  id: string;
  number: number;
  numberStr: string;
  title: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  shortCaption: string;
  copyText?: string;
  isWordmark?: boolean;
}

export const HANGRR_POSTS: HangrrCreativePost[] = [
  {
    id: 'hangrr-01',
    number: 1,
    numberStr: '01',
    title: 'Full-length Sage Suit',
    src: '/assets/hangrr-india/hangrr-01.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-01.png',
    alt: 'Full-length portrait of a model in a tailored sage green suit with headline about confidence and presence.',
    shortCaption: 'Full-length sage suit with confidence headline',
    copyText: "Confidence isn't just about what you wear, it's about how you carry it.",
  },
  {
    id: 'hangrr-02',
    number: 2,
    numberStr: '02',
    title: 'Brand Wordmark',
    src: '/assets/hangrr-india/hangrr-02.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-02.png',
    alt: 'HANGRR INDIA square brand wordmark centered on pale grey background.',
    shortCaption: 'Square brand wordmark on pale grey background',
    isWordmark: true,
  },
  {
    id: 'hangrr-03',
    number: 3,
    numberStr: '03',
    title: 'Warm Brown Suit Portrait',
    src: '/assets/hangrr-india/hangrr-03.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-03.png',
    alt: 'Full-length portrait in tailored brown three-piece suit with editorial typography on the right.',
    shortCaption: 'Full-length brown suit with editorial typography on the right',
  },
  {
    id: 'hangrr-04',
    number: 4,
    numberStr: '04',
    title: 'Black Tuxedo Jacket on Hanger',
    src: '/assets/hangrr-india/hangrr-04.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-04.png',
    alt: 'Black tuxedo jacket displayed on a wooden hanger showing satin lapel craftsmanship and garment label detail.',
    shortCaption: 'Black tuxedo jacket on hanger with lapel craftsmanship detail',
  },
  {
    id: 'hangrr-05',
    number: 5,
    numberStr: '05',
    title: 'Pale Grey Jacket Collar Detail',
    src: '/assets/hangrr-india/hangrr-05.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-05.png',
    alt: 'Close-up of a pale grey tailored jacket held at the collar showcasing structured shoulders and woven fabric texture.',
    shortCaption: 'Pale grey jacket held at collar showing texture and structure',
  },
  {
    id: 'hangrr-06',
    number: 6,
    numberStr: '06',
    title: 'Artisans & Sewing Craftsmanship',
    src: '/assets/hangrr-india/hangrr-06.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-06.png',
    alt: 'Sewing machine and tailoring workshop background behind a translucent panel with copy honoring artisan dedication.',
    shortCaption: 'Sewing machine behind message about artisans and tailored perfection',
    copyText:
      'Every stitch tells a story of passion and craftsmanship. From the careful selection of fabrics to the intricate details, our artisans pour their heart into every garment. Experience the art of tailored perfection.',
  },
  {
    id: 'hangrr-07',
    number: 7,
    numberStr: '07',
    title: 'Checked Suit & Orange Tie',
    src: '/assets/hangrr-india/hangrr-07.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-07.png',
    alt: 'Checked tailored suit fabric paired with a textured orange tie, showing pattern coordination and lapel roll.',
    shortCaption: 'Checked suit fabric with warm orange tie styling',
  },
  {
    id: 'hangrr-08',
    number: 8,
    numberStr: '08',
    title: 'Pinstripe Fitting (Centred Panel)',
    src: '/assets/hangrr-india/hangrr-08.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-08.png',
    alt: 'Tailor fitting a navy pinstripe jacket with hands adjusting lapels, framed beneath a centred translucent text panel.',
    shortCaption: 'Hands fitting navy pinstripe jacket with centred translucent panel',
    copyText: 'Tailored to fit your body, crafted to match your ambitions.',
  },
  {
    id: 'hangrr-09',
    number: 9,
    numberStr: '09',
    title: 'Watch & Cuff Detail',
    src: '/assets/hangrr-india/hangrr-09.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-09.png',
    alt: 'Close-up detail of a classic timepiece and crisp French cuff framed by a structured suit sleeve.',
    shortCaption: 'Watch and cuff detail with structured suiting sleeve',
  },
  {
    id: 'hangrr-10',
    number: 10,
    numberStr: '10',
    title: 'Suits on Display Mannequins',
    src: '/assets/hangrr-india/hangrr-10.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-10.png',
    alt: 'Navy and charcoal tailored suits styled on atelier mannequins showcasing complementary silhouettes.',
    shortCaption: 'Navy and grey tailored suits presented on two atelier mannequins',
  },
  {
    id: 'hangrr-11',
    number: 11,
    numberStr: '11',
    title: 'Textured Blue Sleeve & Buttons',
    src: '/assets/hangrr-india/hangrr-11.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-11.png',
    alt: 'Textured woven blue fabric sleeve highlighting four light horn buttons and precision sleeve-cuff stitching.',
    shortCaption: 'Textured blue sleeve with four light horn buttons',
  },
  {
    id: 'hangrr-12',
    number: 12,
    numberStr: '12',
    title: 'Needle, Thread & Branded Button',
    src: '/assets/hangrr-india/hangrr-12.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-12.png',
    alt: 'Monochrome close-up of a tailor needle and thread stitching a branded button, with headline "Buttons that define Refined Elegance".',
    shortCaption: 'Monochrome needle, thread and branded button craftsmanship',
    copyText: 'Buttons that define Refined Elegance.',
  },
  {
    id: 'hangrr-13',
    number: 13,
    numberStr: '13',
    title: 'Typeset Brand Statement',
    src: '/assets/hangrr-india/hangrr-13.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-13.png',
    alt: 'Typeset editorial brand statement on warm grey ground outlining HANGRR INDIA tailoring philosophy.',
    shortCaption: 'Typeset brand statement on warm grey ground',
    copyText:
      'At HANGRR INDIA, we believe that true elegance lies in the details. Every cut, every stitch, and every fabric is thoughtfully chosen to reflect your individuality. Step into a world where modern tailoring meets timeless craftsmanship.',
  },
  {
    id: 'hangrr-14',
    number: 14,
    numberStr: '14',
    title: 'Suit Jackets on Wooden Hangers',
    src: '/assets/hangrr-india/hangrr-14.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-14.png',
    alt: 'Curated row of tailored suit jackets in tonal blues and greys resting on wooden hangers.',
    shortCaption: 'Row of tailored suit jackets on wooden hangers',
  },
  {
    id: 'hangrr-15',
    number: 15,
    numberStr: '15',
    title: 'Burgundy Suit by Window',
    src: '/assets/hangrr-india/hangrr-15.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-15.png',
    alt: 'Window-lit portrait of a gentleman in a bespoke burgundy suit seated with an espresso cup and gold wristwatch.',
    shortCaption: 'Burgundy suit portrait by window with espresso cup',
    copyText: 'Elegance is an attitude.',
  },
  {
    id: 'hangrr-16',
    number: 16,
    numberStr: '16',
    title: 'Striped Tie & Herringbone (Right-Aligned)',
    src: '/assets/hangrr-india/hangrr-16.webp',
    fallbackSrc: '/assets/hangrr-india/hangrr-16.png',
    alt: 'Herringbone jacket and diagonal striped tie with right-aligned editorial typography over a quiet background.',
    shortCaption: 'Striped tie and herringbone jacket with right-aligned typography',
    copyText: 'Tailored to fit your body, crafted to match your ambitions.',
  },
];

interface HangrrIndiaCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

export function HangrrIndiaCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: HangrrIndiaCaseStudyProps) {
  const [galleryView, setGalleryView] = useState<'feed' | 'story'>('feed');
  const [abToggle, setAbToggle] = useState<'centred' | 'right'>('centred');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showReadableText, setShowReadableText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Focus restoration ref
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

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

  const openLightbox = (index: number, event?: React.MouseEvent) => {
    if (event?.currentTarget) {
      triggerRef.current = event.currentTarget as HTMLElement;
    }
    setLightboxIndex(index);
    setIsZoomed(false);
    setShowReadableText(false);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setIsZoomed(false);
    setShowReadableText(false);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  }, []);

  const showPrevCreative = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return (prev - 1 + HANGRR_POSTS.length) % HANGRR_POSTS.length;
    });
    setIsZoomed(false);
  }, []);

  const showNextCreative = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % HANGRR_POSTS.length;
    });
    setIsZoomed(false);
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrevCreative();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNextCreative();
      } else if (e.key === '+' || e.key === '=' || e.key.toLowerCase() === 'z') {
        e.preventDefault();
        setIsZoomed((z) => !z);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevCreative, showNextCreative]);

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    if (deltaX > 45) {
      showPrevCreative();
    } else if (deltaX < -45) {
      showNextCreative();
    }
    touchStartXRef.current = null;
  };

  const activePost = lightboxIndex !== null ? HANGRR_POSTS[lightboxIndex] : null;

  // Story view subsets mapped by index (0-based)
  // Set 1: 15, 01, 03, 10
  const set1Posts = [14, 0, 2, 9].map((i) => ({ post: HANGRR_POSTS[i], index: i }));
  // Set 2: 14, 05, 04, 07
  const set2Posts = [13, 4, 3, 6].map((i) => ({ post: HANGRR_POSTS[i], index: i }));
  // Set 3: 08, 16, 09, 11
  const post08 = { post: HANGRR_POSTS[7], index: 7 };
  const post16 = { post: HANGRR_POSTS[15], index: 15 };
  const post09 = { post: HANGRR_POSTS[8], index: 8 };
  const post11 = { post: HANGRR_POSTS[10], index: 10 };
  // Set 4: 06, 12, 13, 02
  const set4Posts = [5, 11, 12, 1].map((i) => ({ post: HANGRR_POSTS[i], index: i }));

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
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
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
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#3A1014] px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
            >
              <span>Let's Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        {/* Project Header */}
        <header className="border-b border-[#A3713E]/30 pb-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
                Social Media Campaign · Instagram Post Designs
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#3A1014]">
                HANGRR INDIA
              </h1>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#5C3924]">
                Menswear Social Media Design
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-[#422515]">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-[#3A1014]">Role:</span>
                  <span>Social media design by Shagun Singhal</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-[#3A1014]">Format:</span>
                  <span className="tabular-nums">16 square creatives · 1080 × 1080 px</span>
                </div>
              </div>

              <p className="mt-6 font-serif text-base sm:text-lg leading-relaxed text-[#422515]">
                “From a full-length suit to a single stitched button, this series explores how
                tailoring looks at different distances. I paired portraits with close-ups of lapels,
                cuffs and fabric, giving each post a different reason to pause.”
              </p>
            </div>

            {/* Standalone Brand Logo (2:1 natural ratio on light background, separate from gallery) */}
            <div className="shrink-0">
              <div className="flex flex-col items-center">
                <div className="flex h-24 w-48 sm:h-28 sm:w-56 items-center justify-center rounded-sm border border-[#A3713E]/35 bg-[#FBF6EE] p-4 shadow-xs">
                  <img
                    src="/assets/hangrr-india/hangrr-logo.png"
                    alt="HANGRR INDIA brand wordmark"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="mt-2 text-[11px] font-medium tracking-wider uppercase text-[#5C3924]">
                  Brand Identity · 2:1 Natural Ratio
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Design Brief Section */}
        <section
          aria-labelledby="design-brief-heading"
          className="my-10 border border-[#A3713E]/35 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
            <Sparkles className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
            <h2 id="design-brief-heading">Design Brief &amp; Visual Strategy</h2>
          </div>

          <blockquote className="mt-4 border-l-2 border-[#3A1014] pl-4 font-serif text-lg sm:text-xl italic leading-snug text-[#3A1014]">
            “How can the same collection speak to someone choosing a suit and someone looking closely
            at how it’s made?”
          </blockquote>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#422515]">
            Full-length portraits show the silhouette. Tighter crops draw attention to texture and
            fit. I used serif headlines for the main message and handwritten accents for shorter
            phrases. On busier photographs, translucent panels give the copy a quieter background.
          </p>
        </section>

        {/* Campaign Gallery Section */}
        <section aria-labelledby="campaign-gallery-heading" className="mt-12">
          {/* Header & View Switcher */}
          <div className="flex flex-col gap-4 border-b border-[#A3713E]/30 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="campaign-gallery-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#3A1014]"
              >
                Campaign Gallery
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#5C3924]">
                Explore sixteen square creatives designed for Instagram feed cadence and editorial
                pacing.
              </p>
            </div>

            {/* View Switcher Controls */}
            <div
              role="tablist"
              aria-label="Gallery view mode"
              className="inline-flex rounded-sm border border-[#A3713E]/45 bg-[#FBF6EE] p-1"
            >
              <button
                type="button"
                role="tab"
                id="tab-feed-view"
                aria-selected={galleryView === 'feed'}
                aria-controls="panel-feed-view"
                onClick={() => setGalleryView('feed')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors ${
                  galleryView === 'feed'
                    ? 'bg-[#3A1014] text-[#E7CBA4] shadow-xs'
                    : 'text-[#422515] hover:text-[#3A1014]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Feed view (default)</span>
              </button>
              <button
                type="button"
                role="tab"
                id="tab-story-view"
                aria-selected={galleryView === 'story'}
                aria-controls="panel-story-view"
                onClick={() => setGalleryView('story')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors ${
                  galleryView === 'story'
                    ? 'bg-[#3A1014] text-[#E7CBA4] shadow-xs'
                    : 'text-[#422515] hover:text-[#3A1014]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Story view</span>
              </button>
            </div>
          </div>

          {/* VIEW 1: FEED VIEW (DEFAULT) */}
          {galleryView === 'feed' && (
            <div
              id="panel-feed-view"
              role="tabpanel"
              aria-labelledby="tab-feed-view"
              className="mt-8"
            >
              <p className="mb-4 text-xs font-medium text-[#5C3924]">
                Showing posts 01 to 16 in original numerical sequence (4 columns on desktop, 2 on
                mobile). Click any creative for fullscreen inspection.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-6">
                {HANGRR_POSTS.map((creative, idx) => (
                  <button
                    key={creative.id}
                    type="button"
                    onClick={(e) => openLightbox(idx, e)}
                    aria-label={`Open creative ${creative.numberStr} of 16: ${creative.title}`}
                    className="group relative aspect-square overflow-hidden border border-[#A3713E]/35 bg-[#FBF6EE] text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                  >
                    <img
                      src={creative.src}
                      alt={creative.alt}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      onError={(e) => {
                        // Fallback to png if webp fails
                        const target = e.currentTarget;
                        if (target.src !== creative.fallbackSrc) {
                          target.src = creative.fallbackSrc;
                        }
                      }}
                    />

                    {/* Subtle position number badge in corner */}
                    <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#E7CBA4] backdrop-blur-xs">
                      {creative.numberStr}
                    </span>

                    {/* Copy text indicator for post 06 and 13 */}
                    {creative.copyText && (
                      <span className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-xs bg-[#3A1014]/75 px-1.5 py-0.5 text-[10px] text-[#E7CBA4]">
                        <FileText className="h-3 w-3" />
                        <span>Copy</span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 2: STORY VIEW (FOUR EDITORIAL SETS) */}
          {galleryView === 'story' && (
            <div
              id="panel-story-view"
              role="tabpanel"
              aria-labelledby="tab-story-view"
              className="mt-8 space-y-12"
            >
              {/* Set 1: The full look */}
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-8">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3713E]">
                    Set 01
                  </span>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#3A1014]">
                    The full look
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                    “A window-lit portrait opens the series. Sage, brown and grey suits bring the
                    focus back to silhouette and colour.”
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
                  {set1Posts.map(({ post, index }) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={(e) => openLightbox(index, e)}
                      aria-label={`Open creative ${post.numberStr}: ${post.title}`}
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/30 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post.src}
                        alt={post.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        {post.numberStr}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Set 2: From rail to lapel */}
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-8">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3713E]">
                    Set 02
                  </span>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#3A1014]">
                    From rail to lapel
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                    “The view moves from a row of jackets to a single lapel, then to the way a
                    checked suit works with a patterned tie.”
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
                  {set2Posts.map(({ post, index }) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={(e) => openLightbox(index, e)}
                      aria-label={`Open creative ${post.numberStr}: ${post.title}`}
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/30 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post.src}
                        alt={post.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        {post.numberStr}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Set 3: One line, two layouts */}
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-8">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3713E]">
                    Set 03
                  </span>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#3A1014]">
                    One line, two layouts
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                    “The same message about confidence sits over a fitting in one post and beside a
                    striped tie in the other. The image determines where the words can go.”
                  </p>
                </div>

                {/* Mobile A/B Toggle (rendered only on small screens) */}
                <div className="mt-5 block md:hidden">
                  <p className="text-xs font-semibold text-[#5C3924]">Compare layout variation:</p>
                  <div
                    role="group"
                    aria-label="Layout variation toggle"
                    className="mt-2 inline-flex rounded-sm border border-[#A3713E]/45 bg-[#F7EFE2] p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={abToggle === 'centred'}
                      onClick={() => setAbToggle('centred')}
                      className={`px-3 py-1 text-xs font-semibold transition-colors ${
                        abToggle === 'centred'
                          ? 'bg-[#3A1014] text-[#E7CBA4]'
                          : 'text-[#422515] hover:text-[#3A1014]'
                      }`}
                    >
                      Centred panel (08)
                    </button>
                    <button
                      type="button"
                      aria-pressed={abToggle === 'right'}
                      onClick={() => setAbToggle('right')}
                      className={`px-3 py-1 text-xs font-semibold transition-colors ${
                        abToggle === 'right'
                          ? 'bg-[#3A1014] text-[#E7CBA4]'
                          : 'text-[#422515] hover:text-[#3A1014]'
                      }`}
                    >
                      Right-aligned type (16)
                    </button>
                  </div>

                  <div className="mt-4">
                    {abToggle === 'centred' ? (
                      <button
                        type="button"
                        onClick={(e) => openLightbox(post08.index, e)}
                        aria-label={`Open creative 08: ${post08.post.title}`}
                        className="group relative aspect-square w-full max-w-[340px] overflow-hidden border border-[#A3713E]/35 bg-white/60 text-left focus:outline-2 focus:outline-[#3A1014]"
                      >
                        <img
                          src={post08.post.src}
                          alt={post08.post.alt}
                          className="h-full w-full object-cover"
                        />
                        <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                          08 · Centred panel
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => openLightbox(post16.index, e)}
                        aria-label={`Open creative 16: ${post16.post.title}`}
                        className="group relative aspect-square w-full max-w-[340px] overflow-hidden border border-[#A3713E]/35 bg-white/60 text-left focus:outline-2 focus:outline-[#3A1014]"
                      >
                        <img
                          src={post16.post.src}
                          alt={post16.post.alt}
                          className="h-full w-full object-cover"
                        />
                        <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                          16 · Right-aligned type
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Desktop Side-by-Side (08 & 16 at equal size) */}
                <div className="mt-6 hidden md:grid md:grid-cols-2 md:gap-6">
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={(e) => openLightbox(post08.index, e)}
                      aria-label="Open creative 08: Centred panel layout"
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/35 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post08.post.src}
                        alt={post08.post.alt}
                        className="h-full w-full object-cover"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        08
                      </span>
                    </button>
                    <p className="mt-2 text-xs font-semibold text-[#5C3924]">
                      Centred panel · Fitting composition
                    </p>
                  </div>

                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={(e) => openLightbox(post16.index, e)}
                      aria-label="Open creative 16: Right-aligned type layout"
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/35 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post16.post.src}
                        alt={post16.post.alt}
                        className="h-full w-full object-cover"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        16
                      </span>
                    </button>
                    <p className="mt-2 text-xs font-semibold text-[#5C3924]">
                      Right-aligned type · Herringbone tie framing
                    </p>
                  </div>
                </div>

                {/* Below 08 and 16: Place 09 and 11 */}
                <div className="mt-6 border-t border-[#A3713E]/25 pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    Supporting Sartorial Details (09 &amp; 11)
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2">
                    <button
                      type="button"
                      onClick={(e) => openLightbox(post09.index, e)}
                      aria-label={`Open creative 09: ${post09.post.title}`}
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/30 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post09.post.src}
                        alt={post09.post.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        09
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => openLightbox(post11.index, e)}
                      aria-label={`Open creative 11: ${post11.post.title}`}
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/30 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post11.post.src}
                        alt={post11.post.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        11
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Set 4: The people and the details */}
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-8">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3713E]">
                    Set 04
                  </span>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#3A1014]">
                    The people and the details
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                    “A sewing machine and a close-up of a button lead into the brand statement. The
                    wordmark closes the sequence.”
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
                  {set4Posts.map(({ post, index }) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={(e) => openLightbox(index, e)}
                      aria-label={`Open creative ${post.numberStr}: ${post.title}`}
                      className="group relative aspect-square overflow-hidden border border-[#A3713E]/30 bg-white/60 text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-2 focus:outline-[#3A1014]"
                    >
                      <img
                        src={post.src}
                        alt={post.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 rounded-xs bg-[#3A1014]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E7CBA4]">
                        {post.numberStr}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Bottom CTA & Return Navigation */}
        <section className="mt-16 border-t border-[#A3713E]/35 pt-10 text-center">
          <h2 className="font-serif text-2xl font-bold text-[#3A1014]">
            Interested in social media creative direction?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#422515]">
            From structured brand grids to detail-focused campaign storytelling, let's craft an
            editorial presence tailored for your audience.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBackToProjects}
              className="btn-press inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#F7EFE2] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
            >
              <span>Let's Work Together</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      {/* ACCESSIBLE FULLSCREEN LIGHTBOX VIEWER */}
      {lightboxIndex !== null && activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Campaign Creative Viewer · ${activePost.numberStr} of 16`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-6 backdrop-blur-sm"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="relative flex max-h-[96vh] w-full max-w-4xl flex-col rounded-sm border border-[#A3713E]/50 bg-[#FBF6EE] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Control Bar */}
            <div className="flex items-center justify-between border-b border-[#A3713E]/30 bg-[#F7EFE2] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#3A1014]">
                  {activePost.numberStr} of 16
                </span>
                <span className="text-[#A3713E]">·</span>
                <span className="truncate text-xs sm:text-sm font-semibold text-[#422515]">
                  {activePost.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Zoom toggle button */}
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? 'Reset zoom' : 'Zoom in on details'}
                  className="inline-flex min-h-[36px] items-center gap-1 border border-[#3A1014]/30 bg-[#FBF6EE] px-2.5 py-1 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                >
                  {isZoomed ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">1x</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Zoom</span>
                    </>
                  )}
                </button>

                {/* Readable text alternative toggle (highlighted for 06 & 13) */}
                {activePost.copyText && (
                  <button
                    type="button"
                    onClick={() => setShowReadableText((v) => !v)}
                    aria-label="Toggle readable text alternative"
                    className={`inline-flex min-h-[36px] items-center gap-1 border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      showReadableText
                        ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                        : 'border-[#3A1014]/30 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#E7CBA4]'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Readable Text</span>
                  </button>
                )}

                {/* Close modal */}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close viewer"
                  className="rounded-xs p-1.5 text-[#422515] hover:bg-[#3A1014] hover:text-[#E7CBA4] transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Stage with Previous/Next controls */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#1E1612] p-2 sm:p-4 min-h-[340px] max-h-[70vh]">
              {/* Prev Button */}
              <button
                type="button"
                onClick={showPrevCreative}
                aria-label="Previous creative (Arrow Left)"
                className="absolute left-3 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:bg-[#3A1014] focus:outline-2 focus:outline-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Main Image */}
              <div
                className={`relative flex items-center justify-center overflow-hidden transition-transform duration-300 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed((z) => !z)}
              >
                <img
                  src={activePost.src}
                  alt={activePost.alt}
                  className="max-h-[64vh] max-w-full aspect-square object-contain shadow-lg"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== activePost.fallbackSrc) {
                      target.src = activePost.fallbackSrc;
                    }
                  }}
                />
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={showNextCreative}
                aria-label="Next creative (Arrow Right)"
                className="absolute right-3 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:bg-[#3A1014] focus:outline-2 focus:outline-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Footer & Readable Text Panel */}
            <div className="border-t border-[#A3713E]/30 bg-[#FBF6EE] p-4 text-xs sm:text-sm text-[#422515]">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-[#3A1014]">{activePost.shortCaption}</p>
                  <p className="text-[11px] text-[#5C3924]">{activePost.alt}</p>
                </div>
                <div className="text-[11px] font-medium text-[#5C3924] tabular-nums shrink-0">
                  Keyboard: ← / → navigate · Esc close
                </div>
              </div>

              {/* Readable Text Alternative Panel for copy-heavy posts */}
              {(showReadableText || activePost.copyText) && (
                <div className="mt-3 border-t border-[#A3713E]/25 pt-3">
                  <div className="rounded-xs border border-[#A3713E]/35 bg-[#F7EFE2] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924]">
                      Readable Text Alternative
                    </p>
                    <p className="mt-1 font-serif text-sm leading-relaxed text-[#3A1014]">
                      {activePost.copyText}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
