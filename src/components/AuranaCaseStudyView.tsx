import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Maximize2,
  Presentation,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AuranaConceptStorySection } from './AuranaConceptStorySection';
import { AuranaPdfPresentationSection } from './AuranaPdfPresentationSection';
import { AuranaOfflineGrowthSection } from './AuranaOfflineGrowthSection';
import { AuranaSocialSection } from './AuranaSocialSection';
import { AuranaStoryboardSection } from './AuranaStoryboardSection';
import { AuranaConceptShop } from './AuranaConceptShop';
import { AuranaAiSection, AuranaAnalyticsSection } from './AuranaAiAnalyticsSection';
import { AuranaPresentationModal } from './AuranaPresentationModal';
import {
  AURANA_ARTWORKS,
  AURANA_BRAND_PRESENTATION_PDF,
  AURANA_CONCEPT_ITEMS,
  AURANA_COVER_ARTWORK_ID,
  filterAuranaArtworks,
  getAuranaArtworkById,
  getAuranaConceptById,
  getAuranaStats,
  isAuranaConceptId,
  type AuranaArtworkItem,
  type AuranaArtworkType,
  type AuranaConceptItem,
  type AuranaProductLine,
} from '../data/auranaData';
import {
  APPROVED_BRAND_PALETTE,
  AURANA_CHAPTERS,
  BUSINESS_READINESS_GATES,
  COMPETITOR_AUDIT_PLAN,
  FUNNEL_STAGES,
  INTERVIEWER_ROUTE,
  JOURNEY_MAP_STEPS,
  LAUNCH_PHASES,
  OLD_ANCHOR_ALIAS_MAP,
  PRODUCT_DEVELOPMENT_PROFILES,
  SEO_KEYWORD_ROWS,
  VERIFIED_TECH_STACK,
  getConceptByPosition,
  getGalleryByPosition,
} from '../data/auranaCaseStudyData';
import {
  resolveFinishFinderPath,
  type FinishId,
} from '../utils/auranaShopEngine';
import type { ProjectCaseStudy } from '../data/projectTemplates';
import { getProjectNeighbors } from '../utils/projectRegistry';

interface AuranaCaseStudyViewProps {
  project: ProjectCaseStudy;
  allPublishedProjects: readonly ProjectCaseStudy[];
  initialHashSection?: string | null;
  onBackToProjects: () => void;
  onSelectProject?: (slug: string) => void;
  onLetsWorkTogether: () => void;
}

