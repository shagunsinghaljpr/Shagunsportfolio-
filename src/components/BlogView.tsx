import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  Search,
  X,
} from 'lucide-react';
import {
  BLOG_COPY,
  BLOG_POSTS,
  getBlogPostBySlug,
} from '../data/blogData';
import { resolvePortrait } from '../data/portraitsData';
import {
  BLOG_TOPICS,
  calculateReadingTimeMinutes,
  evaluateQuizAnswer,
  filterBlogPosts,
  getTopicCounts,
  parseArticleBlocks,
  readSavedStorySlugs,
  writeSavedStorySlugs,
  type BlogFilterTopic,
  type BlogPost,
  type BlogProjectLink,
} from '../utils/blogEngine';
import { buildBlogUrl, buildProjectUrl } from '../utils/navigationController';
import { PortraitMedia } from './PortraitMedia';

const DEFAULT_META_TITLE =
  'Shagun Singhal | Creative Technologist, Designer & Digital Marketer';
const DEFAULT_META_DESC =
  "Explore Shagun Singhal's portfolio of graphic design, digital marketing, social media management, UI/UX design, web development and AI-assisted creative projects from Jaipur, India.";

export interface SavedBlogListState {
  topic: BlogFilterTopic;
  query: string;
  scrollY: number;
  focusSlug: string | null;
}

interface BlogViewProps {
  articleSlug: string | null;
  listState: SavedBlogListState;
  onListStateChange: (next: Partial<SavedBlogListState>) => void;
  onOpenArticle: (slug: string, triggerElement?: HTMLElement | null) => void;
  onBackToBlogIndex: () => void;
  onOpenProjectLink: (link: BlogProjectLink) => void;
  onLetsConnect: () => void;
}

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#3A1014]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function syncDocumentMeta(title: string, description: string) {
  if (typeof document === 'undefined') return;
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', description);
  }
}

