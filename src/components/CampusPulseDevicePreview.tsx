import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ExternalLink,
  Maximize2,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CAMPUS_PULSE_LIVE_URL,
  CAMPUS_PULSE_PREVIEW_SCREENS,
  getCampusPulseLogoUrl,
  type CampusPulsePreviewRoleScreen,
} from '../data/campusPulseData';

function PortalScreenBody({
  screen,
  compact = false,
  isMobile = false,
}: {
  screen: CampusPulsePreviewRoleScreen;
  compact?: boolean;
  isMobile?: boolean;
}) {
  const logoUrl = getCampusPulseLogoUrl();
  const compactRoleBadge =
    screen.roleId === 'student'
      ? 'STUDENT'
      : screen.roleId === 'faculty'
        ? 'FACULTY'
        : 'ADMIN';

  return (
    <div className="bg-[#040B24] text-[#F1F5F9]">
      {/* App top header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#2563EB]/25 bg-[#071133] px-2.5 py-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded bg-[#040B24] ring-1 ring-[#3B82F6]/35">
            <img
              src={logoUrl}
              alt="CampusPulse AI mark"
              className="h-full w-full object-contain"
              loading="eager"
            />
          </div>
          {!(compact && isMobile) && (
            <span className="truncate font-sans text-[10.5px] font-semibold tracking-tight text-[#F8FAFC]">
              CampusPulse AI
            </span>
          )}
        </div>
        <span className="shrink-0 whitespace-nowrap rounded border border-[#7C3AED]/45 bg-[#7C3AED]/20 px-1.5 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-wider text-[#DDD6FE]">
          {compact ? compactRoleBadge : screen.roleLabel}
        </span>
      </div>

      {/* Main dashboard preview surface */}
      <div className={compact ? 'p-2.5 space-y-2' : 'p-4 sm:p-5 space-y-4'}>
        <div>
          <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
            Unified Campus Cockpit
          </p>
          <p
            className={`mt-0.5 font-serif font-semibold leading-snug text-[#F8FAFC] ${
              compact ? 'text-[11px]' : 'text-base sm:text-lg'
            }`}
          >
            {screen.headline}
          </p>
          {!compact && (
            <p className="mt-1 font-sans text-xs leading-relaxed text-[#CBD5E1]">
              {screen.summary}
            </p>
          )}
        </div>

        {/* KPI cards row */}
        <div
          className={`grid gap-1.5 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-3'
          }`}
        >
          {(compact && isMobile ? screen.kpiCards.slice(0, 2) : screen.kpiCards).map((kpi) => {
            const borderClass =
              kpi.accent === 'emerald'
                ? 'border-emerald-400/35 bg-emerald-950/30'
                : kpi.accent === 'violet'
                  ? 'border-[#7C3AED]/40 bg-[#1E1046]/55'
                  : 'border-[#2563EB]/40 bg-[#0B1B4D]/70';
            return (
              <div
                key={kpi.label}
                className={`min-w-0 overflow-hidden border p-1.5 sm:p-2 ${borderClass}`}
              >
                <p
                  className={`font-sans text-[8px] uppercase tracking-wider text-[#CBD5E1] ${
                    compact ? 'truncate' : ''
                  }`}
                >
                  {kpi.label}
                </p>
                <p
                  className={`mt-0.5 truncate font-sans font-semibold text-white ${
                    compact ? 'text-[9.5px]' : 'text-xs'
                  }`}
                >
                  {kpi.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Structured workflow rows */}
        <div className="border border-[#2563EB]/25 bg-[#081337]">
          <div className="border-b border-[#2563EB]/20 px-2 py-1 font-sans text-[8.5px] font-semibold uppercase tracking-wider text-[#93C5FD]">
            {screen.scheduleOrQueueTitle}
          </div>
          <div className="divide-y divide-[#2563EB]/15">
            {screen.rows.slice(0, compact ? 2 : 3).map((row) => (
              <div
                key={row.title}
                className={`px-2 py-1.5 ${
                  compact && isMobile
                    ? 'flex flex-col items-start gap-1'
                    : 'flex items-center justify-between gap-1.5'
                }`}
              >
                <div className="min-w-0 w-full">
                  <p
                    className={`truncate font-sans font-medium text-[#F8FAFC] ${
                      compact ? 'text-[9.5px]' : 'text-xs'
                    }`}
                  >
                    {row.title}
                  </p>
                  {!compact && (
                    <p className="truncate font-sans text-[10.5px] text-[#94A3B8]">
                      {row.meta}
                    </p>
                  )}
                </div>
                <span className="shrink-0 whitespace-nowrap bg-[#2563EB]/20 px-1.5 py-0.5 font-sans text-[8.5px] font-semibold text-[#BFDBFE]">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Role-aware AI block (only in full mode so compact stays balanced) */}
        {!compact && (
          <div className="border border-[#7C3AED]/35 bg-[#150E36]/80 p-3">
            <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Campus AI &amp; Knowledge Grounding</span>
            </div>
            <p className="mt-1 font-sans text-[11px] font-medium text-[#F1F5F9]">
              “{screen.aiWidgetPrompt}”
            </p>
            <p className="mt-1 font-sans text-[10.5px] leading-relaxed text-[#CBD5E1]">
              {screen.aiWidgetAnswer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Compact paired Laptop + Mobile device mockup for the Portfolio Project Showcase card.
 * Wrapped cleanly without nested interactive elements so it can sit inside an external <a> anchor.
 */
export function CampusPulseCardDeviceMockup() {
  const desktopScreen = CAMPUS_PULSE_PREVIEW_SCREENS[0];
  const mobileScreen = CAMPUS_PULSE_PREVIEW_SCREENS[1];

  return (
    <div
      className="relative mx-auto flex w-full max-w-[468px] items-end justify-center pt-1 pb-2.5"
      aria-label="CampusPulse AI Laptop and Mobile responsive website preview"
    >
      {/* Desktop Laptop Mockup */}
      <div className="w-[72%] transition-transform duration-300 group-hover/mockup:-translate-y-0.5">
        <div className="overflow-hidden rounded-t-md border border-[#3B82F6]/45 bg-[#040B24] shadow-[0_14px_34px_-10px_rgba(37,99,235,0.42)]">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-[#2563EB]/30 bg-[#0A1744] px-2.5 py-1.5">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="truncate px-2 font-mono text-[8.5px] text-[#93C5FD]">
              campus-pulse-ai-smart-college-manag.vercel.app
            </span>
            <span className="text-[8px] font-semibold text-emerald-300">HTTPS</span>
          </div>
          <PortalScreenBody screen={desktopScreen} compact />
        </div>
        {/* Laptop base */}
        <div className="mx-auto h-2 w-[104%] -ml-[2%] rounded-b-md border-x border-b border-[#3B82F6]/40 bg-gradient-to-b from-[#1E293B] to-[#0F172A]" />
      </div>

      {/* Paired Mobile Phone Mockup */}
      <div className="-ml-2.5 z-10 w-[30.5%] min-w-[122px] max-w-[144px] transition-transform duration-300 group-hover/mockup:translate-y-[-3px]">
        <div className="overflow-hidden rounded-lg border-2 border-[#7C3AED]/60 bg-[#040B24] shadow-[0_16px_30px_-8px_rgba(124,58,237,0.5)]">
          <div className="flex items-center justify-between border-b border-[#2563EB]/25 bg-[#071133] px-2 py-1">
            <span className="h-1 w-6 rounded-full bg-[#334155]" />
            <span className="font-mono text-[7.5px] text-[#C4B5FD]">PWA</span>
          </div>
          <PortalScreenBody screen={mobileScreen} compact isMobile />
        </div>
      </div>
    </div>
  );
}

/**
 * Full Interactive Multi-Viewport Previewer used in CampusPulseCaseStudyView (Section 16).
 * Includes Desktop preview, Mobile-responsive preview toggle, Role switcher, Fullscreen modal & External Live Website link.
 */
export function CampusPulseInteractivePreview() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeRoleIdx, setActiveRoleIdx] = useState<number>(0);
  const [fullscreenOpen, setFullscreenOpen] = useState<boolean>(false);

  const activeScreen =
    CAMPUS_PULSE_PREVIEW_SCREENS[activeRoleIdx] ?? CAMPUS_PULSE_PREVIEW_SCREENS[0];

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenOpen]);

  const renderBrowserStage = (inModal = false) => (
    <div
      className={`mx-auto transition-all duration-300 ${
        viewport === 'desktop'
          ? inModal
            ? 'w-full max-w-4xl'
            : 'w-full max-w-3xl'
          : 'w-full max-w-[330px]'
      }`}
    >
      <div
        className={`overflow-hidden border bg-[#040B24] shadow-[0_22px_60px_-16px_rgba(37,99,235,0.45)] transition-transform duration-300 hover:-translate-y-0.5 ${
          viewport === 'desktop'
            ? 'rounded-md border-[#3B82F6]/45'
            : 'rounded-2xl border-2 border-[#7C3AED]/60'
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#2563EB]/30 bg-[#0A1744] px-3.5 py-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="truncate font-mono text-[11px] text-[#93C5FD]">
            {activeScreen.routeLabel}
          </span>
          <a
            href={CAMPUS_PULSE_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-emerald-300 hover:underline"
          >
            <span>LIVE</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <PortalScreenBody
          screen={activeScreen}
          isMobile={viewport === 'mobile'}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#A3713E]/35 bg-[#FBF6EE] p-4">
        {/* Portal Role Tabs */}
        <div
          role="group"
          aria-label="CampusPulse workspace role preview"
          className="flex flex-wrap items-center gap-2"
        >
          {CAMPUS_PULSE_PREVIEW_SCREENS.map((item, idx) => {
            const active = activeRoleIdx === idx;
            return (
              <button
                key={item.roleId}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveRoleIdx(idx)}
                className={`min-h-[38px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#3A1014] bg-[#3A1014] text-[#E7CBA4]'
                    : 'border-[#A3713E]/40 bg-[#F7EFE2] text-[#422515] hover:border-[#3A1014]'
                }`}
              >
                {item.roleLabel}
              </button>
            );
          })}
        </div>

        {/* Viewport Toggle + Fullscreen + External Launch */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Preview viewport mode"
            className="inline-flex border border-[#3A1014]/30 bg-[#F7EFE2] p-0.5"
          >
            <button
              type="button"
              aria-pressed={viewport === 'desktop'}
              onClick={() => setViewport('desktop')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1 text-xs font-semibold transition-colors ${
                viewport === 'desktop'
                  ? 'bg-[#3A1014] text-[#E7CBA4]'
                  : 'text-[#422515] hover:text-[#3A1014]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Desktop preview</span>
            </button>
            <button
              type="button"
              aria-pressed={viewport === 'mobile'}
              onClick={() => setViewport('mobile')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1 text-xs font-semibold transition-colors ${
                viewport === 'mobile'
                  ? 'bg-[#3A1014] text-[#E7CBA4]'
                  : 'text-[#422515] hover:text-[#3A1014]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mobile-responsive preview</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFullscreenOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#3A1014]/40 bg-[#F7EFE2] px-3 py-1.5 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fullscreen preview</span>
          </button>

          <a
            href={CAMPUS_PULSE_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors"
          >
            <span>Visit Live Website ↗</span>
          </a>
        </div>
      </div>

      {/* Stage Backdrop */}
      <div className="border border-[#2563EB]/30 bg-gradient-to-br from-[#060D2A] via-[#081338] to-[#130C34] p-5 sm:p-8">
        {renderBrowserStage(false)}
        <p className="mt-4 text-center font-sans text-[11px] text-[#CBD5E1]">
          Interactive portal mockup reconstructed from verified CampusPulse AI UI routes ({activeScreen.roleLabel} ·{' '}
          {viewport === 'desktop' ? 'Widescreen Desktop' : 'Responsive Mobile'}). Open the live deployed application for full runtime access.
        </p>
      </div>

      {/* Fullscreen Preview Modal via Portal so ancestor animations never trap fixed positioning */}
      {fullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen CampusPulse AI Website Preview"
            className="fixed inset-0 z-[120] flex flex-col bg-[#030718]/[0.97] p-4 sm:p-8 overflow-y-auto"
          >
            <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 pb-4 text-[#F1F5F9]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                  Fullscreen Website Preview · {activeScreen.roleLabel}
                </p>
                <p className="font-serif text-lg font-semibold">
                  CampusPulse AI — Smart College Management System
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={CAMPUS_PULSE_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                >
                  <span>Open Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(false)}
                  aria-label="Close fullscreen preview"
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="mx-auto my-auto w-full max-w-5xl py-3">
              {renderBrowserStage(true)}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
