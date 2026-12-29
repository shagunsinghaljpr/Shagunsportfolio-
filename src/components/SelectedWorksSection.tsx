import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  Eye,
  Film,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  PROJECT_CATEGORIES,
  type ProjectCaseStudy,
  type ProjectCategory,
  type ProjectGalleryItem,
} from '../data/projectTemplates';
import {
  useAnimatedCounter,
  useProjectsSectionMotion,
} from '../utils/editorialMotion';
import {
  filterAndSearchProjects,
  getAvailableCategories,
  getCategoryCounts,
  paginateProjects,
} from '../utils/projectRegistry';
import { MagneticActionWrap, ProjectCoverMedia } from './ProjectArtwork';
import { PortfolioFolderCover } from './PortfolioFolderCover';
import { ProjectLightbox } from './ProjectLightbox';
import { getSmmBrandProjectVideos } from '../data/smmBrandVideosSeries';
import { CampusPulseShowcaseCard } from './CampusPulseShowcaseCard';
import {
  buildPortfolioAssetUrl,
  getPortfolioAspectClass,
  getPortfolioCoverPage,
  getSoftwarePdfPortfolioBySlug,
} from '../data/softwarePdfPortfoliosData';
import { resolveUploadedAsset } from '../utils/uploadedAssets';

interface SelectedWorksSectionProps {
  projects: ProjectCaseStudy[];
  activeCategory: ProjectCategory;
  searchQuery: string;
  visibleCount: number;
  onCategoryChange: (category: ProjectCategory) => void;
  onSearchChange: (query: string) => void;
  onLoadMore: () => void;
  onResetAll: () => void;
  onOpenCaseStudy: (
    slug: string,
    options?: { section?: '01' | '05'; slide?: number; video?: string | null },
  ) => void;
  onOpenConcept?: (slug: string) => void;
  onLetsWorkTogether: () => void;
  activeTransitionSlug?: string | null;
}

/**
 * Run-once row reveal wrapper with 50ms stagger.
 * Keeps content immediately visible if IntersectionObserver is unavailable
 * or prefers-reduced-motion is enabled. Avoids competing 3D tilt against folder motion.
 */
function InteractiveTiltCard({
  children,
  className = '',
  delayMs = 0,
  festiveGlow = false,
  projectSlug,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  festiveGlow?: boolean;
  projectSlug?: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (revealed) return;
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <article
      ref={cardRef}
      data-project-slug={projectSlug}
      style={{
        transitionDelay: revealed ? `${Math.min(delayMs, 200)}ms` : '0ms',
      }}
      className={`group project-card-frame ${
        revealed ? 'reveal-row-visible' : 'reveal-row-pending'
      } ${festiveGlow ? 'festive-diwali-aura' : ''} ${className}`}
    >
      {children}
    </article>
  );
}

function projectHasRealCover(project: ProjectCaseStudy): boolean {
  const uploaded = resolveUploadedAsset(project.coverAssetFileName);
  return Boolean(uploaded.url ?? project.coverImageUrl);
}

