import type {
  NewProjectDraft,
  ProjectCaseStudy,
  ProjectCategory,
  ProjectPublishStatus,
} from '../data/projectTemplates';

/**
 * Projects pinned to the end of My Projects in exact order, with Swarn Mahal last.
 * Applied before pagination and preserved inside every filtered category view.
 */
export const TRAILING_PROJECT_SLUGS = [
  'hunky-dory',
  'the-kurki-heritage',
  'darbar',
  'swarn-mahal',
] as const;

const TRAILING_SLUG_RANK = new Map<string, number>(
  TRAILING_PROJECT_SLUGS.map((slug, index) => [slug, index]),
);

/**
 * Returns only published projects ordered consistently by `order` ascending
 * (with featured items prioritized cleanly ahead when orders tie), while
 * placing the four trailing projects last in exact configured order.
 */
export function getPublishedProjects(projects: readonly ProjectCaseStudy[]): ProjectCaseStudy[] {
  return projects
    .filter((project) => project.publishStatus === 'published')
    .slice()
    .sort((a, b) => {
      const aTrail = TRAILING_SLUG_RANK.get(a.slug) ?? -1;
      const bTrail = TRAILING_SLUG_RANK.get(b.slug) ?? -1;
      if (aTrail !== bTrail) {
        if (aTrail === -1) return -1;
        if (bTrail === -1) return 1;
        return aTrail - bTrail;
      }
      return a.order - b.order || Number(b.featured) - Number(a.featured);
    });
}

/**
 * Returns only categories that actually contain at least one available project
 * ("Only display categories that contain available projects"), always keeping
 * 'All Projects' first when published projects exist.
 */
export function getAvailableCategories(
  projects: readonly ProjectCaseStudy[],
  orderedCategories: readonly ProjectCategory[],
): ProjectCategory[] {
  const counts = getCategoryCounts(projects, orderedCategories);
  return orderedCategories.filter((cat) => (counts[cat] ?? 0) > 0);
}

/**
 * Filters projects by category ("All Projects" or any category in the
 * project's multi-category array) and search query, guaranteeing zero duplicates.
 */
export function filterAndSearchProjects(
  projects: readonly ProjectCaseStudy[],
  options: { category: ProjectCategory; query: string },
): ProjectCaseStudy[] {
  const { category, query } = options;
  const trimmedQuery = query.trim().toLowerCase();

  const seenIds = new Set<string>();
  return projects.filter((project) => {
    if (seenIds.has(project.id)) return false;

    const matchesCategory =
      category === 'All Projects' ? true : project.categories.includes(category);

    if (!matchesCategory) return false;

    if (trimmedQuery) {
      const searchableText = [
        project.title,
        project.brandName,
        project.subtitle,
        project.industry,
        project.mediaType,
        project.shortDescription,
        project.primaryCategoryLabel,
        project.role,
        project.conceptStatus,
        ...project.skills,
        ...project.categories,
        ...project.tools,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableText.includes(trimmedQuery)) return false;
    }

    seenIds.add(project.id);
    return true;
  });
}

/**
 * Collects all referenced upload filenames across the portfolio registry for audit/reporting.
 */
export function collectProjectAssetFilenames(
  projects: readonly ProjectCaseStudy[],
): string[] {
  const files = new Set<string>();

  for (const project of projects) {
    if (project.coverAssetFileName) files.add(project.coverAssetFileName);
    for (const item of project.gallery) {
      if (item.assetFileName) files.add(item.assetFileName);
    }
    if (project.hospitalityCollection) {
      for (const venue of project.hospitalityCollection.venues) {
        files.add(venue.staticAssetFile);
        files.add(venue.videoAssetFile);
      }
      files.add(project.hospitalityCollection.pdfPresentation.pdfFileName);
    }
    if (project.instagramFocusShowcase?.assetFileName) {
      files.add(project.instagramFocusShowcase.assetFileName);
    }
    if (project.productMagnifierShowcase?.assetFileName) {
      files.add(project.productMagnifierShowcase.assetFileName);
    }
    if (project.moodboardCollection) {
      for (const theme of project.moodboardCollection.themes) {
        files.add(theme.assetFileName);
      }
    }
    if (project.reelsCollection) {
      for (const reel of project.reelsCollection.reels) {
        files.add(reel.assetFileName);
      }
    }
  }

  return Array.from(files);
}

