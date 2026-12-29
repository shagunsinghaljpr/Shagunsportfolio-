import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Film,
  Maximize2,
  Palette,
  Play,
  RotateCcw,
  Volume2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface MeeoowClubCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mockup-1',
    title: 'Opening Showcase · Pedestal & Setting',
    category: '01 Opening',
    src: '/assets/aistudio/MOCKUP_1_15dfb08e.jpg',
    alt: 'Meeoow Club skincare display on a stone pedestal with both pouches and leafy setting',
    caption: '“I designed a green-and-white facial mask pouch around the shape and colour of sliced aloe. Nine mockups show how the design looks in the studio and by the sea. A separate motion ad introduces the brand’s wax range.”',
  },
  {
    id: 'package',
    title: 'Front Artwork · Aloe Vera & Salicylic Acid',
    category: '02 From artwork to pouch',
    src: '/assets/aistudio/PACKAGE_d4094396.jpg',
    alt: 'Flat pouch front artwork detailing Aloe Vera and Salicylic Acid Essence Facial Mask 25ml',
    caption: '“Make the ingredients and product type easy to spot, even when the pouch appears in a group.” — Set in large serif type beside aloe slices with a circular seal.',
  },
  {
    id: 'mockup-5',
    title: 'Studio Mockup · Two Pouches on Stone',
    category: '02 From artwork to pouch',
    src: '/assets/aistudio/MOCKUP_5_365a04ed.jpg',
    alt: 'Two standing pouches on a natural stone pedestal framed by soft foliage',
    caption: 'Studio presentation showing the facial mask pouch alongside companion packaging in natural lighting.',
  },
  {
    id: 'mockup-6',
    title: 'Diagonal Pouch · Shadow on Green',
    category: '03 In the studio',
    src: '/assets/aistudio/MOCKUP_6_f7475114.jpg',
    alt: 'Single angled facial mask pouch casting a crisp shadow on a deep green studio surface',
    caption: '“The shadows make the sealed edges and folds visible. Repeating the pouch turns the green band into a pattern.”',
  },
  {
    id: 'mockup-8',
    title: 'Floating Pouch · Deep Green Backdrop',
    category: '03 In the studio',
    src: '/assets/aistudio/MOCKUP_8_43b67823.jpg',
    alt: 'Single floating pouch against deep green background highlighting typography and seal',
    caption: 'Floating perspective emphasizing the contrast between white typography, green band, and botanical illustration.',
  },
  {
    id: 'mockup-7',
    title: 'Repeating Pattern · Sage Backdrop',
    category: '03 In the studio',
    src: '/assets/aistudio/MOCKUP_7_b1c5e8fe.jpg',
    alt: 'Repeating diagonal arrangement of sachets across a sage green surface',
    caption: 'Repeating the pouch turns the green brand band into a cohesive geometric pattern across the layout.',
  },
  {
    id: 'mockup-9',
    title: 'Close-Up · Beach Deck Sachet',
    category: '04 By the sea',
    src: '/assets/aistudio/MOCKUP_9_f09adab4.jpg',
    alt: 'Close-up of one angled sachet resting over a tropical beach deck',
    caption: 'Moving from studio lighting to natural tropical sunlight to test outdoor legibility.',
  },
  {
    id: 'mockup-3',
    title: 'Three Sachets in Sand · Coastal Water',
    category: '04 By the sea',
    src: '/assets/aistudio/MOCKUP_3_0721800a.jpg',
    alt: 'Three sachets standing in sand beside turquoise tropical water',
    caption: 'Three sachets in natural sand establishing a lifestyle beach aesthetic.',
  },
  {
    id: 'mockup-4',
    title: 'Three Packs · Sunlit Wood & Palms',
    category: '04 By the sea',
    src: '/assets/aistudio/MOCKUP_4_60446b46.jpg',
    alt: 'Three packs on a sunlit wooden surface framed by palm fronds',
    caption: 'Framed by palm fronds on weathered timber, showcasing tactile realism.',
  },
  {
    id: 'mockup-2',
    title: 'Six Packs · Tropical Backdrop',
    category: '04 By the sea',
    src: '/assets/aistudio/MOCKUP_2_3211dcd5.jpg',
    alt: 'Six packs arranged in two rows against a blurred tropical beach and umbrella',
    caption: '“Moving from a single close-up to six packs shows how the label reads at different sizes.”',
  },
];