export function SelectedWorksSection({
  projects,
  activeCategory,
  searchQuery,
  visibleCount,
  onCategoryChange,
  onSearchChange,
  onLoadMore,
  onResetAll,
  onOpenCaseStudy,
  onOpenConcept,
  onLetsWorkTogether,
  activeTransitionSlug = null,
}: SelectedWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const archiveAnchorRef = useRef<HTMLDivElement>(null);

  const [quickPreviewProject, setQuickPreviewProject] = useState<ProjectCaseStudy | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useProjectsSectionMotion(sectionRef, progressBarRef);
  const animatedProjectCount = useAnimatedCounter(projects.length, sectionRef);

  // Dynamically prioritize up to Top 3 published featured collections
  const featuredProjects = useMemo(
    () =>
      projects
        .filter((p) => p.featured)
        .slice()
        .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
        .slice(0, 3),
    [projects],
  );

  const featuredIds = useMemo(
    () => new Set(featuredProjects.map((p) => p.id)),
    [featuredProjects],
  );

  // Only display categories that actually contain available projects
  const availableCategories = useMemo(
    () => getAvailableCategories(projects, PROJECT_CATEGORIES),
    [projects],
  );

  const categoryCounts = useMemo(
    () => getCategoryCounts(projects, PROJECT_CATEGORIES),
    [projects],
  );

  const isFiltered = activeCategory !== 'All Projects' || searchQuery.trim().length > 0;

  // When unfiltered ("All Projects" + empty query), Curated Gallery below showcases remaining non-featured works
  // so Top 3 Featured and Curated Archive never produce duplicate visible cards on initial load.
  // When filtered by category or search, search spans ALL projects cleanly without duplicates.
  const galleryPool = useMemo(() => {
    if (isFiltered) {
      return filterAndSearchProjects(projects, {
        category: activeCategory,
        query: searchQuery,
      });
    }
    return projects.filter((p) => !featuredIds.has(p.id));
  }, [projects, featuredIds, isFiltered, activeCategory, searchQuery]);

  const { visibleItems, hasMore, remainingCount } = useMemo(
    () =>
      isFiltered
        ? { visibleItems: galleryPool, hasMore: false, remainingCount: 0 }
        : paginateProjects(galleryPool, visibleCount),
    [galleryPool, visibleCount, isFiltered],
  );

  const visualItems = useMemo(
    () => visibleItems.filter((p) => !p.isTextOnlyConcept),
    [visibleItems],
  );

  const textConceptItems = useMemo(
    () => visibleItems.filter((p) => p.isTextOnlyConcept),
    [visibleItems],
  );

  const quickPreviewGallery = useMemo<ProjectGalleryItem[]>(() => {
    if (!quickPreviewProject) return [];
    if (quickPreviewProject.gallery.length > 0) {
      return quickPreviewProject.gallery;
    }
    return [
      {
        id: `${quickPreviewProject.id}-cover`,
        title: quickPreviewProject.title,
        caption: quickPreviewProject.shortDescription,
        imageUrl: quickPreviewProject.coverImageUrl ?? undefined,
        assetFileName: quickPreviewProject.coverAssetFileName,
        artworkKey: quickPreviewProject.coverArtworkKey,
      },
    ];
  }, [quickPreviewProject]);

  const openQuickView = (project: ProjectCaseStudy) => {
    setQuickPreviewProject(project);
    setLightboxIndex(0);
  };

  const leadFeatured = featuredProjects[0];
  const secondaryFeatured = featuredProjects.slice(1, 3);

  const handleExploreMoreProjects = () => {
    onResetAll();
    onLoadMore();
    archiveAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="section-projects"
      aria-labelledby="selected-works-heading"
      className="relative scroll-mt-20 border-b border-[#A3713E]/35 bg-[#F7EFE2]"
    >
      {/* Subtle Scroll Progress Indicator along Section Top Rule */}
      <div
        aria-hidden="true"
        className="sticky top-[65px] z-20 h-[2px] w-full bg-[#A3713E]/15 overflow-hidden"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          className="h-full w-full bg-[#3A1014]"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        {/* 01 / SECTION INTRODUCTION + ANIMATED PROJECT COUNTER */}
        <div
          data-gsap-intro
          className="grid grid-cols-1 gap-8 border-b border-[#A3713E]/35 pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3924]">
                Shagun Singhal · Multidisciplinary Portfolio
              </p>
              {projects.length > 0 && (
                <>
                  <span className="text-xs text-[#A3713E]" aria-hidden="true">
                    ·
                  </span>
                  <p
                    aria-label={`${projects.length} curated projects`}
                    className="text-xs font-semibold text-[#3A1014] tabular-nums"
                  >
                    <span className="font-serif text-base font-bold">
                      {String(animatedProjectCount).padStart(2, '0')}
                    </span>{' '}
                    Curated Collections
                  </p>
                </>
              )}
            </div>

            <h2
              id="selected-works-heading"
              className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#3A1014] sm:text-5xl"
            >
              Selected Works
            </h2>
            <p className="mt-2 font-serif text-2xl italic font-medium text-[#422515] sm:text-3xl">
              Where Strategy Meets Creativity.
            </p>
          </div>

          <div className="lg:col-span-5">
            <blockquote className="text-base sm:text-[17px] leading-relaxed text-[#422515]">
              “A curated collection of my work across social media, visual design, digital
              marketing and creative technology. Each project reflects how I translate ideas into
              meaningful digital experiences through design, storytelling and strategy.”
            </blockquote>
          </div>
        </div>

        {/* 05 / FEATURED COLLECTIONS SHOWCASE */}
        {!isFiltered && featuredProjects.length > 0 && (
          <div className="mt-12" aria-labelledby="featured-works-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                <h3
                  id="featured-works-heading"
                  className="font-serif text-2xl font-semibold text-[#3A1014]"
                >
                  Featured Collections
                </h3>
              </div>
              <p className="text-xs font-semibold text-[#5C3924]">
                {featuredProjects
                  .map(
                    (project, idx) =>
                      `${String(idx + 1).padStart(2, '0')}. ${project.title.split(' — ')[0]}`,
                  )
                  .join(' · ')}
              </p>
            </div>

            {featuredProjects.length <= 2 ? (
              <div
                className={`mt-6 grid grid-cols-1 gap-6 ${
                  featuredProjects.length === 2 ? 'lg:grid-cols-2' : ''
                }`}
              >
                {featuredProjects.map((project, idx) => (
                  <InteractiveTiltCard
                    key={project.id}
                    projectSlug={project.slug}
                    className="flex flex-col justify-between border border-[#B79E8C]/70 bg-[#FBF6EE]"
                    delayMs={(idx % 2) * 50}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        aria-label={`Open case study: ${project.title}`}
                        className="block w-full border-b border-[#B79E8C]/55 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                      >
                        <PortfolioFolderCover
                          categoryLabel={project.primaryCategoryLabel}
                          title={project.title}
                          aspectClass="aspect-[4/3]"
                          hasAsset={projectHasRealCover(project)}
                          viewTransitionName={
                            activeTransitionSlug === project.slug
                              ? 'active-project-cover'
                              : undefined
                          }
                        >
                          <ProjectCoverMedia project={project} eager />
                        </PortfolioFolderCover>
                      </button>
                      <div className="p-6 sm:p-8">
                        <p className="text-xs font-semibold text-[#5C3924]">
                          Featured {String(idx + 1).padStart(2, '0')} · {project.industry} ·{' '}
                          {project.primaryCategoryLabel}
                        </p>
                        <h4 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                          {project.title}
                        </h4>
                        <p className="mt-2 text-base leading-relaxed text-[#422515]">
                          {project.shortDescription}
                        </p>
                        <dl className="mt-4 space-y-1 border-t border-[#A3713E]/25 pt-3 text-xs text-[#5C3924]">
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Media Type: </dt>
                            <dd className="inline">{project.mediaType}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Relevant Skills: </dt>
                            <dd className="inline">{project.skills.join(' · ')}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-[#A3713E]/25 px-6 py-4 sm:px-8">
                      <MagneticActionWrap>
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.slug)}
                          aria-label={`View Project: ${project.title}`}
                          className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>View Project</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </MagneticActionWrap>
                      <button
                        type="button"
                        onClick={() => openQuickView(project)}
                        aria-label={`Fullscreen Artwork Preview: ${project.title}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Quick Lightbox</span>
                      </button>
                    </div>
                  </InteractiveTiltCard>
                ))}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Primary Lead Featured Card */}
                {leadFeatured && (
                  <InteractiveTiltCard
                    projectSlug={leadFeatured.slug}
                    className="flex flex-col justify-between border border-[#B79E8C]/70 bg-[#FBF6EE] lg:col-span-7"
                    delayMs={0}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(leadFeatured.slug)}
                        aria-label={`Open case study: ${leadFeatured.title}`}
                        className="block w-full border-b border-[#B79E8C]/55 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                      >
                        <PortfolioFolderCover
                          categoryLabel={leadFeatured.primaryCategoryLabel}
                          title={leadFeatured.title}
                          aspectClass="aspect-[4/3]"
                          hasAsset={projectHasRealCover(leadFeatured)}
                          viewTransitionName={
                            activeTransitionSlug === leadFeatured.slug
                              ? 'active-project-cover'
                              : undefined
                          }
                        >
                          <ProjectCoverMedia project={leadFeatured} eager />
                        </PortfolioFolderCover>
                      </button>
                      <div className="p-6 sm:p-8">
                        <p className="text-xs font-semibold text-[#5C3924]">
                          Featured 01 · {leadFeatured.industry} · {leadFeatured.primaryCategoryLabel}
                        </p>
                        <h4 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                          {leadFeatured.title}
                        </h4>
                        <p className="mt-2 text-base leading-relaxed text-[#422515]">
                          {leadFeatured.shortDescription}
                        </p>
                        <dl className="mt-4 space-y-1 border-t border-[#A3713E]/25 pt-3 text-xs text-[#5C3924]">
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Media Type: </dt>
                            <dd className="inline">{leadFeatured.mediaType}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Relevant Skills: </dt>
                            <dd className="inline">{leadFeatured.skills.join(' · ')}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-[#A3713E]/25 px-6 py-4 sm:px-8">
                      <MagneticActionWrap>
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(leadFeatured.slug)}
                          aria-label={`View Project: ${leadFeatured.title}`}
                          className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>View Project</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </MagneticActionWrap>
                      <button
                        type="button"
                        onClick={() => openQuickView(leadFeatured)}
                        aria-label={`Fullscreen Artwork Preview: ${leadFeatured.title}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Quick Lightbox</span>
                      </button>
                    </div>
                  </InteractiveTiltCard>
                )}

                {/* Companion Stacked Featured Highlights */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  {secondaryFeatured.map((project, idx) => (
                    <InteractiveTiltCard
                      key={project.id}
                      projectSlug={project.slug}
                      delayMs={(idx + 1) * 50}
                      className="flex flex-1 flex-col justify-between border border-[#B79E8C]/65 bg-[#FBF6EE] p-5"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.slug)}
                          aria-label={`Open case study: ${project.title}`}
                          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A] sm:col-span-5"
                        >
                          <PortfolioFolderCover
                            categoryLabel={project.primaryCategoryLabel}
                            title={project.title}
                            aspectClass="aspect-[4/3]"
                            hasAsset={projectHasRealCover(project)}
                            viewTransitionName={
                              activeTransitionSlug === project.slug
                                ? 'active-project-cover'
                                : undefined
                            }
                          >
                            <ProjectCoverMedia project={project} eager />
                          </PortfolioFolderCover>
                        </button>
                        <div className="sm:col-span-7">
                          <p className="text-[11px] font-semibold text-[#5C3924]">
                            Featured 0{idx + 2} · {project.industry}
                          </p>
                          <h4 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#3A1014]">
                            {project.title}
                          </h4>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#422515]">
                            {project.shortDescription}
                          </p>
                          <p className="mt-2 text-[11px] font-medium text-[#5C3924]">
                            {project.mediaType}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => onOpenCaseStudy(project.slug)}
                              aria-label={`View Project: ${project.title}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#3A1014] underline underline-offset-4 hover:text-[#4E181D]"
                            >
                              <span>View Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openQuickView(project)}
                              aria-label={`Quick Lightbox: ${project.title}`}
                              className="text-xs font-semibold text-[#5C3924] hover:text-[#3A1014]"
                            >
                              Fullscreen
                            </button>
                          </div>
                        </div>
                      </div>
                    </InteractiveTiltCard>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* FILTER, SEARCH & GALLERY WORKSPACE (rendered only when published projects exist) */}
        {projects.length > 0 && (
          <>
            <div
              ref={archiveAnchorRef}
              className="mt-14 border-t border-[#A3713E]/35 pt-10"
            >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#3A1014]">
                {isFiltered ? `Filtered Works · ${activeCategory}` : 'Curated Gallery Archive'}
              </h3>
              <p className="mt-1 text-sm text-[#5C3924] tabular-nums">
                {isFiltered ? (
                  <>
                    Showing {visibleItems.length} of {galleryPool.length}{' '}
                    {galleryPool.length === 1 ? 'project' : 'projects'}
                  </>
                ) : projects.length === 0 ? (
                  'Ready for upcoming curated projects and case studies.'
                ) : galleryPool.length === 0 ? (
                  `All ${projects.length} curated ${projects.length === 1 ? 'work is' : 'works are'} highlighted in Featured Collections above — filter by discipline or search below.`
                ) : (
                  <>
                    Showing {visibleItems.length} of {galleryPool.length}{' '}
                    {galleryPool.length === 1 ? 'project' : 'projects'}
                    {featuredProjects.length === 0
                      ? ''
                      : ` (plus Top ${featuredProjects.length} Featured above)`}
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-72 sm:flex-initial">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C3924]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search brands, media, skills..."
                  aria-label="Search projects"
                  className="min-h-[44px] w-full border border-[#A3713E]/55 bg-[#FBF6EE] py-2 pr-9 pl-10 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear project search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#5C3924] hover:text-[#3A1014]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {isFiltered && (
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex min-h-[44px] items-center border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                >
                  All Projects
                </button>
              )}
            </div>
          </div>

          {/* Interactive Animated Category Filters (Only Non-Empty Categories Rendered) */}
          <div
            role="group"
            aria-label="Project categories"
            className="mt-6 flex flex-wrap gap-2"
          >
            {availableCategories.map((category) => {
              const isSelected = activeCategory === category;
              const count = categoryCounts[category] ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onCategoryChange(category)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014] hover:text-[#3A1014]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-nums ${
                      isSelected ? 'text-[#E7CBA4]/80' : 'text-[#5C3924]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CURATED EDITORIAL PROJECT GALLERY */}
        {visibleItems.length > 0 ? (
          <div key={`${activeCategory}-${searchQuery}`} data-archive-results>
            {visualItems.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12">
                {visualItems.map((project, index) => {
                  const hasOddLeadSpan = visualItems.length % 2 === 1 && index === 0;
                  const isSingleResult = visualItems.length === 1 || hasOddLeadSpan;
                  const pairIndex =
                    visualItems.length % 2 === 1 && visualItems.length > 1 ? index - 1 : index;
                  const isWideRow = pairIndex % 4 === 0 || pairIndex % 4 === 3;
                  const colSpanClass = isSingleResult
                    ? 'md:col-span-2 lg:col-span-12'
                    : visualItems.length === 2
                  ? 'lg:col-span-6'
                  : isWideRow
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';
              const aspectClass = isSingleResult
                ? 'aspect-[4/3]'
                : isWideRow
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';

              if (project.slug === 'campus-pulse-ai') {
                return (
                  <CampusPulseShowcaseCard
                    key={project.id}
                    project={project}
                    delayMs={(index % 2) * 50}
                    onOpenCaseStudy={onOpenCaseStudy}
                    viewTransitionName={
                      activeTransitionSlug === project.slug ? 'active-project-cover' : undefined
                    }
                  />
                );
              }

              const softwarePdfPortfolio = getSoftwarePdfPortfolioBySlug(project.slug);
              if (softwarePdfPortfolio) {
                const pdfUrl = buildPortfolioAssetUrl(softwarePdfPortfolio.pdfPath);
                const coverPage = getPortfolioCoverPage(softwarePdfPortfolio);
                const previewSrc = buildPortfolioAssetUrl(coverPage.previewUrl);
                const aspectClass = getPortfolioAspectClass(softwarePdfPortfolio.aspectRatio);
                return (
                  <InteractiveTiltCard
                    key={project.id}
                    projectSlug={project.slug}
                    delayMs={(index % 2) * 50}
                    className={`flex flex-col justify-between border border-[#B79E8C]/70 bg-[#FBF6EE] ${colSpanClass}`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                        aria-label={`Open ${softwarePdfPortfolio.title} viewer`}
                        className="block w-full border-b border-[#B79E8C]/55 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                      >
                        <PortfolioFolderCover
                          categoryLabel={softwarePdfPortfolio.softwareName}
                          title={softwarePdfPortfolio.title}
                          tabMeta={`${softwarePdfPortfolio.totalPages}p PDF`}
                          aspectClass={aspectClass}
                          hasAsset={Boolean(previewSrc)}
                          sheetTone="espresso"
                          viewTransitionName={
                            activeTransitionSlug === project.slug
                              ? 'active-project-cover'
                              : undefined
                          }
                        >
                          <img
                            src={previewSrc}
                            alt={coverPage.alt}
                            className="h-full w-full object-contain"
                          />
                        </PortfolioFolderCover>
                      </button>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5C3924]">
                          <span>
                            {softwarePdfPortfolio.softwareName} · {softwarePdfPortfolio.categoryLabel}
                          </span>
                          <span className="font-mono text-[#5B0F1A]">
                            {softwarePdfPortfolio.totalPages} Pages
                          </span>
                        </div>

                        <h4 className="mt-2 font-serif text-2xl font-semibold text-[#3A1014]">
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                            className="text-left underline-offset-4 hover:underline"
                          >
                            {softwarePdfPortfolio.title}
                          </button>
                        </h4>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#422515] sm:text-base">
                          {project.shortDescription}
                        </p>

                        <dl className="mt-4 space-y-1.5 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Focus: </dt>
                            <dd className="inline">{project.skills.join(' · ')}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Format: </dt>
                            <dd className="inline">
                              {softwarePdfPortfolio.dimensionsLabel} · {softwarePdfPortfolio.fileSizeLabel}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-[#A3713E]/25 px-6 py-4">
                      <MagneticActionWrap>
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                          className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap bg-[#5B0F1A] px-4 py-2 text-xs font-semibold text-[#F7F3EE] transition-colors hover:bg-[#3A1014]"
                        >
                          <span>{softwarePdfPortfolio.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </MagneticActionWrap>

                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap border border-[#5B0F1A] bg-[#F7F3EE] px-3.5 py-2 text-xs font-semibold text-[#5B0F1A] transition-colors hover:bg-[#EFE0C9]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Original PDF</span>
                      </a>

                      <a
                        href={pdfUrl}
                        download={softwarePdfPortfolio.downloadFilename}
                        className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap border border-[#A3713E]/60 bg-[#FBF6EE] px-3.5 py-2 text-xs font-semibold text-[#422515] transition-colors hover:bg-[#EFE0C9]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </InteractiveTiltCard>
                );
              }

              if (project.slug === 'omasra-wellness-centre') {
                return (
                  <InteractiveTiltCard
                    key={project.id}
                    projectSlug={project.slug}
                    delayMs={(index % 2) * 50}
                    className={`flex flex-col justify-between border border-[#B79E8C]/70 bg-[#FBF6EE] ${colSpanClass}`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenConcept?.('omasra-at-the-waterline')}
                        aria-label={`Open ${project.title}`}
                        className="block w-full border-b border-[#B79E8C]/55 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                      >
                        <PortfolioFolderCover
                          categoryLabel={project.primaryCategoryLabel}
                          title={project.title}
                          tabMeta="2 Videos"
                          aspectClass="aspect-[21/9]"
                          hasAsset={true}
                          sheetTone="espresso"
                          viewTransitionName={
                            activeTransitionSlug === project.slug
                              ? 'active-project-cover'
                              : undefined
                          }
                        >
                          <video
                            muted
                            playsInline
                            preload="metadata"
                            aria-label={project.coverAlt}
                            src="/assets/aistudio/concepts/omasra-at-the-waterline.mp4#t=2"
                            className="h-full w-full object-contain"
                          />
                        </PortfolioFolderCover>
                      </button>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5C3924]">
                          <span>{project.primaryCategoryLabel}</span>
                          <span className="text-[#3A1014]">{project.projectTypeLabel}</span>
                        </div>

                        <h4 className="mt-2 font-serif text-2xl font-semibold text-[#3A1014]">
                          <button
                            type="button"
                            onClick={() => onOpenConcept?.('omasra-at-the-waterline')}
                            className="text-left hover:underline underline-offset-4"
                          >
                            {project.title}
                          </button>
                        </h4>

                        <p className="mt-1 text-xs font-semibold text-[#5C3924]">
                          {project.industry} · Role: {project.role}
                        </p>

                        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#422515]">
                          {project.shortDescription}
                        </p>

                        <dl className="mt-4 space-y-1.5 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Project Type: </dt>
                            <dd className="inline">{project.projectTypeLabel}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Focus: </dt>
                            <dd className="inline">{project.skills.join(' · ')}</dd>
                          </div>
                        </dl>

                        <div className="mt-4 space-y-2 border-t border-[#A3713E]/25 pt-4">
                          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C3924]">
                            Video Content (Watch Independently)
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <button
                              type="button"
                              onClick={() => onOpenConcept?.('omasra-at-the-waterline')}
                              aria-label="Open Video 01: At the Waterline — OMASRA Wellness Centre"
                              className="flex items-center justify-between gap-2 border border-[#3A1014] bg-[#3A1014] px-3.5 py-2.5 text-left text-xs font-semibold text-[#E7CBA4] transition-colors hover:bg-[#4E181D]"
                            >
                              <span className="min-w-0">
                                <span className="block text-[10px] uppercase tracking-[0.1em] text-[#E7CBA4]/80">
                                  Video 01 · 55.5s
                                </span>
                                <span className="block truncate">At the Waterline</span>
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              onClick={() => onOpenConcept?.('omasra-a-page-of-quiet')}
                              aria-label="Open Video 02: A Page of Quiet (Salt Therapy) — OMASRA Wellness Centre"
                              className="flex items-center justify-between gap-2 border border-[#3A1014] bg-[#F7EFE2] px-3.5 py-2.5 text-left text-xs font-semibold text-[#3A1014] transition-colors hover:bg-[#E7CBA4]"
                            >
                              <span className="min-w-0">
                                <span className="block text-[10px] uppercase tracking-[0.1em] text-[#5C3924]">
                                  Video 02 · Salt Therapy
                                </span>
                                <span className="block truncate">A Page of Quiet</span>
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InteractiveTiltCard>
                );
              }

              if (project.smmBrandSeriesSlug) {
                const brandVideos = getSmmBrandProjectVideos(project.smmBrandSeriesSlug);
                const leadVideo = brandVideos[0];
                const isFourByFive = leadVideo?.aspectRatio === '4:5';
                const previewSecond =
                  leadVideo?.slug === 'a-shade-in-the-dark'
                    ? 11
                    : leadVideo?.slug === 'before-the-first-twirl'
                      ? 3
                      : leadVideo?.slug === 'pleat-by-pleat'
                        ? 16
                        : leadVideo?.slug === 'blush-in-motion'
                          ? 5
                          : leadVideo?.slug === 'a-second-look-at-the-flowers'
                            ? 9
                            : leadVideo?.slug === 'inside-the-carved-box'
                              ? 20
                              : leadVideo?.slug === 'follow-the-lines'
                                ? 2
                                : 2;
                const brandHref = `${import.meta.env.BASE_URL}?project=${encodeURIComponent(project.slug)}`;
                const videoHref = leadVideo
                  ? `${import.meta.env.BASE_URL}?project=${encodeURIComponent(project.slug)}&video=${encodeURIComponent(leadVideo.slug)}`
                  : brandHref;

                return (
                  <InteractiveTiltCard
                    key={project.id}
                    projectSlug={project.slug}
                    delayMs={(index % 2) * 50}
                    className={`flex flex-col justify-between border border-[#B79E8C]/70 bg-[#FBF6EE] ${colSpanClass}`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        aria-label={`Open Brand Project: ${project.title}`}
                        className="block w-full border-b border-[#B79E8C]/55 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                      >
                        <PortfolioFolderCover
                          categoryLabel={project.primaryCategoryLabel}
                          title={project.title}
                          tabMeta={`${brandVideos.length} ${brandVideos.length === 1 ? 'Video' : 'Videos'}`}
                          aspectClass="aspect-[4/3]"
                          hasAsset={Boolean(leadVideo)}
                          sheetTone="espresso"
                          viewTransitionName={
                            activeTransitionSlug === project.slug
                              ? 'active-project-cover'
                              : undefined
                          }
                        >
                          {leadVideo && (
                            <div
                              className={`h-full max-h-full overflow-hidden bg-black ${
                                isFourByFive ? 'aspect-[4/5]' : 'aspect-[9/16]'
                              }`}
                            >
                              <video
                                muted
                                playsInline
                                preload="metadata"
                                aria-label={project.coverAlt}
                                src={`${leadVideo.assetPath}#t=${previewSecond}`}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}
                        </PortfolioFolderCover>
                      </button>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5C3924]">
                          <span>{project.primaryCategoryLabel}</span>
                          <span className="text-[#3A1014]">
                            Social Media Management — Shagun Singhal
                          </span>
                        </div>

                        <h4 className="mt-2 font-serif text-2xl font-semibold text-[#3A1014]">
                          <a
                            href={brandHref}
                            onClick={(e) => {
                              if (
                                e.defaultPrevented ||
                                e.button !== 0 ||
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey
                              ) {
                                return;
                              }
                              e.preventDefault();
                              onOpenCaseStudy(project.slug);
                            }}
                            className="text-left hover:underline underline-offset-4"
                          >
                            {project.title}
                          </a>
                        </h4>

                        <p className="mt-1 text-xs font-semibold text-[#5C3924]">
                          {project.industry} · Role: {project.role}
                        </p>

                        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#422515]">
                          {project.shortDescription}
                        </p>

                        {leadVideo && (
                          <p className="mt-3 border-l-2 border-[#A3713E] pl-3 font-serif text-sm italic text-[#3A1014]">
                            “{leadVideo.title}” — {leadVideo.hook}
                          </p>
                        )}

                        <dl className="mt-4 space-y-1.5 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Focus: </dt>
                            <dd className="inline">{project.skills.join(' · ')}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Format: </dt>
                            <dd className="inline">{project.contentFormat ?? project.mediaType}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-[#A3713E]/25 px-6 py-4">
                      {brandVideos.length > 1 ? (
                        <>
                          {brandVideos.map((vid, vidIdx) => {
                            const itemVideoHref = `${import.meta.env.BASE_URL}?project=${encodeURIComponent(project.slug)}&video=${encodeURIComponent(vid.slug)}`;
                            return (
                              <MagneticActionWrap key={vid.id}>
                                <a
                                  href={itemVideoHref}
                                  onClick={(e) => {
                                    if (
                                      e.defaultPrevented ||
                                      e.button !== 0 ||
                                      e.metaKey ||
                                      e.ctrlKey ||
                                      e.shiftKey ||
                                      e.altKey
                                    ) {
                                      return;
                                    }
                                    e.preventDefault();
                                    onOpenCaseStudy(project.slug, { video: vid.slug });
                                  }}
                                  aria-label={`View video: ${vid.title} — ${project.brandName}`}
                                  className={`inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                    vidIdx === 0
                                      ? 'bg-[#3A1014] text-[#E7CBA4] hover:bg-[#4E181D]'
                                      : 'border border-[#3A1014] bg-[#F7EFE2] text-[#3A1014] hover:bg-[#E7CBA4]'
                                  }`}
                                >
                                  <span>View video: {vid.title}</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              </MagneticActionWrap>
                            );
                          })}
                          <a
                            href={brandHref}
                            onClick={(e) => {
                              if (
                                e.defaultPrevented ||
                                e.button !== 0 ||
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey
                              ) {
                                return;
                              }
                              e.preventDefault();
                              onOpenCaseStudy(project.slug);
                            }}
                            aria-label={`Open Brand Project: ${project.brandName}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] transition-colors hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
                          >
                            <span>Open Brand Project</span>
                          </a>
                        </>
                      ) : (
                        <>
                          {leadVideo && (
                            <MagneticActionWrap>
                              <a
                                href={videoHref}
                                onClick={(e) => {
                                  if (
                                    e.defaultPrevented ||
                                    e.button !== 0 ||
                                    e.metaKey ||
                                    e.ctrlKey ||
                                    e.shiftKey ||
                                    e.altKey
                                  ) {
                                    return;
                                  }
                                  e.preventDefault();
                                  onOpenCaseStudy(project.slug, { video: leadVideo.slug });
                                }}
                                aria-label={`View video: ${leadVideo.title} — ${project.brandName}`}
                                className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] transition-colors hover:bg-[#4E181D] whitespace-nowrap shrink-0"
                              >
                                <span>View video</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </MagneticActionWrap>
                          )}

                          <a
                            href={brandHref}
                            onClick={(e) => {
                              if (
                                e.defaultPrevented ||
                                e.button !== 0 ||
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey
                              ) {
                                return;
                              }
                              e.preventDefault();
                              onOpenCaseStudy(project.slug);
                            }}
                            aria-label={`Open Brand Project: ${project.brandName}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] transition-colors hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
                          >
                            <span>Open Brand Project</span>
                          </a>
                        </>
                      )}
                    </div>
                  </InteractiveTiltCard>
                );
              }

              if (isSingleResult) {
                const isPortrait45 = project.aspectRatioHint === '4:5';
                return (
                  <InteractiveTiltCard
                    key={project.id}
                    projectSlug={project.slug}
                    delayMs={0}
                    festiveGlow={Boolean(project.festiveLightReveal)}
                    className={`grid grid-cols-1 border border-[#B79E8C]/70 bg-[#FBF6EE] lg:grid-cols-12 ${colSpanClass}`}
                  >
                    <div className="relative flex w-full items-center justify-center overflow-hidden border-b border-[#B79E8C]/55 bg-[#EFE7DC] p-3 sm:p-5 lg:col-span-6 lg:border-r lg:border-b-0">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        aria-label={`Open case study for ${project.title}`}
                        className={`block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A] ${
                          isPortrait45 ? 'mx-auto max-w-[380px]' : ''
                        }`}
                      >
                        <PortfolioFolderCover
                          categoryLabel={project.primaryCategoryLabel}
                          title={project.title}
                          aspectClass={isPortrait45 ? 'aspect-[4/5]' : aspectClass}
                          hasAsset={projectHasRealCover(project)}
                          sheetTone={isPortrait45 ? 'espresso' : 'ivory'}
                          viewTransitionName={
                            activeTransitionSlug === project.slug
                              ? 'active-project-cover'
                              : undefined
                          }
                        >
                          <ProjectCoverMedia project={project} eager />
                        </PortfolioFolderCover>
                      </button>
                    </div>

                    <div className="flex flex-col justify-between lg:col-span-6">
                      <div className="p-6 sm:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5C3924]">
                          <span>{project.primaryCategoryLabel}</span>
                          <span className="text-[#3A1014]">
                            {project.contentFormat ?? project.mediaType}
                          </span>
                        </div>

                        <h4 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project.slug)}
                            className="text-left hover:underline underline-offset-4"
                          >
                            {project.title}
                          </button>
                        </h4>

                        <p className="mt-1.5 text-xs font-semibold text-[#5C3924]">
                          {project.projectTypeLabel ? `${project.projectTypeLabel} · ` : ''}
                          {project.platform ? `${project.platform} · ` : ''}
                          {project.industry}
                        </p>

                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#422515]">
                          {project.shortDescription}
                        </p>

                        <dl className="mt-5 space-y-1.5 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Category: </dt>
                            <dd className="inline">{project.primaryCategoryLabel}</dd>
                          </div>
                          {project.projectTypeLabel && (
                            <div>
                              <dt className="inline font-semibold text-[#3A1014]">Project Type: </dt>
                              <dd className="inline">{project.projectTypeLabel}</dd>
                            </div>
                          )}
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Content Format: </dt>
                            <dd className="inline">{project.contentFormat ?? project.mediaType}</dd>
                          </div>
                          {project.platform && (
                            <div>
                              <dt className="inline font-semibold text-[#3A1014]">Platform: </dt>
                              <dd className="inline">{project.platform}</dd>
                            </div>
                          )}
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Project Focus: </dt>
                            <dd className="inline">{project.skills.join(', ')}</dd>
                          </div>
                          {project.credit && (
                            <div>
                              <dt className="inline font-semibold text-[#3A1014]">Credit: </dt>
                              <dd className="inline">{project.credit}</dd>
                            </div>
                          )}
                        </dl>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/25 px-6 py-4 sm:px-8">
                        <div className="flex flex-wrap items-center gap-3">
                          <MagneticActionWrap>
                            <button
                              type="button"
                              onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                              aria-label={`${project.ctaLabel ?? 'Explore Case Study'}: ${project.title}`}
                              className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>{project.ctaLabel ?? 'Explore Case Study'}</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </MagneticActionWrap>

                          {project.secondaryCtaLabel && (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenCaseStudy(project.slug, { section: '05', slide: 1 })
                              }
                              aria-label={`${project.secondaryCtaLabel}: ${project.title}`}
                              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014] bg-[#F7EFE2] px-4 py-2 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                            >
                              <Eye className="h-4 w-4" aria-hidden="true" />
                              <span>{project.secondaryCtaLabel}</span>
                            </button>
                          )}

                          {!project.secondaryCtaLabel && (
                            <button
                              type="button"
                              onClick={() => openQuickView(project)}
                              aria-label={`Quick Carousel Preview: ${project.title}`}
                              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Quick Preview</span>
                            </button>
                          )}
                        </div>

                        {project.reelsCollection && (
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project.slug)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C3924] hover:text-[#3A1014]"
                          >
                            <Film className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Vertical Reels</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </InteractiveTiltCard>
                );
              }

              const isPortraitCard = project.aspectRatioHint === '4:5';
              const isSquareCard = project.aspectRatioHint === '1:1';
              return (
                <InteractiveTiltCard
                  key={project.id}
                  projectSlug={project.slug}
                  delayMs={(index % 2) * 50}
                  festiveGlow={Boolean(project.festiveLightReveal)}
                  className={`flex flex-col justify-between border border-[#B79E8C]/70 bg-[#FBF6EE] ${colSpanClass}`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                      aria-label={`Open case study for ${project.title}`}
                      className="block w-full border-b border-[#B79E8C]/55 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A]"
                    >
                      <PortfolioFolderCover
                        categoryLabel={project.primaryCategoryLabel}
                        title={project.title}
                        aspectClass={
                          isSquareCard
                            ? 'aspect-square'
                            : isPortraitCard
                              ? 'aspect-[4/5] max-h-[460px]'
                              : aspectClass
                        }
                        hasAsset={projectHasRealCover(project)}
                        sheetTone={isPortraitCard ? 'espresso' : 'ivory'}
                        viewTransitionName={
                          activeTransitionSlug === project.slug
                            ? 'active-project-cover'
                            : undefined
                        }
                      >
                        <ProjectCoverMedia project={project} eager />
                      </PortfolioFolderCover>
                    </button>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5C3924]">
                        <span>{project.primaryCategoryLabel}</span>
                        <span className="text-[#3A1014]">{project.mediaType}</span>
                      </div>

                      <h4 className="mt-2 font-serif text-2xl font-semibold text-[#3A1014]">
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                          className="text-left hover:underline underline-offset-4"
                        >
                          {project.title}
                        </button>
                      </h4>
                      {project.subtitle && (
                        <p className="mt-1 text-xs font-semibold text-[#5C3924]">
                          {project.subtitle}
                        </p>
                      )}
                      {project.shortDescription && (
                        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#422515]">
                          {project.shortDescription}
                        </p>
                      )}

                      <dl className="mt-4 space-y-1.5 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
                        <div>
                          <dt className="inline font-semibold text-[#3A1014]">Focus: </dt>
                          <dd className="inline">{project.skills.join(' · ')}</dd>
                        </div>
                        {project.platform && (
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Platform: </dt>
                            <dd className="inline">{project.platform}</dd>
                          </div>
                        )}
                        {project.credit && (
                          <div>
                            <dt className="inline font-semibold text-[#3A1014]">Credit: </dt>
                            <dd className="inline">{project.credit}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/25 px-6 py-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <MagneticActionWrap>
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
                          aria-label={`${project.ctaLabel ?? 'Explore Case Study'}: ${project.title}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{project.ctaLabel ?? 'Explore Case Study'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </MagneticActionWrap>

                      {project.secondaryCtaLabel ? (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenCaseStudy(project.slug, { section: '05', slide: 1 })
                          }
                          aria-label={`${project.secondaryCtaLabel}: ${project.title}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014] bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{project.secondaryCtaLabel}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openQuickView(project)}
                          aria-label={`Quick Lightbox: ${project.title}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Lightbox</span>
                        </button>
                      )}
                    </div>

                    {project.slug === 'campus-jecrc-motion' && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenCaseStudy('campus-jecrc-motion', { video: 'gandhi-jayanti' })
                          }
                          className="inline-flex min-h-[36px] items-center gap-1 border border-[#3A1014]/25 bg-[#F7EFE2] px-2.5 py-1 text-[11px] font-semibold text-[#5C3924] hover:border-[#3A1014] hover:text-[#3A1014] transition-colors whitespace-nowrap"
                        >
                          <Film className="h-3 w-3" aria-hidden="true" />
                          <span>Gandhi Jayanti · 5s Silent</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenCaseStudy('campus-jecrc-motion', { video: 'dussehra' })
                          }
                          className="inline-flex min-h-[36px] items-center gap-1 border border-[#3A1014]/25 bg-[#F7EFE2] px-2.5 py-1 text-[11px] font-semibold text-[#5C3924] hover:border-[#3A1014] hover:text-[#3A1014] transition-colors whitespace-nowrap"
                        >
                          <Film className="h-3 w-3" aria-hidden="true" />
                          <span>Happy Dussehra · 11.6s Audio</span>
                        </button>
                      </div>
                    )}

                    {project.reelsCollection && (
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C3924] hover:text-[#3A1014]"
                      >
                        <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Vertical Reels</span>
                      </button>
                    )}
                  </div>
                </InteractiveTiltCard>
              );
            })}
              </div>
            )}

            {textConceptItems.length > 0 && (
              <div
                aria-label="Self-initiated social media concepts"
                data-concept-archive-list
                className={`${visualItems.length > 0 ? 'mt-10' : 'mt-8'} scroll-mt-24`}
              >
                <div className="max-w-3xl pb-4">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                    Shagun Singhal · Social media concepts &amp; copy
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                    Self-initiated concept work in food, café and dining storytelling — text-only
                    index entries opening their standalone concept page.
                  </p>
                </div>

                <ul className="divide-y divide-[#A3713E]/35 border-y border-[#A3713E]/45">
                  {textConceptItems.map((project) => {
                    const href = `${import.meta.env.BASE_URL}?concept=${encodeURIComponent(project.slug)}`;
                    const actionLabel = project.ctaLabel ?? 'View concept';
                    const typeLabel = project.projectTypeLabel ?? 'Self-initiated concept';
                    const handleConceptLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                      if (
                        !onOpenConcept ||
                        e.defaultPrevented ||
                        e.button !== 0 ||
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey
                      ) {
                        return;
                      }
                      e.preventDefault();
                      onOpenConcept(project.slug);
                    };
                    return (
                      <li
                        key={project.id}
                        data-concept-entry={project.slug}
                        className="bg-[#FBF6EE] transition-colors hover:bg-[#F7EFE2]"
                      >
                        <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                              <span className="font-semibold text-[#3A1014]">{typeLabel}</span>
                              <span className="inline-flex items-center gap-2 font-medium text-[#5C3924]">
                                <span aria-hidden="true" className="text-[#A3713E]">
                                  ·
                                </span>
                                <span>{project.industry}</span>
                              </span>
                              {project.creativeConcept && (
                                <span className="inline-flex items-center gap-2 italic text-[#5C3924]">
                                  <span aria-hidden="true" className="not-italic text-[#A3713E]">
                                    ·
                                  </span>
                                  <span>{project.creativeConcept}</span>
                                </span>
                              )}
                            </div>

                            <h4 className="mt-1.5 font-serif text-2xl font-semibold text-[#3A1014]">
                              <a
                                href={href}
                                onClick={handleConceptLinkClick}
                                className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
                              >
                                {project.title}
                              </a>
                            </h4>

                            <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                              {project.shortDescription}
                            </p>

                            <p className="mt-2 text-xs text-[#5C3924]">
                              <span className="font-semibold text-[#3A1014]">Focus: </span>
                              {project.skills.join(' · ')}
                            </p>
                          </div>

                          <a
                            href={href}
                            onClick={handleConceptLinkClick}
                            aria-label={`${actionLabel}: ${project.title}`}
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 border border-[#3A1014] bg-[#3A1014] px-5 py-2.5 text-xs font-semibold text-[#E7CBA4] whitespace-nowrap transition-colors hover:bg-[#4E181D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
                          >
                            <span>{actionLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        ) : isFiltered ? (
          <div className="mt-8 border border-[#A3713E]/45 bg-[#FBF6EE] p-10 text-center">
            <h4 className="font-serif text-2xl font-semibold text-[#3A1014]">
              No matching projects found
            </h4>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#422515]">
              Try clearing your search term or switching back to all curated projects.
            </p>
            <button
              type="button"
              onClick={onResetAll}
              className="mt-5 inline-flex min-h-[44px] items-center bg-[#3A1014] px-6 py-2.5 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
            >
              View All Projects
            </button>
          </div>
        ) : null}

            {/* Load More Pagination Bar */}
            {hasMore && (
              <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-[#A3713E]/30 pt-8">
                <button
                  type="button"
                  onClick={onLoadMore}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#E7CBA4] px-8 py-3 text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] transition-colors"
                >
                  <span>Load More Projects ({remainingCount} remaining)</span>
                </button>
              </div>
            )}
          </>
        )}

        {/* 08 / PROJECTS SECTION CLOSING STATEMENT & OFFICIAL CALLS TO ACTION */}
        <div
          className={`${
            projects.length > 0 ? 'mt-16' : 'mt-10'
          } border border-[#A3713E]/45 bg-[#3A1014] p-8 sm:p-10 text-[#E7CBA4]`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CBA4]/80">
                Shagun Singhal · Multidisciplinary Portfolio
              </p>
              <blockquote className="mt-3 font-serif text-2xl sm:text-3xl font-medium leading-snug text-[#F7EFE2]">
                “Every project begins with a question.
                <br />
                <em className="italic text-[#E7CBA4]">
                  What should people feel, remember and do next?
                </em>
                ”
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
              {projects.length > 0 && (
                <button
                  type="button"
                  onClick={handleExploreMoreProjects}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#E7CBA4]/50 bg-[#311B0E] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#422515] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore More Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <a
                href={PORTFOLIO_DATA.contact.behanceUrl ?? 'https://www.behance.net/shagunsinghal3'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#E7CBA4]/50 bg-[#FBF6EE] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View My Behance</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_DATA.contact.githubUrl ?? 'https://github.com/shagunsinghaljpr'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#E7CBA4]/50 bg-[#FBF6EE] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore My GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <MagneticActionWrap>
                <button
                  type="button"
                  onClick={onLetsWorkTogether}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#E7CBA4] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#F7EFE2] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Let’s Work Together</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </MagneticActionWrap>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Quick View Lightbox */}
      <ProjectLightbox
        items={quickPreviewGallery}
        activeIndex={lightboxIndex}
        onClose={() => {
          setLightboxIndex(null);
          setQuickPreviewProject(null);
        }}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}
