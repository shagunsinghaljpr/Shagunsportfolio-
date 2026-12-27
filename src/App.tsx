import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { AboutSkillsTools } from './components/AboutSkillsTools';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { WorkShowcase } from './components/WorkShowcase';
import { StrategyAndReporting } from './components/StrategyAndReporting';
import { ProjectCaseStudyView } from './components/ProjectCaseStudyView';
import { ConceptWorkDetailView } from './components/ConceptWorkDetailView';
import {
  CONCEPT_WORK_ENTRIES,
  resolveConceptWorkEntries,
} from './data/conceptWorkData';
import { PROJECTS_REGISTRY } from './data/projectsData';
import type { ProjectCategory } from './data/projectTemplates';
import { useEditorialPageReveals } from './utils/editorialMotion';
import { getPublishedProjects } from './utils/projectRegistry';
import { resolveFirstAvailableAsset } from './utils/uploadedAssets';

function readProjectRouteFromLocation(): {
  slug: string | null;
  conceptSlug: string | null;
  section: '01' | '05' | null;
  slide: number;
} {
  if (typeof window === 'undefined') {
    return { slug: null, conceptSlug: null, section: null, slide: 1 };
  }
  const params = new URLSearchParams(window.location.search);
  const conceptSlug = params.get('concept');
  if (conceptSlug && conceptSlug.trim().length > 0) {
    return { slug: null, conceptSlug: conceptSlug.trim(), section: null, slide: 1 };
  }
  const querySlug = params.get('project');
  const rawSection = params.get('section');
  const rawSlide = Number(params.get('slide'));
  const section: '01' | '05' | null =
    rawSection === '05' || rawSection === '01' ? rawSection : null;
  const slide = Number.isFinite(rawSlide) && rawSlide >= 1 ? Math.trunc(rawSlide) : 1;

  if (querySlug && querySlug.trim().length > 0) {
    return { slug: querySlug.trim(), conceptSlug: null, section, slide };
  }
  return { slug: null, conceptSlug: null, section: null, slide: 1 };
}

