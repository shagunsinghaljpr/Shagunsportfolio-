import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AboutSkillsTools } from './components/AboutSkillsTools';
import { AuranaCaseStudyView } from './components/AuranaCaseStudyView';
import { BlogPreviewSection } from './components/BlogPreviewSection';
import { BlogView, type SavedBlogListState } from './components/BlogView';
import { CampusPulseCaseStudyView } from './components/CampusPulseCaseStudyView';
import { ConceptWorkDetailView } from './components/ConceptWorkDetailView';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { ImageEditingView } from './components/ImageEditingView';
import { MobilePhotographyView } from './components/MobilePhotographyView';
import { ProjectCaseStudyView } from './components/ProjectCaseStudyView';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { SmmBrandProjectView } from './components/SmmBrandProjectView';
import { StrategyAndReporting } from './components/StrategyAndReporting';
import { WorkShowcase } from './components/WorkShowcase';
import {
  CONCEPT_WORK_ENTRIES,
  resolveConceptWorkEntries,
} from './data/conceptWorkData';
import { PROJECTS_REGISTRY } from './data/projectsData';
import type { ProjectCategory } from './data/projectTemplates';
import type { BlogProjectLink } from './utils/blogEngine';
import { SectionProgressDots, DesktopCursorAccent } from './components/AmbientMotionLayer';
import { useGlobalEditorialMotion } from './utils/advancedMotion';
import { useEditorialPageReveals } from './utils/editorialMotion';
import { computeTravellingSealDelta } from './utils/motionHelpers';
import {
  buildBlogUrl,
  buildHomeSectionUrl,
  buildProjectUrl,
  computeActiveNavKey,
  mapHashToNavKey,
  parseAppRoute,
  PRIMARY_NAV_ITEMS,
  type NavDestinationKey,
  type SectionPosition,
} from './utils/navigationController';
import { getPublishedProjects } from './utils/projectRegistry';
import { resolveFirstAvailableAsset } from './utils/uploadedAssets';

