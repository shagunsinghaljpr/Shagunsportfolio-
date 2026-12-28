import React from 'react';
import { Maximize2 } from 'lucide-react';
import {
  AURANA_CONCEPT_GROUPS,
  AURANA_CONCEPT_STORY_INTRO,
  type AuranaConceptItem,
} from '../data/auranaData';

interface AuranaConceptStorySectionProps {
  highlightedSlug?: string | null;
  onOpenConcept: (item: AuranaConceptItem, trigger: HTMLElement | null) => void;
}

function ConceptImageButton({
  item,
  onOpenConcept,
  className = '',
}: {
  item: AuranaConceptItem;
  onOpenConcept: (item: AuranaConceptItem, trigger: HTMLElement | null) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => onOpenConcept(item, e.currentTarget)}
      aria-label={`Inspect ${item.title}`}
      className={`group relative block w-full overflow-hidden border border-[#D9C6AF] bg-[#EFE8DB] text-left transition-colors hover:border-[#747956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] ${className}`}
    >
      <div
        className="relative flex w-full items-center justify-center p-2 sm:p-3"
        style={{ aspectRatio: `${item.width} / ${item.height}` }}
      >
        <img
          src={item.imageUrl}
          alt={item.altText}
          width={item.width}
          height={item.height}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.012]"
        />
      </div>
      <span
        className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-[#382419]/85 text-[#F7F3EA] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export const AuranaConceptStorySection: React.FC<AuranaConceptStorySectionProps> = ({
  highlightedSlug,
  onOpenConcept,
}) => {
  return (
    <section
      id="behind-the-identity"
      aria-labelledby="behind-the-identity-heading"
      className="mt-20 scroll-mt-24 border-t border-[#D9C6AF] pt-16"
    >
      <div className="max-w-[66ch]">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#747956]">
          Self-initiated design concept
        </p>
        <h2
          id="behind-the-identity-heading"
          className="mt-2 text-3xl font-medium text-[#382419] sm:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {AURANA_CONCEPT_STORY_INTRO.heading}
        </h2>
        <p className="mt-4 text-[15px] leading-[1.8] text-[#5D4B3D]">
          {AURANA_CONCEPT_STORY_INTRO.openingCopy}
        </p>
        <p className="mt-3 text-[12px] leading-relaxed text-[#7A6858]">
          {AURANA_CONCEPT_STORY_INTRO.disclaimer}
        </p>
      </div>

      <div className="mt-14 space-y-20">
        {AURANA_CONCEPT_GROUPS.map((group) => (
          <div key={group.id} id={group.id} className="scroll-mt-24 border-t border-[#E4D7C5] pt-10">
            <div className="max-w-[64ch]">
              <h3
                className="text-2xl font-medium text-[#382419] sm:text-[26px]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="mr-2.5 text-[#747956]">{group.number}.</span>
                {group.heading}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-[#5D4B3D]">{group.intro}</p>
            </div>

            {/* Group 1: Four vertical identity studies as readable pairs on desktop */}
            {group.layout === 'vertical-pairs' && (
              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                {group.items.map((item) => {
                  const isHighlighted = highlightedSlug === item.anchorSlug;
                  return (
                    <figure
                      key={item.anchorSlug}
                      id={`concept-${item.anchorSlug}`}
                      data-concept-figure={group.id}
                      className={`scroll-mt-24 flex flex-col transition-shadow ${
                        isHighlighted ? 'ring-2 ring-[#444B35] ring-offset-4 ring-offset-[#F7F3EA]' : ''
                      }`}
                    >
                      <ConceptImageButton item={item} onOpenConcept={onOpenConcept} />
                      <figcaption className="mt-3.5">
                        <h4
                          className="text-[17px] font-medium text-[#382419]"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#5D4B3D]">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}

            {/* Group 2: Hanging tag lead + four business cards kept together */}
            {group.layout === 'tag-and-cards' && (
              <div className="mt-8 space-y-10">
                {group.items
                  .filter((item) => item.layout === 'hang-tag')
                  .map((item) => {
                    const isHighlighted = highlightedSlug === item.anchorSlug;
                    return (
                      <figure
                        key={item.anchorSlug}
                        id={`concept-${item.anchorSlug}`}
                        data-concept-figure={group.id}
                        className={`scroll-mt-24 grid gap-6 md:grid-cols-12 md:items-center md:gap-8 ${
                          isHighlighted
                            ? 'ring-2 ring-[#444B35] ring-offset-4 ring-offset-[#F7F3EA]'
                            : ''
                        }`}
                      >
                        <div className="md:col-span-8">
                          <ConceptImageButton item={item} onOpenConcept={onOpenConcept} />
                        </div>
                        <figcaption className="md:col-span-4">
                          <h4
                            className="text-[19px] font-medium text-[#382419]"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            {item.title}
                          </h4>
                          <p className="mt-2 text-[14px] leading-[1.75] text-[#5D4B3D]">
                            {item.caption}
                          </p>
                        </figcaption>
                      </figure>
                    );
                  })}

                <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2">
                  {group.items
                    .filter((item) => item.layout === 'card-grid')
                    .map((item) => {
                      const isHighlighted = highlightedSlug === item.anchorSlug;
                      return (
                        <figure
                          key={item.anchorSlug}
                          id={`concept-${item.anchorSlug}`}
                          data-concept-figure={group.id}
                          className={`scroll-mt-24 flex flex-col ${
                            isHighlighted
                              ? 'ring-2 ring-[#444B35] ring-offset-4 ring-offset-[#F7F3EA]'
                              : ''
                          }`}
                        >
                          <ConceptImageButton item={item} onOpenConcept={onOpenConcept} />
                          <figcaption className="mt-3">
                            <h4
                              className="text-[17px] font-medium text-[#382419]"
                              style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                              {item.title}
                            </h4>
                            <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#5D4B3D]">
                              {item.caption}
                            </p>
                          </figcaption>
                        </figure>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Groups 3, 4 & 5: Spacious landscape editorial rows */}
            {group.layout === 'editorial-rows' && (
              <div className="mt-8 space-y-12">
                {group.items.map((item) => {
                  const isHighlighted = highlightedSlug === item.anchorSlug;
                  return (
                    <figure
                      key={item.anchorSlug}
                      id={`concept-${item.anchorSlug}`}
                      data-concept-figure={group.id}
                      className={`scroll-mt-24 grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8 ${
                        isHighlighted
                          ? 'ring-2 ring-[#444B35] ring-offset-4 ring-offset-[#F7F3EA]'
                          : ''
                      }`}
                    >
                      <div className="lg:col-span-8">
                        <ConceptImageButton item={item} onOpenConcept={onOpenConcept} />
                      </div>
                      <figcaption className="lg:col-span-4">
                        <h4
                          className="text-[19px] font-medium text-[#382419]"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {item.title}
                        </h4>
                        <p className="mt-2 text-[14px] leading-[1.75] text-[#5D4B3D]">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
