import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react';

export interface ProductAdSwatch {
  name: string;
  hex: string;
  needsBorder?: boolean;
}

export interface ProductAdItem {
  id: 'colour' | 'light' | 'texture';
  number: '01' | '02' | '03';
  approach: 'Colour' | 'Light' | 'Texture';
  title: string;
  shortTitle: string;
  category: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  designNote: string;
  swatches: [ProductAdSwatch, ProductAdSwatch, ProductAdSwatch];
}

export const PRODUCT_ADS: ProductAdItem[] = [
  {
    id: 'colour',
    number: '01',
    approach: 'Colour',
    title: '01 Colour — Craft Vatika Holi Gulal',
    shortTitle: 'Craft Vatika Holi Gulal',
    category: 'Festive gifting',
    src: '/assets/product-ads/01-craft-vatika-holi.webp',
    fallbackSrc: '/assets/product-ads/01-craft-vatika-holi.jpg',
    alt: 'Red Craft Vatika gulal box between bowls of coloured powder on a street during Holi.',
    designNote:
      'I placed the red gulal box at the centre of a sunlit street. The bowls of coloured powder bring the celebration into the foreground, while the blue border separates the box from the warm background.',
    swatches: [
      { name: 'Vermilion', hex: '#D72917' },
      { name: 'Marigold', hex: '#F3971B' },
      { name: 'Deep teal', hex: '#125B5A' },
    ],
  },
  {
    id: 'light',
    number: '02',
    approach: 'Light',
    title: '02 Light — Devi Ayurveda Black Moroccan Beldi Soap',
    shortTitle: 'Devi Ayurveda Black Moroccan Beldi Soap',
    category: 'Personal care',
    src: '/assets/product-ads/02-devi-ayurveda-soap.webp',
    fallbackSrc: '/assets/product-ads/02-devi-ayurveda-soap.jpg',
    alt: 'Devi Ayurveda Black Moroccan Beldi Soap in a gold-lidded jar, surrounded by sunlit leaves and olives.',
    designNote:
      'I framed the dark jar with green leaves and placed the gold lid against the brightest patch of sunlight. The script headline follows the open space above the product, leaving the label visible.',
    swatches: [
      { name: 'Olive', hex: '#42531C' },
      { name: 'Honey gold', hex: '#DBA308' },
      { name: 'Warm ivory', hex: '#FDFCF3', needsBorder: true },
    ],
  },
  {
    id: 'texture',
    number: '03',
    approach: 'Texture',
    title: '03 Texture — Premium Leather Bags',
    shortTitle: 'Premium Leather Bags',
    category: 'Fashion accessories',
    src: '/assets/product-ads/03-premium-leather-bags.webp',
    fallbackSrc: '/assets/product-ads/03-premium-leather-bags.jpg',
    alt: 'Burgundy, brown and black leather work bags on a wooden desk beside a notebook and pen.',
    designNote:
      'I brought the burgundy bag forward so the stitching, grain and metal zip are easy to see. The large serif headline sits above the handles, and the notebook and pen suggest a working day.',
    swatches: [
      { name: 'Oxblood', hex: '#562921' },
      { name: 'Espresso', hex: '#241C19' },
      { name: 'Soft white', hex: '#F6F9F0', needsBorder: true },
    ],
  },
];

export const PRODUCT_ADS_INTRO =
  'How do you make a product stand out in a busy feed? I explored three ways to draw the eye. Colour sets the scene for Holi, sunlight frames a jar of soap, and texture brings a leather bag into focus.';

interface ProductAdvertisingCaseStudyProps {
  onBackToProjects: () => void;
  onLetsWorkTogether: () => void;
}