export function BlogView({
  articleSlug,
  listState,
  onListStateChange,
  onOpenArticle,
  onBackToBlogIndex,
  onOpenProjectLink,
  onLetsConnect,
}: BlogViewProps) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [manualCopyUrl, setManualCopyUrl] = useState<string | null>(null);
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => readSavedStorySlugs());
  const [savedOnly, setSavedOnly] = useState<boolean>(false);
  const [selectedQuizChoice, setSelectedQuizChoice] = useState<0 | 1 | null>(null);
  const cardLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const topicCounts = useMemo(() => getTopicCounts(BLOG_POSTS), []);
  const filteredPosts = useMemo(() => {
    const base = filterBlogPosts(BLOG_POSTS, listState.topic, listState.query);
    if (!savedOnly) return base;
    return base.filter((p) => savedSlugs.includes(p.slug));
  }, [listState.topic, listState.query, savedOnly, savedSlugs]);

  // Featured post card shown prominently at top when matched; omitted from the remaining grid so no story appears twice
  const featuredInFilter = useMemo(
    () => filteredPosts.find((p) => p.featured) ?? null,
    [filteredPosts],
  );
  const gridPosts = useMemo(
    () =>
      featuredInFilter
        ? filteredPosts.filter((p) => p.slug !== featuredInFilter.slug)
        : filteredPosts,
    [filteredPosts, featuredInFilter],
  );

  const activeArticle: BlogPost | undefined = useMemo(
    () => (articleSlug ? getBlogPostBySlug(articleSlug) : undefined),
    [articleSlug],
  );

  const wideBlogPortrait = useMemo(() => resolvePortrait('P07'), []);
  const narrowBlogPortrait = useMemo(() => resolvePortrait('P10'), []);
  const bylineAvatar = useMemo(() => resolvePortrait('P04'), []);
  const writingInset = useMemo(() => resolvePortrait('P05'), []);
  const processInset = useMemo(() => resolvePortrait('P06'), []);
  const endNotePortrait = useMemo(() => resolvePortrait('P11'), []);

  const toggleSavedStory = (slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      return writeSavedStorySlugs(next);
    });
  };

  // Sync unique document <title> and <meta name="description"> for Blog index & article views
  useEffect(() => {
    if (articleSlug && activeArticle) {
      syncDocumentMeta(
        `${activeArticle.title} | Blog | Shagun Singhal`,
        activeArticle.excerpt,
      );
    } else if (articleSlug && !activeArticle) {
      syncDocumentMeta('Article not found | Blog | Shagun Singhal', BLOG_COPY.intro);
    } else {
      syncDocumentMeta(
        'Blog — Notes from my desk | Shagun Singhal',
        BLOG_COPY.intro,
      );
    }
    return () => {
      syncDocumentMeta(DEFAULT_META_TITLE, DEFAULT_META_DESC);
    };
  }, [articleSlug, activeArticle]);

  // Restore saved scroll position and keyboard focus when returning to Blog index
  useEffect(() => {
    if (articleSlug !== null || typeof window === 'undefined') return;
    const targetY = listState.scrollY;
    const focusTargetSlug = listState.focusSlug;

    if (targetY > 0 || focusTargetSlug) {
      const frame = window.requestAnimationFrame(() => {
        if (targetY > 0) {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        if (focusTargetSlug) {
          cardLinkRefs.current[focusTargetSlug]?.focus({ preventScroll: true });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [articleSlug, listState.scrollY, listState.focusSlug]);

  const [articleProgress, setArticleProgress] = useState(0);

  // Scroll to top & reset transient UI state when opening an individual article
  useEffect(() => {
    if (!articleSlug || typeof window === 'undefined') return;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCopiedSlug(null);
    setManualCopyUrl(null);
    setSelectedQuizChoice(null);
    setArticleProgress(0);
  }, [articleSlug]);

  useEffect(() => {
    if (!articleSlug || typeof window === 'undefined') return;
    const updateProgress = () => {
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setArticleProgress(Math.max(0, Math.min(1, window.scrollY / scrollable)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [articleSlug]);

  const handleCopyArticleLink = async (slug: string) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${buildBlogUrl(slug)}`
        : buildBlogUrl(slug);
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedSlug(slug);
        setManualCopyUrl(null);
        window.setTimeout(() => setCopiedSlug(null), 2400);
        return;
      }
    } catch {
      // Fall through to honest manual copy URL display
    }
    setManualCopyUrl(shareUrl);
  };

  const renderProjectHref = (link: BlogProjectLink) => {
    if (link.type === 'concept') {
      return `/?concept=${encodeURIComponent(link.slug)}`;
    }
    return buildProjectUrl(link.slug, {
      photo: link.photoId,
      hash: link.hash,
    });
  };

  // MISSING SLUG FALLBACK VIEW
  if (articleSlug && !activeArticle) {
    return (
      <main id="main-content" className="min-h-[70vh] bg-[#F7EFE2] text-[#422515]">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
            {BLOG_COPY.navTitle}
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]">
            Article not found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#422515]">
            This link does not match a published note. Return to the Blog index to browse all ten articles.
          </p>
          <div className="mt-8">
            <a
              href="/blog"
              onClick={(e) => {
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                  return;
                }
                e.preventDefault();
                onBackToBlogIndex();
              }}
              className="btn-press inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-5 py-2.5 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{BLOG_COPY.returnLink}</span>
            </a>
          </div>
        </div>
      </main>
    );
  }

  // ARTICLE READING VIEW (/blog/:slug)
  if (activeArticle) {
    const minutes = calculateReadingTimeMinutes(activeArticle.body);
    const blocks = parseArticleBlocks(activeArticle.body);
    const relatedPosts = activeArticle.relatedSlugs
      .map((s) => getBlogPostBySlug(s))
      .filter((p): p is BlogPost => Boolean(p));

    const firstPoemBlockIdx = blocks.findIndex((b) => b.type === 'blockquote');
    const showWritingInset = Boolean(
      activeArticle.writingInsetPortrait || activeArticle.topic === 'Writing',
    );
    const showProcessInset =
      !showWritingInset &&
      Boolean(
        activeArticle.processInsetPortrait ||
          activeArticle.topic === 'Design',
      );
    const isArticleSaved = savedSlugs.includes(activeArticle.slug);
    const quizResult =
      activeArticle.test && selectedQuizChoice !== null
        ? evaluateQuizAnswer(activeArticle.test, selectedQuizChoice)
        : null;

    return (
      <main id="main-content" className="min-h-screen bg-[#F7EFE2] text-[#422515]">
        <div
          data-testid="article-reading-progress"
          aria-hidden="true"
          className="sticky top-[57px] sm:top-[61px] z-30 h-[2px] w-full bg-[#A3713E]/20 overflow-hidden"
        >
          <div
            style={{ transform: `scaleX(${articleProgress})` }}
            className="h-full origin-left bg-[#5B0F1A] transition-transform duration-75"
          />
        </div>
        <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
          {/* Top Breadcrumb Return Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-5">
            <a
              href="/blog"
              onClick={(e) => {
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                  return;
                }
                e.preventDefault();
                onBackToBlogIndex();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{BLOG_COPY.returnLink}</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed={isArticleSaved}
                onClick={() => toggleSavedStory(activeArticle.slug)}
                className={`btn-press inline-flex min-h-[38px] items-center gap-1.5 border px-3.5 py-1.5 text-xs font-semibold ${
                  isArticleSaved
                    ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                    : 'border-[#3A1014]/35 bg-[#FBF6EE] text-[#3A1014] hover:bg-[#EFE0C9]'
                }`}
              >
                <Bookmark
                  className="h-3.5 w-3.5"
                  fill={isArticleSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isArticleSaved ? 'Saved' : 'Save story'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyArticleLink(activeArticle.slug)}
                className="btn-press inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-3.5 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#EFE0C9]"
              >
                {copiedSlug === activeArticle.slug ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {manualCopyUrl && (
            <div className="mt-4 border border-[#A3713E]/45 bg-[#FBF6EE] p-3 text-xs text-[#3A1014]">
              <p className="font-semibold">Copy this article link:</p>
              <input
                type="text"
                readOnly
                value={manualCopyUrl}
                onFocus={(e) => e.currentTarget.select()}
                aria-label="Article link"
                className="mt-1.5 w-full border border-[#A3713E]/40 bg-[#F7EFE2] px-2.5 py-1.5 text-xs text-[#3A1014]"
              />
            </div>
          )}

          {/* Article Header (single <h1>) */}
          <header className="mt-8 border-b border-[#A3713E]/30 pb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#5C3924]">
              <span className="border border-[#A3713E]/45 bg-[#FBF6EE] px-2.5 py-0.5 text-[#3A1014]">
                {activeArticle.topic}
              </span>
              <span>{activeArticle.group}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {minutes} min read
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-[#3A1014]">
              {activeArticle.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-[#422515]">
              {activeArticle.excerpt}
            </p>

            {/* Mandatory 44-52 px circular P04 author portrait beside Shagun Singhal */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <PortraitMedia
                  primary={bylineAvatar}
                  alt={activeArticle.author}
                  width={48}
                  height={48}
                  loading="eager"
                  className="h-12 w-12 rounded-full border border-[#A3713E]/45 object-cover shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-[#3A1014]">
                    {activeArticle.author}
                  </p>
                  <p className="text-xs text-[#5C3924]">
                    Creative Technologist · Jaipur
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#A3713E]/30 bg-[#FBF6EE] px-2.5 py-1 text-[11px] font-medium text-[#5C3924]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Optional Clean Article Media Frame */}
          {activeArticle.coverImageUrl && (
            <figure
              style={{ viewTransitionName: `blog-cover-${activeArticle.slug}` }}
              className="mt-8 border border-[#A3713E]/40 bg-[#FBF6EE] p-3 sm:p-4"
            >
              <img
                src={activeArticle.coverImageUrl}
                alt={activeArticle.coverImageAlt ?? activeArticle.title}
                className="mx-auto max-h-[520px] w-auto max-w-full object-contain"
              />
            </figure>
          )}

          {/* Article Body Blocks */}
          <div className="mt-10 max-w-[68ch] space-y-6 text-[16.5px] leading-[1.8] text-[#422515]">
            {blocks.map((block, index) => {
              if (block.type === 'h2') {
                return (
                  <h2
                    key={index}
                    className="pt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'blockquote') {
                const blockquoteEl = (
                  <blockquote
                    key={`bq-${index}`}
                    className="border-l-2 border-[#3A1014] bg-[#FBF6EE] px-5 py-5 font-serif text-lg sm:text-xl leading-relaxed text-[#3A1014] space-y-4"
                  >
                    {block.stanzas.map((stanza, sIdx) => (
                      <p key={sIdx} className="whitespace-pre-line">
                        {stanza.map((line, lIdx) => (
                          <React.Fragment key={lIdx}>
                            {line}
                            {lIdx < stanza.length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </p>
                    ))}
                  </blockquote>
                );

                if (showWritingInset && index === firstPoemBlockIdx) {
                  return (
                    <div
                      key={index}
                      className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_220px] sm:items-start"
                    >
                      {blockquoteEl}
                      <figure className="border border-[#A3713E]/35 bg-[#FBF6EE] p-2">
                        <PortraitMedia
                          primary={writingInset}
                          loading="lazy"
                          className="aspect-[352/496] w-full max-w-[240px] object-cover"
                        />
                      </figure>
                    </div>
                  );
                }

                return <React.Fragment key={index}>{blockquoteEl}</React.Fragment>;
              }

              const isLastParagraph = index === blocks.length - 1;
              if (showProcessInset && isLastParagraph) {
                return (
                  <div
                    key={index}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_210px] sm:items-start"
                  >
                    <p>{renderInlineBold(block.text)}</p>
                    <figure className="border border-[#A3713E]/35 bg-[#FBF6EE] p-2">
                      <PortraitMedia
                        primary={processInset}
                        loading="lazy"
                        className="aspect-[747/1006] w-full max-w-[210px] object-cover"
                      />
                    </figure>
                  </div>
                );
              }

              return (
                <p key={index}>
                  {renderInlineBold(block.text)}
                </p>
              );
            })}
          </div>

          {/* Interactive Reader Quiz (when present on supplied article) */}
          {activeArticle.test && (
            <section
              aria-label="Reader reflection check"
              className="mt-10 border border-[#A3713E]/45 bg-[#FBF6EE] p-6"
            >
              <fieldset>
                <legend className="font-serif text-xl font-semibold text-[#3A1014]">
                  {activeArticle.test[0]}
                </legend>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeArticle.test[1].map((optionText, optIdx) => {
                    const idx = optIdx as 0 | 1;
                    const isSelected = selectedQuizChoice === idx;
                    const isRightOption =
                      selectedQuizChoice !== null &&
                      idx === activeArticle.test?.[2];
                    return (
                      <button
                        key={optionText}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedQuizChoice(idx)}
                        className={`btn-press min-h-[44px] border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          isSelected
                            ? isRightOption
                              ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                              : 'border-[#8B1E24] bg-[#EFE0C9] text-[#3A1014]'
                            : 'border-[#A3713E]/45 bg-[#F7EFE2] text-[#3A1014] hover:border-[#3A1014]'
                        }`}
                      >
                        {optionText}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {quizResult && (
                <div
                  role="status"
                  className="mt-4 border-l-2 border-[#3A1014] bg-[#F7EFE2] px-4 py-3 text-sm leading-relaxed text-[#422515]"
                >
                  <p className="font-semibold text-[#3A1014]">
                    {quizResult.isCorrect ? 'Right reading.' : 'Another way to look at it:'}
                  </p>
                  <p className="mt-1">{quizResult.explanation}</p>
                </div>
              )}
            </section>
          )}

          {/* Further Reading (when present on article) */}
          {activeArticle.furtherReading && activeArticle.furtherReading.length > 0 && (
            <section
              aria-label="Further reading"
              className="mt-10 border border-[#A3713E]/35 bg-[#FBF6EE] p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                Further reading
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {activeArticle.furtherReading.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target={item.url.startsWith('http') ? '_blank' : undefined}
                      rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#3A1014] hover:underline underline-offset-4"
                    >
                      <span>{item.label}</span>
                      {item.url.startsWith('http') && (
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Matched Project CTA */}
          <section
            aria-label="Related portfolio project"
            className="mt-12 border border-[#A3713E]/45 bg-[#FBF6EE] p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              From the portfolio
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="font-serif text-xl font-semibold text-[#3A1014]">
                {activeArticle.projectMatch.label}
              </p>
              <a
                href={renderProjectHref(activeArticle.projectMatch)}
                onClick={(e) => {
                  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                    return;
                  }
                  e.preventDefault();
                  onOpenProjectLink(activeArticle.projectMatch);
                }}
                className="btn-press inline-flex min-h-[42px] items-center gap-2 bg-[#3A1014] px-5 py-2 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
              >
                <span>{activeArticle.projectMatch.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Author Bio End Note paired with P11 portrait */}
          <section
            aria-label="About the author"
            className="mt-8 flex flex-col gap-5 border-y border-[#A3713E]/30 py-6 sm:flex-row sm:items-center"
          >
            <figure className="w-20 sm:w-24 shrink-0 overflow-hidden border border-[#A3713E]/40 bg-[#FBF6EE] p-1">
              <PortraitMedia
                primary={endNotePortrait}
                loading="lazy"
                className="aspect-[435/500] w-full object-cover"
              />
            </figure>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                About {BLOG_COPY.byline}
              </p>
              <p className="mt-2 max-w-[66ch] text-sm sm:text-base leading-relaxed text-[#422515]">
                {BLOG_COPY.authorBio}
              </p>
            </div>
          </section>

          {/* Read Next */}
          {relatedPosts.length > 0 && (
            <section aria-labelledby="read-next-heading" className="mt-12">
              <h2
                id="read-next-heading"
                className="font-serif text-2xl font-semibold text-[#3A1014]"
              >
                {BLOG_COPY.relatedHeading}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {relatedPosts.map((rel) => {
                  const relMinutes = calculateReadingTimeMinutes(rel.body);
                  return (
                    <article
                      key={rel.slug}
                      className="flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE] p-5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#5C3924]">
                          {rel.topic} · {rel.group} · {relMinutes} min read
                        </p>
                        <h3 className="mt-2 font-serif text-xl font-semibold text-[#3A1014]">
                          <a
                            href={`/blog/${rel.slug}`}
                            onClick={(e) => {
                              if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                                return;
                              }
                              e.preventDefault();
                              onOpenArticle(rel.slug, e.currentTarget);
                            }}
                            className="hover:underline underline-offset-4"
                          >
                            {rel.title}
                          </a>
                        </h3>
                        <p className="mt-2 text-sm text-[#422515]">
                          {rel.excerpt}
                        </p>
                      </div>
                      <a
                        href={`/blog/${rel.slug}`}
                        onClick={(e) => {
                          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                            return;
                          }
                          e.preventDefault();
                          onOpenArticle(rel.slug, e.currentTarget);
                        }}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4"
                      >
                        <span>Read article</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Footer Navigation Row */}
          <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#A3713E]/35 pt-6">
            <a
              href="/blog"
              onClick={(e) => {
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                  return;
                }
                e.preventDefault();
                onBackToBlogIndex();
              }}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{BLOG_COPY.returnLink}</span>
            </a>

            <button
              type="button"
              onClick={onLetsConnect}
              className="btn-press inline-flex min-h-[42px] items-center gap-2 bg-[#3A1014] px-5 py-2 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{BLOG_COPY.contactAction}</span>
            </button>
          </footer>
        </article>
      </main>
    );
  }

  // BLOG INDEX VIEW (/blog)
  const renderCardMedia = (post: BlogPost, isFeaturedCard = false) => {
    if (post.coverImageUrl) {
      return (
        <div
          style={{ viewTransitionName: `blog-cover-${post.slug}` }}
          className={`overflow-hidden border border-[#A3713E]/30 bg-[#FBF6EE] ${
            isFeaturedCard ? 'aspect-[16/10]' : 'aspect-[4/3]'
          } flex items-center justify-center p-2`}
        >
          <img
            src={post.coverImageUrl}
            alt={post.coverImageAlt ?? post.title}
            className="h-full w-full object-contain"
          />
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col justify-between border border-[#A3713E]/30 bg-[#EFE0C9]/65 p-5 ${
          isFeaturedCard ? 'min-h-[160px]' : 'min-h-[120px]'
        }`}
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
          {post.group}
        </span>
        <p className="mt-3 font-serif text-lg sm:text-xl italic leading-snug text-[#3A1014]">
          {post.coverEyebrow ?? post.title}
        </p>
      </div>
    );
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#F7EFE2] text-[#422515]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        {/* Intro Header + Mandatory Responsive Portrait (P07 wide / P10 narrow) */}
        <header className="border-b border-[#A3713E]/35 pb-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
                {BLOG_COPY.editorialLine}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#3A1014]">
                {BLOG_COPY.navTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#422515]">
                {BLOG_COPY.intro}
              </p>
              <p className="mt-3 text-xs font-medium text-[#5C3924]">
                {BLOG_POSTS.length} articles · {BLOG_COPY.byline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden border border-[#A3713E]/40 bg-[#FBF6EE] p-2">
                <PortraitMedia
                  primary={narrowBlogPortrait}
                  wide={wideBlogPortrait}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[4/5] md:aspect-[3/2] max-h-[380px] md:max-h-[340px] w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </header>

        {/* Search & Topic Controls (Always visible, including when empty) */}
        <section aria-label="Filter articles" className="mt-8 space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <label
                htmlFor="blog-search-input"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C3924]"
              >
                {BLOG_COPY.searchLabel}
              </label>
              <div className="relative mt-1.5">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C3924]"
                  aria-hidden="true"
                />
                <input
                  id="blog-search-input"
                  type="search"
                  value={listState.query}
                  onChange={(e) =>
                    onListStateChange({ query: e.target.value, scrollY: 0 })
                  }
                  placeholder={BLOG_COPY.searchHint}
                  className="min-h-[44px] w-full border border-[#A3713E]/45 bg-[#FBF6EE] py-2 pr-10 pl-10 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                />
                {listState.query && (
                  <button
                    type="button"
                    onClick={() => onListStateChange({ query: '', scrollY: 0 })}
                    aria-label="Clear search query"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#5C3924] hover:text-[#3A1014]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-6 md:text-right">
              <p className="text-xs font-medium text-[#5C3924]">
                Showing <strong className="text-[#3A1014]">{filteredPosts.length}</strong> of{' '}
                {BLOG_POSTS.length} articles
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter by topic"
            className="flex flex-wrap gap-2"
          >
            {BLOG_TOPICS.map((topic) => {
              const active = !savedOnly && listState.topic === topic;
              const count = topicCounts[topic] ?? 0;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSavedOnly(false);
                    onListStateChange({ topic, scrollY: 0 });
                  }}
                  className={`btn-press border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                      : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014]'
                  }`}
                >
                  {topic} ({count})
                </button>
              );
            })}

            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={() => {
                setSavedOnly((prev) => !prev);
                onListStateChange({ scrollY: 0 });
              }}
              className={`btn-press inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                savedOnly
                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                  : 'border-[#A3713E]/40 bg-[#FBF6EE] text-[#422515] hover:border-[#3A1014]'
              }`}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={savedOnly ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>Saved ({savedSlugs.length})</span>
            </button>
          </div>
        </section>

        {/* Empty Search / Filter State */}
        {filteredPosts.length === 0 ? (
          <div className="mt-10 border border-[#A3713E]/45 bg-[#FBF6EE] p-8 text-center">
            <p className="font-serif text-xl text-[#3A1014]">
              {savedOnly ? 'No saved stories yet. Bookmark any article to keep it here.' : BLOG_COPY.emptyState}
            </p>
            <button
              type="button"
              onClick={() => {
                setSavedOnly(false);
                onListStateChange({ topic: 'All', query: '', scrollY: 0, focusSlug: null });
              }}
              className="btn-press mt-5 inline-flex min-h-[42px] items-center gap-2 bg-[#3A1014] px-5 py-2 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
            >
              {BLOG_COPY.resetAction}
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Featured Story Card */}
            {featuredInFilter && (
              <article className="grid grid-cols-1 gap-6 border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  {renderCardMedia(featuredInFilter, true)}
                </div>
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#5C3924]">
                    <span className="border border-[#A3713E]/45 bg-[#F7EFE2] px-2.5 py-0.5 text-[#3A1014]">
                      Featured · {featuredInFilter.topic}
                    </span>
                    <span>{featuredInFilter.group}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {calculateReadingTimeMinutes(featuredInFilter.body)} min read
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                    <a
                      ref={(el) => {
                        cardLinkRefs.current[featuredInFilter.slug] = el;
                      }}
                      href={`/blog/${featuredInFilter.slug}`}
                      onClick={(e) => {
                        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                          return;
                        }
                        e.preventDefault();
                        onOpenArticle(featuredInFilter.slug, e.currentTarget);
                      }}
                      className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
                    >
                      {featuredInFilter.title}
                    </a>
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-[#422515]">
                    {featuredInFilter.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featuredInFilter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#A3713E]/30 bg-[#F7EFE2] px-2 py-0.5 text-[11px] font-medium text-[#5C3924]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <a
                      href={`/blog/${featuredInFilter.slug}`}
                      onClick={(e) => {
                        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                          return;
                        }
                        e.preventDefault();
                        onOpenArticle(featuredInFilter.slug, e.currentTarget);
                      }}
                      className="editorial-link-arrow inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
                    >
                      <span>Read article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      aria-pressed={savedSlugs.includes(featuredInFilter.slug)}
                      aria-label={
                        savedSlugs.includes(featuredInFilter.slug)
                          ? `Remove ${featuredInFilter.title} from saved stories`
                          : `Save ${featuredInFilter.title}`
                      }
                      onClick={() => toggleSavedStory(featuredInFilter.slug)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#A3713E]/40 bg-[#F7EFE2] px-3 py-1 text-xs font-semibold text-[#3A1014] hover:border-[#3A1014]"
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={savedSlugs.includes(featuredInFilter.slug) ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                      <span>{savedSlugs.includes(featuredInFilter.slug) ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Articles Grid (Strictly unique — featured story never duplicated) */}
            {gridPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => {
                  const minutes = calculateReadingTimeMinutes(post.body);
                  return (
                    <article
                      key={post.slug}
                      className="flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE] p-5 sm:p-6"
                    >
                      <div>
                        {renderCardMedia(post, false)}

                        <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#5C3924]">
                          <span className="text-[#3A1014]">{post.topic}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.group}</span>
                          <span aria-hidden="true">·</span>
                          <span>{minutes} min read</span>
                        </div>

                        <h2 className="mt-2.5 font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#3A1014]">
                          <a
                            ref={(el) => {
                              cardLinkRefs.current[post.slug] = el;
                            }}
                            href={`/blog/${post.slug}`}
                            onClick={(e) => {
                              if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                                return;
                              }
                              e.preventDefault();
                              onOpenArticle(post.slug, e.currentTarget);
                            }}
                            className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
                          >
                            {post.title}
                          </a>
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#A3713E]/25 pt-3.5">
                        <button
                          type="button"
                          aria-pressed={savedSlugs.includes(post.slug)}
                          aria-label={
                            savedSlugs.includes(post.slug)
                              ? `Remove ${post.title} from saved stories`
                              : `Save ${post.title}`
                          }
                          onClick={() => toggleSavedStory(post.slug)}
                          className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-[#5C3924] hover:text-[#3A1014]"
                        >
                          <Bookmark
                            className="h-3.5 w-3.5"
                            fill={savedSlugs.includes(post.slug) ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                          <span>{savedSlugs.includes(post.slug) ? 'Saved' : 'Save'}</span>
                        </button>
                        <a
                          href={`/blog/${post.slug}`}
                          onClick={(e) => {
                            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                              return;
                            }
                            e.preventDefault();
                            onOpenArticle(post.slug, e.currentTarget);
                          }}
                          className="editorial-link-arrow inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4"
                        >
                          <span>Read article</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
