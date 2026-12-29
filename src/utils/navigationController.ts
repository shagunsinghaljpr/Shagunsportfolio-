export type NavDestinationKey =
  | 'cover'
  | 'projects'
  | 'work'
  | 'about'
  | 'strategy'
  | 'reporting'
  | 'blog'
  | 'contact';

export interface PrimaryNavItem {
  key: NavDestinationKey;
  label: string;
  href: string;
  sectionId: string | null;
  kind: 'section' | 'blog';
}

export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  { key: 'cover', label: 'Home', href: '/', sectionId: 'section-01-cover', kind: 'section' },
  { key: 'projects', label: 'Projects', href: '/projects', sectionId: 'section-projects', kind: 'section' },
  { key: 'work', label: 'Work', href: '/work', sectionId: 'section-05-work', kind: 'section' },
  { key: 'about', label: 'About', href: '/about', sectionId: 'section-02-about', kind: 'section' },
  { key: 'strategy', label: 'Strategy', href: '/strategy', sectionId: 'section-09-strategy', kind: 'section' },
  { key: 'reporting', label: 'Reporting', href: '/reporting', sectionId: 'section-11-reporting', kind: 'section' },
  { key: 'blog', label: 'Blog', href: '/blog', sectionId: null, kind: 'blog' },
  { key: 'contact', label: 'Contact', href: '/contact', sectionId: 'section-12-contact', kind: 'section' },
] as const;

export const HOME_SECTION_IDS = [
  'section-01-cover',
  'section-02-about',
  'section-projects',
  'section-05-work',
  'section-09-strategy',
  'section-11-reporting',
  'section-blog',
  'section-12-contact',
] as const;

export type AppRoute =
  | {
      kind: 'home';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: string | null;
    }
  | {
      kind: 'projects-page';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'work-page';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'about-page';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'strategy-page';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'reporting-page';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'contact-page';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'project';
      slug: string;
      videoSlug: string | null;
      conceptSlug: null;
      section: '01' | '05' | null;
      slide: number;
      photoId: string | null;
      hashSection: string | null;
    }
  | {
      kind: 'concept';
      slug: null;
      videoSlug: null;
      conceptSlug: string;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'blog';
      slug: null;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    }
  | {
      kind: 'blog-article';
      slug: string;
      videoSlug: null;
      conceptSlug: null;
      section: null;
      slide: 1;
      photoId: null;
      hashSection: null;
    };

export function normalizeProjectSlugAlias(rawSlug: string): string {
  const ascii = rawSlug
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  if (ascii === 'koashee' || ascii === 'koashee-by-shubhitaa' || ascii === 'koashee by shubhitaa') {
    return 'koashee-by-shubhitaa';
  }
  if (ascii === 'sana barreja' || ascii === 'sanabarreja' || ascii === 'sana-barreja-ahalya') {
    return 'sana-barreja';
  }
  if (ascii === 'amit aggarwal' || ascii === 'amit-aggarwal' || ascii === 'amitaggarwal') {
    return 'amit-aggarwal';
  }
  return rawSlug.trim();
}

