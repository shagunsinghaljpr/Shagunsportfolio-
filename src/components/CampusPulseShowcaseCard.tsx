import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
} from 'lucide-react';
import {
  CAMPUS_PULSE_LIVE_URL,
  CAMPUS_PULSE_TECH_STACK,
  getCampusPulseLogoUrl,
} from '../data/campusPulseData';
import type { ProjectCaseStudy } from '../data/projectTemplates';
import { CampusPulseCardDeviceMockup } from './CampusPulseDevicePreview';
import { MagneticActionWrap } from './ProjectArtwork';

interface CampusPulseShowcaseCardProps {
  project: ProjectCaseStudy;
  delayMs?: number;
  onOpenCaseStudy: (slug: string, options?: { section?: '01' | '05'; slide?: number }) => void;
}

export function CampusPulseShowcaseCard({
  project,
  delayMs = 0,
  onOpenCaseStudy,
}: CampusPulseShowcaseCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [tiltStyle, setTiltStyle] = useState<string>('');
  const [activeTechId, setActiveTechId] = useState<string>(CAMPUS_PULSE_TECH_STACK[0].id);

  const liveUrl = project.links.liveUrl ?? CAMPUS_PULSE_LIVE_URL;
  const logoUrl = getCampusPulseLogoUrl();
  const activeTech =
    CAMPUS_PULSE_TECH_STACK.find((item) => item.id === activeTechId) ?? CAMPUS_PULSE_TECH_STACK[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const maxDeg = 3.2;
    const rotX = (-normY * maxDeg).toFixed(2);
    const rotY = (normX * maxDeg).toFixed(2);

    setTiltStyle(
      `perspective(1040px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`,
    );
  };

  const handlePointerLeave = () => {
    setTiltStyle('');
  };

  return (
    <article
      ref={cardRef}
      data-project-card="campus-pulse-ai"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: tiltStyle || undefined,
        animationDelay: `${delayMs}ms`,
      }}
      className="group animate-editorial-enter md:col-span-2 lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 border border-[#2563EB]/45 bg-[#FBF6EE] shadow-[0_14px_40px_-16px_rgba(37,99,235,0.28)] transition-[transform,box-shadow,border-color] duration-300 hover:border-[#2563EB]/75 hover:shadow-[0_24px_56px_-14px_rgba(37,99,235,0.44)]"
    >
      {/* Left Interactive Stage: Original Uncropped Emblem Thumbnail + Paired Laptop/Mobile Mockups */}
      <div className="relative flex flex-col justify-between overflow-hidden border-b border-[#2563EB]/30 bg-gradient-to-br from-[#040B24] via-[#071238] to-[#120B30] p-5 sm:p-7 lg:col-span-6 lg:border-r lg:border-b-0">
        {/* Soft Ambient Blue/Violet Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-3xl transition-opacity duration-500 group-hover:bg-[#3B82F6]/30"
        />

        {/* Visible Live Website Badge + Academic Label */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 border border-emerald-400/50 bg-[#061439]/90 px-2.5 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            <span>Live Website</span>
          </span>
          <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
            Academic Project · Vercel &amp; Render
          </span>
        </div>

        {/* Clickable Surface #1: Full Uncropped Project Thumbnail Link */}
        <div className="relative z-10 my-4 flex flex-col items-center">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cp-live-link="thumbnail"
            aria-label="Open CampusPulse AI live website from project logo thumbnail"
            className="group/thumb relative flex w-full max-w-[238px] items-center justify-center overflow-hidden border border-[#3B82F6]/45 bg-[#040B24] p-2 shadow-[0_0_32px_-6px_rgba(59,130,246,0.55)] transition-all duration-300 hover:scale-[1.02] hover:border-[#60A5FA] focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#040B24]">
              <img
                src={logoUrl}
                alt={project.coverAlt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 bg-[#040B24]/90 px-1.5 py-0.5 font-sans text-[9px] font-semibold text-[#93C5FD] opacity-0 transition-opacity group-hover/thumb:opacity-100">
              <span>vercel.app</span>
              <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* Clickable Surface #3: Paired Laptop & Mobile Mockup Preview Link */}
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cp-live-link="mockup"
          aria-label="Open CampusPulse AI live website from laptop and mobile preview mockup"
          className="group/mockup relative z-10 block border-t border-[#2563EB]/25 pt-4 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
        >
          <CampusPulseCardDeviceMockup />
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center font-sans text-[10.5px] font-medium text-[#BFDBFE] transition-colors group-hover/mockup:text-white">
            <span>Click preview mockup to launch deployed portal</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </p>
        </a>
      </div>

      {/* Right Column: Editorial Metadata, Logo Link, 16 Interactive Tech Badges, Grounded Features & CTAs */}
      <div className="flex flex-col justify-between lg:col-span-6">
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5C3924]">
            <span>{project.primaryCategoryLabel}</span>
            <span className="text-[#1E3A8A]">{project.projectTypeLabel}</span>
          </div>

          {/* Clickable Surface #2: Original Logo Emblem & Title Direct Live Link */}
          <div className="mt-3">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cp-live-link="logo"
              aria-label="Open CampusPulse AI live website via brand logo"
              className="group/brand inline-flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[#3B82F6]/50 bg-[#040B24] p-0.5 shadow-[0_0_18px_-4px_rgba(37,99,235,0.5)]">
                <img
                  src={logoUrl}
                  alt="CampusPulse AI circular butterfly and star logo"
                  loading="eager"
                  className="h-full w-full object-contain"
                />
              </span>
              <span>
                <span className="flex items-center gap-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014] group-hover/brand:text-[#1D4ED8] transition-colors">
                  <span>{project.title}</span>
                  <ExternalLink className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                </span>
                <span className="block text-xs font-semibold text-[#5C3924]">
                  {project.subtitle}
                </span>
              </span>
            </a>
          </div>

          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#422515]">
            {project.shortDescription}
          </p>

          {/* Grounded Implemented vs. Scope Boundary Feature List */}
          <div className="mt-4 space-y-2 border-t border-[#A3713E]/25 pt-4 text-xs text-[#422515]">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3A1014]">
              Verified Capabilities &amp; Scope
            </p>
            <ul className="space-y-1.5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span>
                  <strong className="text-[#3A1014]">Implemented:</strong> Student, Faculty &amp;
                  11-module Admin portals · Timetable &amp; courses · Expiring QR &amp; bulk roster
                  attendance · Assignments · Notices · Service Desk · Lost &amp; Found · Library
                  bookmarks · Socket.IO quiz rooms · Optional Gemini AI with campus-knowledge
                  lookup · 42 MongoDB collections · 44/44 backend &amp; 3/3 Electron tests pass.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C3924]" aria-hidden="true" />
                <span>
                  <strong className="text-[#3A1014]">Scope Notes:</strong> Fee &amp; Food Hub
                  checkouts are demo-only simulations; Recorded Lectures are sample preview-only;
                  live Gemini answers require server-side API key configuration.
                </span>
              </li>
            </ul>
          </div>

          {/* Interactive 16 Technology Badges */}
          <div className="mt-4 border-t border-[#A3713E]/25 pt-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3A1014]">
                16-Tool Technical Stack (Select any badge)
              </p>
              <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">
                {activeTech.layer}
              </span>
            </div>

            <div
              role="group"
              aria-label="CampusPulse AI technologies"
              className="mt-2 flex flex-wrap gap-1.5"
            >
              {CAMPUS_PULSE_TECH_STACK.map((tech) => {
                const selected = tech.id === activeTech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTechId(tech.id)}
                    className={`border px-2 py-1 font-sans text-[11px] font-medium transition-colors ${
                      selected
                        ? 'border-[#1D4ED8] bg-[#0B1538] text-white'
                        : 'border-[#A3713E]/35 bg-[#F7EFE2] text-[#422515] hover:border-[#2563EB] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {tech.name}
                  </button>
                );
              })}
            </div>

            <p
              data-cp-tech-detail
              className="mt-2 border-l-2 border-[#2563EB] bg-[#F7EFE2] px-3 py-2 text-xs leading-relaxed text-[#422515]"
            >
              <strong className="text-[#0B1538]">{activeTech.name}:</strong> {activeTech.role}
            </p>
          </div>
        </div>

        {/* Action Footer: Primary Visit Live Website + Secondary View Case Study */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/25 bg-[#F7EFE2]/60 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {/* Clickable Surface #4: Primary Visit Live Website ↗ Button */}
            <MagneticActionWrap>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cp-live-link="primary-cta"
                aria-label="Visit Live Website: CampusPulse AI"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#1D4ED8] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.65)] transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
              >
                <span>Visit Live Website ↗</span>
              </a>
            </MagneticActionWrap>

            <button
              type="button"
              onClick={() => onOpenCaseStudy(project.slug, { section: '01' })}
              aria-label={`View Case Study: ${project.title}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014] bg-[#FBF6EE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#3A1014] transition-colors hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
            >
              <span>View Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {project.links.githubUrl && (
            <a
              href={project.links.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open CampusPulse AI GitHub source repository"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C3924] hover:text-[#3A1014] transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Repo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