export default function App() {
  const [folioOpen, setFolioOpen] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);
  const scrollAnimRafRef = useRef<number | null>(null);
  const scrollSpyLockUntilRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef<boolean>(false);

  const initialRoute = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseAppRoute(window.location.pathname, window.location.search, window.location.hash)
        : parseAppRoute('/', '', ''),
    [],
  );

  const publishedProjects = useMemo(
    () => getPublishedProjects(PROJECTS_REGISTRY),
    [],
  );

  // Selected Works gallery state preserved across case study inspection
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(() =>
    initialRoute.slug === 'six-brands-six-stories' || initialRoute.conceptSlug
      ? 'Social Media Management'
      : 'All Projects',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(() => publishedProjects.length);

  // Active sub-view states derived from route
  const [isBlogRoute, setIsBlogRoute] = useState<boolean>(
    initialRoute.kind === 'blog' || initialRoute.kind === 'blog-article',
  );
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(
    initialRoute.kind === 'blog-article' ? initialRoute.slug : null,
  );
  const [savedBlogListState, setSavedBlogListState] = useState<SavedBlogListState>({
    topic: 'All',
    query: '',
    scrollY: 0,
    focusSlug: null,
  });

  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(
    initialRoute.kind === 'project' ? initialRoute.slug : null,
  );
  const [activeVideoSlug, setActiveVideoSlug] = useState<string | null>(
    initialRoute.kind === 'project' ? initialRoute.videoSlug : null,
  );
  const [activePhotoId, setActivePhotoId] = useState<string | null>(
    initialRoute.kind === 'project' ? initialRoute.photoId : null,
  );
  const [activeProjectHash, setActiveProjectHash] = useState<string | null>(
    initialRoute.kind === 'project' ? initialRoute.hashSection : null,
  );
  const [activeConceptSlug, setActiveConceptSlug] = useState<string | null>(
    initialRoute.kind === 'concept' ? initialRoute.conceptSlug : null,
  );
  const [caseStudyTarget, setCaseStudyTarget] = useState<{
    section: '01' | '05' | null;
    slide: number;
  }>({
    section: initialRoute.kind === 'project' ? initialRoute.section : null,
    slide: initialRoute.kind === 'project' ? initialRoute.slide : 1,
  });

  const [activeHomeNavKey, setActiveHomeNavKey] = useState<NavDestinationKey>(() =>
    initialRoute.kind === 'home' ? mapHashToNavKey(initialRoute.hashSection) : 'cover',
  );

  const [activeTransitionSlug, setActiveTransitionSlug] = useState<string | null>(null);
  const [returnRibbonSlug, setReturnRibbonSlug] = useState<string | null>(null);
  const [sealTransferTargetActive, setSealTransferTargetActive] = useState(false);
  const [travellingSealState, setTravellingSealState] = useState<{
    visible: boolean;
    moving: boolean;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
  }>({ visible: false, moving: false, startX: 0, startY: 0, dx: 0, dy: 0 });
  const transitionTimerRef = useRef<number | null>(null);
  const ribbonTimerRef = useRef<number | null>(null);
  const sealTransferTimerRef = useRef<number | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const returnFocusElementRef = useRef<HTMLElement | null>(null);
  const returnFocusSlugRef = useRef<string | null>(null);
  const pendingScrollRestoreRef = useRef<'saved' | 'projects' | null>(null);
  const pendingSectionScrollRef = useRef<string | null>(
    initialRoute.kind === 'home' ? initialRoute.hashSection : null,
  );

  const runViewTransition = useCallback((update: () => void) => {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      update();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (reduced || typeof docWithVT.startViewTransition !== 'function') {
      update();
      return;
    }
    try {
      const transition = docWithVT.startViewTransition(() => {
        flushSync(update);
      });
      transition.finished.catch(() => {
        // Ignore aborted transition promises cleanly
      });
    } catch {
      update();
    }
  }, []);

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

  const isMobilePhotoView =
    !isBlogRoute &&
    !activeConcept &&
    (activeProjectSlug === 'mobile-photography' || activeCategory === 'Mobile Photography');

  const isImageEditView =
    !isBlogRoute &&
    !activeConcept &&
    !isMobilePhotoView &&
    (activeProjectSlug === 'image-editing' || activeCategory === 'Image Editing');

  const conceptWorkSlugs = useMemo(
    () =>
      new Set([
        'at-the-pass',
        'after-hours',
        'the-velvet-booth',
        'dinner-light',
        'the-roast-room',
        'home-craves-menu',
        'the-s-lounge-dining',
        'the-colony-and-co-cocktails',
      ]),
    [],
  );

  const isSubProjectView =
    Boolean(activeConcept) ||
    isMobilePhotoView ||
    isImageEditView ||
    Boolean(
      activeProject &&
        !activeProject.isTextOnlyConcept &&
        !conceptWorkSlugs.has(activeProject.slug),
    );

  const isHomepageRendered = !isBlogRoute && !isSubProjectView;
  const activeMotionRouteKey = `${activeHomeNavKey}|${isBlogRoute ? 'blog' : 'main'}|${activeBlogSlug ?? ''}|${activeProjectSlug ?? ''}|${activeConceptSlug ?? ''}|${activeCategory}`;

  // Motion #06 & #07: Section headings reveal + editorial divider draw across route changes
  useEditorialPageReveals(activeMotionRouteKey);
  // Coordinated global ambient motion (A04/A05/A18/A63/A66/A67/A70/A104/A114/A119/A120)
  useGlobalEditorialMotion(isHomepageRendered, activeMotionRouteKey);

  const scrollToSectionElement = useCallback((sectionId: string, instant = false) => {
    if (typeof window === 'undefined') return;
    if (scrollAnimRafRef.current !== null) {
      window.cancelAnimationFrame(scrollAnimRafRef.current);
      scrollAnimRafRef.current = null;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerEl = document.querySelector('header');
    const headerOffset = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 64;

    const getTargetTop = () => {
      if (sectionId === 'section-01-cover') return 0;
      const el = document.getElementById(sectionId);
      if (!el) return null;
      return Math.max(0, window.scrollY + el.getBoundingClientRect().top - headerOffset);
    };

    const initialTarget = getTargetTop();
    if (initialTarget === null) {
      isProgrammaticScrollRef.current = false;
      return;
    }

    isProgrammaticScrollRef.current = true;
    scrollSpyLockUntilRef.current = Date.now() + 1400;

    if (instant || reduced) {
      window.scrollTo({ top: initialTarget, behavior: 'instant' as ScrollBehavior });
      isProgrammaticScrollRef.current = false;
      scrollSpyLockUntilRef.current = Date.now() + 220;
      return;
    }

    const startY = window.scrollY;
    const duration = 460;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      // Re-sample target on each frame so lazy layout expansion never leaves us off-target
      const liveTarget = getTargetTop() ?? initialTarget;
      const nextY = startY + (liveTarget - startY) * eased;
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

      if (progress < 1) {
        scrollAnimRafRef.current = window.requestAnimationFrame(step);
      } else {
        const finalTarget = getTargetTop();
        if (finalTarget !== null) {
          window.scrollTo({ top: finalTarget, behavior: 'instant' as ScrollBehavior });
        }
        scrollAnimRafRef.current = null;
        isProgrammaticScrollRef.current = false;
        scrollSpyLockUntilRef.current = Date.now() + 240;
      }
    };

    scrollAnimRafRef.current = window.requestAnimationFrame(step);
  }, []);

  // Safely redirect old/unpublished ?project= links back to the Selected Works section
  useEffect(() => {
    if (typeof window === 'undefined' || isBlogRoute) return;
    if (
      activeProject &&
      (activeProject.isTextOnlyConcept ||
        conceptWorkSlugs.has(activeProject.slug) ||
        activeProject.slug === 'omasra-wellness-centre')
    ) {
      const targetConcept =
        activeProject.slug === 'omasra-wellness-centre'
          ? 'omasra-at-the-waterline'
          : activeProject.slug;
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      url.searchParams.delete('section');
      url.searchParams.delete('slide');
      url.searchParams.delete('video');
      url.searchParams.delete('photo');
      url.searchParams.set('concept', targetConcept);
      url.hash = '';
      window.history.replaceState({ conceptSlug: targetConcept }, '', url.toString());
      setActiveProjectSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setActiveConceptSlug(targetConcept);
      return;
    }
    if (activeProjectSlug && !activeProject) {
      if (activeProjectSlug === 'six-brands-six-stories') {
        setActiveCategory('Social Media Management');
        setSearchQuery('');
        setVisibleCount(publishedProjects.length);
      }
      window.history.replaceState({}, '', buildHomeSectionUrl('section-projects'));
      pendingScrollRestoreRef.current = 'projects';
      setActiveProjectSlug(null);
      setActiveVideoSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setCaseStudyTarget({ section: null, slide: 1 });
    }
  }, [activeProjectSlug, activeProject, isBlogRoute, publishedProjects.length]);

  // Clean up unknown ?concept=<slug> links back to Social Media Management
  useEffect(() => {
    if (!activeConceptSlug || activeConcept || typeof window === 'undefined' || isBlogRoute) return;
    window.history.replaceState({}, '', buildHomeSectionUrl('section-projects'));
    setActiveCategory('Social Media Management');
    setSearchQuery('');
    setVisibleCount(publishedProjects.length);
    pendingScrollRestoreRef.current = 'projects';
    setActiveConceptSlug(null);
  }, [activeConceptSlug, activeConcept, isBlogRoute, publishedProjects.length]);

  // Execute deferred scroll restoration / section anchor jump once the main homepage view commits
  useEffect(() => {
    if (!isHomepageRendered || typeof window === 'undefined') {
      return;
    }

    if (pendingSectionScrollRef.current) {
      const targetId = pendingSectionScrollRef.current;
      pendingSectionScrollRef.current = null;
      const frame = window.requestAnimationFrame(() => {
        scrollToSectionElement(targetId);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (!pendingScrollRestoreRef.current) {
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
      const focusTarget =
        returnFocusElementRef.current && returnFocusElementRef.current.isConnected
          ? returnFocusElementRef.current
          : returnFocusSlugRef.current
            ? (document.querySelector(
                `[data-project-slug="${CSS.escape(returnFocusSlugRef.current)}"] button, [data-project-slug="${CSS.escape(returnFocusSlugRef.current)}"] a`,
              ) as HTMLElement | null)
            : null;
      focusTarget?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [isHomepageRendered, scrollToSectionElement]);

  // Scroll-spy on homepage: keeps gliding underline strictly accurate across all sections + cover + footer
  useEffect(() => {
    if (!isHomepageRendered || typeof window === 'undefined') return;

    const updateFromScroll = () => {
      if (isProgrammaticScrollRef.current || Date.now() < scrollSpyLockUntilRef.current) return;

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 64;
      const positions: SectionPosition[] = [];

      for (const item of PRIMARY_NAV_ITEMS) {
        if (!item.sectionId) continue;
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        positions.push({
          key: item.key,
          top: rect.top,
          bottom: rect.bottom,
        });
      }

      const blogPreviewEl = document.getElementById('section-blog');
      if (blogPreviewEl) {
        const rect = blogPreviewEl.getBoundingClientRect();
        positions.push({
          key: 'blog',
          top: rect.top,
          bottom: rect.bottom,
        });
      }

      const nextKey = computeActiveNavKey(
        positions,
        window.innerHeight,
        headerHeight,
        window.scrollY,
        document.documentElement.scrollHeight,
      );
      setActiveHomeNavKey((prev) => (prev === nextKey ? prev : nextKey));
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
    };
  }, [isHomepageRendered]);

  // Listen to browser Back / Forward navigation across Home, Projects, Concepts & Blog
  useEffect(() => {
    const handlePopState = () => {
      const route = parseAppRoute(
        window.location.pathname,
        window.location.search,
        window.location.hash,
      );

      if (route.kind === 'blog' || route.kind === 'blog-article') {
        setIsBlogRoute(true);
        setActiveBlogSlug(route.kind === 'blog-article' ? route.slug : null);
        setActiveProjectSlug(null);
        setActiveVideoSlug(null);
        setActivePhotoId(null);
        setActiveProjectHash(null);
        setActiveConceptSlug(null);
        setCaseStudyTarget({ section: null, slide: 1 });
        return;
      }

      setIsBlogRoute(false);
      setActiveBlogSlug(null);

      if (route.kind === 'concept') {
        setActiveProjectSlug(null);
        setActiveVideoSlug(null);
        setActivePhotoId(null);
        setActiveProjectHash(null);
        setCaseStudyTarget({ section: null, slide: 1 });
        setActiveConceptSlug(route.conceptSlug);
        return;
      }

      if (route.kind === 'project') {
        setActiveConceptSlug(null);
        setActiveProjectSlug(route.slug);
        setActiveVideoSlug(route.videoSlug);
        setActivePhotoId(route.photoId);
        setActiveProjectHash(route.hashSection);
        setCaseStudyTarget({ section: route.section, slide: route.slide });
        return;
      }

      // Home route
      setActiveConceptSlug(null);
      setActiveProjectSlug(null);
      setActiveVideoSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setCaseStudyTarget({ section: null, slide: 1 });
      setActiveCategory((prev) =>
        prev === 'Mobile Photography' || prev === 'Image Editing' ? 'All Projects' : prev,
      );

      if (route.hashSection) {
        setActiveHomeNavKey(mapHashToNavKey(route.hashSection));
        pendingSectionScrollRef.current = route.hashSection;
      } else {
        pendingScrollRestoreRef.current = 'saved';
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      if (scrollAnimRafRef.current !== null) {
        window.cancelAnimationFrame(scrollAnimRafRef.current);
      }
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Unified primary navigation handlers (clean URL, exit any project/blog, scroll cleanly)
  const navigateToHome = useCallback(() => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }
    if (typeof window !== 'undefined') {
      const targetUrl = buildHomeSectionUrl('section-01-cover');
      if (
        window.location.pathname !== '/' ||
        window.location.search !== '' ||
        window.location.hash !== ''
      ) {
        window.history.pushState({ sectionId: 'section-01-cover' }, '', targetUrl);
      }
    }

    isProgrammaticScrollRef.current = true;
    scrollSpyLockUntilRef.current = Date.now() + 1800;
    setActiveHomeNavKey('cover');
    setIsBlogRoute(false);
    setActiveBlogSlug(null);
    setActiveProjectSlug(null);
    setActiveVideoSlug(null);
    setActivePhotoId(null);
    setActiveProjectHash(null);
    setActiveConceptSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
    setActiveCategory((prev) =>
      prev === 'Mobile Photography' || prev === 'Image Editing' ? 'All Projects' : prev,
    );

    if (isHomepageRendered) {
      scrollToSectionElement('section-01-cover');
    } else {
      pendingSectionScrollRef.current = 'section-01-cover';
    }
  }, [isHomepageRendered, scrollToSectionElement]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
      if (typeof window !== 'undefined') {
        const targetUrl = buildHomeSectionUrl(sectionId);
        const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        if (currentFull !== targetUrl) {
          window.history.pushState({ sectionId }, '', targetUrl);
        }
      }

      isProgrammaticScrollRef.current = true;
      scrollSpyLockUntilRef.current = Date.now() + 1800;
      setActiveHomeNavKey(mapHashToNavKey(sectionId));
      setIsBlogRoute(false);
      setActiveBlogSlug(null);
      setActiveProjectSlug(null);
      setActiveVideoSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setActiveConceptSlug(null);
      setCaseStudyTarget({ section: null, slide: 1 });
      setActiveCategory((prev) =>
        prev === 'Mobile Photography' || prev === 'Image Editing' ? 'All Projects' : prev,
      );

      if (isHomepageRendered) {
        scrollToSectionElement(sectionId);
      } else {
        pendingSectionScrollRef.current = sectionId;
      }
    },
    [isHomepageRendered, scrollToSectionElement],
  );

  // Explore My Work -> Work showcase (#section-05-work); preserves 850ms 3D folio animation on homepage
  const handleViewWork = useCallback(() => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    if (!isHomepageRendered) {
      setFolioOpen(true);
      navigateToSection('section-05-work');
      return;
    }

    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const has3DCanvas = Boolean(document.querySelector('[data-testid="three-folio-canvas"]'));
    const isCoverVisible = window.scrollY < 400;

    setFolioOpen(true);

    // A124: Trigger travelling SS seal impression from live Hero folio source toward Projects
    if (!reduced) {
      const sourceEl = document.querySelector<HTMLElement>('[data-hero-seal-source]');
      const targetEl = document.getElementById('section-projects');
      const delta = computeTravellingSealDelta(
        sourceEl?.getBoundingClientRect() ?? null,
        targetEl?.getBoundingClientRect() ?? null,
      );
      setTravellingSealState({
        visible: true,
        moving: false,
        startX: delta.startX || Math.round(window.innerWidth * 0.65),
        startY: delta.startY || Math.round(window.innerHeight * 0.28),
        dx: delta.dx,
        dy: delta.dy,
      });
      setSealTransferTargetActive(true);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTravellingSealState((prev) =>
            prev.visible ? { ...prev, moving: true } : prev,
          );
        });
      });
      if (sealTransferTimerRef.current !== null) window.clearTimeout(sealTransferTimerRef.current);
      sealTransferTimerRef.current = window.setTimeout(() => {
        setTravellingSealState((prev) => ({ ...prev, visible: false, moving: false }));
        setSealTransferTargetActive(false);
        sealTransferTimerRef.current = null;
      }, 950);
    }

    if (isDesktop && !reduced && has3DCanvas && isCoverVisible && !folioOpen) {
      scrollTimerRef.current = window.setTimeout(() => {
        navigateToSection('section-05-work');
        scrollTimerRef.current = null;
      }, 450);
    } else {
      navigateToSection('section-05-work');
    }
  }, [folioOpen, isHomepageRendered, navigateToSection]);

  const handleToggleFolio = useCallback(() => {
    setFolioOpen((prev) => !prev);
  }, []);

  const navigateToBlog = useCallback(() => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }
    if (typeof window !== 'undefined') {
      const targetUrl = buildBlogUrl(null);
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentFull !== targetUrl) {
        window.history.pushState({ blog: true }, '', targetUrl);
      }
    }
    setActiveProjectSlug(null);
    setActiveVideoSlug(null);
    setActivePhotoId(null);
    setActiveProjectHash(null);
    setActiveConceptSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
    setActiveCategory((prev) =>
      prev === 'Mobile Photography' || prev === 'Image Editing' ? 'All Projects' : prev,
    );
    setSavedBlogListState((prev) => ({ ...prev, scrollY: 0, focusSlug: null }));
    setIsBlogRoute(true);
    setActiveBlogSlug(null);
  }, []);

  const handleOpenArticleFromIndex = useCallback(
    (slug: string) => {
      if (typeof window !== 'undefined') {
        setSavedBlogListState((prev) => ({
          ...prev,
          scrollY: window.scrollY,
          focusSlug: slug,
        }));
        window.history.pushState({ blogArticleSlug: slug }, '', buildBlogUrl(slug));
      }
      setIsBlogRoute(true);
      setActiveBlogSlug(slug);
    },
    [],
  );

  const handleOpenArticleDirect = useCallback((slug: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({ blogArticleSlug: slug }, '', buildBlogUrl(slug));
    }
    setSavedBlogListState({
      topic: 'All',
      query: '',
      scrollY: 0,
      focusSlug: null,
    });
    setActiveProjectSlug(null);
    setActiveVideoSlug(null);
    setActivePhotoId(null);
    setActiveProjectHash(null);
    setActiveConceptSlug(null);
    setCaseStudyTarget({ section: null, slide: 1 });
    setIsBlogRoute(true);
    setActiveBlogSlug(slug);
  }, []);

  const handleBackToBlogIndex = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({ blog: true }, '', buildBlogUrl(null));
    }
    setIsBlogRoute(true);
    setActiveBlogSlug(null);
  }, []);

  const handleOpenCaseStudy = useCallback(
    (
      slug: string,
      options?: {
        section?: '01' | '05';
        slide?: number;
        video?: string | null;
        photo?: string | null;
        hash?: string | null;
      },
    ) => {
      const nextSection = options?.section ?? null;
      const nextSlide = options?.slide ?? 1;
      const nextVideo = options?.video ?? null;
      const nextPhoto = options?.photo ?? null;
      const nextHash = options?.hash ?? null;

      if (typeof window !== 'undefined') {
        if (!activeProjectSlug && isHomepageRendered) {
          savedScrollYRef.current = window.scrollY;
          returnFocusSlugRef.current = slug;
          if (document.activeElement instanceof HTMLElement) {
            returnFocusElementRef.current = document.activeElement;
          }
        }
        const nextUrl = buildProjectUrl(slug, {
          video: nextVideo,
          section: nextSection,
          slide: nextSlide,
          photo: nextPhoto,
          hash: nextHash,
        });
        window.history.pushState(
          {
            projectSlug: slug,
            videoSlug: nextVideo,
            section: nextSection,
            slide: nextSlide,
            photoId: nextPhoto,
          },
          '',
          nextUrl,
        );
      }

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setActiveTransitionSlug(slug);
      runViewTransition(() => {
        setIsBlogRoute(false);
        setActiveBlogSlug(null);
        setActiveConceptSlug(null);
        setCaseStudyTarget({ section: nextSection, slide: nextSlide });
        setActiveVideoSlug(nextVideo);
        setActivePhotoId(nextPhoto);
        setActiveProjectHash(nextHash);
        setActiveProjectSlug(slug);
      });
      if (typeof window !== 'undefined') {
        transitionTimerRef.current = window.setTimeout(() => {
          setActiveTransitionSlug(null);
          transitionTimerRef.current = null;
        }, 500);
      }
    },
    [activeProjectSlug, isHomepageRendered, runViewTransition],
  );

  const handleSelectBrandVideo = useCallback((brandSlug: string, videoSlug: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { projectSlug: brandSlug, videoSlug },
        '',
        buildProjectUrl(brandSlug, { video: videoSlug }),
      );
    }
    setIsBlogRoute(false);
    setActiveBlogSlug(null);
    setActiveProjectSlug(brandSlug);
    setActiveVideoSlug(videoSlug);
  }, []);

  const handleBackToBrandOverview = useCallback((brandSlug: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { projectSlug: brandSlug, videoSlug: null },
        '',
        buildProjectUrl(brandSlug),
      );
    }
    setIsBlogRoute(false);
    setActiveBlogSlug(null);
    setActiveProjectSlug(brandSlug);
    setActiveVideoSlug(null);
  }, []);

  // Fixed: always strips ALL project/concept/video/photo params cleanly from the URL
  const handleBackToProjects = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { sectionId: 'section-projects' },
        '',
        buildHomeSectionUrl('section-projects'),
      );
    }
    const returningSlug = activeProjectSlug ?? returnFocusSlugRef.current;
    scrollSpyLockUntilRef.current = Date.now() + 800;
    setActiveHomeNavKey('projects');
    pendingScrollRestoreRef.current = savedScrollYRef.current > 0 ? 'saved' : 'projects';
    if (returningSlug) {
      setActiveTransitionSlug(returningSlug);
      // A130: Burgundy bookmark ribbon peeks briefly out of last opened folder
      setReturnRibbonSlug(returningSlug);
      if (ribbonTimerRef.current !== null) window.clearTimeout(ribbonTimerRef.current);
      ribbonTimerRef.current = window.setTimeout(() => {
        setReturnRibbonSlug(null);
        ribbonTimerRef.current = null;
      }, 1250);
    }
    runViewTransition(() => {
      setActiveCategory((prev) =>
        prev === 'Mobile Photography' || prev === 'Image Editing' ? 'All Projects' : prev,
      );
      setIsBlogRoute(false);
      setActiveBlogSlug(null);
      setActiveProjectSlug(null);
      setActiveVideoSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setActiveConceptSlug(null);
      setCaseStudyTarget({ section: null, slide: 1 });
    });
    if (typeof window !== 'undefined') {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setActiveTransitionSlug(null);
        transitionTimerRef.current = null;
      }, 500);
    }
  }, [activeProjectSlug, runViewTransition]);

  const handleBackToSocialMedia = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { sectionId: 'section-projects' },
        '',
        buildHomeSectionUrl('section-projects'),
      );
    }
    scrollSpyLockUntilRef.current = Date.now() + 800;
    setActiveHomeNavKey('projects');
    pendingScrollRestoreRef.current = 'projects';
    runViewTransition(() => {
      setActiveCategory('Social Media Management');
      setSearchQuery('');
      setIsBlogRoute(false);
      setActiveBlogSlug(null);
      setActiveProjectSlug(null);
      setActiveVideoSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setActiveConceptSlug(null);
      setCaseStudyTarget({ section: null, slide: 1 });
    });
  }, [runViewTransition]);

  const handleOpenConcept = useCallback(
    (conceptSlug: string) => {
      if (typeof window !== 'undefined') {
        if (!activeConceptSlug && !activeProjectSlug && isHomepageRendered) {
          savedScrollYRef.current = window.scrollY;
          if (document.activeElement instanceof HTMLElement) {
            returnFocusElementRef.current = document.activeElement;
          }
        }
        window.history.pushState(
          { conceptSlug },
          '',
          `/?concept=${encodeURIComponent(conceptSlug)}`,
        );
      }
      setIsBlogRoute(false);
      setActiveBlogSlug(null);
      setActiveProjectSlug(null);
      setActiveVideoSlug(null);
      setActivePhotoId(null);
      setActiveProjectHash(null);
      setCaseStudyTarget({ section: null, slide: 1 });
      setActiveConceptSlug(conceptSlug);
    },
    [activeConceptSlug, activeProjectSlug, isHomepageRendered],
  );

  const handleBackToConceptWork = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { sectionId: 'section-projects' },
        '',
        buildHomeSectionUrl('section-projects'),
      );
    }
    scrollSpyLockUntilRef.current = Date.now() + 800;
    setActiveHomeNavKey('projects');
    setActiveCategory('Social Media Management');
    setSearchQuery('');
    setVisibleCount(publishedProjects.length);
    pendingScrollRestoreRef.current = 'projects';
    setIsBlogRoute(false);
    setActiveBlogSlug(null);
    setActiveConceptSlug(null);
    setActiveProjectSlug(null);
    setActiveVideoSlug(null);
    setActivePhotoId(null);
    setActiveProjectHash(null);
    setCaseStudyTarget({ section: null, slide: 1 });
  }, [publishedProjects.length]);

  const handleLetsWorkTogether = useCallback(() => {
    navigateToSection('section-12-contact');
  }, [navigateToSection]);

  const handleOpenBlogProjectLink = useCallback(
    (link: BlogProjectLink) => {
      if (link.type === 'concept') {
        handleOpenConcept(link.slug);
        return;
      }
      handleOpenCaseStudy(link.slug, {
        photo: link.photoId ?? null,
        hash: link.hash ?? null,
      });
    },
    [handleOpenCaseStudy, handleOpenConcept],
  );

  const persistentActiveNavKey: NavDestinationKey = isBlogRoute
    ? 'blog'
    : isSubProjectView
      ? 'projects'
      : activeHomeNavKey;

  const renderGlobalHeader = () => (
    <HeaderNav
      activeKey={persistentActiveNavKey}
      onNavigateHome={navigateToHome}
      onNavigateSection={navigateToSection}
      onNavigateBlog={navigateToBlog}
      onViewWork={handleViewWork}
    />
  );

  if (isBlogRoute) {
    return (
      <div className="min-h-screen bg-[#F7EFE2] text-[#422515]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <BlogView
            articleSlug={activeBlogSlug}
            listState={savedBlogListState}
            onListStateChange={(patch) =>
              setSavedBlogListState((prev) => ({ ...prev, ...patch }))
            }
            onOpenArticle={handleOpenArticleFromIndex}
            onBackToBlogIndex={handleBackToBlogIndex}
            onOpenProjectLink={handleOpenBlogProjectLink}
            onLetsConnect={handleLetsWorkTogether}
          />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (activeConcept) {
    return (
      <div className="min-h-screen bg-[#F7F3EE]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <ConceptWorkDetailView
            entry={activeConcept}
            onBackToConceptWork={handleBackToConceptWork}
            onSelectConcept={handleOpenConcept}
          />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (isMobilePhotoView) {
    return (
      <div className="min-h-screen bg-[#F7EFE2]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <MobilePhotographyView
            initialPhotoId={activePhotoId}
            onBackToProjects={handleBackToProjects}
          />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (isImageEditView) {
    return (
      <div className="min-h-screen bg-[#F7EFE2]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <ImageEditingView onBackToProjects={handleBackToProjects} />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (activeProjectSlug === 'aurana-luxury-beauty' && activeProject) {
    return (
      <div className="min-h-screen bg-[#F7F3EA]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <AuranaCaseStudyView
            project={activeProject}
            allPublishedProjects={publishedProjects}
            initialHashSection={activeProjectHash}
            onBackToProjects={handleBackToProjects}
            onSelectProject={handleOpenCaseStudy}
            onLetsWorkTogether={handleLetsWorkTogether}
          />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (activeProjectSlug === 'campus-pulse-ai' && activeProject) {
    return (
      <div className="min-h-screen bg-[#F7EFE2]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <CampusPulseCaseStudyView
            project={activeProject}
            allPublishedProjects={publishedProjects}
            onBackToProjects={handleBackToProjects}
            onSelectProject={handleOpenCaseStudy}
            onLetsWorkTogether={handleLetsWorkTogether}
          />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (activeProject && activeProject.smmBrandSeriesSlug) {
    const brandSlug = activeProject.smmBrandSeriesSlug;
    return (
      <div className="min-h-screen bg-[#F7EFE2]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <SmmBrandProjectView
            brandSlug={brandSlug}
            activeVideoSlug={activeVideoSlug}
            onSelectVideo={(videoSlug) => handleSelectBrandVideo(brandSlug, videoSlug)}
            onBackToBrand={() => handleBackToBrandOverview(brandSlug)}
            onBackToSocialMedia={handleBackToSocialMedia}
            onLetsWorkTogether={handleLetsWorkTogether}
          />
        </div>
        <DesktopCursorAccent />
      </div>
    );
  }

  if (activeProject && !activeProject.isTextOnlyConcept && !conceptWorkSlugs.has(activeProject.slug)) {
    return (
      <div className="min-h-screen bg-[#F7EFE2]">
        {renderGlobalHeader()}
        <div className="animate-page-settle">
          <ProjectCaseStudyView
            project={activeProject}
            allPublishedProjects={publishedProjects}
            initialSection={caseStudyTarget.section}
            initialSlide={caseStudyTarget.slide}
            initialVideoSlug={activeVideoSlug}
            onBackToProjects={handleBackToProjects}
            onBackToSocialMedia={handleBackToSocialMedia}
            onSelectProject={handleOpenCaseStudy}
            onLetsWorkTogether={handleLetsWorkTogether}
          />
        </div>
        <DesktopCursorAccent />
      </div>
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

      {renderGlobalHeader()}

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
          activeTransitionSlug={activeTransitionSlug}
          returnRibbonSlug={returnRibbonSlug}
          sealTransferTargetActive={sealTransferTargetActive}
        />
        {travellingSealState.visible && (
          <div
            aria-hidden="true"
            data-testid="a124-travelling-seal"
            className="ss-travelling-seal"
            style={{
              left: `${travellingSealState.startX}px`,
              top: `${travellingSealState.startY}px`,
              transform: travellingSealState.moving
                ? `translate3d(calc(-50% + ${travellingSealState.dx * 0.35}px), ${Math.min(340, travellingSealState.dy * 0.45)}px, 0) scale(0.9)`
                : 'translate3d(-50%, -50%, 0) scale(1)',
              opacity: travellingSealState.moving ? 0.15 : 0.96,
              transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease',
            }}
          >
            SS
          </div>
        )}
        <WorkShowcase />
        <StrategyAndReporting
          onNavigateHome={navigateToHome}
          onNavigateSection={navigateToSection}
          onNavigateBlog={navigateToBlog}
          blogPreviewSlot={
            <BlogPreviewSection
              onOpenBlogIndex={navigateToBlog}
              onOpenArticle={handleOpenArticleDirect}
            />
          }
        />
      </main>
      <SectionProgressDots
        activeKey={persistentActiveNavKey}
        onNavigateHome={navigateToHome}
        onNavigateSection={navigateToSection}
        onNavigateBlog={navigateToBlog}
        visible={isHomepageRendered}
      />
      <DesktopCursorAccent />
    </div>
  );
}
