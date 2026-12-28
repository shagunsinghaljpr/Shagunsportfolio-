export type BlogTopic =
  | 'Marketing'
  | 'Design'
  | 'Technology'
  | 'Photography'
  | 'Writing';

export type BlogFilterTopic = 'All' | BlogTopic;

export const BLOG_TOPICS: readonly BlogFilterTopic[] = [
  'All',
  'Marketing',
  'Design',
  'Technology',
  'Photography',
  'Writing',
] as const;

export interface BlogProjectLink {
  type: 'project' | 'concept';
  slug: string;
  label: string;
  photoId?: string;
  hash?: string;
}

export interface BlogFurtherReadingItem {
  label: string;
  url: string;
}

/**
 * Interactive two-choice reader check:
 * [question, [optionA, optionB], zeroBasedCorrectIndex, explanation]
 */
export type BlogQuizTuple = readonly [string, readonly [string, string], 0 | 1, string];

export interface BlogPost {
  slug: string;
  author: string;
  group: string;
  topic: BlogTopic;
  title: string;
  excerpt: string;
  tags: readonly string[];
  body: string;
  relatedSlugs: readonly [string, string];
  featured: boolean;
  projectMatch: BlogProjectLink;
  coverImageUrl?: string;
  coverImageAlt?: string;
  coverEyebrow?: string;
  writingInsetPortrait?: boolean;
  processInsetPortrait?: boolean;
  test?: BlogQuizTuple;
  furtherReading?: readonly BlogFurtherReadingItem[];
}

/**
 * Deduplicates posts by unique slug while preserving first-seen order.
 */
export function dedupeBlogPosts(posts: readonly BlogPost[]): BlogPost[] {
  const seen = new Set<string>();
  const out: BlogPost[] = [];
  for (const post of posts) {
    const key = post.slug.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(post);
  }
  return out;
}

/**
 * Non-destructively merges imported journal posts with existing portfolio posts by slug.
 * Preserves existing manual edits (title, body, excerpt, tags) while enriching optional fields
 * (test, furtherReading) when absent, and appends genuinely new posts once.
 */
export function mergeBlogPosts(
  existingPosts: readonly BlogPost[],
  importedPosts: readonly BlogPost[],
): BlogPost[] {
  const existingBySlug = new Map<string, BlogPost>();
  const mergedOrder: BlogPost[] = [];

  for (const post of dedupeBlogPosts(existingPosts)) {
    existingBySlug.set(post.slug, post);
    mergedOrder.push(post);
  }

  for (const imported of dedupeBlogPosts(importedPosts)) {
    const existing = existingBySlug.get(imported.slug);
    if (!existing) {
      existingBySlug.set(imported.slug, imported);
      mergedOrder.push(imported);
    } else {
      const idx = mergedOrder.findIndex((p) => p.slug === imported.slug);
      if (idx !== -1) {
        mergedOrder[idx] = {
          ...existing,
          test: existing.test ?? imported.test,
          furtherReading: existing.furtherReading ?? imported.furtherReading,
        };
      }
    }
  }

  return mergedOrder;
}

export function evaluateQuizAnswer(
  quiz: BlogQuizTuple,
  selectedIndex: 0 | 1,
): {
  isCorrect: boolean;
  correctIndex: 0 | 1;
  explanation: string;
} {
  const [, , correctIndex, explanation] = quiz;
  return {
    isCorrect: selectedIndex === correctIndex,
    correctIndex,
    explanation,
  };
}

const SAVED_STORIES_KEY = 'shagun_portfolio_saved_stories_v1';
let memorySavedSlugs: string[] = [];

export function readSavedStorySlugs(): string[] {
  if (typeof window === 'undefined') return [...memorySavedSlugs];
  for (const store of [
    () => window.localStorage,
    () => window.sessionStorage,
  ]) {
    try {
      const raw = store().getItem(SAVED_STORIES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const clean = parsed.filter((item): item is string => typeof item === 'string');
          memorySavedSlugs = clean;
          return clean;
        }
      }
    } catch {
      // Try next storage fallback cleanly
    }
  }
  return [...memorySavedSlugs];
}

export function writeSavedStorySlugs(slugs: readonly string[]): string[] {
  const unique = Array.from(new Set(slugs.map((s) => s.trim()).filter(Boolean)));
  memorySavedSlugs = unique;
  if (typeof window === 'undefined') return unique;

  const serialized = JSON.stringify(unique);
  let persisted = false;
  try {
    window.localStorage.setItem(SAVED_STORIES_KEY, serialized);
    persisted = true;
  } catch {
    // Ignore and fall back to sessionStorage
  }
  if (!persisted) {
    try {
      window.sessionStorage.setItem(SAVED_STORIES_KEY, serialized);
    } catch {
      // In-memory fallback already updated
    }
  }
  return unique;
}

/**
 * Calculates reading time at 200 words per minute, rounded up, minimum 1 minute.
 */
export function calculateReadingTimeMinutes(body: string): number {
  const words = body
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\*\*/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return Math.max(1, Math.ceil(words.length / 200));
}

export function getTopicCounts(
  posts: readonly BlogPost[],
): Record<BlogFilterTopic, number> {
  const counts: Record<BlogFilterTopic, number> = {
    All: posts.length,
    Marketing: 0,
    Design: 0,
    Technology: 0,
    Photography: 0,
    Writing: 0,
  };
  for (const post of posts) {
    counts[post.topic] = (counts[post.topic] ?? 0) + 1;
  }
  return counts;
}

export function filterBlogPosts(
  posts: readonly BlogPost[],
  topic: BlogFilterTopic,
  query: string,
): BlogPost[] {
  const normalized = query.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesTopic = topic === 'All' || post.topic === topic;
    if (!matchesTopic) return false;
    if (!normalized) return true;
    const haystack = [
      post.title,
      post.excerpt,
      post.topic,
      post.group,
      ...post.tags,
      post.body,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export type ArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'blockquote'; stanzas: string[][] };

/**
 * Parses controlled article Markdown (H2 headings, paragraphs, multi-stanza blockquotes)
 * into semantic blocks for safe React rendering (zero raw HTML injection).
 */
export function parseArticleBlocks(body: string): ArticleBlock[] {
  const rawLines = body.replace(/\r\n/g, '\n').split('\n');
  const blocks: ArticleBlock[] = [];
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('>')) {
      const stanzas: string[][] = [];
      let currentStanza: string[] = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith('>')) {
        const stripped = rawLines[i].trim().replace(/^>\s?/, '');
        if (!stripped) {
          if (currentStanza.length > 0) {
            stanzas.push(currentStanza);
            currentStanza = [];
          }
        } else {
          currentStanza.push(stripped);
        }
        i += 1;
      }
      if (currentStanza.length > 0) {
        stanzas.push(currentStanza);
      }
      blocks.push({ type: 'blockquote', stanzas });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < rawLines.length &&
      rawLines[i].trim().length > 0 &&
      !rawLines[i].trim().startsWith('## ') &&
      !rawLines[i].trim().startsWith('>')
    ) {
      paraLines.push(rawLines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}