/**
 * Slices a list for pagination cleanly.
 */
export function paginateProjects<T>(
  items: readonly T[],
  visibleLimit: number,
): { visibleItems: T[]; hasMore: boolean; remainingCount: number } {
  const safeLimit = Math.max(1, visibleLimit);
  const visibleItems = items.slice(0, safeLimit);
  const remainingCount = Math.max(0, items.length - visibleItems.length);
  return {
    visibleItems,
    hasMore: remainingCount > 0,
    remainingCount,
  };
}

/**
 * Returns Previous / Next neighbors and up to `maxRelated` related projects
 * sharing overlapping categories with the active project.
 */
export function getProjectNeighbors(
  publishedProjects: readonly ProjectCaseStudy[],
  slug: string,
  maxRelated = 3,
): {
  current: ProjectCaseStudy | null;
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
  related: ProjectCaseStudy[];
} {
  const index = publishedProjects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { current: null, previous: null, next: null, related: [] };
  }

  const current = publishedProjects[index];
  const total = publishedProjects.length;
  const previous = total > 1 ? publishedProjects[(index - 1 + total) % total] : null;
  const next = total > 1 ? publishedProjects[(index + 1) % total] : null;

  const related = publishedProjects
    .filter((candidate) => candidate.slug !== current.slug)
    .map((candidate) => ({
      project: candidate,
      overlap: candidate.categories.filter((c) => current.categories.includes(c)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap || a.project.order - b.project.order)
    .slice(0, maxRelated)
    .map((entry) => entry.project);

  return { current, previous, next, related };
}

export function addProjectRecord(
  projects: readonly ProjectCaseStudy[],
  draft: NewProjectDraft,
): ProjectCaseStudy[] {
  const maxOrder = projects.reduce((max, item) => Math.max(max, item.order), 0);
  const record: ProjectCaseStudy = {
    ...draft,
    id: draft.id ?? draft.slug,
    order: draft.order ?? maxOrder + 1,
  };

  if (projects.some((item) => item.slug === record.slug || item.id === record.id)) {
    throw new Error(`Duplicate project identifier or slug: ${record.slug}`);
  }

  return [...projects, record];
}

export function updateProjectRecord(
  projects: readonly ProjectCaseStudy[],
  slug: string,
  patch: Partial<ProjectCaseStudy>,
): ProjectCaseStudy[] {
  return projects.map((item) => (item.slug === slug ? { ...item, ...patch } : item));
}

export function removeProjectRecord(
  projects: readonly ProjectCaseStudy[],
  slug: string,
): ProjectCaseStudy[] {
  return projects.filter((item) => item.slug !== slug);
}

export function setProjectStatus(
  projects: readonly ProjectCaseStudy[],
  slug: string,
  publishStatus: ProjectPublishStatus,
): ProjectCaseStudy[] {
  return updateProjectRecord(projects, slug, { publishStatus });
}

export function toggleFeaturedProject(
  projects: readonly ProjectCaseStudy[],
  slug: string,
): ProjectCaseStudy[] {
  return projects.map((item) =>
    item.slug === slug ? { ...item, featured: !item.featured } : item,
  );
}

export function reorderProjects(
  projects: readonly ProjectCaseStudy[],
  orderedSlugs: readonly string[],
): ProjectCaseStudy[] {
  const rankMap = new Map(orderedSlugs.map((slug, index) => [slug, index + 1]));
  return projects
    .map((item, fallbackIndex) => ({
      ...item,
      order: rankMap.get(item.slug) ?? orderedSlugs.length + fallbackIndex + 1,
    }))
    .sort((a, b) => a.order - b.order);
}

export function getCategoryCounts(
  projects: readonly ProjectCaseStudy[],
  categories: readonly ProjectCategory[],
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const category of categories) {
    counts[category] = filterAndSearchProjects(projects, { category, query: '' }).length;
  }
  return counts;
}
