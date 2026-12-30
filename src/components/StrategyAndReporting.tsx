import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, RotateCcw, Send } from 'lucide-react';
import { resolvePortrait } from '../data/portraitsData';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PortraitMedia } from './PortraitMedia';
import {
  PRIMARY_NAV_ITEMS,
} from '../utils/navigationController';
import {
  calculateSaveRate,
  computeComparisonSummary,
  formatMetricCount,
  getVisibleContactLinks,
  type CarouselMetricEntry,
} from '../utils/analytics';
import { useKpiCountOnce } from '../utils/advancedMotion';

function SaveRateBadge({ rate }: { rate: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const animated = useKpiCountOnce(rate, ref, 550);
  return (
    <span ref={ref} className="font-serif text-2xl font-semibold text-[#3A1014] tabular-nums">
      {animated}% save rate
    </span>
  );
}

const PROJECT_TYPE_OPTIONS = [
  'Creative Technologist / Full-Time Role',
  'Social Media & Content Strategy',
  'Graphic Design & Brand Identity',
  'UI/UX Design & Prototyping',
  'Frontend / MERN Web Development',
  'AI-Assisted Workflow Collaboration',
] as const;

interface StrategyAndReportingProps {
  blogPreviewSlot?: React.ReactNode;
  onNavigateHome?: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onNavigateBlog?: () => void;
}

export function StrategyAndReporting({
  blogPreviewSlot,
  onNavigateHome,
  onNavigateSection,
  onNavigateBlog,
}: StrategyAndReportingProps) {
  const [datasets, setDatasets] = useState<CarouselMetricEntry[]>(
    PORTFOLIO_DATA.analytics.datasets,
  );
  const contactPortrait = useMemo(() => resolvePortrait('P08'), []);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [chartRevealed, setChartRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return typeof IntersectionObserver === 'undefined';
  });
  const reportChartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chartRevealed) return;
    const el = reportChartRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setChartRevealed(true);
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setChartRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setChartRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [chartRevealed]);

  const [copiedEmail, setCopiedEmail] = useState<'copied' | 'fallback' | null>(null);
  const [liveStatus, setLiveStatus] = useState('');
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formProjectType, setFormProjectType] = useState<string>(PROJECT_TYPE_OPTIONS[0]);
  const [formMessage, setFormMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [inquiryNotice, setInquiryNotice] = useState<string | null>(null);

  const comparison = useMemo(() => computeComparisonSummary(datasets), [datasets]);

  const visibleContacts = useMemo(
    () => getVisibleContactLinks(PORTFOLIO_DATA.contact),
    [],
  );

  const updateMetric = (
    id: string,
    field: 'accountsReached' | 'saves',
    rawValue: string,
  ) => {
    const parsed = Math.max(0, Number(rawValue) || 0);
    setDatasets((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: parsed } : item)),
    );
  };

  const resetMetrics = () => {
    setDatasets(PORTFOLIO_DATA.analytics.datasets);
  };

  const handleCopyEmail = async () => {
    const emailAddress = PORTFOLIO_DATA.contact.email;
    if (!emailAddress) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
        setCopiedEmail('copied');
        setLiveStatus('Email address copied to clipboard.');
        window.setTimeout(() => {
          setCopiedEmail(null);
          setLiveStatus('');
        }, 2500);
        return;
      }
    } catch {
      // Fall through to honest non-clipboard fallback message
    }
    setCopiedEmail('fallback');
    setLiveStatus(`Email address is ${emailAddress}`);
    window.setTimeout(() => {
      setCopiedEmail(null);
      setLiveStatus('');
    }, 3000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; email?: string; message?: string } = {};
    const trimmedName = formName.trim();
    const trimmedEmail = formEmail.trim();
    const trimmedMessage = formMessage.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Please share a short note (at least 10 characters).';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setInquiryNotice(null);
      return;
    }

    const emailTarget = PORTFOLIO_DATA.contact.email ?? '';
    const subject = `[Portfolio Inquiry · ${formProjectType}] ${trimmedName}`;
    const bodyLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      formCompany.trim() ? `Company: ${formCompany.trim()}` : null,
      `Project Type: ${formProjectType}`,
      '',
      'Message:',
      trimmedMessage,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    if (emailTarget) {
      const mailtoHref = `mailto:${emailTarget}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(bodyLines)}`;
      window.location.href = mailtoHref;
    }

    setInquiryNotice(
      'Opened your default email client with this inquiry pre-filled. No form data is stored on an external server.',
    );
  };

  const currentYear = new Date().getFullYear();

  const maxRate = Math.max(
    6,
    ...comparison.rates.map((r) => Math.ceil(r.saveRate)),
  );

  return (
    <>
      {/* 08 / CONTENT CALENDAR */}
      <section
        id="section-08-calendar"
        aria-labelledby="calendar-heading"
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#FBF6EE]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
              08 · Content Calendar · {PORTFOLIO_DATA.brand.campaignBadge}
            </p>
            <h2
              id="calendar-heading"
              data-split-flap
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              Seven-day publishing plan for{' '}
              <em className="italic font-medium">One Scarf, Three Plans</em>
            </h2>
          </div>

          {/* Desktop Table */}
          <div className="mt-10 hidden overflow-x-auto border border-[#A3713E]/40 bg-[#F7EFE2] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#A3713E]/40 bg-[#3A1014] text-[#E7CBA4]">
                  <th className="px-4 py-3.5 font-semibold">Day</th>
                  <th className="px-4 py-3.5 font-semibold">Platform &amp; Format</th>
                  <th className="px-4 py-3.5 font-semibold">Hook</th>
                  <th className="px-4 py-3.5 font-semibold">Purpose &amp; CTA</th>
                  <th className="px-4 py-3.5 font-semibold">Metric</th>
                  <th className="px-4 py-3.5 font-semibold">Status</th>
                  <th className="px-4 py-3.5 font-semibold">Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#A3713E]/25 text-[#422515]">
                {PORTFOLIO_DATA.calendar.map((row, idx) => {
                  const isRowActive = selectedDay === row.day;
                  return (
                    <tr
                      key={row.day}
                      data-calendar-row
                      tabIndex={0}
                      aria-selected={isRowActive}
                      onClick={() => setSelectedDay(isRowActive ? null : row.day)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedDay(isRowActive ? null : row.day);
                        }
                      }}
                      style={{ '--stagger-delay': `${idx * 40}ms` } as React.CSSProperties}
                      className={`cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B0F1A] ${
                        isRowActive ? 'bg-[#EFE0C9]' : 'hover:bg-[#EFE0C9]/55'
                      }`}
                    >
                      <td className="px-4 py-4 font-semibold text-[#3A1014] whitespace-nowrap">
                        {row.day}
                      </td>
                      <td className="px-4 py-4">
                        <span className="block font-semibold text-[#3A1014]">{row.platform}</span>
                        <span className="text-xs text-[#5C3924]">{row.format}</span>
                      </td>
                      <td className="px-4 py-4 font-medium text-[#3A1014]">{row.hook}</td>
                      <td className="px-4 py-4">
                        <span className="block">{row.purpose}</span>
                        <span className="mt-1 block text-xs font-medium text-[#5C3924]">
                          CTA: {row.cta}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-xs font-medium">{row.metric}</td>
                      <td className="px-4 py-4 text-xs font-semibold text-[#3A1014]">
                        {row.status}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <a
                          href={row.sampleHref}
                          onClick={(e) => e.stopPropagation()}
                          className="editorial-link-arrow text-xs font-semibold text-[#3A1014] underline underline-offset-4 hover:text-[#4E181D]"
                        >
                          {row.sampleLabel}
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Day-by-Day List */}
          <div className="mt-8 space-y-4 md:hidden">
            {PORTFOLIO_DATA.calendar.map((row, idx) => (
              <article
                key={row.day}
                data-calendar-row
                style={{ '--stagger-delay': `${idx * 40}ms` } as React.CSSProperties}
                className="border border-[#A3713E]/40 bg-[#F7EFE2] p-5"
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-[#A3713E]/25 pb-2">
                  <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                    {row.day} · {row.format}
                  </h3>
                  <span className="text-xs font-semibold text-[#5C3924]">{row.status}</span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#5C3924]">{row.platform}</p>
                <p className="mt-2 text-base font-medium text-[#3A1014]">“{row.hook}”</p>
                <p className="mt-1.5 text-sm text-[#422515]">{row.purpose}</p>
                <dl className="mt-3 space-y-1 text-xs text-[#5C3924]">
                  <div>
                    <dt className="inline font-semibold text-[#3A1014]">CTA: </dt>
                    <dd className="inline">{row.cta}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#3A1014]">Metric: </dt>
                    <dd className="inline">{row.metric}</dd>
                  </div>
                </dl>
                <a
                  href={row.sampleHref}
                  className="mt-3 inline-block text-sm font-semibold text-[#3A1014] underline underline-offset-4"
                >
                  Open {row.sampleLabel} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 09 / SOCIAL MEDIA STRATEGY */}
      <section
        id="section-09-strategy"
        aria-labelledby="strategy-heading"
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#F7EFE2]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
              09 · Social Media Strategy
            </p>
            <h2
              id="strategy-heading"
              data-split-flap
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              Audience insight, community replies &amp;{' '}
              <em className="italic font-medium">channel adaptation</em>
            </h2>
          </div>

          {/* 5 Strategic Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.strategy.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#422515]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div data-editorial-rule-draw className="editorial-rule mt-10" />

          {/* Comment-to-Content Loop */}
          <div className="mt-10 border border-[#3A1014]/30 bg-[#3A1014] p-6 sm:p-8 text-[#E7CBA4]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/85">
              Comment-to-Content Loop
            </p>
            <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#E7CBA4]/80">
                  Follower Comment
                </p>
                <p className="mt-1 font-serif text-2xl italic font-medium">
                  {PORTFOLIO_DATA.strategy.commentLoop.userComment}
                </p>
              </div>
              <div className="space-y-4 lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold text-[#E7CBA4]/80">
                    Shagun’s Community Reply
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-[#F7EFE2]">
                    {PORTFOLIO_DATA.strategy.commentLoop.shagunReply}
                  </p>
                </div>
                <div className="border-t border-[#E7CBA4]/25 pt-4">
                  <p className="text-xs font-semibold text-[#E7CBA4]/80">
                    {PORTFOLIO_DATA.strategy.commentLoop.nextIdeaTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#E7CBA4]">
                    {PORTFOLIO_DATA.strategy.commentLoop.nextIdeaBody}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div data-editorial-rule-draw className="editorial-rule mt-10" />

          {/* Instagram vs Facebook Copy Comparison */}
          <div className="mt-10">
            <h3 className="font-serif text-2xl font-semibold text-[#3A1014]">
              {PORTFOLIO_DATA.strategy.platformComparison.assetLabel}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {[
                PORTFOLIO_DATA.strategy.platformComparison.instagram,
                PORTFOLIO_DATA.strategy.platformComparison.facebook,
              ].map((channel) => (
                <div
                  key={channel.channel}
                  className="border border-[#A3713E]/35 bg-[#FBF6EE] p-6"
                >
                  <p className="text-sm font-semibold text-[#3A1014]">{channel.channel}</p>
                  <p className="mt-1 text-xs text-[#5C3924]">{channel.rationale}</p>
                  <p className="mt-4 border-t border-[#A3713E]/25 pt-4 text-base leading-relaxed text-[#422515]">
                    “{channel.copy}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 / SAMPLE CAMPAIGN */}
      <section
        id="section-10-campaign"
        aria-labelledby="campaign-heading"
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#FBF6EE]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
              10 · Sample Campaign · {PORTFOLIO_DATA.brand.campaignBadge}
            </p>
            <h2
              id="campaign-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
            >
              Case study: <em className="italic font-medium">One Scarf, Three Plans</em>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Case Study Narrative */}
            <dl className="space-y-6 lg:col-span-6">
              <div>
                <dt className="text-sm font-semibold text-[#3A1014]">Brief</dt>
                <dd className="mt-1 text-base leading-relaxed text-[#422515]">
                  {PORTFOLIO_DATA.sampleCampaign.brief}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#3A1014]">Audience Insight</dt>
                <dd className="mt-1 text-base leading-relaxed text-[#422515]">
                  {PORTFOLIO_DATA.sampleCampaign.insight}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#3A1014]">Creative Decision</dt>
                <dd className="mt-1 text-base leading-relaxed text-[#422515]">
                  {PORTFOLIO_DATA.sampleCampaign.creativeDecision}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#3A1014]">Execution Assets</dt>
                <dd className="mt-2 flex flex-wrap gap-4">
                  {PORTFOLIO_DATA.sampleCampaign.executionLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm font-semibold text-[#3A1014] underline underline-offset-4 hover:text-[#4E181D]"
                    >
                      {link.label} →
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#3A1014]">Distribution</dt>
                <dd className="mt-1 text-base leading-relaxed text-[#422515]">
                  {PORTFOLIO_DATA.sampleCampaign.distribution}
                </dd>
              </div>
            </dl>

            {/* Controlled Hook Test Plan */}
            <div className="border border-[#A3713E]/45 bg-[#F7EFE2] p-6 sm:p-8 lg:col-span-6">
              <h3 className="font-serif text-2xl font-semibold text-[#3A1014]">
                {PORTFOLIO_DATA.sampleCampaign.abTest.title}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#3A1014]/25 bg-[#FBF6EE] p-4">
                  <p className="text-xs font-semibold text-[#5C3924]">Hook A (Question)</p>
                  <p className="mt-1 font-serif text-lg italic text-[#3A1014]">
                    {PORTFOLIO_DATA.sampleCampaign.abTest.variantA}
                  </p>
                </div>
                <div className="border border-[#3A1014]/25 bg-[#FBF6EE] p-4">
                  <p className="text-xs font-semibold text-[#5C3924]">Hook B (Action)</p>
                  <p className="mt-1 font-serif text-lg italic text-[#3A1014]">
                    {PORTFOLIO_DATA.sampleCampaign.abTest.variantB}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  Variables Held Constant
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#422515]">
                  {PORTFOLIO_DATA.sampleCampaign.abTest.heldConstant.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 space-y-3 border-t border-[#A3713E]/30 pt-4 text-sm">
                <p className="text-[#422515]">
                  <strong className="text-[#3A1014]">Primary signal: </strong>
                  {PORTFOLIO_DATA.sampleCampaign.abTest.primarySignal}
                </p>
                <p className="text-[#422515]">
                  <strong className="text-[#3A1014]">Guardrail: </strong>
                  {PORTFOLIO_DATA.sampleCampaign.abTest.guardrailSignal}
                </p>
                <p className="text-[#422515]">
                  <strong className="text-[#3A1014]">What changes next: </strong>
                  {PORTFOLIO_DATA.sampleCampaign.abTest.decisionRule}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11 / ANALYTICS & REPORTING */}
      <section
        id="section-11-reporting"
        aria-labelledby="reporting-heading"
        data-spotlight-surface
        className="scroll-mt-20 border-b border-[#A3713E]/30 bg-[#F7EFE2]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div
            data-editorial-rule-draw
            className="flex flex-col gap-4 border-b border-[#A3713E]/35 pb-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#3A1014]">
                11 · Analytics &amp; Reporting · {PORTFOLIO_DATA.analytics.badge}
              </p>
              <h2
                id="reporting-heading"
                data-split-flap
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3A1014]"
              >
                Save rate comparison &amp;{' '}
                <em className="italic font-medium">next-step diagnosis</em>
              </h2>
            </div>

            <button
              type="button"
              onClick={resetMetrics}
              className="elastic-icon-btn inline-flex min-h-[40px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-4 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#E7CBA4] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset illustrative dataset</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Editable Single Dataset & Explicit Calculations */}
            <div className="space-y-6 lg:col-span-6">
              <div className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  Calculation Formula
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#3A1014] tabular-nums">
                  {PORTFOLIO_DATA.analytics.formulaText}
                </p>
              </div>

              {datasets.map((entry) => {
                const rate = calculateSaveRate(entry.saves, entry.accountsReached);
                return (
                  <div
                    key={entry.id}
                    className="border border-[#A3713E]/40 bg-[#FBF6EE] p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                        {entry.label}
                      </h3>
                      <SaveRateBadge rate={rate} />
                    </div>
                    <p className="mt-1 text-xs text-[#5C3924]">{entry.note}</p>

                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <label className="block text-xs font-semibold text-[#422515]">
                        Accounts Reached
                        <input
                          type="number"
                          min={1}
                          step={100}
                          value={entry.accountsReached}
                          onChange={(e) =>
                            updateMetric(entry.id, 'accountsReached', e.target.value)
                          }
                          className="mt-1 w-full border border-[#A3713E]/50 bg-[#F7EFE2] px-3 py-2 text-sm font-medium text-[#3A1014] tabular-nums"
                        />
                      </label>
                      <label className="block text-xs font-semibold text-[#422515]">
                        Saves
                        <input
                          type="number"
                          min={0}
                          step={10}
                          value={entry.saves}
                          onChange={(e) => updateMetric(entry.id, 'saves', e.target.value)}
                          className="mt-1 w-full border border-[#A3713E]/50 bg-[#F7EFE2] px-3 py-2 text-sm font-medium text-[#3A1014] tabular-nums"
                        />
                      </label>
                    </div>

                    <p className="mt-3 text-sm text-[#422515] tabular-nums">
                      ({formatMetricCount(entry.saves)} ÷{' '}
                      {formatMetricCount(entry.accountsReached)}) × 100 ={' '}
                      <strong className="text-[#3A1014]">{rate}%</strong>
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Accessible Chart + Text Summary + Reach vs Views + Next Test */}
            <div className="space-y-6 lg:col-span-6">
              <div ref={reportChartRef} className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                  Illustrative Save-Rate Comparison Chart
                </p>

                <svg
                  viewBox="0 0 460 200"
                  className="mt-4 w-full"
                  role="img"
                  aria-label={`Bar chart comparing save rate: ${comparison.summaryText}`}
                >
                  {/* Baseline & grid */}
                  <line x1="20" y1="150" x2="440" y2="150" stroke="#A3713E" strokeWidth="1.5" />
                  {comparison.rates.map((item, idx) => {
                    const barWidth = 140;
                    const x = idx === 0 ? 60 : 260;
                    const barHeight = Math.max(8, (item.saveRate / maxRate) * 110);
                    const y = 150 - barHeight;
                    const fill = idx === 0 ? '#A3713E' : '#3A1014';

                    return (
                      <g key={item.id}>
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={barHeight}
                          fill={fill}
                          className={chartRevealed ? 'report-bar-grow' : undefined}
                          style={{
                            transition: 'height 280ms cubic-bezier(0.22, 1, 0.36, 1), y 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        />
                        <text
                          x={x + barWidth / 2}
                          y={y - 10}
                          textAnchor="middle"
                          fill="#3A1014"
                          fontFamily="'Montserrat', sans-serif"
                          fontSize="14"
                          fontWeight="700"
                          style={{ transition: 'y 280ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                        >
                          {item.saveRate}%
                        </text>
                        <text
                          x={x + barWidth / 2}
                          y="174"
                          textAnchor="middle"
                          fill="#422515"
                          fontFamily="'Montserrat', sans-serif"
                          fontSize="12"
                          fontWeight="600"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <p className="mt-4 border-t border-[#A3713E]/25 pt-3 text-sm leading-relaxed text-[#422515]">
                  <strong className="text-[#3A1014]">Summary: </strong>
                  {comparison.summaryText}
                </p>
              </div>

              <div className="border border-[#A3713E]/40 bg-[#FBF6EE] p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                    Reach vs. Views
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#422515]">
                    {PORTFOLIO_DATA.analytics.reachVsViewsNote}
                  </p>
                </div>

                <div className="border-t border-[#A3713E]/25 pt-4">
                  <h3 className="font-serif text-xl font-semibold text-[#3A1014]">
                    {PORTFOLIO_DATA.analytics.diagnosticTitle}
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#422515]">
                    {PORTFOLIO_DATA.analytics.diagnosticSteps.map((step) => (
                      <li key={step}>— {step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {blogPreviewSlot}

      {/* 12 / CONTACT INFORMATION + WOOD BROWN FOOTER */}
      <footer
        id="section-12-contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 bg-[#311B0E] text-[#E7CBA4]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Section 18 Editorial Invite + Copy Email & Direct Channels */}
            <div className="space-y-6 lg:col-span-6">
              <div className={contactPortrait.available && contactPortrait.url ? 'flex flex-col gap-5 sm:flex-row sm:items-start' : ''}>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold tracking-wide text-[#E7CBA4]/85">
                    12 · Let’s Connect
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-[#E7CBA4]"
                  >
                    Let’s create something{' '}
                    <em className="italic font-medium">meaningful.</em>
                  </h2>
                  <p className="mt-4 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#F7EFE2]/90">
                    {PORTFOLIO_DATA.contact.supportingCopy ??
                      "Have an idea, a project or an opportunity in mind? I'd love to hear about it."}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#E7CBA4]/80">
                    {PORTFOLIO_DATA.contact.availability} · {PORTFOLIO_DATA.contact.location}
                  </p>
                </div>

                {contactPortrait.available && (
                  <figure className="w-full max-w-[180px] sm:max-w-[205px] shrink-0 overflow-hidden border border-[#A3713E]/55 bg-[#3A1014] p-1.5">
                    <PortraitMedia
                      primary={contactPortrait}
                      loading="eager"
                      className="aspect-[398/502] w-full max-w-[280px] object-cover"
                    />
                  </figure>
                )}
              </div>

              {/* One-Click Copy Email Box (Motion #18) */}
              {PORTFOLIO_DATA.contact.email && (
                <div className="border border-[#A3713E]/55 bg-[#3A1014] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E7CBA4]/80">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                        className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-[#F7EFE2] hover:underline underline-offset-4"
                      >
                        {PORTFOLIO_DATA.contact.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="btn-press elastic-icon-btn inline-flex min-h-[40px] items-center gap-1.5 border border-[#E7CBA4]/50 bg-[#E7CBA4] px-3.5 py-2 text-xs font-semibold text-[#3A1014] hover:bg-[#F7EFE2] whitespace-nowrap shrink-0"
                      >
                        {copiedEmail === 'copied' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied Email</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {copiedEmail === 'copied' && (
                    <div className="animate-sealed-envelope mt-2 flex items-center gap-2 text-xs font-medium text-[#E7CBA4]" data-testid="a140-copy-seal">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E5B76D] bg-[#5B0F1A] font-serif text-[9px] italic font-bold text-[#F7F3EE]"
                      >
                        SS
                      </span>
                      <p>Copied {PORTFOLIO_DATA.contact.email} to your clipboard.</p>
                    </div>
                  )}
                  {copiedEmail === 'fallback' && (
                    <p className="animate-copy-toast mt-2 text-xs font-medium text-[#E7CBA4]">
                      Clipboard unavailable here—tap the email link above to compose directly.
                    </p>
                  )}
                  <span aria-live="polite" className="sr-only">
                    {liveStatus}
                  </span>
                </div>
              )}

              {/* Direct Links Matrix */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E7CBA4]/80">
                  Verified Profiles &amp; Channels
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {visibleContacts.map((item) => {
                    const actionLabel =
                      item.id === 'email'
                        ? 'Email Me'
                        : item.id === 'whatsapp'
                          ? 'Chat on WhatsApp'
                          : item.id === 'github'
                            ? 'View GitHub'
                            : item.id === 'behance'
                              ? 'Explore Behance'
                              : item.id === 'linkedin'
                                ? 'Connect on LinkedIn'
                                : item.label;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="btn-press editorial-link-arrow inline-flex min-h-[44px] w-full items-center justify-between border border-[#E7CBA4]/45 bg-[#3A1014]/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#E7CBA4] hover:border-[#E7CBA4] hover:bg-[#3A1014] transition-colors"
                        >
                          <span className="truncate">{actionLabel}</span>
                          {item.id === 'email' ? (
                            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form (mailto draft generator, honest UX) */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleContactSubmit}
                noValidate
                aria-label="Send inquiry email draft"
                className="border border-[#A3713E]/55 bg-[#FBF6EE] p-6 sm:p-7 text-[#422515]"
              >
                <div className="border-b border-[#A3713E]/30 pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C3924]">
                    Project &amp; Hiring Inquiry
                  </p>
                  <p className="mt-1 text-xs text-[#5C3924]">
                    Fills a structured email to {PORTFOLIO_DATA.contact.email} in your mail client.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#3A1014]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Your name"
                      className="contact-editorial-input mt-1 min-h-[42px] w-full border border-[#A3713E]/45 bg-[#F7EFE2] px-3 py-2 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                    />
                    {formErrors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#8B1E24]">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#3A1014]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="contact-editorial-input mt-1 min-h-[42px] w-full border border-[#A3713E]/45 bg-[#F7EFE2] px-3 py-2 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                    />
                    {formErrors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#8B1E24]">
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#3A1014]"
                    >
                      Company / Brand (optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formCompany}
                      onChange={(e) => setFormCompany(e.target.value)}
                      placeholder="Studio, agency, or brand"
                      className="contact-editorial-input mt-1 min-h-[42px] w-full border border-[#A3713E]/45 bg-[#F7EFE2] px-3 py-2 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold text-[#3A1014]"
                    >
                      Project / Role Type
                    </label>
                    <select
                      id="contact-type"
                      value={formProjectType}
                      onChange={(e) => setFormProjectType(e.target.value)}
                      className="contact-editorial-input mt-1 min-h-[42px] w-full border border-[#A3713E]/45 bg-[#F7EFE2] px-3 py-2 text-sm text-[#3A1014]"
                    >
                      {PROJECT_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#3A1014]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Share a brief overview of your project, role, or collaboration idea..."
                    className="contact-editorial-input mt-1 w-full border border-[#A3713E]/45 bg-[#F7EFE2] px-3 py-2 text-sm text-[#3A1014] placeholder:text-[#5C3924]/70"
                  />
                  {formErrors.message && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#8B1E24]">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-6 py-2.5 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <span className="text-[11px] font-medium text-[#5C3924]">
                    Opens email draft cleanly
                  </span>
                </div>

                {inquiryNotice && (
                  <div
                    role="status"
                    data-testid="a140-envelope-seal"
                    className="animate-sealed-envelope mt-4 border border-[#A3713E]/55 bg-[#EFE0C9] p-3.5 text-xs font-medium leading-relaxed text-[#3A1014]"
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-[#A3713E]/30 pb-2">
                      <span className="inline-flex items-center gap-2 font-semibold text-[#3A1014]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 40 20"
                          className="animate-envelope-flap h-4 w-8 text-[#5B0F1A]"
                        >
                          <path
                            d="M2 2 L20 16 L38 2 Z"
                            fill="#FBF6EE"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                        Sealed inquiry prepared
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E5B76D] bg-[#5B0F1A] font-serif text-[9px] italic font-bold text-[#F7F3EE]"
                      >
                        SS
                      </span>
                    </div>
                    <p>{inquiryNotice}</p>
                  </div>
                )}
              </form>
            </div>
          </div>

          <div className="mt-14 border-t border-[#A3713E]/35 pt-6">
            <nav
              aria-label="Footer navigation"
              className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#E7CBA4]"
            >
              <a
                href="/"
                onClick={(e) => {
                  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                    return;
                  }
                  if (onNavigateHome) {
                    e.preventDefault();
                    onNavigateHome();
                  }
                }}
                className="font-serif text-sm font-semibold text-[#F7EFE2] hover:underline underline-offset-4"
              >
                {PORTFOLIO_DATA.brand.name}
              </a>
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => {
                    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                      return;
                    }
                    if (item.kind === 'blog' && onNavigateBlog) {
                      e.preventDefault();
                      onNavigateBlog();
                    } else if (item.sectionId && onNavigateSection) {
                      e.preventDefault();
                      onNavigateSection(item.sectionId);
                    }
                  }}
                  className="hover:text-[#F7EFE2] hover:underline underline-offset-4"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 text-xs text-[#E7CBA4]/80 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {currentYear} {PORTFOLIO_DATA.brand.name} · {PORTFOLIO_DATA.brand.role} · Design. Strategy. Technology.
              </p>
              <p>
                “{PORTFOLIO_DATA.brand.campaignName}” is a self-initiated concept portfolio.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
