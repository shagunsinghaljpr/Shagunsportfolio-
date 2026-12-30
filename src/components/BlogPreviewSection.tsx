import React from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { BLOG_COPY, BLOG_POSTS, getFeaturedBlogPost } from '../data/blogData';
import { calculateReadingTimeMinutes, type BlogPost } from '../utils/blogEngine';

interface BlogPreviewSectionProps {
  onOpenBlogIndex: () => void;
  onOpenArticle: (slug: string) => void;
}

export function BlogPreviewSection({
  onOpenBlogIndex,
  onOpenArticle,
}: BlogPreviewSectionProps) {
  const featured = getFeaturedBlogPost() ?? BLOG_POSTS[0];
  const teasers: BlogPost[] = BLOG_POSTS.filter((p) => p.slug !== featured?.slug).slice(0, 2);

  if (!featured) return null;

  const featuredMinutes = calculateReadingTimeMinutes(featured.body);

  return (
    <section
      id="section-blog"
      aria-labelledby="blog-preview-heading"
      data-spotlight-surface
      className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#FBF6EE]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div
          data-editorial-rule-draw
          className="flex flex-col gap-4 border-b border-[#A3713E]/35 pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
              {BLOG_COPY.editorialLine}
            </p>
            <h2
              id="blog-preview-heading"
              data-split-flap
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              {BLOG_COPY.navTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#422515]">
              {BLOG_COPY.intro}
            </p>
          </div>

          <a
            href="/blog"
            onClick={(e) => {
              if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                return;
              }
              e.preventDefault();
              onOpenBlogIndex();
            }}
            className="btn-press inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#3A1014] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{BLOG_COPY.indexAction}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured Story */}
          <article
            data-blur-reveal
            className="flex flex-col justify-between border border-[#A3713E]/45 bg-[#F7EFE2] p-6 sm:p-8 lg:col-span-7 transition-colors hover:border-[#5B0F1A]/55"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#5C3924]">
                <span className="border border-[#A3713E]/45 bg-[#FBF6EE] px-2.5 py-0.5 text-[#3A1014]">
                  Featured · {featured.topic}
                </span>
                <span>{featured.group}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {featuredMinutes} min read
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#3A1014]">
                <a
                  href={`/blog/${featured.slug}`}
                  onClick={(e) => {
                    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                      return;
                    }
                    e.preventDefault();
                    onOpenArticle(featured.slug);
                  }}
                  className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
                >
                  {featured.title}
                </a>
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#422515]">
                {featured.excerpt}
              </p>

              {featured.coverEyebrow && (
                <p className="mt-5 border-l-2 border-[#A3713E] pl-4 font-serif text-lg italic text-[#3A1014]">
                  {featured.coverEyebrow}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/25 pt-4">
              <span className="text-xs font-medium text-[#5C3924]">
                {BLOG_COPY.byline}
              </span>
              <a
                href={`/blog/${featured.slug}`}
                onClick={(e) => {
                  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                    return;
                  }
                  e.preventDefault();
                  onOpenArticle(featured.slug);
                }}
                className="editorial-link-arrow inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
              >
                <span>Read article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Two Recent Teasers */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {teasers.map((post) => {
              const minutes = calculateReadingTimeMinutes(post.body);
              return (
                <article
                  key={post.slug}
                  data-blur-reveal
                  className="flex flex-1 flex-col justify-between border border-[#A3713E]/40 bg-[#F7EFE2] p-6 transition-colors hover:border-[#5B0F1A]/55"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#5C3924]">
                      <span className="text-[#3A1014]">{post.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.group}</span>
                      <span aria-hidden="true">·</span>
                      <span>{minutes} min read</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-[#3A1014]">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                            return;
                          }
                          e.preventDefault();
                          onOpenArticle(post.slug);
                        }}
                        className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
                      >
                        {post.title}
                      </a>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#A3713E]/20">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                          return;
                        }
                        e.preventDefault();
                        onOpenArticle(post.slug);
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
        </div>
      </div>
    </section>
  );
}
