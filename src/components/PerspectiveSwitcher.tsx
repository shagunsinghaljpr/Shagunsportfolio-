import React, { useRef, useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import type { ProjectPerspectiveItem } from '../data/projectTemplates';

interface PerspectiveSwitcherProps {
  perspectives: ProjectPerspectiveItem[];
  projectTitle: string;
}

/**
 * Section 17 Signature Feature: ONE PROJECT. MULTIPLE PERSPECTIVES.
 * Displays only perspectives relevant to the active case study inside a fixed
 * tab bar with keyboard arrow navigation and smooth crossfade without losing focus
 * or shifting surrounding layout (Motion #13).
 */
export function PerspectiveSwitcher({
  perspectives,
  projectTitle,
}: PerspectiveSwitcherProps) {
  const [activeId, setActiveId] = useState<string>(perspectives[0]?.id ?? '');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (perspectives.length === 0) return null;

  const activeIndex = Math.max(
    0,
    perspectives.findIndex((item) => item.id === activeId),
  );
  const activeItem = perspectives[activeIndex] ?? perspectives[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % perspectives.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + perspectives.length) % perspectives.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = perspectives.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const target = perspectives[nextIdx];
      if (target) {
        setActiveId(target.id);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  return (
    <section
      aria-labelledby="perspectives-heading"
      className="border border-[#A3713E]/45 bg-[#FBF6EE] p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-[#A3713E]/30 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C3924]">
            <Layers className="h-3.5 w-3.5 text-[#A3713E]" aria-hidden="true" />
            <span>One Project · Multiple Perspectives</span>
          </p>
          <h2
            id="perspectives-heading"
            className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
          >
            How a <em className="italic font-medium">Creative Technologist</em> views {projectTitle.split('—')[0].trim()}
          </h2>
        </div>
        <p className="text-xs font-medium text-[#5C3924]">
          Switch disciplines without leaving the case study
        </p>
      </div>

      {/* Fixed Tablist Strip (never moves or collapses between selections) */}
      <div
        role="tablist"
        aria-label="Project discipline perspectives"
        className="mt-5 flex flex-wrap gap-2 border-b border-[#A3713E]/25 pb-4"
      >
        {perspectives.map((item, idx) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`perspective-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`perspective-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`btn-press min-h-[40px] border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                  : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014] hover:text-[#3A1014]'
              }`}
            >
              0{idx + 1}. {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Crossfade Panel Content (Motion #13) */}
      <div
        key={activeItem.id}
        role="tabpanel"
        id={`perspective-panel-${activeItem.id}`}
        aria-labelledby={`perspective-tab-${activeItem.id}`}
        tabIndex={0}
        className="animate-perspective-fade mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <div className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5 sm:p-6 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
            Perspective · {activeItem.tabLabel}
          </p>
          <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
            {activeItem.headline}
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#422515]">
            {activeItem.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:col-span-5">
          <div className="border border-[#A3713E]/30 bg-[#F7EFE2] p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
              Key Decisions Made
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-[#422515]">
              {activeItem.decisions.map((decision) => (
                <li key={decision} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A3713E]"
                    aria-hidden="true"
                  />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#A3713E]/30 bg-[#3A1014] p-5 text-[#E7CBA4]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/80">
              Discipline Deliverables
            </h4>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#F7EFE2]">
              {activeItem.deliverables.join('  ·  ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
