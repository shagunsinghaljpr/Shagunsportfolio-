import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Figma,
  FileText,
  Film,
  Github,
  Globe,
  Layers,
  Maximize2,
  Monitor,
  Palette,
  Share2,
  Smartphone,
  Tablet,
} from 'lucide-react';
import type { ProjectArtworkKey, ProjectCaseStudy, ProjectGalleryItem } from '../data/projectTemplates';
import { getConceptPerformanceScenario } from '../data/conceptPerformanceData';
import { getProjectNeighbors } from '../utils/projectRegistry';
import { resolveUploadedAsset } from '../utils/uploadedAssets';
import { AiWorkflowVisualizer } from './AiWorkflowVisualizer';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { HangrrInstagramShowcase } from './HangrrInstagramShowcase';
import { HospitalityCollectionShowcase } from './HospitalityCollectionShowcase';
import { InstagramCarouselCaseStudy } from './InstagramCarouselCaseStudy';
import { MoodboardGalleryShowcase } from './MoodboardGalleryShowcase';
import { PerspectiveSwitcher } from './PerspectiveSwitcher';
import { ProductMagnifierShowcase } from './ProductMagnifierShowcase';
import { GalleryItemMedia, ProjectCoverMedia } from './ProjectArtwork';
import { ProjectLightbox } from './ProjectLightbox';
import { CreativeWorkShowcase } from './CreativeWorkShowcase';
import { SingleBrandSocialCaseStudy } from './SingleBrandSocialCaseStudy';
import { VerticalReelsGallery } from './VerticalReelsGallery';
import { ZeroWoodHomesCaseStudy } from './ZeroWoodHomesCaseStudy';
import { MeeoowClubCaseStudy } from './MeeoowClubCaseStudy';
import { PranmayaCaseStudy } from './PranmayaCaseStudy';
import { HangrrIndiaCaseStudy } from './HangrrIndiaCaseStudy';
import { RevoraCaseStudy } from './RevoraCaseStudy';
import { ProductAdvertisingCaseStudy } from './ProductAdvertisingCaseStudy';
import { SnackezyCaseStudy } from './SnackezyCaseStudy';
import { VedaTreatCaseStudy } from './VedaTreatCaseStudy';
import { HouseOfAksCaseStudy } from './HouseOfAksCaseStudy';
import { SocialMediaDesignMotionCaseStudy } from './SocialMediaDesignMotionCaseStudy';
import type { SocialMotionProjectSlug } from '../data/socialMediaDesignMotionData';
import { EditorialFourProjectsView } from './EditorialFourProjectsView';
import { EDITORIAL_FOUR_SLUGS, type EditorialFourSlug } from '../data/editorialFourProjectsData';
import { SoftwarePdfPortfolioView } from './SoftwarePdfPortfolioView';
import { getSoftwarePdfPortfolioBySlug } from '../data/softwarePdfPortfoliosData';

const SOCIAL_MOTION_SLUGS = new Set<SocialMotionProjectSlug>([
  'tell-a-tale-food',
  'lyef-meta-rebalance',
  'interiors-social-designs',
  'campus-jecrc-motion',
]);

interface ProjectCaseStudyViewProps {
  project: ProjectCaseStudy;
  allPublishedProjects: ProjectCaseStudy[];
  initialSection?: '01' | '05' | null;
  initialSlide?: number;
  initialVideoSlug?: string | null;
  onBackToProjects: () => void;
  onBackToSocialMedia?: () => void;
  onSelectProject: (
    slug: string,
    options?: { section?: '01' | '05'; slide?: number; video?: string | null },
  ) => void;
  onLetsWorkTogether: () => void;
}