export function parseAppRoute(
  pathname: string,
  search: string,
  hash: string,
): AppRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search || '');
  const cleanHash = (hash || '').replace(/^#/, '').trim() || null;

  if (cleanPath === '/projects') {
    return {
      kind: 'projects-page',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }
  if (cleanPath === '/work') {
    return {
      kind: 'work-page',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }
  if (cleanPath === '/about') {
    return {
      kind: 'about-page',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }
  if (cleanPath === '/strategy') {
    return {
      kind: 'strategy-page',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }
  if (cleanPath === '/reporting') {
    return {
      kind: 'reporting-page',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }
  if (cleanPath === '/contact') {
    return {
      kind: 'contact-page',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  // Blog routes take precedence when on /blog or /blog/:slug (or ?blog=1 / ?article=:slug)
  if (cleanPath === '/blog') {
    const queryArticle = params.get('article')?.trim();
    if (queryArticle) {
      return {
        kind: 'blog-article',
        slug: decodeURIComponent(queryArticle),
        videoSlug: null,
        conceptSlug: null,
        section: null,
        slide: 1,
        photoId: null,
        hashSection: null,
      };
    }
    return {
      kind: 'blog',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  const blogArticleMatch = cleanPath.match(/^\/blog\/([^/]+)$/);
  if (blogArticleMatch?.[1]) {
    return {
      kind: 'blog-article',
      slug: decodeURIComponent(blogArticleMatch[1]),
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  const queryArticle = params.get('article')?.trim();
  if (queryArticle) {
    return {
      kind: 'blog-article',
      slug: queryArticle,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  if (params.get('blog') === '1' || params.get('blog') === 'true') {
    return {
      kind: 'blog',
      slug: null,
      videoSlug: null,
      conceptSlug: null,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  const conceptSlug = params.get('concept');
  if (conceptSlug && conceptSlug.trim().length > 0) {
    return {
      kind: 'concept',
      slug: null,
      videoSlug: null,
      conceptSlug: conceptSlug.trim(),
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  const querySlug = params.get('project');
  if (querySlug && querySlug.trim() === 'omasra-wellness-centre') {
    const rawVideo = params.get('video');
    const targetConcept =
      rawVideo === '2' || rawVideo === '02'
        ? 'omasra-a-page-of-quiet'
        : 'omasra-at-the-waterline';
    return {
      kind: 'concept',
      slug: null,
      videoSlug: null,
      conceptSlug: targetConcept,
      section: null,
      slide: 1,
      photoId: null,
      hashSection: null,
    };
  }

  if (querySlug && querySlug.trim().length > 0) {
    const rawVideoSlug = params.get('video');
    const videoSlug =
      rawVideoSlug && rawVideoSlug.trim().length > 0 ? rawVideoSlug.trim() : null;
    const rawSection = params.get('section');
    const rawSlide = Number(params.get('slide'));
    const section: '01' | '05' | null =
      rawSection === '05' || rawSection === '01' ? rawSection : null;
    const slide = Number.isFinite(rawSlide) && rawSlide >= 1 ? Math.trunc(rawSlide) : 1;
    const rawPhoto = params.get('photo');
    const photoId = rawPhoto && rawPhoto.trim().length > 0 ? rawPhoto.trim() : null;
    return {
      kind: 'project',
      slug: normalizeProjectSlugAlias(querySlug),
      videoSlug,
      conceptSlug: null,
      section,
      slide,
      photoId,
      hashSection: cleanHash,
    };
  }

  return {
    kind: 'home',
    slug: null,
    videoSlug: null,
    conceptSlug: null,
    section: null,
    slide: 1,
    photoId: null,
    hashSection: cleanHash,
  };
}

/**
 * Builds a clean page or section URL.
 */
export function buildHomeSectionUrl(sectionId?: string | null): string {
  const clean = sectionId?.replace(/^#/, '').trim();
  if (!clean || clean === 'section-01-cover') {
    return '/';
  }
  if (clean === 'section-projects') return '/projects';
  if (clean === 'section-05-work' || clean === 'section-06-designs' || clean === 'section-07-reels') return '/work';
  if (clean === 'section-02-about' || clean === 'section-03-skills' || clean === 'section-04-tools') return '/about';
  if (clean === 'section-09-strategy' || clean === 'section-08-calendar' || clean === 'section-10-campaign') return '/strategy';
  if (clean === 'section-11-reporting') return '/reporting';
  if (clean === 'section-12-contact') return '/contact';
  return `/#${clean}`;
}

/**
 * Builds a clean Blog index or article URL with all unrelated query params stripped.
 */
export function buildBlogUrl(articleSlug?: string | null): string {
  const clean = articleSlug?.trim();
  if (!clean) return '/blog';
  return `/blog/${encodeURIComponent(clean)}`;
}

/**
 * Builds a clean project deep link preserving valid parameters.
 */
export function buildProjectUrl(
  slug: string,
  options?: {
    video?: string | null;
    section?: '01' | '05' | null;
    slide?: number;
    photo?: string | null;
    hash?: string | null;
  },
): string {
  const params = new URLSearchParams();
  params.set('project', slug);
  if (options?.video) params.set('video', options.video);
  if (options?.section === '05') {
    params.set('section', '05');
    params.set('slide', String(options.slide ?? 1));
  }
  if (options?.photo) params.set('photo', options.photo);
  const hashPart = options?.hash ? `#${options.hash.replace(/^#/, '')}` : '';
  return `/?${params.toString()}${hashPart}`;
}

export interface SectionPosition {
  key: NavDestinationKey;
  top: number;
  bottom: number;
}

/**
 * Pure scroll-spy resolver:
 * - Near the very top (cover visible above activation line): returns 'cover' (no section underline hijacked to Projects).
 * - Near the very bottom of the page: returns 'contact'.
 * - Otherwise returns the last section whose top edge has crossed the activation line below the sticky header.
 */
export function computeActiveNavKey(
  sections: readonly SectionPosition[],
  viewportHeight: number,
  headerHeight: number,
  scrollY: number,
  docScrollHeight: number,
): NavDestinationKey {
  if (scrollY <= 40) {
    return 'cover';
  }
  if (docScrollHeight > viewportHeight && scrollY + viewportHeight >= docScrollHeight - 24) {
    const hasContact = sections.some((s) => s.key === 'contact');
    if (hasContact) return 'contact';
  }

  const activationLine = Math.max(headerHeight + 48, Math.round(viewportHeight * 0.28));
  const sorted = [...sections].sort((a, b) => a.top - b.top);

  let active: NavDestinationKey = 'cover';
  for (const sec of sorted) {
    if (sec.top <= activationLine) {
      active = sec.key;
    } else {
      break;
    }
  }
  return active;
}

export function mapHashToNavKey(hashSection: string | null): NavDestinationKey {
  switch ((hashSection || '').replace(/^#/, '')) {
    case 'section-projects':
      return 'projects';
    case 'section-05-work':
    case 'section-06-designs':
    case 'section-07-reels':
      return 'work';
    case 'section-02-about':
    case 'section-03-skills':
    case 'section-04-tools':
      return 'about';
    case 'section-08-calendar':
    case 'section-09-strategy':
    case 'section-10-campaign':
      return 'strategy';
    case 'section-11-reporting':
      return 'reporting';
    case 'section-blog':
      return 'blog';
    case 'section-12-contact':
      return 'contact';
    case 'section-01-cover':
    default:
      return 'cover';
  }
}
