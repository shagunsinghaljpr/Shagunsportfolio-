import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Palette,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CAMPUS_PULSE_COLOR_PALETTE,
  CAMPUS_PULSE_DATABASE_GROUPS,
  CAMPUS_PULSE_FEATURE_GROUPS,
  CAMPUS_PULSE_GITHUB_URL,
  CAMPUS_PULSE_LIVE_URL,
  CAMPUS_PULSE_LOGO_SYMBOLISM,
  CAMPUS_PULSE_SECTIONS_INDEX,
  CAMPUS_PULSE_TECH_STACK,
  CAMPUS_PULSE_VALIDATION_METRICS,
  getCampusPulseLogoUrl,
  type CampusPulseTechItem,
} from '../data/campusPulseData';
import type { ProjectCaseStudy } from '../data/projectTemplates';
import { getProjectNeighbors } from '../utils/projectRegistry';
import { CampusPulseInteractivePreview } from './CampusPulseDevicePreview';
import { ProjectCoverMedia } from './ProjectArtwork';

interface CampusPulseCaseStudyViewProps {
  project: ProjectCaseStudy;
  allPublishedProjects: readonly ProjectCaseStudy[];
  onBackToProjects: () => void;
  onSelectProject: (slug: string) => void;
  onLetsWorkTogether: () => void;
}

