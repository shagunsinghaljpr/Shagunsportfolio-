import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { ProjectCaseStudy } from '../data/projectTemplates';
import {
  SKILLS_BY_DISCIPLINE,
  findProjectsForSkill,
  type DisciplineSkillItem,
} from '../data/skillsToolsData';
import { resolvePortrait } from '../data/portraitsData';
import { PortraitMedia } from './PortraitMedia';
import { CertificatesGallery } from './CertificatesGallery';
import { JaipurArchMonogram } from './ScarfArtwork';
import {
  computeDiagonalToolDelayMs,
  getGridColumnCountForWidth,
} from '../utils/motionHelpers';

interface AboutSkillsToolsProps {
  projects?: ProjectCaseStudy[];
  onOpenCaseStudy?: (slug: string) => void;
}

export function AboutSkillsTools({
  projects = [],
  onOpenCaseStudy,
}: AboutSkillsToolsProps) {
  const [selectedSkill, setSelectedSkill] = useState<DisciplineSkillItem | null>(
    SKILLS_BY_DISCIPLINE[0]?.skills[0] ?? null,
  );
  const [archRevealDone, setArchRevealDone] = useState(false);
  const [toolCols, setToolCols] = useState<number>(() =>
    typeof window !== 'undefined' ? getGridColumnCountForWidth(window.innerWidth) : 3,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setToolCols(getGridColumnCountForWidth(window.innerWidth));
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const matchingProjects = useMemo(() => {
    if (!selectedSkill || projects.length === 0) return [];
    return findProjectsForSkill(projects, selectedSkill);
  }, [projects, selectedSkill]);

  const aboutPrimaryPortrait = useMemo(() => resolvePortrait('P09'), []);

  return (
    <>
      {/* 02 / ABOUT ME */}
      <section
        id="section-02-about"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#FBF6EE]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: Arched Portrait (P09) with guaranteed visibility and genuine fallback */}
            <div className="lg:col-span-5">
              {aboutPrimaryPortrait.available ? (
                <div
                  data-arch-echo
                  className="animate-portrait-arch relative mx-auto w-full max-w-[340px]"
                >
                  {/* A137: Jaipur afternoon jharokha lattice shadow sweeping across ivory margin beside arch */}
                  <svg
                    aria-hidden="true"
                    data-testid="a137-jharokha-shadow"
                    viewBox="0 0 120 340"
                    className="animate-jharokha-shadow pointer-events-none absolute -right-10 top-6 -z-0 hidden h-[85%] w-24 text-[#5B0F1A] sm:block"
                  >
                    <g fill="currentColor" opacity="0.28">
                      <path d="M10 30 Q60 0 110 30 V120 H10 Z" opacity="0.4" />
                      <rect x="20" y="135" width="32" height="32" rx="16" />
                      <rect x="64" y="135" width="32" height="32" rx="16" />
                      <rect x="20" y="182" width="32" height="32" rx="16" />
                      <rect x="64" y="182" width="32" height="32" rx="16" />
                      <rect x="20" y="230" width="32" height="32" rx="16" />
                      <rect x="64" y="230" width="32" height="32" rx="16" />
                    </g>
                  </svg>

                  {/* A106: Subtle organic decorative SVG blob drift behind portrait */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 440"
                    className="soft-blob-drift pointer-events-none absolute -inset-4 -z-0 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-35"
                  >
                    <path
                      d="M180 18C268 18 338 92 342 198C346 304 282 406 186 418C90 430 18 352 16 238C14 124 92 18 180 18Z"
                      fill="#E7CBA4"
                    />
                  </svg>

                  <div className="relative z-10 arch-frame overflow-hidden border border-[#A3713E]/60 bg-[#3A1014] p-3.5 shadow-lg">
                    {/* A17 echo: subtle tonal burgundy arch stroke */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 340 480"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                    >
                      <path
                        d="M12 468 L12 170 A158 158 0 0 1 328 170 L328 468"
                        fill="none"
                        stroke="#5B0F1A"
                        strokeWidth="3"
                        strokeDasharray="1400"
                        strokeDashoffset="1400"
                        className="arch-echo-stroke"
                      />
                    </svg>
                    <div
                      onAnimationEnd={() => setArchRevealDone(true)}
                      className={`arch-frame overflow-hidden border border-[#E7CBA4]/35 bg-[#FBF6EE] ${
                        archRevealDone ? '' : 'animate-arched-portrait-reveal'
                      }`}
                    >
                      <PortraitMedia
                        primary={aboutPrimaryPortrait}
                        loading="eager"
                        className="aspect-[711/1024] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <JaipurArchMonogram />
                </div>
              )}
            </div>

            {/* Right: Editorial Bio & Credentials (Section 03) */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
                02 · About Me
              </p>
              <h2
                id="about-heading"
                data-split-flap
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
              >
                Creative design, digital strategy &amp;{' '}
                <em className="italic font-medium">technical problem-solving</em>
              </h2>

              <blockquote className="mt-6 text-base sm:text-[17px] leading-relaxed text-[#422515]">
                {PORTFOLIO_DATA.about.primaryBio}
              </blockquote>

              <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#422515]">
                {PORTFOLIO_DATA.about.secondaryBio}
              </p>

              <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#422515]">
                {PORTFOLIO_DATA.about.goalLine}
              </p>

              {/* Supporting specialisations */}
              <div
                data-editorial-rule-draw
                className="mt-6 border-y border-[#A3713E]/30 py-3.5 text-xs sm:text-sm font-semibold text-[#3A1014] leading-relaxed"
              >
                {PORTFOLIO_DATA.brand.supportingRoles.join('  ·  ')}
              </div>

              <dl className="mt-6 space-y-4">
                {PORTFOLIO_DATA.about.credentials.map((item, idx) => {
                  const isPursuing = /pursuing|current/i.test(`${item.label} ${item.detail}`);
                  return (
                    <div
                      key={item.label}
                      data-education-item
                      style={{ '--stagger-delay': `${idx * 60}ms` } as React.CSSProperties}
                      className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="flex items-center gap-2 text-sm font-semibold text-[#3A1014] sm:col-span-3">
                        {isPursuing && (
                          <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rounded-full bg-[#5B0F1A]"
                          />
                        )}
                        <span>{item.label}</span>
                      </dt>
                      <dd className="text-base text-[#422515] sm:col-span-9">
                        {item.detail}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / SKILLS & EXPERTISE */}
      <section
        id="section-03-skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#F7EFE2]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
              03 · Skills &amp; Expertise
            </p>
            <h2
              id="skills-heading"
              data-split-flap
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              Grouped around how a{' '}
              <em className="italic font-medium">campaign actually runs</em>
            </h2>
          </div>

          {/* 4-Column Campaign Workflow Architecture (Preserved) */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_DATA.skills.groups.map((group, idx) => (
              <div
                key={group.id}
                data-workflow-card
                style={{ '--stagger-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="flex flex-col justify-between border border-[#A3713E]/35 bg-[#FBF6EE] p-6 transition-colors hover:border-[#5B0F1A]/45"
              >
                <div className="relative">
                  {/* A138: Gold handoff rule gliding across Plan / Create / Engage / Measure */}
                  <span
                    aria-hidden="true"
                    data-testid="a138-handoff-mark"
                    style={{ animationDelay: `${idx * 180}ms` }}
                    className="animate-workflow-handoff pointer-events-none absolute -top-2 left-0 h-[2px] w-full bg-gradient-to-r from-[#A3713E] via-[#E5B76D] to-transparent"
                  />
                  <h3 className="font-serif text-2xl font-semibold text-[#3A1014]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#422515]">
                    {group.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#A3713E]/25 pt-4 text-sm font-medium text-[#422515]">
                    {group.competencies.map((comp) => (
                      <li key={comp} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#A3713E]">
                          —
                        </span>
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={group.targetHref}
                  data-svg-draw
                  className="editorial-link-arrow elastic-icon-btn mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
                >
                  <span>{group.targetLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          {/* Interactive Discipline-Grouped Skills & Related Projects Matcher (Section 14) */}
          <div className="mt-14 border-t border-[#A3713E]/30 pt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#3A1014]">
                  Interactive Skills by Discipline
                </h3>
                <p className="mt-1 text-sm text-[#5C3924]">
                  Select any skill or tool below to inspect corresponding portfolio projects—zero fake percentages.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#5C3924]">
                Confident Core · Exploring &amp; Applying separated honestly
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
              {SKILLS_BY_DISCIPLINE.map((discipline) => (
                <div
                  key={discipline.id}
                  className="flex flex-col border border-[#A3713E]/35 bg-[#FBF6EE] p-4"
                >
                  <h4 className="font-serif text-lg font-semibold text-[#3A1014]">
                    {discipline.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C3924]">
                    {discipline.subtitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#A3713E]/20 pt-3">
                    {discipline.skills.map((skill) => {
                      const active = selectedSkill?.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSkill(skill)}
                          className={`btn-press border px-2.5 py-1.5 text-left text-xs font-semibold transition-all duration-200 ${
                            active
                              ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4] ring-1 ring-[#A3713E]/60'
                              : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014]'
                          }`}
                        >
                          {skill.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Matched Projects Output Panel */}
            {selectedSkill && (
              <div
                key={selectedSkill.id}
                className="animate-panel-fade mt-6 border border-[#A3713E]/45 bg-[#FBF6EE] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A3713E]/25 pb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                      {selectedSkill.proficiencyStage}
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-[#3A1014]">
                      Projects demonstrating {selectedSkill.label}
                    </h4>
                  </div>
                  <p className="text-xs text-[#422515]">{selectedSkill.note}</p>
                </div>

                {matchingProjects.length > 0 ? (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {matchingProjects.map((match, mIdx) =>
                      match.isTextOnlyConcept ||
                      match.projectTypeLabel === 'Self-initiated concept' ? (
                        <a
                          key={`${selectedSkill.id}-${match.id}`}
                          href={`${import.meta.env.BASE_URL}?concept=${encodeURIComponent(match.slug)}`}
                          className={`btn-press group flex items-center justify-between border border-[#A3713E]/35 bg-[#F7EFE2] px-4 py-3 text-left hover:border-[#3A1014] hover:bg-[#EFE0C9] transition-colors ${
                            mIdx === 0 ? 'animate-evidence-impression border-l-2 border-l-[#5B0F1A]' : ''
                          }`}
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate font-serif text-base font-semibold text-[#3A1014]">
                              {match.title.split('—')[0].trim()}
                            </p>
                            <p className="truncate text-[11px] font-medium text-[#5C3924]">
                              {match.projectTypeLabel ?? match.primaryCategoryLabel}
                            </p>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[#3A1014] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <button
                          key={`${selectedSkill.id}-${match.id}`}
                          type="button"
                          onClick={() => onOpenCaseStudy?.(match.slug)}
                          className={`btn-press group flex items-center justify-between border border-[#A3713E]/35 bg-[#F7EFE2] px-4 py-3 text-left hover:border-[#3A1014] hover:bg-[#EFE0C9] transition-colors ${
                            mIdx === 0 ? 'animate-evidence-impression border-l-2 border-l-[#5B0F1A]' : ''
                          }`}
                        >
                          <div className="min-w-0 pr-3">
                            <p className="truncate font-serif text-base font-semibold text-[#3A1014]">
                              {match.title.split('—')[0].trim()}
                            </p>
                            <p className="truncate text-[11px] font-medium text-[#5C3924]">
                              {match.primaryCategoryLabel}
                            </p>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[#3A1014] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      ),
                    )}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-[#5C3924]">
                    Applied across self-initiated campaign blueprints and MCA coursework repositories.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Working Habits */}
          <div className="mt-12 border-t border-[#A3713E]/30 pt-10">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3A1014]">
              Working habits behind the posts
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO_DATA.skills.workingHabits.map((item, idx) => (
                <div
                  key={item.trait}
                  data-habit-item
                  style={{ '--stagger-delay': `${idx * 45}ms` } as React.CSSProperties}
                  className="space-y-1.5"
                >
                  <h4 className="text-sm font-semibold text-[#3A1014]">{item.trait}</h4>
                  <p className="text-base leading-relaxed text-[#422515]">{item.habit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / TOOLS I USE + SECTION 15 EDUCATION & CERTIFICATIONS */}
      <section
        id="section-04-tools"
        aria-labelledby="tools-heading"
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#FBF6EE]"
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
                04 · Tools I Use
              </p>
              <h2
                id="tools-heading"
                data-split-flap
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Compact daily workflow
              </h2>
            </div>
            <a
              href="#section-projects"
              className="text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
            >
              Jump to Selected Works →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.tools.map((tool, idx) => (
              <div
                key={tool.name}
                data-tool-wave
                style={
                  {
                    '--wave-delay': `${computeDiagonalToolDelayMs(idx, toolCols)}ms`,
                  } as React.CSSProperties
                }
                className="border border-[#A3713E]/30 bg-[#F7EFE2] px-5 py-4 transition-colors hover:border-[#5B0F1A]/45"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#3A1014]">
                    {tool.name}
                  </h3>
                  <span className="text-xs font-medium text-[#5C3924]">{tool.category}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                  {tool.practicalUse}
                </p>
              </div>
            ))}
          </div>

          {/* Education, Certifications & Credentials Gallery (Section 15) */}
          <CertificatesGallery />
        </div>
      </section>
    </>
  );
}