const PALETTE_SWATCHES = [
  { name: 'Leaf Green', hex: '#4B982A', usage: 'Primary brand band & aloe illustration' },
  { name: 'Sage Green', hex: '#ACC29D', usage: 'Secondary background & pattern harmony' },
  { name: 'Pale Cream', hex: '#FFFFDD', usage: 'Warm paper stock background tone' },
  { name: 'Pure White', hex: '#FFFFFF', usage: 'Wordmark typography & seal highlights' },
];

export function MeeoowClubCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: MeeoowClubCaseStudyProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const openLightbox = (index: number) => {
    setLightboxZoom(1);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxZoom(1);
    setLightboxIndex(null);
  }, []);

  const nextLightbox = useCallback(() => {
    setLightboxZoom(1);
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % GALLERY_ITEMS.length : 0));
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxZoom(1);
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : GALLERY_ITEMS.length - 1,
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, nextLightbox, prevLightbox]);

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
      // Ignore sandbox
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const activeLightboxItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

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
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4B982A]" aria-hidden="true" />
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

      {/* Hero Header */}
      <header className="border-b border-[#A3713E]/35 bg-[#FBF6EE] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            Self-Initiated Concept Project · Graphic Design &amp; Packaging
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-semibold text-[#3A1014]">
            Meeoow Club
          </h1>
          <p className="mt-1.5 font-serif italic text-xl sm:text-2xl text-[#5C3924]">
            Packaging &amp; Motion Design
          </p>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#422515]">
            “I designed a green-and-white facial mask pouch around the shape and colour of sliced aloe. Nine mockups show how the design looks in the studio and by the sea. A separate motion ad introduces the brand’s wax range.”
          </p>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#A3713E]/30 pt-5 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Credit</dt>
              <dd className="mt-1 font-medium text-[#3A1014]">Shagun Singhal</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Industry</dt>
              <dd className="mt-1 font-medium text-[#3A1014]">Skincare &amp; Beauty Branding</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Deliverables</dt>
              <dd className="mt-1 font-medium text-[#3A1014]">10 Mockups &amp; 20s Motion Ad</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Year</dt>
              <dd className="mt-1 font-medium text-[#3A1014]">2025–2026 Portfolio Work</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="mx-auto max-w-6xl space-y-16 px-5 sm:px-8 py-12 lg:py-16">

        {/* 01 Opening */}
        <section aria-labelledby="section-01-heading" className="space-y-6">
          <div className="border-b border-[#A3713E]/30 pb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">01 · Opening Showcase</p>
            <h2 id="section-01-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              Setting the Scene
            </h2>
          </div>

          <figure className="group relative overflow-hidden border border-[#A3713E]/40 bg-[#EFE0C9] shadow-md">
            <div
              className="aspect-[16/10] w-full cursor-zoom-in overflow-hidden"
              onClick={() => openLightbox(0)}
            >
              <img
                src={GALLERY_ITEMS[0].src}
                alt={GALLERY_ITEMS[0].alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/30 bg-[#FBF6EE] p-4 text-xs sm:text-sm text-[#422515]">
              <span>{GALLERY_ITEMS[0].caption}</span>
              <button
                type="button"
                onClick={() => openLightbox(0)}
                className="inline-flex items-center gap-1 font-semibold text-[#3A1014] hover:underline"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom Image</span>
              </button>
            </figcaption>
          </figure>
        </section>

        {/* 02 From artwork to pouch */}
        <section aria-labelledby="section-02-heading" className="space-y-6">
          <div className="border-b border-[#A3713E]/30 pb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">02 · From Artwork to Pouch</p>
            <h2 id="section-02-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              Aloe Vera &amp; Salicylic Acid Essence Facial Mask · 25 ml
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Front Artwork */}
            <figure className="border border-[#A3713E]/35 bg-[#FBF6EE] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924] mb-2">Front Artwork</p>
              <div
                className="aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9]"
                onClick={() => openLightbox(1)}
              >
                <img
                  src={GALLERY_ITEMS[1].src}
                  alt={GALLERY_ITEMS[1].alt}
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-3 text-xs sm:text-sm leading-relaxed text-[#422515]">
                {GALLERY_ITEMS[1].caption}
              </figcaption>
              <button
                type="button"
                onClick={() => openLightbox(1)}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#3A1014] hover:underline"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom Front Artwork</span>
              </button>
            </figure>

            {/* Studio Mockup */}
            <figure className="border border-[#A3713E]/35 bg-[#FBF6EE] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924] mb-2">Studio Mockup</p>
              <div
                className="aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9]"
                onClick={() => openLightbox(2)}
              >
                <img
                  src={GALLERY_ITEMS[2].src}
                  alt={GALLERY_ITEMS[2].alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs sm:text-sm leading-relaxed text-[#422515]">
                {GALLERY_ITEMS[2].caption}
              </figcaption>
              <button
                type="button"
                onClick={() => openLightbox(2)}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#3A1014] hover:underline"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom Studio Mockup</span>
              </button>
            </figure>
          </div>

          {/* Design Brief Notes */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border border-[#A3713E]/30 bg-[#FBF6EE] p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Design Brief</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#3A1014] font-serif italic">
                “Make the ingredients and product type easy to spot, even when the pouch appears in a group.”
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">Design Rationale</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                “I set the ingredient names in large serif type beside a stack of aloe slices. The white wordmark sits on a green band, and a circular seal links the two halves of the pack. Bold sans-serif lettering identifies the facial mask, with smaller details below.”
              </p>
            </div>
          </div>

          {/* Sampled Color Palette */}
          <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              <Palette className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
              <span>Sampled Color Palette</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PALETTE_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="border border-[#A3713E]/30 bg-[#F7EFE2] p-3 text-left hover:border-[#3A1014] transition-colors"
                >
                  <div
                    className="h-14 w-full border border-[#3A1014]/20 shadow-inner"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#3A1014]">{swatch.name}</span>
                    <span className="font-mono text-[11px] font-semibold text-[#5C3924]">
                      {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#422515]">{swatch.usage}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 03 In the studio */}
        <section aria-labelledby="section-03-heading" className="space-y-6">
          <div className="border-b border-[#A3713E]/30 pb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">03 · In the Studio</p>
            <h2 id="section-03-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              Studio Lighting &amp; Pattern Studies
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#422515]">
            “The shadows make the sealed edges and folds visible. Repeating the pouch turns the green band into a pattern.”
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[3, 4, 5].map((itemIdx) => {
              const item = GALLERY_ITEMS[itemIdx];
              return (
                <figure
                  key={item.id}
                  onClick={() => openLightbox(itemIdx)}
                  className="group cursor-pointer border border-[#A3713E]/35 bg-[#FBF6EE] p-3 transition-transform hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-serif text-base font-semibold text-[#3A1014]">{item.title}</p>
                    <p className="mt-1 text-xs text-[#5C3924]">{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* 04 By the sea */}
        <section aria-labelledby="section-04-heading" className="space-y-6">
          <div className="border-b border-[#A3713E]/30 pb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">04 · By the Sea</p>
            <h2 id="section-04-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              Coastal &amp; Outdoor Context Mockups
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#422515]">
            “Moving from a single close-up to six packs shows how the label reads at different sizes.”
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[6, 7, 8, 9].map((itemIdx) => {
              const item = GALLERY_ITEMS[itemIdx];
              return (
                <figure
                  key={item.id}
                  onClick={() => openLightbox(itemIdx)}
                  className="group cursor-pointer border border-[#A3713E]/35 bg-[#FBF6EE] p-3 transition-transform hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden border border-[#A3713E]/30 bg-[#EFE0C9]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-serif text-sm font-semibold text-[#3A1014]">{item.title}</p>
                    <p className="mt-1 text-xs text-[#5C3924]">{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* 05 Related motion work — Wax Range Launch */}
        <section aria-labelledby="section-05-heading" className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8">
          <div className="border-b border-[#A3713E]/30 pb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">05 · Related Motion Work</p>
            <h2 id="section-05-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              Meeoow Club · Wax Range Launch · 20 seconds
            </h2>
          </div>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#422515]">
            “Each pouch appears on its own before the four colours come together for the ‘New Arrivals’ reveal. The video closes with a ‘Coming Soon’ message.”
          </p>

          <div className="mt-6 flex justify-center bg-[#1B0E0A] p-4 sm:p-6 border border-[#A3713E]/40">
            <div className="w-full max-w-xs overflow-hidden rounded shadow-lg bg-black">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full h-auto object-contain bg-black"
                src="/assets/aistudio/shagun_singhal_task_meow_motiooon__f28d763c.mp4"
                poster="/assets/aistudio/MOCKUP_1_15dfb08e.jpg"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[#5C3924]">
            Interactive 20-second vertical creative. Click play to start playback with sound controls, seek, and fullscreen available.
          </p>
        </section>

        {/* 06 Close */}
        <section aria-labelledby="section-06-heading" className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">06 · Summary &amp; Navigation</p>
          <h2 id="section-06-heading" className="mt-1 font-serif text-2xl font-semibold text-[#3A1014]">
            Self-Initiated Concept Project
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#422515]">
            This case study presents the complete visual packaging system for Meeoow Club, spanning 10 detailed mockups of the aloe vera and salicylic acid facial mask across studio and coastal settings, alongside the 20-second wax range launch motion ad.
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

      {/* Lightbox Modal Portal */}
      {lightboxIndex !== null && activeLightboxItem && typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen zoom viewer: ${activeLightboxItem.title}`}
            className="fixed inset-0 z-50 flex flex-col bg-[#1B0E0A]/95 p-4 sm:p-8 text-[#F7EFE2]"
            onClick={closeLightbox}
          >
            <div
              className="relative flex flex-1 flex-col items-center justify-center max-w-5xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex w-full items-center justify-between border-b border-[#E7CBA4]/25 pb-3 mb-4">
                <div>
                  <p className="font-mono text-xs text-[#E7CBA4] tabular-nums">
                    Image {lightboxIndex + 1} / {GALLERY_ITEMS.length} · {activeLightboxItem.category}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#F7EFE2]">
                    {activeLightboxItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxZoom((prev) => (prev > 1 ? 1 : 1.75))}
                    className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/35 bg-[#2A1711] px-3 py-1.5 text-xs font-semibold text-[#F7EFE2] hover:bg-[#3A2118]"
                  >
                    {lightboxZoom > 1 ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                    <span>{lightboxZoom > 1 ? 'Reset' : 'Zoom'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/50 bg-[#E7CBA4] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#F7EFE2]"
                  >
                    <X className="h-4 w-4" />
                    <span>Close (Esc)</span>
                  </button>
                </div>
              </div>

              <div
                className="relative flex flex-1 w-full items-center justify-center overflow-auto bg-black/40 p-2"
                onClick={() => setLightboxZoom((prev) => (prev > 1 ? 1 : 1.75))}
              >
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  style={
                    lightboxZoom > 1
                      ? {
                          transform: `scale(${lightboxZoom})`,
                          transformOrigin: 'center center',
                        }
                      : undefined
                  }
                  className={`max-h-[70vh] w-auto max-w-full object-contain transition-transform duration-300 ${
                    lightboxZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                />
              </div>

              <div className="mt-4 flex w-full flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E7CBA4]/25 pt-4">
                <p className="text-xs sm:text-sm text-[#E7CBA4]/90 max-w-2xl leading-relaxed">
                  {activeLightboxItem.caption}
                </p>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={prevLightbox}
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#E7CBA4]/35 bg-[#2A1711] px-4 py-2 text-xs font-semibold text-[#F7EFE2] hover:bg-[#3A2118]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={nextLightbox}
                    className="inline-flex min-h-[40px] items-center gap-1 border border-[#E7CBA4]/35 bg-[#2A1711] px-4 py-2 text-xs font-semibold text-[#F7EFE2] hover:bg-[#3A2118]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