function ArtworkFrame({
  item,
  onOpen,
  className = '',
  showCaption = true,
  subtleBg = true,
}: {
  item: AuranaArtworkItem;
  onOpen: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
  className?: string;
  showCaption?: boolean;
  subtleBg?: boolean;
}) {
  return (
    <figure className={`group flex flex-col ${className}`}>
      <button
        type="button"
        onClick={(e) => onOpen(item, e.currentTarget)}
        className={`relative block w-full overflow-hidden border border-[#D9C6AF] text-left transition-colors hover:border-[#747956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] ${
          subtleBg ? 'bg-[#EFE8DB]' : 'bg-[#FBF8F2]'
        }`}
        aria-label={`Open full view of ${item.title}`}
      >
        <div
          className="relative flex w-full items-center justify-center p-2 sm:p-3"
          style={{ aspectRatio: `${item.width} / ${item.height}` }}
        >
          <img
            src={item.imageUrl}
            alt={item.altText}
            width={item.width}
            height={item.height}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </div>
        <span className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-[#382419]/85 text-[#F7F3EA] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>
      {showCaption && (
        <figcaption className="mt-3 flex flex-col gap-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-serif text-[15px] font-medium text-[#382419]">{item.title}</span>
            <span className="shrink-0 text-[10px] font-medium tracking-[0.14em] uppercase text-[#747956]">
              {item.product}
            </span>
          </div>
          <p className="text-[12.5px] leading-relaxed text-[#5D4B3D]">{item.caption}</p>
        </figcaption>
      )}
    </figure>
  );
}

export const AuranaCaseStudyView: React.FC<AuranaCaseStudyViewProps> = ({
  project,
  allPublishedProjects,
  initialHashSection = null,
  onBackToProjects,
  onSelectProject,
  onLetsWorkTogether,
}) => {
  const stats = useMemo(() => getAuranaStats(AURANA_ARTWORKS), []);
  const heroPoster = useMemo(() => getAuranaArtworkById(AURANA_COVER_ARTWORK_ID), []);
  const neighbors = useMemo(
    () => getProjectNeighbors(allPublishedProjects, project.slug, 2),
    [allPublishedProjects, project.slug],
  );

  // Navigation & Chapter Tracking
  const [activeChapterId, setActiveChapterId] = useState<string>('ch-01');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [showInterviewerShortcuts, setShowInterviewerShortcuts] = useState(false);

  // Ch.02 Product Development profile selector
  const [activeProductProfile, setActiveProductProfile] = useState<'aura-beam' | 'glow-veil' | 'aura-tint'>('aura-beam');

  // Ch.06 Interactive "Find your finish" (2 questions, 6 paths)
  const [finderFinish, setFinderFinish] = useState<FinishId>('light');
  const [finderView, setFinderView] = useState<'packaging' | 'texture'>('packaging');
  const finderOutput = useMemo(
    () => resolveFinishFinderPath(finderFinish, finderView),
    [finderFinish, finderView],
  );
  const finderArtwork = getGalleryByPosition(finderOutput.artworkPos);

  // Ch.07 Concept Shop linked selection
  const [shopSelectedProductId, setShopSelectedProductId] = useState<string | null>(null);

  // Ch.09 Demo session activity (in-memory only, separate from forecasts)
  const [demoEvents, setDemoEvents] = useState<string[]>([]);
  const recordDemoEvent = (eventName: string) => {
    setDemoEvents((prev) => [...prev.slice(-24), eventName]);
  };

  // Full 62-item Artwork Gallery filters
  const [productFilter, setProductFilter] = useState<AuranaProductLine | 'All'>('All');
  const [typeFilter, setTypeFilter] = useState<AuranaArtworkType | 'All'>('All');
  const filteredArtworks = useMemo(
    () => filterAuranaArtworks(AURANA_ARTWORKS, { product: productFilter, type: typeFilter }),
    [productFilter, typeFilter],
  );

  // Lightbox strictly scoped to the 62 main gallery items
  const [lightboxState, setLightboxState] = useState<{
    list: AuranaArtworkItem[];
    index: number;
  } | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const viewerScrollRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 });
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Separate single-image concept zoom viewer (never enters the 62-item gallery viewer)
  const [conceptModalItem, setConceptModalItem] = useState<AuranaConceptItem | null>(null);
  const [conceptZoomed, setConceptZoomed] = useState(false);
  const conceptReturnFocusRef = useRef<HTMLElement | null>(null);
  const conceptCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const conceptScrollRef = useRef<HTMLDivElement | null>(null);
  const conceptDragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 });

  const [highlightedConceptSlug, setHighlightedConceptSlug] = useState<string | null>(null);
  const historyPushedRef = useRef<'lightbox' | 'concept' | null>(null);

  const openConceptModal = (item: AuranaConceptItem, trigger: HTMLElement | null) => {
    conceptReturnFocusRef.current = trigger;
    setConceptZoomed(false);
    setConceptModalItem(item);
    if (typeof window !== 'undefined' && historyPushedRef.current !== 'concept') {
      window.history.pushState({ auranaModal: 'concept', conceptId: item.id }, '');
      historyPushedRef.current = 'concept';
    }
  };

  const closeConceptModal = (fromPopState = false) => {
    setConceptModalItem(null);
    setConceptZoomed(false);
    if (!fromPopState && historyPushedRef.current === 'concept') {
      historyPushedRef.current = null;
      if (window.history.state?.auranaModal === 'concept') {
        window.history.back();
      }
    } else if (fromPopState) {
      historyPushedRef.current = null;
    }
    requestAnimationFrame(() => {
      conceptReturnFocusRef.current?.focus();
    });
  };

  const openLightbox = (
    item: AuranaArtworkItem,
    trigger: HTMLElement | null,
    list: AuranaArtworkItem[] = AURANA_ARTWORKS,
  ) => {
    const conceptMatch = getAuranaConceptById(item.id);
    if (conceptMatch) {
      openConceptModal(conceptMatch, trigger);
      return;
    }
    const cleanList = list.filter((entry) => !isAuranaConceptId(entry.id));
    const effectiveList = cleanList.length > 0 ? cleanList : AURANA_ARTWORKS;
    const idx = effectiveList.findIndex((entry) => entry.id === item.id);
    const fallbackIdx = AURANA_ARTWORKS.findIndex((entry) => entry.id === item.id);
    if (idx < 0 && fallbackIdx < 0) return;

    returnFocusRef.current = trigger;
    setZoomed(false);
    setLightboxState({
      list: idx >= 0 ? effectiveList : AURANA_ARTWORKS,
      index: idx >= 0 ? idx : fallbackIdx,
    });
    if (typeof window !== 'undefined' && historyPushedRef.current !== 'lightbox') {
      window.history.pushState({ auranaModal: 'lightbox', artworkId: item.id }, '');
      historyPushedRef.current = 'lightbox';
    }
  };

  const closeLightbox = (fromPopState = false) => {
    setLightboxState(null);
    setZoomed(false);
    if (!fromPopState && historyPushedRef.current === 'lightbox') {
      historyPushedRef.current = null;
      if (window.history.state?.auranaModal === 'lightbox') {
        window.history.back();
      }
    } else if (fromPopState) {
      historyPushedRef.current = null;
    }
    requestAnimationFrame(() => {
      returnFocusRef.current?.focus();
    });
  };

  const scrollToElement = (rawId: string, closeActiveModal = false) => {
    if (closeActiveModal) {
      setLightboxState(null);
      setZoomed(false);
      if (historyPushedRef.current === 'lightbox') {
        historyPushedRef.current = null;
        if (window.history.state?.auranaModal === 'lightbox') {
          window.history.replaceState(null, '');
        }
      }
    }
    setMobileMenuOpen(false);
    const targetId = OLD_ANCHOR_ALIAS_MAP[rawId] ?? rawId;
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const stepLightbox = (delta: number) => {
    setZoomed(false);
    dragStateRef.current.active = false;
    dragStateRef.current.moved = false;
    viewerScrollRef.current?.scrollTo({ top: 0, left: 0 });
    setLightboxState((prev) => {
      if (!prev || prev.list.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index + delta + prev.list.length) % prev.list.length,
      };
    });
  };

  useEffect(() => {
    const handlePopState = () => {
      if (historyPushedRef.current === 'lightbox') {
        closeLightbox(true);
      } else if (historyPushedRef.current === 'concept') {
        closeConceptModal(true);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Preserve deep links (?artwork=AU-017, #concept-..., old chapter aliases)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramArtwork = params.get('artwork');
    const hash = window.location.hash.replace(/^#/, '');
    const hashArtwork = hash.startsWith('artwork-') ? hash.slice('artwork-'.length) : null;
    const requestedId = paramArtwork || hashArtwork;

    if (requestedId) {
      const conceptMatch = getAuranaConceptById(requestedId);
      if (conceptMatch) {
        setHighlightedConceptSlug(conceptMatch.anchorSlug);
        setTimeout(() => {
          document
            .getElementById(`concept-${conceptMatch.anchorSlug}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
        return;
      }
      const mainIdx = AURANA_ARTWORKS.findIndex((entry) => entry.id === requestedId);
      if (mainIdx >= 0) {
        setLightboxState({ list: AURANA_ARTWORKS, index: mainIdx });
        return;
      }
    }

    if (hash.startsWith('concept-')) {
      const slug = hash.slice('concept-'.length);
      const conceptMatch = AURANA_CONCEPT_ITEMS.find((entry) => entry.anchorSlug === slug);
      if (conceptMatch) {
        setHighlightedConceptSlug(conceptMatch.anchorSlug);
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
        return;
      }
    }

    if (hash) {
      const mapped = OLD_ANCHOR_ALIAS_MAP[hash] ?? hash;
      const el = document.getElementById(mapped);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  useEffect(() => {
    if (!lightboxState) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [Boolean(lightboxState)]);

  useEffect(() => {
    if (!conceptModalItem) return;
    conceptCloseButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeConceptModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [Boolean(conceptModalItem)]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    AURANA_CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Scroll to deep-linked AURANA section (e.g. #find-your-finish-section) or top on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const rawHash = initialHashSection || window.location.hash.replace(/^#/, '');
    if (!rawHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const targetId = OLD_ANCHOR_ALIAS_MAP[rawHash] ?? rawHash;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialHashSection]);

  const activeChapter = AURANA_CHAPTERS.find((c) => c.id === activeChapterId) ?? AURANA_CHAPTERS[0];
  const currentLightboxItem = lightboxState ? lightboxState.list[lightboxState.index] : null;
  const currentProfileSpec =
    PRODUCT_DEVELOPMENT_PROFILES.find((p) => p.id === activeProductProfile) ??
    PRODUCT_DEVELOPMENT_PROFILES[0];

  const compactLidArt = getGalleryByPosition(15);
  const businessCardConcept = getConceptByPosition(6);
  const strategyBoard = getGalleryByPosition(57);
  const marketingBoard = getGalleryByPosition(58);
  const uxJourneyBoard = getGalleryByPosition(60);
  const uxStoreBoard = getGalleryByPosition(61);
  const bannerProductArt = getGalleryByPosition(16);

  const handleJumpToShopWithProduct = (productId: string) => {
    setShopSelectedProductId(productId);
    recordDemoEvent('collection_view');
    scrollToElement('ch-07');
  };

  const handleTryOfflineComparison = (preset: FinishId) => {
    setFinderFinish(preset);
    setFinderView('texture');
    recordDemoEvent('finder_start');
    scrollToElement('find-your-finish-section');
  };

  return (
    <div
      className="min-h-screen bg-[#F7F3EA] text-[#382419]"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Slim Top Context Bar (sits cleanly below persistent HeaderNav) */}
      <header className="relative z-30 border-b border-[#D9C6AF] bg-[#F7F3EA]/95">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#444B35] transition-colors hover:text-[#382419]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>My Projects</span>
            </button>
            <span className="hidden h-4 w-px bg-[#D9C6AF] sm:block" aria-hidden="true" />
            <span
              className="hidden text-sm tracking-[0.22em] uppercase text-[#382419] sm:block"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              AURANA
            </span>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#747956]">
              {activeChapter.num} · {activeChapter.label}
            </span>
            <button
              type="button"
              onClick={() => scrollToElement('explore-all-artwork')}
              className="border border-[#444B35] px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#444B35] transition-colors hover:bg-[#444B35] hover:text-[#F7F3EA]"
            >
              All Artwork ({stats.total})
            </button>
          </div>

          {/* Mobile Jump to Chapter */}
          <div className="relative md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 border border-[#D9C6AF] bg-[#FBF8F2] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#382419]"
              aria-expanded={mobileMenuOpen}
            >
              <span>Jump to chapter</span>
              {mobileMenuOpen ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            {mobileMenuOpen && (
              <nav
                aria-label="Jump to chapter"
                className="absolute right-0 mt-2 max-h-[70vh] w-64 overflow-y-auto border border-[#D9C6AF] bg-[#FBF8F2] py-2 shadow-lg"
              >
                {AURANA_CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToElement(ch.id)}
                    className={`flex w-full items-center gap-3 px-4 py-2 text-left text-xs transition-colors ${
                      activeChapterId === ch.id
                        ? 'bg-[#EFE8DB] font-semibold text-[#382419]'
                        : 'text-[#5D4B3D] hover:bg-[#F7F3EA]'
                    }`}
                  >
                    <span className="text-[10px] font-semibold text-[#747956]">{ch.num}</span>
                    <span>{ch.label}</span>
                  </button>
                ))}
              </nav>
            )}
          </div>
        </div>
      </header>

      {/* Opening Spread */}
      <section className="border-b border-[#D9C6AF] bg-[#F7F3EA]">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="inline-block border border-[#747956]/60 bg-[#EFE8DB] px-3 py-1 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#444B35]">
              SELF-INITIATED CONCEPT PROJECT
            </p>
            <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#747956]">
              AURANA – An Imaginary Beauty Brand · BRIGHTNESS | RADIANCE | BEAUTY
            </p>
            <h1
              className="mt-3 text-4xl leading-[1.08] font-medium tracking-[-0.015em] text-[#382419] sm:text-5xl lg:text-[62px]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Glow in your Own Light
            </h1>
            <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.78] text-[#5D4B3D] sm:text-base">
              How would someone choose between shimmer, powder blush and liquid colour without
              trying them in person? For AURANA, I gave each finish a visual clue. A band of
              sunlight crosses the highlighter, a brush meets the blush, and a rose-coloured swipe
              sits beside the tint. Those three details guide the packaging, the campaign and the
              shopping prototype.
            </p>

            {/* 4 Working Opening Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToElement('ch-01')}
                className="inline-flex items-center gap-2 bg-[#444B35] px-5 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F7F3EA] transition-colors hover:bg-[#382419]"
              >
                <span>Explore the case study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToElement('explore-all-artwork')}
                className="inline-flex items-center gap-2 border border-[#382419] px-5 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#382419] transition-colors hover:bg-[#382419] hover:text-[#F7F3EA]"
              >
                <span>View the artwork</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToElement('ch-07')}
                className="inline-flex items-center gap-2 border border-[#747956] bg-[#FBF8F2] px-5 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#444B35] transition-colors hover:bg-[#EFE8DB]"
              >
                <span>Try the demo</span>
              </button>
              <button
                type="button"
                onClick={() => setPresentationOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#444B35] underline underline-offset-4 hover:text-[#382419]"
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View presentation</span>
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-[#D9C6AF] pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                  Creator
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#382419]">
                  Shagun Singhal · Creative Technologist · Jaipur, India
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                  Main Question
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#382419]">
                  Glow, flush or tint on a phone?
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                  Structure
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#382419]">
                  10 Chapters · {stats.total} Gallery Works
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                  Project Note
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#382419]">
                  Products, checkout & scenarios are illustrative.
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            {heroPoster ? (
              <ArtworkFrame
                item={heroPoster}
                onOpen={(item, trigger) => openLightbox(item, trigger, AURANA_ARTWORKS)}
                subtleBg={false}
                showCaption={false}
                className="mx-auto max-w-[440px]"
              />
            ) : (
              <div className="flex aspect-[4/5] items-center justify-center border border-[#D9C6AF] bg-[#EFE8DB] p-8 text-center text-sm text-[#5D4B3D]">
                AURANA hero artwork preview unavailable.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Layout + Sticky 10-Chapter Rail */}
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Case study chapters" className="sticky top-24 border-l border-[#D9C6AF] pl-5">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Ten Chapters
            </p>
            <ul className="space-y-2.5">
              {AURANA_CHAPTERS.map((ch) => {
                const isActive = activeChapterId === ch.id;
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToElement(ch.id)}
                      className={`flex w-full items-baseline gap-3 text-left text-[12px] transition-colors ${
                        isActive
                          ? 'font-semibold text-[#382419]'
                          : 'text-[#6E5C4D] hover:text-[#382419]'
                      }`}
                    >
                      <span
                        className={`text-[10px] font-semibold ${
                          isActive ? 'text-[#B35D53]' : 'text-[#899A7E]'
                        }`}
                      >
                        {ch.num}
                      </span>
                      <span>{ch.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Optional 5-Minute Interviewer Route Shortcuts */}
            <div className="mt-7 border-t border-[#D9C6AF] pt-5">
              <button
                type="button"
                onClick={() => setShowInterviewerShortcuts((v) => !v)}
                aria-expanded={showInterviewerShortcuts}
                className="flex w-full items-center justify-between text-[10px] font-semibold tracking-[0.16em] uppercase text-[#444B35]"
              >
                <span>5-Min Route</span>
                {showInterviewerShortcuts ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              {showInterviewerShortcuts && (
                <ul className="mt-3 space-y-2 text-[11px]">
                  {INTERVIEWER_ROUTE.map((stop) => (
                    <li key={stop.time}>
                      <button
                        type="button"
                        onClick={() => scrollToElement(stop.targetId)}
                        className="text-left text-[#5D4B3D] hover:text-[#382419]"
                      >
                        <span className="block text-[10px] font-semibold text-[#747956]">
                          {stop.time}
                        </span>
                        <span>{stop.pillar}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>
        </aside>

        <main className="min-w-0 space-y-24 lg:col-span-9">
          {/* 01 · BRAND IDENTITY & STRATEGY */}
          <section id="ch-01" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 01 · Brand Identity & Strategy
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              How can someone recognise a finish before reading its name?
            </h2>
            <p className="mt-4 max-w-[68ch] text-[14.5px] leading-[1.8] text-[#5D4B3D]">
              “In the compact studies, the name stays still while the reflections change. A bright
              edge on the powder can tell someone more about its finish than another line of
              packaging copy. That idea carries through to the way you choose a product on the
              site.”
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { k: 'Vision', v: 'Make everyday colour a form of personal expression.' },
                { k: 'Mission', v: 'Help someone compare colour, texture and application in a few clear steps.' },
                { k: 'Audience hypothesis', v: 'Mobile-first beauty shoppers aged 18–30 in India (students, early-career professionals, creators) — assumption to validate.' },
                { k: 'Positioning', v: 'A visual guide to everyday makeup for people who recognise the result they want before the product name.' },
                { k: 'Proposed USP', v: 'Begin with the finish: compare pack, texture and application cue before choosing a format.' },
                { k: 'Personality & voice', v: 'Observant, warm, precise and encouraging. “Would you like a soft flush or a liquid tint?”' },
              ].map((item) => (
                <div key={item.k} className="border-t-2 border-[#747956] pt-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                    {item.k}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#382419]">{item.v}</p>
                </div>
              ))}
            </div>

            {/* Approved Brand Palette & Typography */}
            <div className="mt-10">
              <p className="mb-3 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                Source Brand Guide · Palette & Lettering Specimens (Design concept)
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {APPROVED_BRAND_PALETTE.map((swatch) => (
                  <div key={swatch.hex} className="border border-[#D9C6AF] bg-[#FBF8F2]">
                    <div
                      className="h-16 w-full border-b border-[#D9C6AF]"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="p-2.5">
                      <p className="text-xs font-semibold text-[#382419]">{swatch.name}</p>
                      <p className="text-[10.5px] text-[#6E5C4D]">{swatch.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#5D4B3D]">
                Original typography board specimens:{' '}
                <strong className="font-semibold text-[#382419]">ROMANIA</strong> and{' '}
                <strong className="font-semibold text-[#382419]">EQUILA</strong>. Ivory, blush and
                rose-gold tones below are campaign art direction; this case study preserves its own
                Playfair Display + Montserrat interface pairing.
              </p>
            </div>

            {/* Competitor Audit Plan (Hypothetical worked comparison) */}
            <div className="mt-10 overflow-x-auto border border-[#D9C6AF] bg-[#FBF8F2]">
              <div className="border-b border-[#E4D7C5] bg-[#EFE8DB] px-5 py-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#444B35]">
                  Competitor Analysis · Proposed Audit Plan (Hypothetical worked comparison — no unverified claims)
                </p>
              </div>
              <table className="w-full min-w-[600px] text-left text-[12.5px]">
                <thead className="border-b border-[#E4D7C5] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#747956]">
                  <tr>
                    <th className="px-4 py-2.5">Audit Candidate</th>
                    <th className="px-4 py-2.5">Hypothetical Alternative</th>
                    <th className="px-4 py-2.5">Observation</th>
                    <th className="px-4 py-2.5">AURANA Design Response</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D7C5] text-[#5D4B3D]">
                  {COMPETITOR_AUDIT_PLAN.map((row) => (
                    <tr key={row.brand}>
                      <td className="px-4 py-3 font-semibold text-[#382419]">{row.brand}</td>
                      <td className="px-4 py-3">{row.hypotheticalAlternative}</td>
                      <td className="px-4 py-3">{row.observation}</td>
                      <td className="px-4 py-3 font-medium text-[#444B35]">{row.designResponse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {strategyBoard && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-[#D9C6AF] bg-[#EFE8DB] px-5 py-4">
                <p className="text-xs text-[#382419]">
                  Inspect the original brand strategy board and logo construction sheets below.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={(e) => openLightbox(strategyBoard, e.currentTarget, AURANA_ARTWORKS)}
                    className="border border-[#444B35] px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#444B35]"
                  >
                    Open strategy board
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToElement('behind-the-identity')}
                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#444B35] underline underline-offset-4"
                  >
                    Identity story
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* 02 · GRAPHIC DESIGN (Includes Product Development, 62-Work Gallery & 18 Concept Images) */}
          <section id="ch-02" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 02 · Graphic Design
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What changes when the same mark moves from a compact to a shop window?
            </h2>
            <p className="mt-4 max-w-[68ch] text-[14.5px] leading-[1.8] text-[#5D4B3D]">
              “On a compact, the product name needs to sit comfortably below the mark. A business
              card gives me a second side, so the monogram can stand alone on the front.”
            </p>

            {/* Opening Pairing: Closed Lid + Green Business Card */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {compactLidArt && (
                <ArtworkFrame
                  item={compactLidArt}
                  onOpen={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
                />
              )}
              {businessCardConcept && (
                <figure className="flex flex-col">
                  <button
                    type="button"
                    onClick={(e) => openConceptModal(businessCardConcept, e.currentTarget)}
                    className="block w-full overflow-hidden border border-[#D9C6AF] bg-[#EFE8DB] p-3 text-left transition-colors hover:border-[#747956]"
                    aria-label={`Open full view of ${businessCardConcept.title}`}
                  >
                    <div
                      className="flex w-full items-center justify-center"
                      style={{
                        aspectRatio: `${businessCardConcept.width} / ${businessCardConcept.height}`,
                      }}
                    >
                      <img
                        src={businessCardConcept.imageUrl}
                        alt={businessCardConcept.altText}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </button>
                  <figcaption className="mt-3">
                    <span className="font-serif text-[15px] font-medium text-[#382419]">
                      {businessCardConcept.title}
                    </span>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#5D4B3D]">
                      {businessCardConcept.caption}
                    </p>
                  </figcaption>
                </figure>
              )}
            </div>

            {/* Product Development Subsection (3 selectable profiles) */}
            <div
              id="product-development-section"
              className="mt-12 scroll-mt-24 border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D7C5] pb-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#747956]">
                    Product Development · Design Logic
                  </p>
                  <h3
                    className="mt-1 text-2xl font-medium text-[#382419]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Three core finishes
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select product development profile">
                  {PRODUCT_DEVELOPMENT_PROFILES.map((prof) => (
                    <button
                      key={prof.id}
                      type="button"
                      role="tab"
                      aria-selected={prof.id === activeProductProfile}
                      onClick={() => setActiveProductProfile(prof.id)}
                      className={`border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        prof.id === activeProductProfile
                          ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                          : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419]'
                      }`}
                    >
                      {prof.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B35D53]">
                    {currentProfileSpec.finishLabel}
                  </p>
                  <h4
                    className="mt-1 text-xl font-medium text-[#382419]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {currentProfileSpec.name}
                  </h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5D4B3D]">
                    {currentProfileSpec.summary}
                  </p>
                  <p className="mt-3 border-l-2 border-[#747956] pl-3 text-xs text-[#5D4B3D]">
                    <strong className="font-semibold text-[#382419]">Label & form note:</strong>{' '}
                    {currentProfileSpec.labelNote}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2.5 md:col-span-7">
                  {currentProfileSpec.detailPositions.slice(0, 3).map((pos) => {
                    const art = getGalleryByPosition(pos);
                    if (!art) return null;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={(e) => openLightbox(art, e.currentTarget, AURANA_ARTWORKS)}
                        className="aspect-[4/5] overflow-hidden border border-[#D9C6AF] bg-[#EFE8DB] p-1.5"
                        aria-label={`Inspect ${art.title}`}
                      >
                        <img
                          src={art.imageUrl}
                          alt={art.altText}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Responsive Banner Concept (outside the 62-image index) */}
            <div className="mt-10 grid gap-6 border border-[#D9C6AF] bg-[#EFE8DB] p-6 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#747956]">
                  Responsive Banner Concept · Live HTML Overlay
                </p>
                <h3
                  className="mt-2 text-2xl font-medium text-[#382419] sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Choose your finish
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5D4B3D]">
                  Pairs an intact product image beside live readable typography instead of baking
                  text into a bitmap. Outside the 62-work archive count.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToElement('find-your-finish-section')}
                  className="mt-4 inline-flex items-center gap-1.5 bg-[#444B35] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F7F3EA]"
                >
                  <span>Compare textures</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              {bannerProductArt && (
                <div className="sm:col-span-5">
                  <div className="mx-auto max-w-[240px] border border-[#D9C6AF] bg-[#FBF8F2] p-2">
                    <img
                      src={bannerProductArt.imageUrl}
                      alt={bannerProductArt.altText}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* External Context Note */}
            <p className="mt-8 text-xs italic text-[#6E5C4D]">
              These creative mockups contain illustrative offers, claims and campaign figures. Shade
              counts, alternate packs and formulas across boards represent visual explorations.
            </p>

            {/* Full 62-Item Ordered Gallery (Preserved Intact) */}
            <div id="explore-all-artwork" className="mt-14 scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
                    Complete Archive · Ordered Visual Index
                  </p>
                  <h3
                    className="mt-2 text-3xl font-medium text-[#382419]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Explore all artwork
                  </h3>
                </div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#747956]">
                  Showing {filteredArtworks.length} of {stats.total} works
                </p>
              </div>

              <div className="mt-6 space-y-4 border-y border-[#D9C6AF] py-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                    Line:
                  </span>
                  {(['All', ...stats.products] as const).map((prod) => {
                    const count =
                      prod === 'All'
                        ? stats.total
                        : filterAuranaArtworks(AURANA_ARTWORKS, { product: prod, type: 'All' })
                            .length;
                    return (
                      <button
                        key={prod}
                        type="button"
                        onClick={() => setProductFilter(prod)}
                        className={`border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                          productFilter === prod
                            ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                            : 'border-[#D9C6AF] bg-[#FBF8F2] text-[#382419] hover:border-[#747956]'
                        }`}
                      >
                        {prod} ({count})
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                    Format:
                  </span>
                  <select
                    aria-label="Filter artwork by format"
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as AuranaArtworkType | 'All')}
                    className="border border-[#D9C6AF] bg-[#FBF8F2] px-3 py-1.5 text-xs text-[#382419] focus:border-[#444B35] focus:outline-none"
                  >
                    <option value="All">All Formats ({stats.total})</option>
                    {stats.types.map((t) => (
                      <option key={t} value={t}>
                        {t} ({stats.byType[t] ?? 0})
                      </option>
                    ))}
                  </select>
                  {(productFilter !== 'All' || typeFilter !== 'All') && (
                    <button
                      type="button"
                      onClick={() => {
                        setProductFilter('All');
                        setTypeFilter('All');
                      }}
                      className="ml-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B35D53] underline underline-offset-4 hover:text-[#382419]"
                    >
                      Reset filters
                    </button>
                  )}
                </div>
              </div>

              {filteredArtworks.length === 0 ? (
                <div className="mt-8 border border-[#D9C6AF] bg-[#FBF8F2] p-10 text-center">
                  <p className="text-sm text-[#5D4B3D]">
                    No artworks match that combination. Reset filters to view all {stats.total} works.
                  </p>
                </div>
              ) : (
                <div className="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2">
                  {filteredArtworks.map((item) => (
                    <ArtworkFrame
                      key={item.id}
                      item={item}
                      onOpen={(a, trigger) => openLightbox(a, trigger, filteredArtworks)}
                    />
                  ))}
                </div>
              )}

              <div className="mt-10 flex justify-end border-t border-[#E4D7C5] pt-5">
                <button
                  type="button"
                  onClick={() => scrollToElement('behind-the-identity', false)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#747956] underline underline-offset-4 transition-colors hover:text-[#382419]"
                >
                  <span>Behind the identity</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Separate 18-Image Concept Story (Groups of 4, 5, 3, 3, 3) */}
              <AuranaConceptStorySection
                highlightedSlug={highlightedConceptSlug}
                onOpenConcept={openConceptModal}
              />
            </div>
          </section>

          {/* 03 · DIGITAL MARKETING STRATEGY (+ Jaipur Offline Growth Add-On) */}
          <section id="ch-03" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
                  Chapter 03 · Digital Marketing Strategy
                </p>
                <h2
                  className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  What should someone see after tapping a campaign post?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => scrollToElement('jaipur-offline-pilot')}
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#444B35] underline underline-offset-4"
              >
                Jump to Jaipur offline pilot ↓
              </button>
            </div>

            <p className="mt-4 max-w-[68ch] text-[14.5px] leading-[1.8] text-[#5D4B3D]">
              “A post about shimmer opens the same powder close-up in the shop. The next tap brings
              up the compact, shade and sample price.” The proposed 30-day digital launch test
              allocates <strong className="font-semibold text-[#382419]">₹18,000</strong> across
              creator work (₹8,000), production (₹6,000) and media (₹4,000).
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                  Market Research Plan (To validate)
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5D4B3D]">
                  Start with five short interviews across experience levels asking what they last
                  bought, how they judged texture, where they hesitated, which image helped and what
                  was missing. Follow with a mobile task comparing powder and tint.
                </p>
              </div>
              <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                  Illustrative Persona · Riya, 23, Jaipur
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5D4B3D]">
                  Early-career shopper spotting a Reel on her commute with a short morning routine.
                  Needs application views, shade clarity and total INR price before deciding.
                  (Design hypothesis.)
                </p>
              </div>
            </div>

            {/* Planned 5-Stage Funnel */}
            <div className="mt-8 grid gap-3 sm:grid-cols-5">
              {FUNNEL_STAGES.map((f) => (
                <div key={f.step} className="border border-[#D9C6AF] bg-[#EFE8DB] p-4">
                  <p className="text-[10px] font-semibold text-[#747956]">{f.step} · {f.name}</p>
                  <p className="mt-1 text-xs font-semibold text-[#382419]">{f.question}</p>
                  <p className="mt-1.5 text-[11px] text-[#5D4B3D]">{f.metric}</p>
                </div>
              ))}
            </div>

            {/* SEO Keyword Intent Plan */}
            <div className="mt-8 overflow-x-auto border border-[#D9C6AF] bg-[#FBF8F2]">
              <table className="w-full min-w-[580px] text-left text-xs">
                <thead className="bg-[#EFE8DB] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#444B35]">
                  <tr>
                    <th className="px-4 py-2.5">Seed query (intent hypothesis)</th>
                    <th className="px-4 py-2.5">Destination</th>
                    <th className="px-4 py-2.5">CTA</th>
                    <th className="px-4 py-2.5">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D7C5] text-[#5D4B3D]">
                  {SEO_KEYWORD_ROWS.map((row) => (
                    <tr key={row.query}>
                      <td className="px-4 py-3 font-medium text-[#382419]">“{row.query}”</td>
                      <td className="px-4 py-3">{row.destination}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => scrollToElement(row.targetId)}
                          className="font-semibold text-[#444B35] underline underline-offset-2"
                        >
                          {row.cta}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-[11px]">{row.intent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Phase Plan */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {LAUNCH_PHASES.map((phase) => (
                <div key={phase.window} className="border-t-2 border-[#444B35] bg-[#FBF8F2] p-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B35D53]">
                    {phase.window} · {phase.stage}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#5D4B3D]">{phase.focus}</p>
                  <p className="mt-2 text-[11px] font-medium text-[#382419]">
                    Measure: {phase.measure}
                  </p>
                </div>
              ))}
            </div>

            {marketingBoard && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-[#D9C6AF] bg-[#FBF8F2] px-4 py-3 text-xs">
                <span>Illustrative targets (25,000 reach · 1,200 interactions · 240 bag adds) link to Chapter 09.</span>
                <button
                  type="button"
                  onClick={(e) => openLightbox(marketingBoard, e.currentTarget, AURANA_ARTWORKS)}
                  className="font-semibold text-[#444B35] underline underline-offset-4"
                >
                  Open campaign concept board
                </button>
              </div>
            )}

            {/* ORGANIC OFFLINE GROWTH / AURANA IN JAIPUR */}
            <AuranaOfflineGrowthSection
              onOpenArtwork={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
              onTryComparison={handleTryOfflineComparison}
            />
          </section>

          {/* 04 · SOCIAL MEDIA MANAGEMENT */}
          <section id="ch-04" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 04 · Social Media Management
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              How does a feed lead into a useful product choice?
            </h2>
            <AuranaSocialSection
              onOpenArtwork={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
              onJumpToFinder={() => scrollToElement('find-your-finish-section')}
              onJumpToAnalytics={() => scrollToElement('ch-09')}
              onJumpToStoryboards={() => scrollToElement('ch-05')}
            />
          </section>

          {/* 05 · CREATIVE & SHOOT PLANNING */}
          <section id="ch-05" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 05 · Creative & Shoot Planning
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              How can light explain a finish?
            </h2>
            <p className="mt-3 max-w-[66ch] text-[14px] leading-relaxed text-[#5D4B3D]">
              Proposed production notes pairing pale stone, folded sage fabric and consistent white
              balance so every finish stays honest side by side.
            </p>
            <AuranaStoryboardSection
              onOpenArtwork={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
            />
          </section>

          {/* 06 · UI/UX DESIGN (+ Working 6-Path Find Your Finish) */}
          <section id="ch-06" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 06 · UI/UX Design
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Can a first-time visitor get from a swatch to a product without guessing its name?
            </h2>

            {/* Reference UX Boards */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {uxJourneyBoard && (
                <ArtworkFrame
                  item={uxJourneyBoard}
                  onOpen={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
                />
              )}
              {uxStoreBoard && (
                <ArtworkFrame
                  item={uxStoreBoard}
                  onOpen={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
                />
              )}
            </div>

            {/* 7-Step Journey Map */}
            <div className="mt-8 overflow-x-auto border border-[#D9C6AF] bg-[#FBF8F2]">
              <table className="w-full min-w-[620px] text-left text-xs">
                <thead className="bg-[#EFE8DB] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#444B35]">
                  <tr>
                    <th className="px-3.5 py-2.5">Step</th>
                    <th className="px-3.5 py-2.5">User question</th>
                    <th className="px-3.5 py-2.5">Design response</th>
                    <th className="px-3.5 py-2.5">Proposed event</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D7C5] text-[#5D4B3D]">
                  {JOURNEY_MAP_STEPS.map((j) => (
                    <tr key={j.step}>
                      <td className="px-3.5 py-2.5 font-semibold text-[#382419]">
                        {j.step}. {j.stage}
                      </td>
                      <td className="px-3.5 py-2.5">“{j.question}”</td>
                      <td className="px-3.5 py-2.5">{j.response}</td>
                      <td className="px-3.5 py-2.5 font-mono text-[11px] text-[#444B35]">
                        {j.event}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 3 Simple Phone Wireframes */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { name: 'Home', blocks: ['Logo + Descriptor', 'Primary CTA: Find your finish', 'Secondary CTA: Shop all'] },
                { name: 'Product', blocks: ['Pack / Texture switch', 'Named shade swatches', 'INR sample price + Add to bag'] },
                { name: 'Bag', blocks: ['Quantity +/- & Remove', 'Recomputed INR subtotal', 'Complete demo order'] },
              ].map((wf) => (
                <div key={wf.name} className="border-2 border-[#D9C6AF] bg-[#FBF8F2] p-4">
                  <p className="text-center text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                    Phone Wireframe · {wf.name}
                  </p>
                  <div className="mt-3 space-y-2">
                    {wf.blocks.map((b) => (
                      <div key={b} className="border border-dashed border-[#899A7E] bg-[#F7F3EA] p-2.5 text-center text-[11px] text-[#382419]">
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Working Rule-Based "Find your finish" (2 Questions, 6 Paths) */}
            <div
              id="find-your-finish-section"
              className="mt-10 scroll-mt-24 border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B35D53]">
                    Working demo · rule-based selector (no AI or selfie required)
                  </p>
                  <h3
                    className="mt-1 text-2xl font-medium text-[#382419]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Find your finish
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFinderFinish('light');
                    setFinderView('packaging');
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#747956] hover:text-[#382419]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Start over</span>
                </button>
              </div>

              <div className="mt-6 grid gap-6 border-b border-[#E4D7C5] pb-6 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                    01 · What would you like to see?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'light', label: 'A touch of light' },
                        { id: 'flush', label: 'A soft flush' },
                        { id: 'tint', label: 'A wash of colour' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setFinderFinish(opt.id);
                          recordDemoEvent('finder_complete');
                        }}
                        className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                          finderFinish === opt.id
                            ? 'border-[#444B35] bg-[#444B35] text-[#F7F3EA]'
                            : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                    02 · What would help you decide?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'packaging', label: 'See the packaging' },
                        { id: 'texture', label: 'See the texture' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setFinderView(opt.id);
                          recordDemoEvent('finder_complete');
                        }}
                        className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                          finderView === opt.id
                            ? 'border-[#444B35] bg-[#444B35] text-[#F7F3EA]'
                            : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  {finderArtwork && (
                    <button
                      type="button"
                      onClick={(e) => openLightbox(finderArtwork, e.currentTarget, AURANA_ARTWORKS)}
                      className="mx-auto block w-full max-w-[300px] border border-[#D9C6AF] bg-[#EFE8DB] p-2.5"
                      aria-label={`Open full view of ${finderArtwork.title}`}
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                        <img
                          src={finderArtwork.imageUrl}
                          alt={finderArtwork.altText}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </button>
                  )}
                </div>
                <div className="md:col-span-7">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                    Recommended match · {finderOutput.productName}
                  </p>
                  <h4
                    className="mt-1 text-2xl font-medium text-[#382419]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {finderOutput.headline}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5D4B3D]">
                    {finderOutput.reason}
                  </p>
                  <p className="mt-1.5 text-xs text-[#6E5C4D]">{finderOutput.detailNote}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleJumpToShopWithProduct(finderOutput.productId)}
                      className="inline-flex items-center gap-1.5 bg-[#444B35] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA]"
                    >
                      <span>View product</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFinderView((v) => (v === 'packaging' ? 'texture' : 'packaging'))
                      }
                      className="border border-[#382419] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#382419]"
                    >
                      Compare finishes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 07 · WEB DEVELOPMENT (End-to-end Concept Shop) */}
          <section id="ch-07" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 07 · Web Development
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Can the interviewer complete a task and inspect what happened?
            </h2>
            <AuranaConceptShop
              selectedProductId={shopSelectedProductId}
              onSelectProductId={setShopSelectedProductId}
              onOpenArtwork={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
              onRecordEvent={recordDemoEvent}
              onReturnToCaseStudy={() => scrollToElement('ch-01')}
            />
          </section>

          {/* 08 · AI & AUTOMATION */}
          <section id="ch-08" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 08 · AI & Automation
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What business problem would an assistant solve?
            </h2>
            <p className="mt-3 max-w-[66ch] text-[14px] leading-relaxed text-[#5D4B3D]">
              Helps visitors locate the right texture, shade study or application view without
              browsing all 62 designs — safely refusing medical, safety and live-order questions.
            </p>
            <AuranaAiSection
              onOpenArtwork={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
              onSelectProduct={handleJumpToShopWithProduct}
              onRecordEvent={recordDemoEvent}
            />
          </section>

          {/* 09 · PERFORMANCE & ANALYTICS (+ Offline Pilot Review) */}
          <section id="ch-09" className="scroll-mt-24 border-b border-[#D9C6AF] pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 09 · Performance & Analytics
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              If the campaign ran, what would you measure and what decision would follow?
            </h2>
            <AuranaAnalyticsSection
              demoEvents={demoEvents}
              onResetDemoEvents={() => setDemoEvents([])}
              onOpenArtwork={(a, trigger) => openLightbox(a, trigger, AURANA_ARTWORKS)}
            />
          </section>

          {/* 10 · FINAL BRAND PRESENTATION */}
          <section id="ch-10" className="scroll-mt-24">
            <p className="inline-block border border-[#747956]/60 bg-[#EFE8DB] px-3 py-1 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#444B35]">
              SELF-INITIATED CONCEPT PROJECT
            </p>
            <p className="mt-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
              Chapter 10 · Final Brand Presentation
            </p>
            <h2
              className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What did Shagun contribute, what works and what would it take to launch?
            </h2>
            <p className="mt-4 max-w-[68ch] text-[14.5px] leading-[1.8] text-[#5D4B3D]">
              Credited to <strong className="font-semibold text-[#382419]">Shagun Singhal</strong>{' '}
              (Creative Technologist · Jaipur, India) — covering brand and art direction, campaign
              planning, interactive prototyping, frontend engineering and scripted assistant logic.
            </p>

            {/* Quick Action Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPresentationOpen(true)}
                className="inline-flex items-center gap-2 bg-[#444B35] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F3EA]"
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open 6-step campaign presentation</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToElement('explore-all-artwork')}
                className="border border-[#382419] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#382419]"
              >
                62-work gallery
              </button>
              <button
                type="button"
                onClick={() => scrollToElement('behind-the-identity')}
                className="border border-[#D9C6AF] bg-[#FBF8F2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#382419]"
              >
                18 concept references
              </button>
              <button
                type="button"
                onClick={() => scrollToElement('ch-07')}
                className="border border-[#747956] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#444B35]"
              >
                Try the demo
              </button>
            </div>

            {/* Verified 26-Page PDF Presentation Viewer (Intact) */}
            <AuranaPdfPresentationSection documentAsset={AURANA_BRAND_PRESENTATION_PDF} />

            {/* 5-Minute Interviewer Route */}
            <div className="mt-12 border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-7">
              <h3
                className="text-xl font-medium text-[#382419]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Five-minute interviewer route
              </h3>
              <ol className="mt-4 divide-y divide-[#E4D7C5] text-[13px]">
                {INTERVIEWER_ROUTE.map((stop) => (
                  <li key={stop.time} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-[#747956]">
                      {stop.time}
                    </span>
                    <div className="flex-1">
                      <button
                        type="button"
                        onClick={() => scrollToElement(stop.targetId)}
                        className="font-semibold text-[#382419] underline underline-offset-4 hover:text-[#444B35]"
                      >
                        {stop.pillar}
                      </button>
                      <p className="mt-0.5 text-xs text-[#5D4B3D]">{stop.prompt}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tech Stack & Challenges */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747956]">
                  Verified Tools & Technologies
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs">
                  {VERIFIED_TECH_STACK.map((t) => (
                    <li key={t.name} className="flex items-start justify-between gap-3 border-b border-[#EFE8DB] pb-2 last:border-b-0">
                      <div>
                        <p className="font-semibold text-[#382419]">{t.name}</p>
                        <p className="text-[#5D4B3D]">{t.role}</p>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 text-[10px] font-semibold uppercase ${
                          t.status === 'Active'
                            ? 'bg-[#EFE8DB] text-[#444B35]'
                            : 'border border-[#D9C6AF] text-[#6E5C4D]'
                        }`}
                      >
                        {t.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747956]">
                  Challenges & Solutions
                </h3>
                <div className="mt-4 space-y-4 text-xs leading-relaxed text-[#5D4B3D]">
                  <div>
                    <p className="font-semibold text-[#382419]">
                      1. Dense artwork collection (80 total visual studies)
                    </p>
                    <p className="mt-1">
                      Curated 62 product/campaign boards into the ordered gallery while keeping 18
                      identity and stationery studies in a separate 5-group concept story with its
                      own single-image zoom viewer.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#382419]">
                      2. Texture uncertainty on a phone screen
                    </p>
                    <p className="mt-1">
                      Built the pack/texture/application switch directly inside the finder and
                      product detail view so glow, flush and tint compare before selecting a shade.
                      Effectiveness remains a hypothesis to test with 5 participants.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Readiness Gates */}
            <div id="business-readiness-section" className="mt-8 scroll-mt-24 border border-[#D9C6AF] bg-[#EFE8DB] p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#444B35]">
                Business Readiness Gates (Concept — Not Commercially Launched)
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                {BUSINESS_READINESS_GATES.map((g) => (
                  <li key={g.gate} className="border border-[#D9C6AF] bg-[#FBF8F2] p-3.5">
                    <p className="font-semibold text-[#382419]">{g.gate}</p>
                    <p className="mt-1 text-[11px] font-medium text-[#747956]">{g.owner}</p>
                    <p className="mt-1 text-[#5D4B3D]">{g.evidence}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </div>

      {/* Footer Navigation */}
      <footer className="border-t border-[#D9C6AF] bg-[#EFE8DB]">
        <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid gap-6 border-b border-[#D9C6AF] pb-10 sm:grid-cols-2">
            {neighbors.previous && onSelectProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(neighbors.previous!.slug)}
                className="group flex flex-col items-start text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span
                  className="mt-2 text-xl font-medium text-[#382419] group-hover:text-[#B35D53]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {neighbors.previous.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {neighbors.next && onSelectProject && (
              <button
                type="button"
                onClick={() => onSelectProject(neighbors.next!.slug)}
                className="group flex flex-col items-start text-left sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                  <span>Next Project</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span
                  className="mt-2 text-xl font-medium text-[#382419] group-hover:text-[#B35D53]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {neighbors.next.title}
                </span>
              </button>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#444B35] hover:text-[#382419]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to My Projects</span>
            </button>
            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="inline-flex items-center gap-2 bg-[#444B35] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F7F3EA] transition-colors hover:bg-[#382419]"
            >
              <span>Let&apos;s work together</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {/* 6-Step Accessible Campaign Presentation Modal */}
      <AuranaPresentationModal open={presentationOpen} onClose={() => setPresentationOpen(false)} />

      {/* Accessible Fullscreen Lightbox (62 Main Gallery Items) */}
      {lightboxState && currentLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxItem.title}
          className="fixed inset-0 z-50 flex flex-col bg-[#221812]/95 text-[#F7F3EA]"
          onClick={() => closeLightbox()}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-[#F7F3EA]/15 px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#D9C6AF]">
                {lightboxState.index + 1} / {lightboxState.list.length} ·{' '}
                {currentLightboxItem.product} · {currentLightboxItem.type}
              </p>
              <h3
                className="truncate text-lg font-medium text-[#F7F3EA]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {currentLightboxItem.title}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setZoomed((z) => {
                    const next = !z;
                    if (!next) viewerScrollRef.current?.scrollTo({ top: 0, left: 0 });
                    return next;
                  });
                }}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] hover:border-[#F7F3EA]"
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              >
                {zoomed ? <ZoomOut className="h-4 w-4" aria-hidden="true" /> : <ZoomIn className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeLightbox()}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] hover:border-[#F7F3EA]"
                aria-label="Close artwork viewer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={viewerScrollRef}
            className={`relative flex-1 overflow-auto p-4 sm:p-8 ${
              zoomed ? 'cursor-grab active:cursor-grabbing' : 'flex items-center justify-center'
            }`}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              if (!zoomed || e.pointerType !== 'mouse' || e.button !== 0) return;
              const c = viewerScrollRef.current;
              if (!c) return;
              dragStateRef.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, scrollLeft: c.scrollLeft, scrollTop: c.scrollTop };
            }}
            onPointerMove={(e) => {
              if (!dragStateRef.current.active) return;
              const c = viewerScrollRef.current;
              if (!c) return;
              const dx = e.clientX - dragStateRef.current.startX;
              const dy = e.clientY - dragStateRef.current.startY;
              if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragStateRef.current.moved = true;
              c.scrollLeft = dragStateRef.current.scrollLeft - dx;
              c.scrollTop = dragStateRef.current.scrollTop - dy;
            }}
            onPointerUp={() => { dragStateRef.current.active = false; }}
            onPointerLeave={() => { dragStateRef.current.active = false; }}
            onTouchStart={(e) => {
              if (zoomed || e.touches.length !== 1) return;
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (zoomed || touchStartXRef.current === null || e.changedTouches.length !== 1) return;
              const dx = e.changedTouches[0].clientX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (Math.abs(dx) >= 48 && lightboxState.list.length > 1) stepLightbox(dx < 0 ? 1 : -1);
            }}
          >
            {lightboxState.list.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="fixed top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#F7F3EA]/25 bg-[#221812]/85 text-[#F7F3EA] hover:border-[#F7F3EA] sm:left-6"
                aria-label="Previous artwork"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <div className={zoomed ? 'inline-block min-w-full p-2' : 'flex h-full w-full items-center justify-center'}>
              <img
                src={currentLightboxItem.imageUrl}
                alt={currentLightboxItem.altText}
                width={currentLightboxItem.width}
                height={currentLightboxItem.height}
                draggable={false}
                onClick={() => {
                  if (dragStateRef.current.moved) { dragStateRef.current.moved = false; return; }
                  setZoomed((z) => {
                    const next = !z;
                    if (!next && viewerScrollRef.current) viewerScrollRef.current.scrollTo({ top: 0, left: 0 });
                    return next;
                  });
                }}
                style={zoomed ? { width: `${Math.max(1500, Math.round(currentLightboxItem.width * 1.4))}px`, maxWidth: 'none', height: 'auto' } : undefined}
                className={`select-none object-contain ${zoomed ? 'block cursor-zoom-out' : 'max-h-[70vh] max-w-full cursor-zoom-in'}`}
              />
            </div>

            {lightboxState.list.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="fixed top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#F7F3EA]/25 bg-[#221812]/85 text-[#F7F3EA] hover:border-[#F7F3EA] sm:right-6"
                aria-label="Next artwork"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="border-t border-[#F7F3EA]/15 px-5 py-4 text-center sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mx-auto max-w-[72ch] text-xs leading-relaxed text-[#E9DFCE]">
              {currentLightboxItem.caption}
              {zoomed ? ' — Drag or scroll to inspect details; click image or zoom button to fit.' : ''}
            </p>
            {lightboxState.index === lightboxState.list.length - 1 && (
              <button
                type="button"
                onClick={() => scrollToElement('behind-the-identity', true)}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D9C6AF] underline underline-offset-4 hover:text-[#F7F3EA]"
              >
                <span>Behind the identity</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Separate Single-Image Concept Zoom Modal */}
      {conceptModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${conceptModalItem.title} — Identity Concept`}
          data-concept-zoom-modal="true"
          className="fixed inset-0 z-50 flex flex-col bg-[#221812]/96 text-[#F7F3EA]"
          onClick={() => closeConceptModal()}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-[#F7F3EA]/15 px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#D9C6AF]">
                Behind the AURANA identity · Concept detail
              </p>
              <h3
                className="truncate text-lg font-medium text-[#F7F3EA]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {conceptModalItem.title}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConceptZoomed((z) => {
                    const next = !z;
                    if (!next) conceptScrollRef.current?.scrollTo({ top: 0, left: 0 });
                    return next;
                  });
                }}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] hover:border-[#F7F3EA]"
                aria-label={conceptZoomed ? 'Zoom out concept image' : 'Zoom in concept image'}
              >
                {conceptZoomed ? <ZoomOut className="h-4 w-4" aria-hidden="true" /> : <ZoomIn className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button
                ref={conceptCloseButtonRef}
                type="button"
                onClick={() => closeConceptModal()}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F7F3EA]/25 text-[#F7F3EA] hover:border-[#F7F3EA]"
                aria-label="Close concept viewer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={conceptScrollRef}
            className={`relative flex-1 overflow-auto p-4 sm:p-8 ${
              conceptZoomed ? 'cursor-grab active:cursor-grabbing' : 'flex items-center justify-center'
            }`}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              if (!conceptZoomed || e.pointerType !== 'mouse' || e.button !== 0) return;
              const c = conceptScrollRef.current;
              if (!c) return;
              conceptDragRef.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, scrollLeft: c.scrollLeft, scrollTop: c.scrollTop };
            }}
            onPointerMove={(e) => {
              if (!conceptDragRef.current.active) return;
              const c = conceptScrollRef.current;
              if (!c) return;
              const dx = e.clientX - conceptDragRef.current.startX;
              const dy = e.clientY - conceptDragRef.current.startY;
              if (Math.abs(dx) > 4 || Math.abs(dy) > 4) conceptDragRef.current.moved = true;
              c.scrollLeft = conceptDragRef.current.scrollLeft - dx;
              c.scrollTop = conceptDragRef.current.scrollTop - dy;
            }}
            onPointerUp={() => { conceptDragRef.current.active = false; }}
            onPointerLeave={() => { conceptDragRef.current.active = false; }}
          >
            <div className={conceptZoomed ? 'inline-block min-w-full p-2' : 'flex h-full w-full items-center justify-center'}>
              <img
                src={conceptModalItem.imageUrl}
                alt={conceptModalItem.altText}
                width={conceptModalItem.width}
                height={conceptModalItem.height}
                draggable={false}
                onClick={() => {
                  if (conceptDragRef.current.moved) { conceptDragRef.current.moved = false; return; }
                  setConceptZoomed((z) => {
                    const next = !z;
                    if (!next && conceptScrollRef.current) conceptScrollRef.current.scrollTo({ top: 0, left: 0 });
                    return next;
                  });
                }}
                style={conceptZoomed ? { width: `${Math.max(1400, Math.round(conceptModalItem.width * 1.5))}px`, maxWidth: 'none', height: 'auto' } : undefined}
                className={`select-none object-contain ${conceptZoomed ? 'block cursor-zoom-out' : 'max-h-[72vh] max-w-full cursor-zoom-in'}`}
              />
            </div>
          </div>

          <div
            className="border-t border-[#F7F3EA]/15 px-5 py-4 text-center sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mx-auto max-w-[72ch] text-xs leading-relaxed text-[#E9DFCE]">
              {conceptModalItem.caption}
              {conceptZoomed ? ' — Drag or scroll to inspect details; click image or zoom button to fit.' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
