import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CONCEPT_WORK_META,
  type ResolvedConceptWorkEntry,
} from '../data/conceptWorkData';

interface ConceptWorkListProps {
  entries: ResolvedConceptWorkEntry[];
  onOpenConcept: (slug: string) => void;
}

/**
 * Text-only index for self-initiated Concept Work under Social Media Management.
 * Renders zero thumbnails or image previews and hides completely when no entries
 * have verified persistent image files available.
 */
export function ConceptWorkList({ entries, onOpenConcept }: ConceptWorkListProps) {
  if (entries.length === 0) return null;

  return (
    <div
      id="concept-work"
      aria-labelledby="concept-work-heading"
      className="mt-14 scroll-mt-24 border-t border-[#B79E8C]/55 pt-12"
    >
      <div className="max-w-3xl">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E42]">
          {CONCEPT_WORK_META.byline}
        </p>
        <h3
          id="concept-work-heading"
          className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#5B0F1A] sm:text-4xl"
        >
          {CONCEPT_WORK_META.heading}
        </h3>
        <p className="mt-3 font-sans text-sm leading-relaxed text-[#3B2A24] sm:text-base">
          {CONCEPT_WORK_META.introduction}
        </p>
      </div>

      <ul className="mt-8 divide-y divide-[#B79E8C]/45 border-y border-[#B79E8C]/55">
        {entries.map((entry) => {
          const href = `?concept=${encodeURIComponent(entry.slug)}`;
          return (
            <li key={entry.slug} className="bg-[#F7F3EE]/80 transition-colors hover:bg-[#F7F3EE]">
              <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans">
                    <span className="font-semibold text-[#5B0F1A]">
                      {CONCEPT_WORK_META.entryLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#B79E8C]">
                      ·
                    </span>
                    <span className="font-medium text-[#6B4E42]">{entry.category}</span>
                  </div>

                  <h4 className="mt-1.5 font-serif text-2xl font-semibold text-[#3B2A24]">
                    <a
                      href={href}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                          return;
                        }
                        e.preventDefault();
                        onOpenConcept(entry.slug);
                      }}
                      className="rounded-sm hover:text-[#5B0F1A] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A]"
                    >
                      {entry.title}
                    </a>
                  </h4>

                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#6B4E42]">
                    {entry.hook}
                  </p>
                </div>

                <a
                  href={href}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                      return;
                    }
                    e.preventDefault();
                    onOpenConcept(entry.slug);
                  }}
                  aria-label={`${CONCEPT_WORK_META.actionLabel}: ${entry.title}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 border border-[#5B0F1A] bg-[#5B0F1A] px-5 py-2.5 font-sans text-xs font-semibold text-[#F7F3EE] whitespace-nowrap transition-colors hover:bg-[#3B2A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B0F1A]"
                >
                  <span>{CONCEPT_WORK_META.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