export default function App() {
  const [folioOpen, setFolioOpen] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);

  // Selected Works gallery state preserved across case study inspection
  const initialRoute = useMemo(() => readProjectRouteFromLocation(), []);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(() =>
    initialRoute.slug === 'six-brands-six-stories' || initialRoute.conceptSlug
      ? 'Social Media Management'
      : 'All Projects',
  );
  const publishedProjects = useMemo(
    () => getPublishedProjects(PROJECTS_REGISTRY),
    [],
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(() => publishedProjects.length);
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(initialRoute.slug);
  const [activeConceptSlug, setActiveConceptSlug] = useState<string | null>(
    initialRoute.conceptSlug,
  );
  const [caseStudyTarget, setCaseStudyTarget] = useState<{
    section: '01' | '05' | null;
    slide: number;
  }>({
    section: initialRoute.section,
    slide: initialRoute.slide,
  });
  const savedScrollYRef = useRef<number>(0);
  const returnFocusElementRef = useRef<HTMLElement | null>(null);
  const pendingScrollRestoreRef = useRef<'saved' | 'projects' | null>(null);

  const activeProject = useMemo(
    () =>
      activeProjectSlug
        ? publishedProjects.find((p) => p.slug === activeProjectSlug) ?? null
        : null,
    [activeProjectSlug, publishedProjects],
  );

  const resolvedConcepts = useMemo(
    () => resolveConceptWorkEntries(CONCEPT_WORK_ENTRIES, resolveFirstAvailableAsset),
    [],
  );

  const activeConcept = useMemo(
    () =>
      activeConceptSlug
        ? resolvedConcepts.availableEntries.find((c) => c.slug === activeConceptSlug) ?? null
        : null,
    [activeConceptSlug, resolvedConcepts.availableEntries],
  );

  // Motion #06 & #07: Section headings 8px reveal + editorial divider draw on main view
  useEditorialPageReveals();

  // Safely redirect old/unpublished ?project= links back to the Selected Works section
  // Routing retired combined URL (?project=six-brands-six-stories) directly to Social Media Management
  // and forwarding standalone concept slugs directly to the interactive ?concept=<slug> view.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeProject?.isTextOnlyConcept) {
      const targetConcept = activeProject.slug;
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      url.searchParams.set('concept', targetConcept);
      window.history.replaceState({ conceptSlug: targetConcept }, '', url.toString());
      setActiveProjectSlug(null);
      setActiveConceptSlug(targetConcept);
      return;
    }
    if (activeProjectSlug && !activeProject) {
      if (activeProjectSlug === 'six-brands-six-stories') {
        setActiveCategory('Social Media Management');
        setSearchQuery('');
        setVisibleCount(publishedProjects.length);
      }
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      window.history.replaceState({}, '', url.toString());
      pendingScrollRestoreRef.current = 'projects';
      setActiveProjectSlug(null);
      setCaseStudyTarget({ section: null, slide: 1 });
    }
  }, [activeProjectSlug, activeProject, publishedProjects.length]);

  // Clean up unknown ?concept=<slug> links back to Social Media Management inside Curated Gallery Archive
  useEffect(() => {
    if (!activeConceptSlug || activeConcept || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.delete('concept');
    window.history.replaceState({}, '', url.toString());
    setActiveCategory('Social Media Management');
    setSearchQuery('');
    setVisibleCount(publishedProjects.length);
    pendingScrollRestoreRef.current = 'projects';
    setActiveConceptSlug(null);
  }, [activeConceptSlug, activeConcept, publishedProjects.length]);

  // Execute deferred scroll restoration once the main portfolio view is committed
  useEffect(() => {
    if (
      activeProject ||
      activeConcept ||
      !pendingScrollRestoreRef.current ||
      typeof window === 'undefined'
    ) {
      return;
    }
    const mode = pendingScrollRestoreRef.current;
    pendingScrollRestoreRef.current = null;
    const savedY = savedScrollYRef.current;

    const frame = window.requestAnimationFrame(() => {
      if (mode === 'saved' && savedY > 0) {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      } else {
        document.getElementById('section-projects')?.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      }
      returnFocusElementRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeProject, activeConcept]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const route = readProjectRouteFromLocation();
      if (!route.slug && !route.conceptSlug) {
        pendingScrollRestoreRef.current = 'saved';
      }
      setActiveProjectSlug(route.slug);
      setActiveConceptSlug(route.conceptSlug);
      setCaseStudyTarget({ section: route.section, slide: route.slide });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  // Section 05 requirement: Hero Explore My Work opens folio (850ms) and scrolls to Selected Works gallery
  const scrollToGallerySection = useCallback(() => {
    const target =
      document.getElementById('section-projects') ??
      document.getElementById('section-05-work');
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const handleViewWork = useCallback(() => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const has3DCanvas = Boolean(document.querySelector('[data-testid="three-folio-canvas"]'));

    setFolioOpen(true);

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    if (isDesktop && !reduced && has3DCanvas && !folioOpen) {
      // Motion #01: reveal cover in 850 ms before transitioning down to portfolio gallery
      scrollTimerRef.current = window.setTimeout(() => {
        scrollToGallerySection();
        scrollTimerRef.current = null;
      }, 850);
    } else {
      scrollToGallerySection();
    }
  }, [folioOpen, scrollToGallerySection]);

  const handleToggleFolio = useCallback(() => {
    setFolioOpen((prev) => !prev);
  }, []);

  const handleOpenCaseStudy = useCallback(
    (slug: string, options?: { section?: '01' | '05'; slide?: number }) => {
      const nextSection = options?.section ?? null;
      const nextSlide = options?.slide ?? 1;
      if (typeof window !== 'undefined') {
        if (!activeProjectSlug) {
          savedScrollYRef.current = window.scrollY;
          if (document.activeElement instanceof HTMLElement) {
            returnFocusElementRef.current = document.activeElement;
          }
        }
        const url = new URL(window.location.href);
        url.searchParams.set('project', slug);
        if (nextSection === '05') {
          url.searchParams.set('section', '05');
          url.searchParams.set('slide', String(nextSlide));
        } else {
          url.searchParams.delete('section');
          url.searchParams.delete('slide');
        }
        url.hash = '';
        window.history.pushState(
          { projectSlug: slug, section: nextSection, slide: nextSlide },
          '',
          url.toString(),
        );
      }
      setCaseStudyTarget({ section: nextSection, slide: nextSlide });
      setActiveProjectSlug(slug);
    },
    [activeProjectSlug],
  );

  const handleBackToProjects = useCallback(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      window.history.pushState({}, '', url.toString());
    }
    pendingScrollRestoreRef.current = 'saved';
    setActiveProjectSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
  }, []);

  const handleBackToSocialMedia = useCallback(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      window.history.pushState({}, '', url.toString());
    }
    setActiveCategory('Social Media Management');
    setSearchQuery('');
    pendingScrollRestoreRef.current = 'projects';
    setActiveProjectSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
  }, []);

  const handleOpenConcept = useCallback(
    (conceptSlug: string) => {
      if (typeof window !== 'undefined') {
        if (!activeConceptSlug && !activeProjectSlug) {
          savedScrollYRef.current = window.scrollY;
          if (document.activeElement instanceof HTMLElement) {
            returnFocusElementRef.current = document.activeElement;
          }
        }
        const url = new URL(window.location.href);
        url.searchParams.delete('project');
        url.searchParams.delete('section');
        url.searchParams.delete('slide');
        url.searchParams.set('concept', conceptSlug);
        url.hash = '';
        window.history.pushState({ conceptSlug }, '', url.toString());
      }
      setActiveProjectSlug(null);
      setCaseStudyTarget({ section: null, slide: 1 });
      setActiveConceptSlug(conceptSlug);
    },
    [activeConceptSlug, activeProjectSlug],
  );

  const handleBackToConceptWork = useCallback(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('concept');
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      window.history.pushState({}, '', url.toString());
    }
    setActiveCategory('Social Media Management');
    setSearchQuery('');
    setVisibleCount(publishedProjects.length);
    pendingScrollRestoreRef.current = 'projects';
    setActiveConceptSlug(null);
    setActiveProjectSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
  }, [publishedProjects.length]);

  const handleLetsWorkTogether = useCallback(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('concept');
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      window.history.pushState({}, '', url.toString());
    }
    setActiveConceptSlug(null);
    setActiveProjectSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
    window.setTimeout(() => {
      const contactEl = document.getElementById('section-12-contact');
      if (contactEl) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        contactEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  if (activeConcept) {
    return (
      <ConceptWorkDetailView
        entry={activeConcept}
        onBackToConceptWork={handleBackToConceptWork}
      />
    );
  }

  if (activeProject && !activeProject.isTextOnlyConcept) {
    return (
      <ProjectCaseStudyView
        project={activeProject}
        allPublishedProjects={publishedProjects}
        initialSection={caseStudyTarget.section}
        initialSlide={caseStudyTarget.slide}
        onBackToProjects={handleBackToProjects}
        onBackToSocialMedia={handleBackToSocialMedia}
        onSelectProject={handleOpenCaseStudy}
        onLetsWorkTogether={handleLetsWorkTogether}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7EFE2] text-[#422515]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#3A1014] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#E7CBA4]"
      >
        Skip to main content
      </a>

      <HeaderNav onViewWork={handleViewWork} />

      <main id="main-content">
        <HeroSection
          folioOpen={folioOpen}
          onToggleFolio={handleToggleFolio}
          onViewWork={handleViewWork}
        />
        <AboutSkillsTools
          projects={publishedProjects}
          onOpenCaseStudy={handleOpenCaseStudy}
        />
        <SelectedWorksSection
          projects={publishedProjects}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          visibleCount={visibleCount}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setVisibleCount(publishedProjects.length);
          }}
          onSearchChange={setSearchQuery}
          onLoadMore={() => setVisibleCount((prev) => prev + 6)}
          onResetAll={() => {
            setActiveCategory('All Projects');
            setSearchQuery('');
            setVisibleCount(publishedProjects.length);
          }}
          onOpenCaseStudy={handleOpenCaseStudy}
          onOpenConcept={handleOpenConcept}
          onLetsWorkTogether={handleLetsWorkTogether}
        />
        <WorkShowcase />
        <StrategyAndReporting />
      </main>
    </div>
  );
}
