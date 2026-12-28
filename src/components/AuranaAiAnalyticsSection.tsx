import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Calculator,
  CheckCircle2,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { getGalleryByPosition } from '../data/auranaCaseStudyData';
import type { AuranaArtworkItem } from '../data/auranaData';
import {
  DIGITAL_SCENARIO_CONSTANTS,
  buildContentBriefDraft,
  computeCommercialScenario,
  computeCostPerReferredVisit,
  computeDigitalScenarioMetrics,
  computeOfflinePilotRate,
  matchScriptedAssistantQuery,
  type AssistantReply,
  type ContentBriefDraft,
} from '../utils/auranaShopEngine';

interface AuranaAiSectionProps {
  onOpenArtwork: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
  onSelectProduct: (productId: string) => void;
  onRecordEvent: (eventName: string) => void;
}

const SAMPLE_QUESTIONS = [
  'Where can I see Aura Tint on a cheek?',
  'I want a soft powder flush.',
  'Can you guarantee this is safe for my skin?',
  'I need a refund on my order.',
];

export const AuranaAiSection: React.FC<AuranaAiSectionProps> = ({
  onOpenArtwork,
  onSelectProduct,
  onRecordEvent,
}) => {
  const [query, setQuery] = useState(SAMPLE_QUESTIONS[0]);
  const [reply, setReply] = useState<AssistantReply>(() => matchScriptedAssistantQuery(SAMPLE_QUESTIONS[0]));

  // Content Brief workflow
  const [briefProduct, setBriefProduct] = useState('prod-aura-beam');
  const [briefAim, setBriefAim] = useState('Compare texture in two lights');
  const [briefCopy, setBriefCopy] = useState(
    'A sweep of champagne powder catches the light. Would you start with the compact or the swatch?',
  );
  const [briefArtworkPos, setBriefArtworkPos] = useState(18);
  const [briefs, setBriefs] = useState<ContentBriefDraft[]>([]);

  // Email simulation
  const [emailOptIn, setEmailOptIn] = useState(false);
  const [emailFinish, setEmailFinish] = useState<'Glow' | 'Soft flush' | 'Liquid tint'>('Soft flush');
  const [emailStatus, setEmailStatus] = useState<string>('Not run yet — Draft only · nothing sent.');
  const [emailCreatedFor, setEmailCreatedFor] = useState<string[]>([]);

  const handleAsk = (text: string) => {
    setQuery(text);
    setReply(matchScriptedAssistantQuery(text));
    onRecordEvent('assistant_query');
  };

  const handleCreateBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const draft = buildContentBriefDraft({
      productId: briefProduct,
      aim: briefAim,
      channel: 'Instagram Reel / Carousel',
      artworkPos: briefArtworkPos,
      copyText: briefCopy,
      maxArtworkCount: 62,
    });
    setBriefs((prev) => [draft, ...prev]);
  };

  const handleEmailSim = () => {
    if (!emailOptIn) {
      setEmailStatus('Skipped path: no explicit sample opt-in selected. Draft only · nothing sent.');
      return;
    }
    if (emailCreatedFor.includes(emailFinish)) {
      setEmailStatus(`Duplicate prevented: preview draft for “${emailFinish}” already exists. Draft only · nothing sent.`);
      return;
    }
    setEmailCreatedFor((prev) => [...prev, emailFinish]);
    setEmailStatus(
      `Preview ready — Subject: “Your guide to a ${emailFinish.toLowerCase()}”. Human review required. Draft only · nothing sent.`,
    );
  };

  return (
    <div className="mt-8 space-y-10">
      {/* Compact Scripted Assistant */}
      <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4D7C5] pb-4">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-[#444B35]" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[#382419]">
              Finish & Reference Assistant
            </h3>
          </div>
          <span className="border border-[#747956]/50 bg-[#EFE8DB] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#444B35]">
            Scripted demo · deterministic rules (no paid AI calls)
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {SAMPLE_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleAsk(q)}
              className={`border px-3 py-1.5 text-left text-[11.5px] transition-colors ${
                query === q
                  ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                  : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419] hover:border-[#747956]'
              }`}
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(query);
          }}
          className="mt-4 flex gap-2"
        >
          <input
            type="text"
            aria-label="Ask the scripted AURANA assistant"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about cheek application, soft flush, or safety..."
            className="min-w-0 flex-1 border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-2 text-xs text-[#382419] focus:border-[#444B35] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 bg-[#444B35] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA] hover:bg-[#382419]"
          >
            Ask
          </button>
        </form>

        <div className="mt-5 border-l-2 border-[#747956] bg-[#F7F3EA] p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#747956]">
            Response ({reply.status.replace('-', ' ')})
          </p>
          <p className="mt-1.5 text-[13.5px] font-medium text-[#382419]">{reply.answer}</p>
          <p className="mt-1.5 text-xs text-[#5D4B3D]">
            <strong className="font-semibold text-[#382419]">Why:</strong> {reply.reason}
          </p>
          {reply.artworkPositions.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {reply.artworkPositions.map((pos) => {
                const art = getGalleryByPosition(pos);
                if (!art) return null;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={(e) => onOpenArtwork(art, e.currentTarget)}
                    className="border border-[#D9C6AF] bg-[#FBF8F2] px-3 py-1 text-[11px] font-semibold text-[#444B35] underline underline-offset-2"
                  >
                    Open: {art.title}
                  </button>
                );
              })}
            </div>
          )}
          {reply.suggestedAction?.targetProductId && (
            <button
              type="button"
              onClick={() => onSelectProduct(reply.suggestedAction!.targetProductId!)}
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#382419] underline underline-offset-4"
            >
              <span>{reply.suggestedAction.label}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {reply.handoffRequired && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B35D53]">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulated human handoff queued (no personal details collected).</span>
            </p>
          )}
        </div>
      </div>

      {/* Content Brief Workflow + Email Opt-In Simulation */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleCreateBrief} className="border border-[#D9C6AF] bg-[#FBF8F2] p-6">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
            Social Content Brief Workflow (Preview only)
          </p>
          <p className="mt-1 text-xs text-[#5D4B3D]">
            Checks that the asset exists and flags unsupported clinical or wear-time claims before
            local approval.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-medium text-[#382419]">
              Product
              <select
                value={briefProduct}
                onChange={(e) => setBriefProduct(e.target.value)}
                className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1.5 text-xs"
              >
                <option value="prod-aura-beam">Aura Beam Highlighter</option>
                <option value="prod-glow-veil">Glow Veil Blush</option>
                <option value="prod-aura-tint">Aura Tint</option>
              </select>
            </label>
            <label className="text-xs font-medium text-[#382419]">
              Gallery frame # (1–62)
              <input
                type="number"
                value={briefArtworkPos}
                onChange={(e) => setBriefArtworkPos(Number(e.target.value))}
                className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1.5 text-xs"
              />
            </label>
          </div>
          <label className="mt-3 block text-xs font-medium text-[#382419]">
            Campaign aim
            <input
              type="text"
              value={briefAim}
              onChange={(e) => setBriefAim(e.target.value)}
              className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="mt-3 block text-xs font-medium text-[#382419]">
            Editable copy draft
            <textarea
              rows={2}
              value={briefCopy}
              onChange={(e) => setBriefCopy(e.target.value)}
              className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1.5 text-xs"
            />
          </label>
          <button
            type="submit"
            className="mt-4 bg-[#444B35] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA] hover:bg-[#382419]"
          >
            Validate & draft brief
          </button>

          {briefs.length > 0 && (
            <ul className="mt-4 space-y-2 text-xs">
              {briefs.map((b) => (
                <li key={b.id} className="border border-[#D9C6AF] bg-[#F7F3EA] p-3">
                  <p className="font-semibold text-[#382419]">
                    {b.aim} · Status: {b.status}
                  </p>
                  <p className="mt-0.5 text-[#5D4B3D]">{b.copyText}</p>
                  {b.warnings.map((w) => (
                    <p key={w} className="mt-1 text-[11px] font-semibold text-[#B35D53]">
                      Flag: {w}
                    </p>
                  ))}
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setBriefs((prev) =>
                          prev.map((x) => (x.id === b.id ? { ...x, status: 'approved' } : x)),
                        )
                      }
                      className="border border-[#444B35] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#444B35]"
                    >
                      Approve locally
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setBriefs((prev) =>
                          prev.map((x) => (x.id === b.id ? { ...x, status: 'rejected' } : x)),
                        )
                      }
                      className="border border-[#B35D53] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#B35D53]"
                    >
                      Reject
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </form>

        <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6">
          <div className="flex items-center gap-2 text-[#444B35]">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em]">
              Email Opt-In Simulation (Draft only · nothing sent)
            </p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#5D4B3D]">
            Art-direction prompt reference: “Plan a sunlit pale-stone set with folded sage cloth and
            open space for an approved pack shot. Keep the backdrop free of lettering, logos and
            invented packaging.”
          </p>
          <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-medium text-[#382419]">
            <input
              type="checkbox"
              checked={emailOptIn}
              onChange={(e) => setEmailOptIn(e.target.checked)}
              className="h-4 w-4 accent-[#444B35]"
            />
            <span>Explicit sample opt-in consent</span>
          </label>
          <label className="mt-3 block text-xs font-medium text-[#382419]">
            Choose a finish guide
            <select
              value={emailFinish}
              onChange={(e) => setEmailFinish(e.target.value as 'Glow' | 'Soft flush' | 'Liquid tint')}
              className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1.5 text-xs"
            >
              <option value="Glow">Glow (Aura Beam)</option>
              <option value="Soft flush">Soft flush (Glow Veil)</option>
              <option value="Liquid tint">Liquid tint (Aura Tint)</option>
            </select>
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleEmailSim}
              className="bg-[#444B35] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA]"
            >
              Simulate draft
            </button>
            <button
              type="button"
              onClick={() => {
                setEmailOptIn(false);
                setEmailCreatedFor([]);
                setEmailStatus('Reset — Draft only · nothing sent.');
              }}
              className="border border-[#D9C6AF] px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#5D4B3D]"
            >
              Reset
            </button>
          </div>
          <p role="status" className="mt-3 border border-[#D9C6AF] bg-[#F7F3EA] p-3 text-xs text-[#382419]">
            {emailStatus}
          </p>
        </div>
      </div>
    </div>
  );
};

interface AuranaAnalyticsSectionProps {
  demoEvents: readonly string[];
  onResetDemoEvents: () => void;
  onOpenArtwork: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
}

export const AuranaAnalyticsSection: React.FC<AuranaAnalyticsSectionProps> = ({
  demoEvents,
  onResetDemoEvents,
  onOpenArtwork,
}) => {
  const [scenarioRate, setScenarioRate] = useState<1.5 | 3.0 | 4.5>(3.0);
  const metrics = useMemo(() => computeDigitalScenarioMetrics(), []);
  const activeScenario = useMemo(() => computeCommercialScenario(scenarioRate), [scenarioRate]);
  const insightsBoard = getGalleryByPosition(62);

  // Offline pilot calculator (blank defaults, in-memory only)
  const [meetupNum, setMeetupNum] = useState('');
  const [meetupDen, setMeetupDen] = useState('');
  const [mirrorNum, setMirrorNum] = useState('');
  const [mirrorDen, setMirrorDen] = useState('');
  const [salonNum, setSalonNum] = useState('');
  const [salonDen, setSalonDen] = useState('');
  const [friendNum, setFriendNum] = useState('');
  const [friendDen, setFriendDen] = useState('');
  const [pilotCost, setPilotCost] = useState('');
  const [referredVisits, setReferredVisits] = useState('');

  const r1 = computeOfflinePilotRate({ numeratorRaw: meetupNum, denominatorRaw: meetupDen, asPercent: false, unitSuffix: 'questions/hr' });
  const r2 = computeOfflinePilotRate({ numeratorRaw: mirrorNum, denominatorRaw: mirrorDen, asPercent: true, maxEqualDenominator: true });
  const r3 = computeOfflinePilotRate({ numeratorRaw: salonNum, denominatorRaw: salonDen, asPercent: true, maxEqualDenominator: true });
  const r4 = computeOfflinePilotRate({ numeratorRaw: friendNum, denominatorRaw: friendDen, asPercent: true, maxEqualDenominator: true });
  const rCost = computeCostPerReferredVisit(pilotCost, referredVisits);

  const resetOfflineCalc = () => {
    setMeetupNum('');
    setMeetupDen('');
    setMirrorNum('');
    setMirrorDen('');
    setSalonNum('');
    setSalonDen('');
    setFriendNum('');
    setFriendDen('');
    setPilotCost('');
    setReferredVisits('');
  };

  return (
    <div className="mt-8 space-y-10">
      {/* Three Visually Separate Bands */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#747956]">
            A · Actual Results
          </p>
          <p className="mt-2 text-sm font-medium text-[#382419]">
            Actual results are unavailable for this self-initiated concept.
          </p>
          <p className="mt-1.5 text-xs text-[#6E5C4D]">
            Passing demo checks confirms software behaviour only, never market performance.
          </p>
        </div>

        <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#747956]">
              B · Demo Activity (This session only)
            </p>
            <button
              type="button"
              onClick={onResetDemoEvents}
              className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#747956] underline underline-offset-2"
            >
              Reset
            </button>
          </div>
          <p className="mt-2 text-sm font-medium text-[#382419]">
            {demoEvents.length} local interaction{demoEvents.length === 1 ? '' : 's'} recorded in
            memory
          </p>
          {demoEvents.length > 0 && (
            <p className="mt-1 text-[11px] text-[#5D4B3D]">
              Recent: {demoEvents.slice(-5).join(', ')}
            </p>
          )}
        </div>
      </div>

      {/* C · Projected Digital Dashboard */}
      <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4D7C5] pb-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B35D53]">
              C · Projected · illustrative data (Illustrative assumptions)
            </p>
            <h3
              className="mt-1 text-2xl font-medium text-[#382419]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Hypothetical 30-day digital campaign scenario
            </h3>
          </div>
          {insightsBoard && (
            <button
              type="button"
              onClick={(e) => onOpenArtwork(insightsBoard, e.currentTarget)}
              className="border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#444B35]"
            >
              View original mock board
            </button>
          )}
        </div>

        {/* Social Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Accounts reached', value: DIGITAL_SCENARIO_CONSTANTS.reach.toLocaleString('en-IN') },
            { label: 'Interactions (900+100+120+80)', value: metrics.totalInteractions.toLocaleString('en-IN') },
            { label: 'Engagement by reach', value: `${metrics.engagementByReachPct}%` },
            { label: 'Save / Share rate', value: `${metrics.saveRateByReachPct}% / ${metrics.shareRateByReachPct}%` },
          ].map((stat) => (
            <div key={stat.label} className="border border-[#E4D7C5] bg-[#F7F3EA] p-4">
              <p className="text-[10.5px] font-medium text-[#6E5C4D]">{stat.label}</p>
              <p className="mt-1 text-xl font-semibold text-[#382419]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Nested Funnel Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead className="bg-[#EFE8DB] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#444B35]">
              <tr>
                <th className="px-3.5 py-2.5">Nested funnel stage</th>
                <th className="px-3.5 py-2.5">Sessions</th>
                <th className="px-3.5 py-2.5">Stage rate</th>
                <th className="px-3.5 py-2.5">Traffic source mix (2,000 total)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4D7C5] text-[#5D4B3D]">
              <tr>
                <td className="px-3.5 py-2.5 font-medium text-[#382419]">Sessions</td>
                <td className="px-3.5 py-2.5">2,000</td>
                <td className="px-3.5 py-2.5">100%</td>
                <td className="px-3.5 py-2.5" rowSpan={5}>
                  Organic social: 1,000 · Search: 500 · Creator links: 300 · Direct: 200
                </td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-medium text-[#382419]">Product-view sessions</td>
                <td className="px-3.5 py-2.5">1,200</td>
                <td className="px-3.5 py-2.5">{metrics.funnelRates.viewOfSessionsPct}% of sessions</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-medium text-[#382419]">Add-to-bag sessions</td>
                <td className="px-3.5 py-2.5">240</td>
                <td className="px-3.5 py-2.5">{metrics.funnelRates.bagOfViewsPct}% of views (drop: {metrics.funnelRates.largestDropAfterView})</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-medium text-[#382419]">Checkout starts</td>
                <td className="px-3.5 py-2.5">120</td>
                <td className="px-3.5 py-2.5">{metrics.funnelRates.checkoutOfBagPct}% of bag</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-medium text-[#382419]">Completed orders</td>
                <td className="px-3.5 py-2.5">60</td>
                <td className="px-3.5 py-2.5">{metrics.funnelRates.orderOfCheckoutPct}% of checkout ({metrics.funnelRates.overallConversionPct}% overall)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Commercial Scenario Switcher */}
        <div className="mt-6 border border-[#D9C6AF] bg-[#EFE8DB] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#444B35]">
                Commercial Sensitivity (₹18,000 budget · ₹500 contribution/order · 36 orders break-even)
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#5D4B3D]">
                Assumes ₹1,200 order minus ₹700 variable cost (₹500 product + ₹120 fulfilment + ₹80 allowance).
              </p>
            </div>
            <div className="flex gap-1.5" role="tablist" aria-label="Select conversion scenario">
              {([1.5, 3.0, 4.5] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  role="tab"
                  aria-selected={scenarioRate === rate}
                  onClick={() => setScenarioRate(rate)}
                  className={`border px-3 py-1 text-xs font-semibold ${
                    scenarioRate === rate
                      ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                      : 'border-[#D9C6AF] bg-[#FBF8F2] text-[#382419]'
                  }`}
                >
                  {rate.toFixed(1)}%
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-3">
              <p className="text-[10.5px] text-[#6E5C4D]">Orders</p>
              <p className="text-lg font-semibold text-[#382419]">{activeScenario.orders}</p>
            </div>
            <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-3">
              <p className="text-[10.5px] text-[#6E5C4D]">Sample sales</p>
              <p className="text-lg font-semibold text-[#382419]">
                ₹{activeScenario.salesRupees.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="border border-[#D9C6AF] bg-[#FBF8F2] p-3">
              <p className="text-[10.5px] text-[#6E5C4D]">Contribution after spend</p>
              <p className="text-lg font-semibold text-[#382419]">
                {activeScenario.contributionAfterCampaignRupees < 0
                  ? `−₹${Math.abs(activeScenario.contributionAfterCampaignRupees).toLocaleString('en-IN')}`
                  : `₹${activeScenario.contributionAfterCampaignRupees.toLocaleString('en-IN')}`}
              </p>
            </div>
          </div>
          <p className="mt-2.5 text-[11px] text-[#6E5C4D]">
            Illustrative calculation only — excludes fixed overhead and taxes. Not net profit,
            verified ROI or CAC.
          </p>
        </div>

        {/* SWOT & Pilot Criterion */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {[
            { k: 'Strength', v: 'Recognisable packaging and finish cues carry from campaign to shop.' },
            { k: 'Weakness', v: 'Small interactive range and untested shade guidance limit evidence.' },
            { k: 'Opportunity', v: 'Direct comparison guide helps visitors pick a format quickly.' },
            { k: 'Threat', v: 'Screen colour variation and competing offers affect confidence.' },
          ].map((s) => (
            <div key={s.k} className="border border-[#E4D7C5] bg-[#F7F3EA] p-3.5">
              <p className="font-semibold uppercase tracking-[0.12em] text-[#747956]">{s.k}</p>
              <p className="mt-1 leading-relaxed text-[#5D4B3D]">{s.v}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11.5px] text-[#5D4B3D]">
          <strong className="font-semibold text-[#382419]">Proposed pilot criterion:</strong> If
          fewer than 4 of 5 future participants locate the swatch without help, revise the control
          and retest.
        </p>
      </div>

      {/* OFFLINE PILOT REVIEW — "What happened after the conversation?" */}
      <div
        id="offline-pilot-review-section"
        className="scroll-mt-24 border-2 border-[#747956] bg-[#FBF8F2] p-6 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D7C5] pb-4">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-[#444B35]" aria-hidden="true" />
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#747956]">
                Proposed measures · no field results yet
              </p>
              <h3
                className="mt-0.5 text-2xl font-medium text-[#382419]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                What happened after the conversation?
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={resetOfflineCalc}
            className="inline-flex items-center gap-1 border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#382419]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset calculator</span>
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#5D4B3D]">
          Separate from online reach, sessions, orders and revenue. Enter fictional counts below to
          test formulas in memory only — results are labelled{' '}
          <strong className="font-semibold text-[#382419]">Illustrative calculation</strong>.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[
            {
              title: '01 · Meetup discovery',
              formula: 'Unprompted questions ÷ staffed hours',
              nLabel: 'Unprompted questions',
              dLabel: 'Staffed hours',
              nVal: meetupNum,
              dVal: meetupDen,
              setN: setMeetupNum,
              setD: setMeetupDen,
              res: r1,
            },
            {
              title: '02 · Mirror desk',
              formula: 'Consultations ending in choice ÷ completed × 100',
              nLabel: 'Ended in choice',
              dLabel: 'Completed consultations',
              nVal: mirrorNum,
              dVal: mirrorDen,
              setN: setMirrorNum,
              setD: setMirrorDen,
              res: r2,
            },
            {
              title: '03 · Salon lookbook (S1 / S2)',
              formula: 'Unique slips returned ÷ slips issued × 100',
              nLabel: 'Unique slips returned',
              dLabel: 'Slips issued',
              nVal: salonNum,
              dVal: salonDen,
              setN: setSalonNum,
              setD: setSalonDen,
              res: r3,
            },
            {
              title: '04 · Friend invitation',
              formula: 'Unique guest halves returned ÷ issued × 100',
              nLabel: 'Unique guest halves returned',
              dLabel: 'Invitations issued',
              nVal: friendNum,
              dVal: friendDen,
              setN: setFriendNum,
              setD: setFriendDen,
              res: r4,
            },
          ].map((row) => (
            <div key={row.title} className="border border-[#D9C6AF] bg-[#F7F3EA] p-4">
              <p className="text-xs font-semibold text-[#382419]">{row.title}</p>
              <p className="text-[11px] text-[#6E5C4D]">{row.formula}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  aria-label={`${row.title} — ${row.nLabel}`}
                  value={row.nVal}
                  onChange={(e) => row.setN(e.target.value)}
                  placeholder={row.nLabel}
                  className="border border-[#D9C6AF] bg-[#FBF8F2] px-2.5 py-1.5 text-xs text-[#382419]"
                />
                <input
                  type="number"
                  aria-label={`${row.title} — ${row.dLabel}`}
                  value={row.dVal}
                  onChange={(e) => row.setD(e.target.value)}
                  placeholder={row.dLabel}
                  className="border border-[#D9C6AF] bg-[#FBF8F2] px-2.5 py-1.5 text-xs text-[#382419]"
                />
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#444B35]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {row.res.formatted}
                  {row.res.status === 'ok' ? ' (Illustrative calculation)' : ''}
                </span>
              </p>
              {row.res.message && (
                <p className="mt-0.5 text-[11px] text-[#B35D53]">{row.res.message}</p>
              )}
            </div>
          ))}
        </div>

        {/* Commercial Check for Offline Pilot */}
        <div className="mt-5 border border-[#D9C6AF] bg-[#EFE8DB] p-4">
          <p className="text-xs font-semibold text-[#382419]">
            Commercial check · ₹0 planned advertising spend (separate from ₹18,000 digital budget)
          </p>
          <p className="mt-1 text-[11.5px] text-[#5D4B3D]">
            Print, staff time, travel, permissions and venue costs remain unconfirmed inputs. Do
            not imply organic activity has zero operating cost.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              type="number"
              aria-label="Unconfirmed pilot costs in rupees"
              value={pilotCost}
              onChange={(e) => setPilotCost(e.target.value)}
              placeholder="Pilot cost (₹)"
              className="w-40 border border-[#D9C6AF] bg-[#FBF8F2] px-2.5 py-1.5 text-xs text-[#382419]"
            />
            <input
              type="number"
              aria-label="Distinct first-time referred visits"
              value={referredVisits}
              onChange={(e) => setReferredVisits(e.target.value)}
              placeholder="Referred visits"
              className="w-40 border border-[#D9C6AF] bg-[#FBF8F2] px-2.5 py-1.5 text-xs text-[#382419]"
            />
            <span className="text-xs font-semibold text-[#444B35]">
              Cost / referred visit: {rCost.formatted}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
