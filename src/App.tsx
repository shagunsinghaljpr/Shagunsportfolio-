import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { AboutSkillsTools } from './components/AboutSkillsTools';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { WorkShowcase } from './components/WorkShowcase';
import { StrategyAndReporting } from './components/StrategyAndReporting';
import { ProjectCaseStudyView } from './components/ProjectCaseStudyView';
import { PROJECTS_REGISTRY } from './data/projectsData';
import type { ProjectCategory } from './data/projectTemplates';
import { useEditorialPageReveals } from './utils/editorialMotion';
import { getPublishedProjects } from './utils/projectRegistry';

function readProjectRouteFromLocation(): {
  slug: string | null;
  section: '01' | '05' | null;
  slide: number;
} {
  if (typeof window === 'undefined') {
    return { slug: null, section: null, slide: 1 };
  }
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('project');
  const rawSection = params.get('section');
  const rawSlide = Number(params.get('slide'));
  const section: '01' | '05' | null =
    rawSection === '05' || rawSection === '01' ? rawSection : null;
  const slide = Number.isFinite(rawSlide) && rawSlide >= 1 ? Math.trunc(rawSlide) : 1;

  if (querySlug && querySlug.trim().length > 0) {
    return { slug: querySlug.trim(), section, slide };
  }
  return { slug: null, section: null, slide: 1 };
}

export default function App() {
  const [folioOpen, setFolioOpen] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);

  // Selected Works gallery state preserved across case study inspection
  const initialRoute = useMemo(() => readProjectRouteFromLocation(), []);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(() =>
    initialRoute.slug === 'six-brands-six-stories'
      ? 'Social Media Management'
      : 'All Projects',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(8);
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(initialRoute.slug);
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

  const publishedProjects = useMemo(
    () => getPublishedProjects(PROJECTS_REGISTRY),
    [],
  );

  const activeProject = useMemo(
    () =>
      activeProjectSlug
        ? publishedProjects.find((p) => p.slug === activeProjectSlug) ?? null
        : null,
    [activeProjectSlug, publishedProjects],
  );

  // Motion #06 & #07: Section headings 8px reveal + editorial divider draw on main view
  useEditorialPageReveals();

  // Safely redirect old/unpublished ?project= links back to the Selected Works section
  // Routing retired combined URL (?project=six-brands-six-stories) directly to Social Media Management
  useEffect(() => {
    if (activeProjectSlug && !activeProject && typeof window !== 'undefined') {
      if (activeProjectSlug === 'six-brands-six-stories') {
        setActiveCategory('Social Media Management');
        setSearchQuery('');
        setVisibleCount(8);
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
  }, [activeProjectSlug, activeProject]);

  // Execute deferred scroll restoration once the main portfolio view is committed
  useEffect(() => {
    if (activeProject || !pendingScrollRestoreRef.current || typeof window === 'undefined') {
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
  }, [activeProject]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const route = readProjectRouteFromLocation();
      if (!route.slug) {
        pendingScrollRestoreRef.current = 'saved';
      }
      setActiveProjectSlug(route.slug);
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

  const handleLetsWorkTogether = useCallback(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      window.history.pushState({}, '', url.toString());
    }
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

  if (activeProject) {
    return (
      <ProjectCaseStudyView
        project={activeProject}
        allPublishedProjects={publishedProjects}
        initialSection={caseStudyTarget.section}
        initialSlide={caseStudyTarget.slide}
        onBackToProjects={handleBackToProjects}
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
            setVisibleCount(8);
          }}
          onSearchChange={setSearchQuery}
          onLoadMore={() => setVisibleCount((prev) => prev + 6)}
          onResetAll={() => {
            setActiveCategory('All Projects');
            setSearchQuery('');
            setVisibleCount(8);
          }}
          onOpenCaseStudy={handleOpenCaseStudy}
          onLetsWorkTogether={handleLetsWorkTogether}
        />
        <WorkShowcase />
        <StrategyAndReporting />
      </main>
    </div>
  );
}