export function CampusPulseCaseStudyView({
  project,
  allPublishedProjects,
  onBackToProjects,
  onSelectProject,
  onLetsWorkTogether,
}: CampusPulseCaseStudyViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedLayer, setSelectedLayer] = useState<'All' | CampusPulseTechItem['layer']>('All');

  const liveUrl = project.links.liveUrl ?? CAMPUS_PULSE_LIVE_URL;
  const githubUrl = project.links.githubUrl ?? CAMPUS_PULSE_GITHUB_URL;
  const logoUrl = getCampusPulseLogoUrl();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { previous, next, related } = useMemo(
    () => getProjectNeighbors(allPublishedProjects, project.slug, 3),
    [allPublishedProjects, project.slug],
  );

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '?project=campus-pulse-ai';
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.slug);
    url.searchParams.delete('section');
    url.searchParams.delete('slide');
    url.hash = '';
    return url.toString();
  }, [project.slug]);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Ignore sandbox permissions
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleShareProject = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${project.title} — Shagun Singhal`,
          text: project.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back gracefully
      }
    }
    await handleCopyLink();
    setShareFeedback('Link copied for sharing');
    window.setTimeout(() => setShareFeedback(null), 2400);
  };

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Ignore sandbox permissions
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const filteredTools = useMemo(
    () =>
      selectedLayer === 'All'
        ? CAMPUS_PULSE_TECH_STACK
        : CAMPUS_PULSE_TECH_STACK.filter((item) => item.layer === selectedLayer),
    [selectedLayer],
  );

  const scrollToSectionAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Sections rendered in streamlined editorial narrative grids alongside rich bespoke modules
  const narrativeSectionsBeforeLogo = CAMPUS_PULSE_SECTIONS_INDEX.slice(0, 5); // 01-05
  const narrativeProcessSections = CAMPUS_PULSE_SECTIONS_INDEX.slice(6, 9); // 07-09
  const narrativeDevSections = CAMPUS_PULSE_SECTIONS_INDEX.slice(10, 12); // 11-12
  const narrativeAiSecuritySections = CAMPUS_PULSE_SECTIONS_INDEX.slice(13, 15); // 14-15
  const narrativeClosingSections = CAMPUS_PULSE_SECTIONS_INDEX.slice(17, 21); // 18-21

  return (
    <div
      data-testid="campus-pulse-case-study"
      className="animate-case-study-enter min-h-screen overflow-x-clip bg-[#F7EFE2] text-[#422515]"
    >
      {/* Top Action Bar + Scroll Progress Line */}
      <div className="sticky top-[64px] z-30 border-b border-[#A3713E]/35 bg-[#FBF6EE]/95 backdrop-blur-sm">
        <div aria-hidden="true" className="h-[2px] w-full bg-[#2563EB]/20">
          <div
            style={{
              transform: `scaleX(${scrollProgress})`,
              transformOrigin: 'left center',
            }}
            className="h-full w-full bg-[#2563EB]"
          />
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-8 sm:py-3">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 bg-[#1D4ED8] px-3 sm:px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
            >
              <span>Visit Live Website ↗</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy Project Link"
              className="btn-press inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShareProject}
              aria-label="Share Project"
              className="btn-press inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#F7EFE2] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">{shareFeedback ?? 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={onLetsWorkTogether}
              className="btn-press hidden sm:inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 bg-[#3A1014] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
            >
              <span>Let’s Work Together</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Editorial & Deep Navy Logo Showcase */}
      <header className="border-b border-[#A3713E]/35 bg-[#FBF6EE]">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 border border-emerald-600/35 bg-emerald-50 px-2.5 py-0.5 text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  <span>Live Website</span>
                </span>
                <span className="text-[#5C3924]">
                  Academic Project · {project.primaryCategoryLabel}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#3A1014]">
                {project.title}
              </h1>
              <p className="mt-1.5 font-serif text-xl italic text-[#1D4ED8]">
                {project.subtitle}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#422515]">
                {project.overview}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#A3713E]/30 py-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924]">
                    Project Type
                  </dt>
                  <dd className="mt-1 font-medium text-[#3A1014]">Academic Project (MCA)</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924]">
                    Architecture
                  </dt>
                  <dd className="mt-1 font-medium text-[#3A1014]">
                    React 18 · Express 4 · MongoDB (42)
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#5C3924]">
                    Verified Suite
                  </dt>
                  <dd className="mt-1 font-medium text-[#3A1014]">
                    44/44 Server · 3/3 Electron Tests
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#1D4ED8] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.55)] hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Live Website ↗</span>
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#3A1014] bg-[#E7CBA4] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Source on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Complete Uncropped Original Butterfly & Star Emblem */}
            <div className="lg:col-span-5">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open CampusPulse AI live website from brand emblem"
                className="group block overflow-hidden border border-[#2563EB]/45 bg-[#040B24] p-4 shadow-[0_18px_48px_-14px_rgba(37,99,235,0.45)] transition-all hover:border-[#60A5FA]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#040B24]">
                  <img
                    src={logoUrl}
                    alt={project.coverAlt}
                    loading="eager"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#2563EB]/25 pt-2.5 text-[11px] font-medium text-[#BFDBFE]">
                  <span>Complete Original Emblem (Zero Crop)</span>
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <span>Open Vercel Site</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main 22-Section Case Study Container */}
      <div className="mx-auto max-w-6xl space-y-12 px-5 py-12 sm:px-8 lg:py-16">
        {/* Interactive 22-Section Quick Jump Index */}
        <nav
          aria-label="CampusPulse AI 22 case study sections"
          className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
            Case Study Architecture · All 22 Sections
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {CAMPUS_PULSE_SECTIONS_INDEX.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSectionAnchor(sec.id)}
                className="border border-[#A3713E]/35 bg-[#F7EFE2] px-2.5 py-1 text-[11px] font-medium text-[#3A1014] hover:border-[#2563EB] hover:text-[#1D4ED8] transition-colors"
              >
                <span className="font-mono text-[#5C3924]">{sec.number}</span> · {sec.title}
              </button>
            ))}
          </div>
        </nav>

        {/* Sections 01–05: Problem Framing, Proposed Solution, Objectives & Target Users */}
        <section aria-label="Core Case Study Context (Sections 01 to 05)" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {narrativeSectionsBeforeLogo.map((sec, idx) => (
            <div
              key={sec.id}
              id={sec.id}
              data-case-section={sec.number}
              className={`scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6 ${
                idx === 4 ? 'md:col-span-2' : ''
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                {sec.number} · {sec.title}
              </p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {sec.summary}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-[#A3713E]/25 pt-3 text-xs sm:text-sm text-[#422515]">
                {sec.highlights.map((bullet) => (
                  <li key={bullet}>— {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Section 06: Logo Concept and Meaning + Palette Swatches */}
        <section
          id="sec-06-logo-concept"
          data-case-section="06"
          aria-labelledby="sec-06-heading"
          className="scroll-mt-32 border border-[#2563EB]/40 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-4">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              <h2 id="sec-06-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                06 · Logo Concept and Meaning
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#1D4ED8]">
              Original Brand Identity Architecture
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[#2563EB]/45 bg-[#040B24] p-4 shadow-[0_14px_40px_-14px_rgba(37,99,235,0.4)]">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={logoUrl}
                    alt="CampusPulse AI butterfly and central eight-point star identity"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {CAMPUS_PULSE_LOGO_SYMBOLISM.map((item) => (
                <div key={item.title} className="border-l-2 border-[#2563EB] bg-[#F7EFE2] p-4">
                  <h3 className="font-serif text-base font-semibold text-[#3A1014]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#422515]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Click-to-copy Brand Palette */}
          <div className="mt-8 border-t border-[#A3713E]/25 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
              Identity Color System (Click Swatch to Copy Hex)
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CAMPUS_PULSE_COLOR_PALETTE.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="group border border-[#A3713E]/35 bg-[#F7EFE2] p-3 text-left hover:border-[#2563EB] transition-colors"
                >
                  <div
                    className="h-14 w-full border border-[#3A1014]/20"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="mt-2 flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-[#3A1014]">{swatch.name}</span>
                    <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                      {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#422515]">{swatch.usage}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Sections 07–09: Research, UI/UX Design Process & User Journey */}
        <section aria-label="Research and Design Process (Sections 07 to 09)" className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {narrativeProcessSections.map((sec) => (
            <div
              key={sec.id}
              id={sec.id}
              data-case-section={sec.number}
              className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                {sec.number} · {sec.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#422515]">{sec.summary}</p>
              <ul className="mt-3 space-y-1.5 border-t border-[#A3713E]/25 pt-3 text-xs text-[#422515]">
                {sec.highlights.map((bullet) => (
                  <li key={bullet}>— {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Section 10: System Architecture Diagram & Data Pipeline */}
        <section
          id="sec-10-architecture"
          data-case-section="10"
          aria-labelledby="sec-10-heading"
          className="scroll-mt-32 border border-[#2563EB]/35 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 border-b border-[#A3713E]/30 pb-4">
            <Layers className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
            <h2 id="sec-10-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              10 · System Architecture
            </h2>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#422515]">
            {CAMPUS_PULSE_SECTIONS_INDEX[9].summary}
          </p>

          {/* Clean Multi-Tier Architectural Pipeline Diagram */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              {
                tier: 'Tier 01 · Client SPA & PWA',
                bg: 'bg-[#040B24] text-[#F1F5F9] border-[#2563EB]/45',
                desc: 'React 18 + Vite 6 + React Router 7 + Three.js Hero + Service Worker shell hosted on Vercel.',
              },
              {
                tier: 'Tier 02 · Express & Socket.IO API',
                bg: 'bg-[#0B1538] text-[#F1F5F9] border-[#7C3AED]/45',
                desc: '75+ REST routes on Node ESM (Render) with JWT auth, RBAC gates, security headers, rate limits & quiz sockets.',
              },
              {
                tier: 'Tier 03 · MongoDB Persistence',
                bg: 'bg-[#3A1014] text-[#F7EFE2] border-[#A3713E]/45',
                desc: 'Mongoose 8 schema unifying 42 collections under campuspulse DB plus isolated local demo memory mode.',
              },
              {
                tier: 'Tier 04 · Grounded AI & Exports',
                bg: 'bg-[#F7EFE2] text-[#3A1014] border-[#A3713E]/45',
                desc: 'Server-side Gemini 2.5 Flash (optional) with explicit campus-knowledge fallback + 9 CSV/PDF admin reports.',
              },
            ].map((node) => (
              <div key={node.tier} className={`border p-4 ${node.bg}`}>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-85">
                  {node.tier}
                </p>
                <p className="mt-2 text-xs leading-relaxed">{node.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sections 11–12: Frontend Development & Backend Development */}
        <section aria-label="Frontend and Backend Engineering (Sections 11 and 12)" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {narrativeDevSections.map((sec) => (
            <div
              key={sec.id}
              id={sec.id}
              data-case-section={sec.number}
              className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                {sec.number} · {sec.title}
              </p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {sec.summary}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-[#A3713E]/25 pt-3 text-xs sm:text-sm text-[#422515]">
                {sec.highlights.map((bullet) => (
                  <li key={bullet}>— {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Section 13: Database Structure (42 Collections Grouped Cleanly — Zero Secrets) */}
        <section
          id="sec-13-database"
          data-case-section="13"
          aria-labelledby="sec-13-heading"
          className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3713E]/30 pb-4">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              <h2 id="sec-13-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                13 · Database Structure (42 MongoDB Collections)
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-[#5C3924]">
              Database: campuspulse
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#422515]">
            {CAMPUS_PULSE_SECTIONS_INDEX[12].summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {CAMPUS_PULSE_DATABASE_GROUPS.map((group) => (
              <div key={group.domain} className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4">
                <p className="text-xs font-semibold text-[#3A1014]">{group.domain}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#422515]">{group.notes}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.collections.map((col) => (
                    <code
                      key={col}
                      className="border border-[#A3713E]/30 bg-[#FBF6EE] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#1E3A8A]"
                    >
                      {col}
                    </code>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sections 14–15: AI Integration & Authentication/Security */}
        <section aria-label="AI Integration and Security Architecture (Sections 14 and 15)" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {narrativeAiSecuritySections.map((sec, idx) => (
            <div
              key={sec.id}
              id={sec.id}
              data-case-section={sec.number}
              className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6"
            >
              <div className="flex items-center gap-2">
                {idx === 0 ? (
                  <Sparkles className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                )}
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                  {sec.number} · {sec.title}
                </p>
              </div>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {sec.summary}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-[#A3713E]/25 pt-3 text-xs sm:text-sm text-[#422515]">
                {sec.highlights.map((bullet) => (
                  <li key={bullet}>— {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Section 16: Interactive Website Preview & Multi-Viewport Mockup */}
        <section
          id="sec-16-preview"
          data-case-section="16"
          aria-labelledby="sec-16-heading"
          className="scroll-mt-32 border border-[#2563EB]/40 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="mb-5 border-b border-[#A3713E]/30 pb-4">
            <h2 id="sec-16-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              16 · Website Preview &amp; Interactive Mockup
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
              Explore CampusPulse AI’s Student, Faculty, and Administrator layouts across Desktop,
              Mobile-responsive, and Fullscreen preview viewports—or launch the deployed Vercel site directly.
            </p>
          </div>

          <CampusPulseInteractivePreview />
        </section>

        {/* Section 17: Testing and Validation Matrix */}
        <section
          id="sec-17-testing"
          data-case-section="17"
          aria-labelledby="sec-17-heading"
          className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 border-b border-[#A3713E]/30 pb-4">
            <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h2 id="sec-17-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
              17 · Testing and Validation
            </h2>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#422515]">
            {CAMPUS_PULSE_SECTIONS_INDEX[16].summary}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CAMPUS_PULSE_VALIDATION_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4 text-center"
              >
                <p className="font-serif text-2xl font-semibold text-[#1D4ED8] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-[11px] font-medium leading-snug text-[#422515]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Grounded Features vs Honest Configuration Boundaries */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CAMPUS_PULSE_FEATURE_GROUPS.map((group) => (
              <div
                key={group.heading}
                className={`border p-5 ${
                  group.status === 'implemented'
                    ? 'border-[#2563EB]/35 bg-[#F7EFE2]'
                    : 'border-[#A3713E]/45 bg-[#EFE0C9]/45'
                }`}
              >
                <div className="flex items-center gap-2">
                  {group.status === 'implemented' ? (
                    <CheckCircle2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-[#A3713E]" aria-hidden="true" />
                  )}
                  <h3 className="font-serif text-lg font-semibold text-[#3A1014]">
                    {group.heading}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C3924]">{group.summary}</p>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#422515]">
                  {group.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Sections 18–21: Challenges & Solutions, Deployment, Future Improvements & My Role */}
        <section aria-label="Challenges, Deployment, Future Work and Contribution (Sections 18 to 21)" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {narrativeClosingSections.map((sec) => (
            <div
              key={sec.id}
              id={sec.id}
              data-case-section={sec.number}
              className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C3924]">
                {sec.number} · {sec.title}
              </p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#422515]">
                {sec.summary}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-[#A3713E]/25 pt-3 text-xs sm:text-sm text-[#422515]">
                {sec.highlights.map((bullet) => (
                  <li key={bullet}>— {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Section 22: Tools and Technologies Used (All 16 Interactive Layer Breakdown) */}
        <section
          id="sec-22-tools"
          data-case-section="22"
          aria-labelledby="sec-22-heading"
          className="scroll-mt-32 border border-[#A3713E]/40 bg-[#FBF6EE] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#A3713E]/30 pb-4">
            <div>
              <h2 id="sec-22-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]">
                22 · Tools and Technologies Used
              </h2>
              <p className="mt-1 text-xs text-[#5C3924]">
                Complete 16-technology engineering matrix across frontend, API, database, AI, and hosting layers.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter stack by layer">
              {(
                [
                  'All',
                  'Frontend',
                  'Backend',
                  'Database & Realtime',
                  'AI & Auth',
                  'Deployment & Ops',
                ] as const
              ).map((layer) => {
                const active = selectedLayer === layer;
                return (
                  <button
                    key={layer}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLayer(layer)}
                    className={`border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'border-[#1D4ED8] bg-[#0B1538] text-white'
                        : 'border-[#A3713E]/35 bg-[#F7EFE2] text-[#422515] hover:border-[#2563EB]'
                    }`}
                  >
                    {layer}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTools.map((tech) => (
              <div
                key={tech.id}
                className="border border-[#A3713E]/35 bg-[#F7EFE2] p-4"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  {tech.layer}
                </p>
                <h3 className="mt-1 font-serif text-base font-semibold text-[#3A1014]">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#422515]">{tech.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Previous & Next Project Navigation */}
        {(previous || next) && (
          <nav
            aria-label="Case study pagination"
            className="grid grid-cols-1 gap-4 border-y border-[#A3713E]/35 py-8 sm:grid-cols-2"
          >
            {previous && (
              <button
                type="button"
                onClick={() => onSelectProject(previous.slug)}
                className="group border border-[#A3713E]/40 bg-[#FBF6EE] p-5 text-left transition-colors hover:border-[#3A1014]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C3924]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span className="mt-1 block font-serif text-xl font-semibold text-[#3A1014] group-hover:underline">
                  {previous.title}
                </span>
              </button>
            )}

            {next && (
              <button
                type="button"
                onClick={() => onSelectProject(next.slug)}
                className="group border border-[#A3713E]/40 bg-[#FBF6EE] p-5 text-left sm:text-right transition-colors hover:border-[#3A1014]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C3924]">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 block font-serif text-xl font-semibold text-[#3A1014] group-hover:underline">
                  {next.title}
                </span>
              </button>
            )}
          </nav>
        )}

        {/* Related Works */}
        {related.length > 0 && (
          <section aria-labelledby="cp-related-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="cp-related-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#3A1014]"
              >
                Related Works
              </h2>
              <button
                type="button"
                onClick={onBackToProjects}
                className="text-xs sm:text-sm font-semibold text-[#3A1014] underline underline-offset-4"
              >
                Explore More Projects
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border border-[#A3713E]/40 bg-[#FBF6EE]"
                >
                  <div>
                    <div
                      className={`aspect-[4/3] overflow-hidden border-b border-[#A3713E]/25 ${
                        item.aspectRatioHint === '4:5' ? 'bg-[#241A16]' : 'bg-[#EFE0C9]'
                      }`}
                    >
                      <ProjectCoverMedia project={item} />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold text-[#5C3924]">{item.industry}</p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#3A1014]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="border-t border-[#A3713E]/25 px-5 py-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(item.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A1014] hover:underline underline-offset-4"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Closing Contact Callout */}
        <section className="border border-[#A3713E]/45 bg-[#311B0E] p-8 text-[#E7CBA4]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Every project begins with a question.
              </h2>
              <p className="mt-2 font-serif text-lg italic text-[#F7EFE2]/90">
                What should people feel, remember and do next?
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
              >
                <span>Visit Live Website ↗</span>
              </a>
              <button
                type="button"
                onClick={onBackToProjects}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#E7CBA4]/50 bg-[#3A1014] px-5 py-3 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Projects</span>
              </button>
              <button
                type="button"
                onClick={onLetsWorkTogether}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#E7CBA4] px-6 py-3 text-sm font-semibold text-[#3A1014] hover:bg-[#F7EFE2] transition-colors"
              >
                <span>Let’s Work Together</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