export function ProductAdvertisingCaseStudy({
  onBackToProjects,
  onLetsWorkTogether,
}: ProductAdvertisingCaseStudyProps) {
  const [selectedApproachId, setSelectedApproachId] = useState<ProductAdItem['id']>('colour');
  const [expandedMobileNoteId, setExpandedMobileNoteId] = useState<ProductAdItem['id'] | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Accessible Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const touchSwipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTriggerIndexRef = useRef<number>(0);
  const adButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const selectedAd =
    PRODUCT_ADS.find((item) => item.id === selectedApproachId) ?? PRODUCT_ADS[0];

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
      // Ignore clipboard restrictions in sandboxed environments
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const openLightbox = (index: number) => {
    lastTriggerIndexRef.current = index;
    setLightboxIndex(index);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const closeLightbox = useCallback(() => {
    const returnIdx = lastTriggerIndexRef.current;
    setLightboxIndex(null);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    window.setTimeout(() => {
      adButtonRefs.current[returnIdx]?.focus();
    }, 0);
  }, []);

  const goPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? PRODUCT_ADS.length - 1 : prev - 1;
    });
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, []);

  const goNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % PRODUCT_ADS.length;
    });
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeLightboxBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x + 28 }));
        } else {
          goPrevLightbox();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (zoomLevel > 1) {
          setPanOffset((p) => ({ ...p, x: p.x - 28 }));
        } else {
          goNextLightbox();
        }
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoomLevel((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next === 1) setPanOffset({ x: 0, y: 0 });
          return next;
        });
      } else if (e.key === '0') {
        e.preventDefault();
        setZoomLevel(1);
        setPanOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, zoomLevel, closeLightbox, goPrevLightbox, goNextLightbox]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomLevel <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: panOffset.x,
      originY: panOffset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPanOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoomLevel > 1 || e.touches.length !== 1) return;
    touchSwipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoomLevel > 1 || !touchSwipeStartRef.current || e.changedTouches.length !== 1) {
      touchSwipeStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchSwipeStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchSwipeStartRef.current.y;
    touchSwipeStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goNextLightbox();
      } else {
        goPrevLightbox();
      }
    }
  };

  const activeLightboxAd = lightboxIndex !== null ? PRODUCT_ADS[lightboxIndex] : null;

  return (
    <div className="animate-case-study-enter motion-reduce:animate-none min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]">
      {/* Case Study Sub-Navigation Bar */}
      <div className="relative z-20 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy project link"
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#5C3105]" aria-hidden="true" />
                  <span className="hidden sm:inline">Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[38px] items-center gap-1.5 bg-[#3A1014] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Editorial Content */}
      <main data-no-reveal="true" className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        {/* Opening Header */}
        <header className="border-b border-[#A3713E]/30 pb-6 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
            Graphic Design · Social Media Ads
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#3A1014] text-balance">
                Product Advertising
              </h1>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#5C3924]">
                Colour, Light &amp; Texture
              </p>
            </div>

            <div className="text-xs sm:text-sm text-[#422515] sm:text-right">
              <p className="font-semibold text-[#3A1014]">Social media ad design by Shagun Singhal</p>
              <p className="text-xs text-[#5C3924] tabular-nums">
                Three square ads · 1080 × 1080 px each
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-base sm:text-[17px] leading-relaxed text-[#422515]">
            {PRODUCT_ADS_INTRO}
          </p>
        </header>

        {/* Three-Column Uncropped Square Gallery (All three visible immediately) */}
        <section
          aria-labelledby="product-ads-gallery-heading"
          className="mt-8 sm:mt-10"
        >
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="product-ads-gallery-heading"
              className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]"
            >
              Three Independent Ad Studies
            </h2>
            <p className="text-xs text-[#5C3924]">
              Click or tap any square ad to inspect at full scale
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRODUCT_ADS.map((ad, index) => {
              const isHighlighted = selectedApproachId === ad.id;
              const isMobileNoteOpen = expandedMobileNoteId === ad.id;

              return (
                <article
                  key={ad.id}
                  data-product-ad={ad.id}
                  className={`flex flex-col border bg-[#FBF6EE] transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-[#3A1014] shadow-sm'
                      : 'border-[#A3713E]/35 hover:border-[#A3713E]/70'
                  }`}
                >
                  {/* Complete uncropped 1:1 artwork button opening lightbox */}
                  <button
                    ref={(el) => {
                      adButtonRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-label={`Open full view for ${ad.title}`}
                    className="group relative block aspect-square w-full overflow-hidden border-b border-[#A3713E]/25 bg-[#F7EFE2] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3A1014]"
                  >
                    <img
                      src={ad.src}
                      alt={ad.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.endsWith(ad.fallbackSrc)) {
                          target.src = ad.fallbackSrc;
                        }
                      }}
                      className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>

                  {/* Metadata and actions strictly outside the artwork */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="text-xs font-medium text-[#5C3924]">
                        {ad.category}
                      </p>
                      <h3 className="mt-1 font-serif text-lg sm:text-xl font-semibold leading-snug text-[#3A1014]">
                        {ad.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#A3713E]/20 pt-3">
                      <button
                        type="button"
                        onClick={() => setSelectedApproachId(ad.id)}
                        className={`text-xs font-semibold transition-colors whitespace-nowrap ${
                          isHighlighted
                            ? 'text-[#3A1014] underline underline-offset-4'
                            : 'text-[#5C3924] hover:text-[#3A1014] hover:underline underline-offset-4'
                        }`}
                      >
                        {isHighlighted ? `Selected: ${ad.approach}` : `Compare ${ad.approach}`}
                      </button>

                      <button
                        type="button"
                        onClick={() => openLightbox(index)}
                        aria-label={`Zoom ${ad.title}`}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Zoom</span>
                      </button>
                    </div>

                    {/* Expandable inline design note for effortless mobile reading directly beneath each ad */}
                    <div className="mt-2 md:hidden">
                      <button
                        type="button"
                        aria-expanded={isMobileNoteOpen}
                        onClick={() =>
                          setExpandedMobileNoteId((prev) => (prev === ad.id ? null : ad.id))
                        }
                        className="inline-flex min-h-[40px] w-full items-center justify-between border border-[#A3713E]/30 bg-[#F7EFE2] px-3 py-2 text-xs font-semibold text-[#3A1014]"
                      >
                        <span>Design note &amp; palette</span>
                        {isMobileNoteOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      {isMobileNoteOpen && (
                        <div className="mt-2 border border-[#A3713E]/25 bg-[#F7EFE2] p-3 text-xs leading-relaxed text-[#422515]">
                          <p>{ad.designNote}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {ad.swatches.map((sw) => (
                              <span key={sw.hex} className="inline-flex items-center gap-1.5">
                                <span
                                  aria-hidden="true"
                                  style={{ backgroundColor: sw.hex }}
                                  className={`h-3.5 w-3.5 inline-block ${
                                    sw.needsBorder
                                      ? 'border border-[#422515]/30'
                                      : 'border border-transparent'
                                  }`}
                                />
                                <span className="font-medium text-[#3A1014]">{sw.name}</span>
                                <span className="font-mono text-[#5C3924]">{sw.hex}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Compact "Compare design choices" Switcher below the images */}
        <section
          aria-labelledby="compare-choices-heading"
          className="mt-10 border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-[#A3713E]/25 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="compare-choices-heading"
                className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]"
              >
                Compare design choices
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#5C3924]">
                Switch between Colour, Light, and Texture to inspect each composition choice and its palette.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Design approach selector"
              className="flex flex-wrap gap-2"
            >
              {PRODUCT_ADS.map((ad) => {
                const isSelected = selectedApproachId === ad.id;
                return (
                  <button
                    key={ad.id}
                    type="button"
                    role="tab"
                    id={`tab-${ad.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${ad.id}`}
                    onClick={() => setSelectedApproachId(ad.id)}
                    className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3A1014] ${
                      isSelected
                        ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                        : 'border-[#A3713E]/45 bg-[#F7EFE2] text-[#3A1014] hover:border-[#3A1014] hover:bg-[#EFE0C9]'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-80">{ad.number}</span>
                    <span>{ad.approach}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`panel-${selectedAd.id}`}
            aria-labelledby={`tab-${selectedAd.id}`}
            className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#5C3924]">
                {selectedAd.approach} · {selectedAd.category}
              </p>
              <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
                {selectedAd.shortTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#422515]">
                {selectedAd.designNote}
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() =>
                    openLightbox(PRODUCT_ADS.findIndex((item) => item.id === selectedAd.id))
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open full view ({selectedAd.number} of 03)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                Sampled Colour Palette
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {selectedAd.swatches.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    aria-label={`Copy ${swatch.name} hex ${swatch.hex}`}
                    className="flex items-center gap-3 border border-[#A3713E]/30 bg-[#F7EFE2] p-2.5 text-left transition-colors hover:border-[#3A1014]"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: swatch.hex }}
                      className={`h-8 w-8 shrink-0 ${
                        swatch.needsBorder
                          ? 'border border-[#422515]/30'
                          : 'border border-transparent'
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-[#3A1014]">
                        {swatch.name}
                      </span>
                      <span className="block font-mono text-[11px] text-[#5C3924]">
                        {copiedHex === swatch.hex ? 'Copied!' : swatch.hex}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Editorial Closing Band */}
        <footer className="mt-8 border border-[#A3713E]/35 bg-[#FBF6EE] p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              Collection Note
            </p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#422515]">
              Three independent product ad studies (1080 × 1080 px each) grouped by visual approach.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackToProjects}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014] bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap"
            >
              <span>Collaborate</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>

      {/* Fullscreen Accessible Lightbox via Portal so it sits cleanly above sticky HeaderNav */}
      {activeLightboxAd &&
        lightboxIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Lightbox viewer: ${activeLightboxAd.title}`}
            className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-xs"
            onClick={closeLightbox}
          >
            {/* Top External Controls */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#1B1310] px-4 py-3 text-white sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-semibold text-[#E7CBA4] tabular-nums shrink-0">
                  {lightboxIndex + 1} of {PRODUCT_ADS.length}
                </span>
                <span className="truncate font-serif text-sm sm:text-base font-semibold text-[#F7EFE2]">
                  {activeLightboxAd.title}
                </span>
                <span className="hidden md:inline text-xs text-[#E7CBA4]/80 tabular-nums shrink-0">
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrevLightbox}
                  aria-label="Previous ad"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <button
                  type="button"
                  onClick={goNextLightbox}
                  aria-label="Next ad"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel((z) => {
                      const next = Math.max(1, Number((z - 0.5).toFixed(2)));
                      if (next === 1) setPanOffset({ x: 0, y: 0 });
                      return next;
                    });
                  }}
                  disabled={zoomLevel <= 1}
                  aria-label="Zoom out"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
                >
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>-</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                  disabled={zoomLevel >= 2.5}
                  aria-label="Zoom in"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel(1);
                    setPanOffset({ x: 0, y: 0 });
                  }}
                  aria-label="Reset zoom"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>

                <button
                  ref={closeLightboxBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex min-h-[36px] items-center gap-1 border border-[#E7CBA4]/50 bg-[#3A1014] px-3 py-1 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Interactive Media Viewport */}
            <div
              className={`relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8 ${
                zoomLevel > 1
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={activeLightboxAd.src}
                alt={activeLightboxAd.alt}
                draggable={false}
                onClick={() => {
                  if (zoomLevel === 1) {
                    setZoomLevel(1.75);
                  }
                }}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith(activeLightboxAd.fallbackSrc)) {
                    target.src = activeLightboxAd.fallbackSrc;
                  }
                }}
                style={{
                  transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
                }}
                className="max-h-[76vh] max-w-full aspect-square object-contain shadow-2xl transition-transform duration-150 ease-out motion-reduce:transition-none select-none"
              />
            </div>

            {/* Bottom Caption & Controls Guide */}
            <div
              className="border-t border-white/15 bg-[#1B1310] px-4 py-2.5 text-center text-xs text-[#F7EFE2]/90"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-medium text-[#E7CBA4]">
                {activeLightboxAd.category} · {activeLightboxAd.designNote}
              </p>
              <p className="mt-1 text-[11px] text-[#E7CBA4]/75">
                Use Left / Right arrows or swipe to switch · + / - to zoom · Esc to close
              </p>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