export function ProjectCaseStudyView({
  project,
  allPublishedProjects,
  initialSection = null,
  initialSlide = 1,
  initialVideoSlug = null,
  onBackToProjects,
  onBackToSocialMedia,
  onSelectProject,
  onLetsWorkTogether,
}: ProjectCaseStudyViewProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryDirection, setGalleryDirection] = useState<'next' | 'prev'>('next');
  const [lightboxItemsOverride, setLightboxItemsOverride] = useState<ProjectGalleryItem[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setGalleryIndex(0);
    setGalleryDirection('next');
    setLightboxIndex(null);
    setLightboxItemsOverride(null);
    setDeviceMode('desktop');
    if (initialSection !== '05') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [project.slug, initialSection]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { previous, next, related } = useMemo(
    () => getProjectNeighbors(allPublishedProjects, project.slug, 3),
    [allPublishedProjects, project.slug],
  );

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return `?project=${project.slug}`;
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.slug);
    url.searchParams.delete('section');
    url.searchParams.delete('slide');
    url.hash = '';
    return url.toString();
  }, [project.slug]);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleShareProject = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${project.title} — Shagun Singhal`,
          text: project.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to clipboard copy smoothly
      }
    }
    await handleCopyLink();
    setShareFeedback('Link copied for sharing');
    window.setTimeout(() => setShareFeedback(null), 2400);
  };

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Ignore sandbox permissions
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const gallery = project.gallery;
  const activeGalleryItem = gallery[galleryIndex] ?? gallery[0];

  const openSingleAssetFullscreen = (
    assetFile: string,
    artworkKey: ProjectArtworkKey | undefined,
    title: string,
  ) => {
    setLightboxItemsOverride([
      {
        id: `inspect-${assetFile}`,
        title,
        caption: `Complete original format view (${assetFile})`,
        assetFileName: assetFile,
        artworkKey,
      },
    ]);
    setLightboxIndex(0);
  };

  if (project.slug === 'pranmaya') {
    return (
      <PranmayaCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'revora') {
    return (
      <RevoraCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'product-advertising') {
    return (
      <ProductAdvertisingCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'snackezy') {
    return (
      <SnackezyCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'veda-treat') {
    return (
      <VedaTreatCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'house-of-aks') {
    return (
      <HouseOfAksCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'hangrr-india') {
    return (
      <HangrrIndiaCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (project.slug === 'meeoow-club') {
    return (
      <MeeoowClubCaseStudy
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (SOCIAL_MOTION_SLUGS.has(project.slug as SocialMotionProjectSlug)) {
    return (
      <SocialMediaDesignMotionCaseStudy
        projectSlug={project.slug as SocialMotionProjectSlug}
        initialVideoSlug={initialVideoSlug}
        onSelectProject={onSelectProject}
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  if (EDITORIAL_FOUR_SLUGS.has(project.slug as EditorialFourSlug)) {
    return (
      <EditorialFourProjectsView
        projectSlug={project.slug as EditorialFourSlug}
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  const softwarePdfPortfolio = getSoftwarePdfPortfolioBySlug(project.slug);
  if (softwarePdfPortfolio) {
    return (
      <SoftwarePdfPortfolioView
        portfolio={softwarePdfPortfolio}
        onBackToProjects={onBackToProjects}
        onLetsWorkTogether={onLetsWorkTogether}
      />
    );
  }

  return (
    <div
      key={project.slug}
      className="animate-case-study-enter min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]"
    >
      {/* Top Action Bar + Case Study Scroll Progress Line */}
      <div className="relative z-30 border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-[#A3713E]/20"
        >
          <div
            style={{
              transform: `scaleX(${scrollProgress})`,
              transformOrigin: 'left center',
            }}
            className="h-full w-full bg-[#3A1014]"
          />
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy Project Link"
              className="btn-press inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Copy Project Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShareProject}
              aria-label="Share Project"
              className="btn-press inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{shareFeedback ?? 'Share Project'}</span>
            </button>

            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Editorial Header */}
      <header className="border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div
          className={`mx-auto max-w-6xl px-5 sm:px-8 ${
            project.singleBrandCaseStudy ||
            project.creativeWorkShowcase ||
            project.zeroWoodHomesCaseStudy
              ? 'py-4 sm:py-5'
              : 'py-12 lg:py-16'
          }`}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div
              className={
                project.singleBrandCaseStudy ||
                project.creativeWorkShowcase ||
                project.zeroWoodHomesCaseStudy
                  ? 'lg:col-span-12'
                  : 'lg:col-span-6'
              }
            >
              <p className="text-xs font-semibold text-[#5C3924]">
                {project.creativeWorkShowcase
                  ? `${project.creativeWorkShowcase.projectType} · ${project.industry} · ${project.creativeWorkShowcase.platform}`
                  : project.zeroWoodHomesCaseStudy
                    ? `${project.zeroWoodHomesCaseStudy.brandCredit} · ${project.industry} · ${project.platform}`
                    : `${project.conceptStatus} · ${project.industry} · ${project.creditOrigin}`}
              </p>
              <div
                className={
                  project.singleBrandCaseStudy ||
                  project.creativeWorkShowcase ||
                  project.zeroWoodHomesCaseStudy
                    ? 'mt-1.5 flex flex-wrap items-baseline justify-between gap-3'
                    : ''
                }
              >
                <div>
                  <h1
                    className={`font-serif font-semibold leading-tight text-[#3A1014] ${
                      project.singleBrandCaseStudy ||
                      project.creativeWorkShowcase ||
                      project.zeroWoodHomesCaseStudy
                        ? 'mt-0 text-3xl sm:text-4xl'
                        : 'mt-2 text-3xl sm:text-5xl'
                    }`}
                  >
                    {project.title}
                  </h1>
                  {project.subtitle && (
                    <p
                      className={`font-serif italic text-[#5C3924] ${
                        project.singleBrandCaseStudy ||
                        project.creativeWorkShowcase ||
                        project.zeroWoodHomesCaseStudy
                          ? 'mt-0.5 text-lg'
                          : 'mt-1.5 text-xl'
                      }`}
                    >
                      {project.subtitle}
                    </p>
                  )}
                </div>
                {(project.singleBrandCaseStudy ||
                  project.creativeWorkShowcase ||
                  project.zeroWoodHomesCaseStudy) &&
                  project.links.behanceUrl && (
                  <a
                    href={project.links.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-[#3A1014] bg-[#F7EFE2] px-4 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View My Behance</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
              {project.shortDescription && (
                <p
                  className={`max-w-3xl leading-relaxed text-[#422515] ${
                    project.singleBrandCaseStudy ||
                    project.creativeWorkShowcase ||
                    project.zeroWoodHomesCaseStudy
                      ? 'mt-2 text-sm sm:text-base'
                      : 'mt-3 text-base sm:text-[17px]'
                  }`}
                >
                  {project.shortDescription}
                </p>
              )}

              <dl
                className={`grid grid-cols-1 gap-3 border-y border-[#A3713E]/30 text-sm sm:grid-cols-2 ${
                  project.singleBrandCaseStudy ||
                  project.creativeWorkShowcase ||
                  project.zeroWoodHomesCaseStudy
                    ? 'mt-3 py-2.5 lg:grid-cols-4'
                    : 'mt-5 py-3.5'
                }`}
              >
                {project.singleBrandCaseStudy ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Portfolio Focus
                    </dt>
                    <dd className="mt-1 font-medium text-[#3A1014]">
                      {project.singleBrandCaseStudy.focusSummary}
                    </dd>
                  </div>
                ) : (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      My Role &amp; Contribution
                    </dt>
                    <dd className="mt-1 font-medium text-[#3A1014]">{project.role}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    Tools &amp; Disciplines
                  </dt>
                  <dd className="mt-1 font-medium text-[#3A1014]">
                    {project.tools.join(' · ')}
                  </dd>
                </div>
                {project.platform && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Platform &amp; Project Type
                    </dt>
                    <dd className="mt-1 font-medium text-[#3A1014]">
                      {project.platform}
                      {project.projectTypeLabel ? ` · ${project.projectTypeLabel}` : ''}
                    </dd>
                  </div>
                )}
                {project.contentFormat && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      Content Format
                    </dt>
                    <dd className="mt-1 font-medium text-[#3A1014]">{project.contentFormat}</dd>
                  </div>
                )}
              </dl>

              {project.reviewFlag && (
                <div className="mt-4 flex items-start gap-2.5 border border-[#A3713E]/50 bg-[#EFE0C9]/70 p-3.5 text-xs text-[#3A1014]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A3713E]" aria-hidden="true" />
                  <p className="leading-relaxed">{project.reviewFlag}</p>
                </div>
              )}

              {/* Profile & Action Buttons */}
              {(project.links.liveUrl ||
                project.links.githubUrl ||
                (!(project.singleBrandCaseStudy || project.creativeWorkShowcase) &&
                  project.links.behanceUrl) ||
                project.links.figmaUrl) && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.links.liveUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        if (project.links.inPageAnchor) {
                          onBackToProjects();
                          window.setTimeout(() => {
                            document
                              .querySelector(project.links.inPageAnchor!)
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }, 80);
                        } else {
                          window.location.assign(project.links.liveUrl!);
                        }
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>View Live Website</span>
                    </button>
                  )}

                  {project.links.githubUrl && (
                    <a
                      href={project.links.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#E7CBA4] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Explore My GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {!(
                    project.singleBrandCaseStudy ||
                    project.creativeWorkShowcase ||
                    project.zeroWoodHomesCaseStudy
                  ) &&
                    project.links.behanceUrl && (
                    <a
                      href={project.links.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#F7EFE2] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View My Behance</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.links.figmaUrl && (
                    <a
                      href={project.links.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014]/40 bg-[#F7EFE2] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Figma className="h-4 w-4" aria-hidden="true" />
                      <span>Figma Prototype</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Hero Cover Plate (omitted when carousel sits first without duplication) */}
            {!(
              project.singleBrandCaseStudy ||
              project.creativeWorkShowcase ||
              project.zeroWoodHomesCaseStudy
            ) && (
              <div className="lg:col-span-6">
                {project.aspectRatioHint === '4:5' ? (
                  <div
                    style={{ viewTransitionName: 'active-project-cover' }}
                    className="mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden border border-[#B79E8C]/70 bg-[#3B2A24] shadow-md"
                  >
                    <ProjectCoverMedia project={project} eager />
                  </div>
                ) : (
                  <div
                    style={{ viewTransitionName: 'active-project-cover' }}
                    className={`aspect-[4/3] overflow-hidden border border-[#B79E8C]/70 bg-[#F7F3EE] shadow-md ${
                      project.festiveLightReveal ? 'festive-diwali-aura' : ''
                    }`}
                  >
                    <ProjectCoverMedia project={project} eager />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Case Study Body */}
      <div
        className={`mx-auto max-w-6xl space-y-12 px-5 sm:px-8 ${
          project.singleBrandCaseStudy ||
          project.creativeWorkShowcase ||
          project.zeroWoodHomesCaseStudy
            ? 'py-5 sm:py-6 lg:py-7'
            : 'py-14 lg:py-20'
        }`}
      >
        {project.slug === 'meeoow-club' ? (
          <MeeoowClubCaseStudy
            onBackToProjects={onBackToProjects}
            onLetsWorkTogether={onLetsWorkTogether}
          />
        ) : project.zeroWoodHomesCaseStudy ? (
          <ZeroWoodHomesCaseStudy
            key={project.slug}
            data={project.zeroWoodHomesCaseStudy}
            projectSlug={project.slug}
            initialSection={initialSection}
            initialSlide={initialSlide}
            onBackToSocialMedia={onBackToSocialMedia ?? onBackToProjects}
            onLetsWorkTogether={onLetsWorkTogether}
          />
        ) : project.creativeWorkShowcase ? (
          <CreativeWorkShowcase
            key={project.slug}
            data={project.creativeWorkShowcase}
            projectTitle={project.title}
            projectSlug={project.slug}
            initialSection={initialSection}
            initialSlide={initialSlide}
            onLetsWorkTogether={onLetsWorkTogether}
          />
        ) : project.singleBrandCaseStudy ? (
          <SingleBrandSocialCaseStudy
            key={project.slug}
            data={project.singleBrandCaseStudy}
            projectTitle={project.title}
            projectSlug={project.slug}
            initialSection={initialSection}
            initialSlide={initialSlide}
            onLetsWorkTogether={onLetsWorkTogether}
          />
        ) : project.carouselCaseStudy ? (
          <InstagramCarouselCaseStudy
            data={project.carouselCaseStudy}
            projectTitle={project.title}
            performanceScenario={
              project.conceptStatus === 'Self-Initiated Concept'
                ? getConceptPerformanceScenario(project.slug) ?? undefined
                : undefined
            }
          />
        ) : (
          <>
            {/* SECTION 17 SIGNATURE FEATURE: ONE PROJECT. MULTIPLE PERSPECTIVES. */}
            {project.perspectives && project.perspectives.length > 0 && (
              <PerspectiveSwitcher perspectives={project.perspectives} projectTitle={project.title} />
            )}

            {/* PROJECT-SPECIFIC BESPOKE INTERACTIVE EXPERIENCE MODULES */}
        {project.hospitalityCollection && (
          <HospitalityCollectionShowcase
            data={project.hospitalityCollection}
            onInspectAsset={openSingleAssetFullscreen}
          />
        )}

        {project.instagramFocusShowcase && (
          <HangrrInstagramShowcase
            data={project.instagramFocusShowcase}
            onOpenFullscreen={() => {
              setLightboxItemsOverride(null);
              setLightboxIndex(0);
            }}
          />
        )}

        {project.productMagnifierShowcase && (
          <ProductMagnifierShowcase data={project.productMagnifierShowcase} />
        )}

        {project.moodboardCollection && (
          <MoodboardGalleryShowcase
            data={project.moodboardCollection}
            onSelectFullscreenIndex={(idx) => {
              setLightboxItemsOverride(null);
              setLightboxIndex(idx);
            }}
          />
        )}

        {project.reelsCollection && (
          <section
            aria-label="Vertical Reels Video Gallery"
            className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
          >
            <div className="mb-6 border-b border-[#A3713E]/30 pb-4">
              <div className="flex items-center gap-2">
                <Film className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                  18 · Interactive Vertical Reels Showcase
                </h2>
              </div>
            </div>
            <VerticalReelsGallery
              reels={project.reelsCollection.reels}
              reviewNote={project.reelsCollection.reviewNote}
            />
          </section>
        )}

        {/* Adaptive 01–09 Structured Narrative (Only Populated Fields Rendered) */}
        <section aria-label="Project Narrative" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
            <p className="text-xs font-semibold text-[#5C3924]">01 · Project Overview</p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
              {project.overview}
            </p>
          </div>

          {project.brandIntroduction && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">02 · Brand Introduction</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.brandIntroduction}
              </p>
            </div>
          )}

          {project.roleContribution && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">03 · My Role &amp; Contribution</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.roleContribution}
              </p>
            </div>
          )}

          {project.projectType && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">04 · Project Type</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.projectType}
              </p>
            </div>
          )}

          {project.designBrief && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">05 · Design Brief</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.designBrief}
              </p>
            </div>
          )}

          {project.marketingObjective && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">06 · Marketing Objective</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.marketingObjective}
              </p>
            </div>
          )}

          {project.targetAudience && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">07 · Target Audience</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.targetAudience}
              </p>
            </div>
          )}

          {project.problemStatement && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">08 · Problem Identification</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.problemStatement}
              </p>
            </div>
          )}

          {project.creativeConcept && (
            <div className="border border-[#A3713E]/35 bg-[#3A1014] p-6 text-[#E7CBA4]">
              <p className="text-xs font-semibold text-[#E7CBA4]/80">09 · Creative Concept</p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed">
                {project.creativeConcept}
              </p>
            </div>
          )}
        </section>

        {/* 10 · Inspiration & 13–14 Strategy & Process */}
        {(project.inspirationMoodboard || project.strategy || project.designProcess) && (
          <section className="grid grid-cols-1 gap-6 border-t border-[#A3713E]/30 pt-10 md:grid-cols-2">
            {project.inspirationMoodboard && (
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
                <p className="text-xs font-semibold text-[#5C3924]">10 · Inspiration &amp; Moodboard</p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                  {project.inspirationMoodboard}
                </p>
              </div>
            )}

            {project.strategy && (
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
                <p className="text-xs font-semibold text-[#5C3924]">13 · Content Strategy</p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                  {project.strategy}
                </p>
              </div>
            )}

            {project.designProcess && (
              <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 md:col-span-2">
                <p className="text-xs font-semibold text-[#5C3924]">14 · Design Process</p>
                <ul className="mt-3 space-y-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                  {project.designProcess.map((step) => (
                    <li key={step}>— {step}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* 11–12 Interactive Colour Palette & Typography Specimens */}
        {(project.colorPalette || project.typography) && (
          <section
            aria-label="Colour Palette and Typography"
            className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
          >
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                11–12 · Interactive Colour Palette &amp; Typography
              </h2>
            </div>

            {project.colorPalette && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {project.colorPalette.map((swatch) => (
                  <button
                    key={swatch.hex + swatch.name}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="group border border-[#A3713E]/35 bg-[#F7EFE2] p-3 text-left transition-colors hover:border-[#3A1014]"
                  >
                    <div
                      className="h-16 w-full border border-[#3A1014]/20 transition-transform duration-200 group-hover:scale-[1.02]"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="mt-2.5 flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-[#3A1014]">{swatch.name}</span>
                      <span className="font-mono text-[11px] font-semibold text-[#5C3924]">
                        {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#422515]">
                      {swatch.usage}
                    </p>
                  </button>
                ))}
              </div>
            )}

            {project.typography && (
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#A3713E]/25 pt-6 md:grid-cols-2">
                {project.typography.map((spec) => (
                  <div key={spec.role} className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5">
                    <p className="text-xs font-semibold text-[#5C3924]">
                      {spec.role} · {spec.family}
                    </p>
                    <p
                      className={`mt-2 text-2xl font-semibold text-[#3A1014] ${
                        spec.family.toLowerCase().includes('playfair') ? 'font-serif' : 'font-sans'
                      }`}
                    >
                      {spec.sample}
                    </p>
                    <p className="mt-2 text-xs text-[#422515]">{spec.styleNote}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Customer Persona & Digital Marketing Funnel when provided */}
        {project.marketingFunnel && (
          <section
            aria-labelledby="marketing-funnel-heading"
            className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-2 border-b border-[#A3713E]/30 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
                  Persona &amp; Full-Funnel Marketing Architecture
                </p>
                <h2
                  id="marketing-funnel-heading"
                  className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
                >
                  Target Persona: {project.marketingFunnel.personaName}
                </h2>
              </div>
            </div>

            <p className="mt-4 border-l-2 border-[#A3713E] pl-4 text-sm sm:text-base leading-relaxed text-[#422515]">
              {project.marketingFunnel.personaSummary}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { stage: '01 · Awareness', copy: project.marketingFunnel.awareness },
                { stage: '02 · Consideration', copy: project.marketingFunnel.consideration },
                { stage: '03 · Conversion', copy: project.marketingFunnel.conversion },
                { stage: '04 · Retention', copy: project.marketingFunnel.retention },
              ].map((step) => (
                <div
                  key={step.stage}
                  className="border border-[#A3713E]/30 bg-[#F7EFE2] p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    {step.stage}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#422515]">{step.copy}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 16–17 Interactive Artwork Gallery Carousel + Fullscreen Lightbox */}
        {gallery.length > 0 && (
          <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/25 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#5C3924]">
                  16–17 · Final Designs &amp; Full-Format Lightbox
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#3A1014]">
                  {activeGalleryItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxItemsOverride(null);
                  setLightboxIndex(galleryIndex);
                }}
                className="btn-press inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Expand Fullscreen</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="overflow-hidden border border-[#A3713E]/35 bg-[#EFE0C9] lg:col-span-8">
                <div
                  key={activeGalleryItem.id}
                  className={`aspect-[4/3] w-full ${
                    galleryDirection === 'next' ? 'animate-slide-next' : 'animate-slide-prev'
                  }`}
                >
                  <GalleryItemMedia item={activeGalleryItem} />
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-5 lg:col-span-4">
                <div>
                  <p className="text-xs font-semibold text-[#5C3924] tabular-nums">
                    Artwork {galleryIndex + 1} / {gallery.length}
                  </p>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                    {activeGalleryItem.caption}
                  </p>
                  {activeGalleryItem.attribution && (
                    <p className="mt-2 text-xs font-medium text-[#5C3924]">
                      {activeGalleryItem.attribution}
                    </p>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="space-y-4">
                    <div
                      role="tablist"
                      aria-label="Gallery slides"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {gallery.map((item, idx) => {
                        const isActive = idx === galleryIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`View slide ${idx + 1}: ${item.title}`}
                            onClick={() => {
                              setGalleryDirection(idx >= galleryIndex ? 'next' : 'prev');
                              setGalleryIndex(idx);
                            }}
                            className={`h-2 rounded-full transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A] ${
                              isActive
                                ? 'w-7 bg-[#5B0F1A]'
                                : 'w-2 bg-[#B79E8C]/70 hover:bg-[#6B4E42]'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryDirection('prev');
                          setGalleryIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
                        }}
                        aria-label="Previous gallery frame"
                        className="btn-press inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryDirection('next');
                          setGalleryIndex((prev) => (prev + 1) % gallery.length);
                        }}
                        aria-label="Next gallery frame"
                        className="btn-press inline-flex min-h-[44px] items-center gap-1 border border-[#3A1014]/35 bg-[#F7EFE2] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4]"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Before & After Comparison Slider when provided */}
        {project.beforeAfter && <BeforeAfterSlider data={project.beforeAfter} />}

        {/* Web Engineering Device Switcher when WebDevModule exists */}
        {project.webDevModule && (
          <section className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/25 pb-4">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#A3713E]" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-[#3A1014]">
                  Responsive Viewport Architecture Preview
                </h2>
              </div>

              <div
                role="group"
                aria-label="Preview responsive viewport"
                className="inline-flex border border-[#3A1014]/30 bg-[#F7EFE2] p-1"
              >
                {[
                  { id: 'desktop', label: 'Desktop', Icon: Monitor },
                  { id: 'tablet', label: 'Tablet', Icon: Tablet },
                  { id: 'mobile', label: 'Mobile', Icon: Smartphone },
                ].map(({ id, label, Icon }) => {
                  const active = deviceMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDeviceMode(id as 'desktop' | 'tablet' | 'mobile')}
                      className={`btn-press inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#3A1014] text-[#E7CBA4]'
                          : 'text-[#422515] hover:text-[#3A1014]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-center bg-[#EFE0C9]/70 p-4 sm:p-6">
              <div
                key={deviceMode}
                className={`animate-perspective-fade w-full border border-[#3A1014]/45 bg-[#FBF6EE] shadow-md transition-all duration-300 ${
                  deviceMode === 'desktop'
                    ? 'max-w-3xl'
                    : deviceMode === 'tablet'
                      ? 'max-w-md'
                      : 'max-w-[300px]'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#A3713E]/30 bg-[#3A1014] px-3 py-2 text-[11px] font-medium text-[#E7CBA4]">
                  <span className="truncate">{project.webDevModule.mockupUrlLabel}</span>
                  <span className="uppercase">{deviceMode}</span>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <ProjectCoverMedia project={project} />
                </div>
                <div className="border-t border-[#A3713E]/25 p-3 text-xs text-[#422515]">
                  {deviceMode === 'desktop'
                    ? project.webDevModule.desktopSummary
                    : deviceMode === 'tablet'
                      ? project.webDevModule.tabletSummary
                      : project.webDevModule.mobileSummary}
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#3A1014]">Technology Stack &amp; Features</h3>
                <p className="mt-1 text-xs font-medium text-[#5C3924]">
                  {project.webDevModule.techStack.join(' · ')}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#422515]">
                  {project.webDevModule.features.map((feat) => (
                    <li key={feat}>— {feat}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 text-sm text-[#422515]">
                <div>
                  <strong className="text-[#3A1014]">Architecture: </strong>
                  {project.webDevModule.frontendBackend}
                </div>
                <div>
                  <strong className="text-[#3A1014]">Data Layer: </strong>
                  {project.webDevModule.databaseApi}
                </div>
                <div>
                  <strong className="text-[#3A1014]">Engineering Trade-off: </strong>
                  {project.webDevModule.challenges}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Interactive 6-Stage AI Module (Section 12) */}
        {project.aiModule && <AiWorkflowVisualizer data={project.aiModule} />}

        {/* Attached PDF Documents Card */}
        {project.pdfDocuments && project.pdfDocuments.length > 0 && (
          <section className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
            <p className="text-xs font-semibold text-[#5C3924]">Presentation &amp; PDF Documentation</p>
            <div className="mt-3 space-y-3">
              {project.pdfDocuments.map((doc) => {
                const resolvedDoc = resolveUploadedAsset(doc.assetFileName);
                const docUrl = resolvedDoc.url ?? doc.url;
                return (
                  <div
                    key={doc.title}
                    className="flex flex-wrap items-center justify-between gap-4 border border-[#A3713E]/25 bg-[#F7EFE2] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="mt-0.5 h-5 w-5 text-[#3A1014]" aria-hidden="true" />
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#3A1014]">{doc.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#422515]">{doc.summary}</p>
                      </div>
                    </div>
                    {docUrl && (
                      <a
                        href={docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-4 py-2 text-xs font-semibold text-[#E7CBA4]"
                      >
                        <span>Open PDF</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 15, 19, 20 Tools Details, Honest Outcomes & Key Learnings */}
        <section className="grid grid-cols-1 gap-6 border-t border-[#A3713E]/35 pt-10 md:grid-cols-2">
          {project.toolsUsedDetails && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">15 · Tools &amp; Technologies Used</p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#422515]">
                {project.toolsUsedDetails.map((item) => (
                  <li key={item.tool}>
                    <strong className="text-[#3A1014]">{item.tool}: </strong>
                    {item.purpose}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.resultsOutcomes && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6">
              <p className="text-xs font-semibold text-[#5C3924]">19 · Results &amp; Scope Transparency</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {project.resultsOutcomes}
              </p>
            </div>
          )}

          {project.keyLearnings && (
            <div className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6 md:col-span-2">
              <p className="text-xs font-semibold text-[#5C3924]">20 · Key Learnings</p>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#422515]">
                {project.keyLearnings.map((learning) => (
                  <li key={learning}>— {learning}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
          </>
        )}

        {/* Previous & Next Project Navigation (Rendered when other published works exist) */}
        {(previous || next) && (
          <nav
            aria-label="Case study pagination"
            className="grid grid-cols-1 gap-4 border-y border-[#A3713E]/35 py-8 sm:grid-cols-2"
          >
            {previous && (
              <button
                type="button"
                onClick={() => onSelectProject(previous.slug)}
                className="group border border-[#A3713E]/40 bg-[#FBF6EE] p-5 text-left transition-colors hover:border-[#3A1014]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C3924]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span className="mt-1 block font-serif text-xl font-semibold text-[#3A1014] group-hover:underline">
                  {previous.title}
                </span>
              </button>
            )}

            {next && (
              <button
                type="button"
                onClick={() => onSelectProject(next.slug)}
                className="group border border-[#A3713E]/40 bg-[#FBF6EE] p-5 text-left sm:text-right transition-colors hover:border-[#3A1014]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C3924]">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 block font-serif text-xl font-semibold text-[#3A1014] group-hover:underline">
                  {next.title}
                </span>
              </button>
            )}
          </nav>
        )}

        {/* Related Projects */}
        {related.length > 0 && (
          <section aria-labelledby="related-projects-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="related-projects-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Related Works
              </h2>
              <button
                type="button"
                onClick={onBackToProjects}
                className="text-xs sm:text-sm font-semibold text-[#3A1014] underline underline-offset-4"
              >
                Explore More Projects
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE]"
                >
                  <div>
                    <div
                      className={`aspect-[4/3] overflow-hidden border-b border-[#A3713E]/25 ${
                        item.aspectRatioHint === '4:5' ? 'bg-[#241A16]' : 'bg-[#EFE0C9]'
                      }`}
                    >
                      <ProjectCoverMedia project={item} />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold text-[#5C3924]">
                        {item.industry}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="border-t border-[#A3713E]/25 px-5 py-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(item.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Closing Contact & Navigation Callout */}
        <section className="border border-[#A3713E]/45 bg-[#311B0E] p-8 text-[#E7CBA4]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Every project begins with a question.
              </h2>
              <p className="mt-2 font-serif text-lg italic text-[#F7EFE2]/90">
                What should people feel, remember and do next?
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={onBackToProjects}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#E7CBA4]/50 bg-[#3A1014] px-5 py-3 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Projects</span>
              </button>

              {allPublishedProjects.length > 1 && (
                <button
                  type="button"
                  onClick={onBackToProjects}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#E7CBA4]/50 bg-[#FBF6EE] px-5 py-3 text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] transition-colors"
                >
                  <span>Explore Other Projects</span>
                </button>
              )}

              <button
                type="button"
                onClick={onLetsWorkTogether}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#E7CBA4] px-6 py-3 text-sm font-semibold text-[#3A1014] hover:bg-[#F7EFE2] transition-colors"
              >
                <span>Let’s Work Together</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <ProjectLightbox
        items={lightboxItemsOverride ?? gallery}
        activeIndex={lightboxIndex}
        onClose={() => {
          setLightboxIndex(null);
          setLightboxItemsOverride(null);
        }}
        onSelectIndex={(idx) => {
          setLightboxIndex(idx);
          if (!lightboxItemsOverride) {
            setGalleryIndex(idx);
          }
        }}
      />
    </div>
  );
}
