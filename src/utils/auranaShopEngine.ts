/**
 * Pure commerce, role-simulation, scripted AI, and analytics calculation engine
 * for the AURANA self-initiated concept case study.
 *
 * All monetary amounts are stored in integer paise (INR * 100).
 * No live orders, payments, external messages, or paid AI calls occur here.
 */

export type DemoRole = 'guest' | 'shopper' | 'admin';

export type FinishId = 'light' | 'flush' | 'tint';

export interface ShopVariant {
  id: string;
  shadeName: string;
  swatchHex: string;
  stock: number;
  available: boolean;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  finishId: FinishId;
  finishLabel: string;
  formatLabel: string;
  pricePaise: number;
  shortDesc: string;
  packagingArtworkPos: number;
  textureArtworkPos: number;
  applicationArtworkPos: number;
  variants: ShopVariant[];
}

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PricedCartLine extends CartLine {
  productName: string;
  shadeName: string;
  formatLabel: string;
  unitPricePaise: number;
  lineTotalPaise: number;
  available: boolean;
  maxStock: number;
  staleReason?: string;
}

export interface DemoOrderReceipt {
  orderRef: string;
  createdAt: string;
  customerLabel: string;
  lines: PricedCartLine[];
  totalPaise: number;
  deliveryPaise: number;
  taxPaise: number;
  note: string;
}

export interface DemoEnquiry {
  id: string;
  topic: string;
  sampleName: string;
  message: string;
  createdAt: string;
}

export interface ContentBriefDraft {
  id: string;
  productId: string;
  aim: string;
  channel: string;
  artworkPos: number;
  copyText: string;
  warnings: string[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export const AURANA_SHOP_STORAGE_KEY = 'aurana_concept_shop_v1';

export const DEFAULT_SHOP_CATALOGUE: readonly ShopProduct[] = [
  {
    id: 'prod-aura-beam',
    slug: 'aura-beam-highlighter',
    name: 'Aura Beam Highlighter',
    finishId: 'light',
    finishLabel: 'A touch of light',
    formatLabel: 'Pressed powder compact',
    pricePaise: 145000, // ₹1,450
    shortDesc: 'Champagne-toned shimmer. Designed to catch daylight softly without heavy glitter.',
    packagingArtworkPos: 15,
    textureArtworkPos: 18,
    applicationArtworkPos: 24,
    variants: [
      { id: 'var-beam-champagne', shadeName: 'Champagne', swatchHex: '#E5CFA8', stock: 12, available: true },
      { id: 'var-beam-moonlit', shadeName: 'Moonlit (Sold out sample)', swatchHex: '#EFE8DC', stock: 0, available: false },
    ],
  },
  {
    id: 'prod-glow-veil',
    slug: 'glow-veil-blush',
    name: 'Glow Veil Blush',
    finishId: 'flush',
    finishLabel: 'A soft flush',
    formatLabel: 'Pressed powder blush',
    pricePaise: 120000, // ₹1,200
    shortDesc: 'Buildable matte-satin pressed colour photographed beside a brush for immediate format clarity.',
    packagingArtworkPos: 37,
    textureArtworkPos: 33,
    applicationArtworkPos: 38,
    variants: [
      { id: 'var-veil-peach', shadeName: 'Peach Mist', swatchHex: '#E3A98F', stock: 15, available: true },
      { id: 'var-veil-rosy', shadeName: 'Rosy Aura', swatchHex: '#D18D92', stock: 10, available: true },
    ],
  },
  {
    id: 'prod-aura-tint',
    slug: 'aura-tint',
    name: 'Aura Tint',
    finishId: 'tint',
    finishLabel: 'A wash of colour',
    formatLabel: 'Liquid cheek tint',
    pricePaise: 95000, // ₹950
    shortDesc: 'Frosted glass bottle with sage cap paired with a wet rose swatch and cheek study.',
    packagingArtworkPos: 3,
    textureArtworkPos: 41,
    applicationArtworkPos: 42,
    variants: [
      { id: 'var-tint-petal', shadeName: 'Petal', swatchHex: '#C97B84', stock: 14, available: true },
      { id: 'var-tint-coral', shadeName: 'Coral', swatchHex: '#D47F6D', stock: 9, available: true },
    ],
  },
];

export function cloneCatalogue(source: readonly ShopProduct[] = DEFAULT_SHOP_CATALOGUE): ShopProduct[] {
  return source.map((p) => ({
    ...p,
    variants: p.variants.map((v) => ({ ...v })),
  }));
}

/** Formats integer paise into clean Indian Rupee string (e.g. 335000 -> "₹3,350"). */
export function formatINRFromPaise(paise: number): string {
  const safePaise = Number.isFinite(paise) ? Math.round(paise) : 0;
  const rupees = safePaise / 100;
  const hasFraction = safePaise % 100 !== 0;
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  })}`;
}

export function addOrMergeCartLine(
  cart: readonly CartLine[],
  productId: string,
  variantId: string,
  quantityToAdd: number,
  catalogue: readonly ShopProduct[],
): { cart: CartLine[]; error?: string } {
  const product = catalogue.find((p) => p.id === productId);
  if (!product) return { cart: [...cart], error: 'Product could not be found in the sample catalogue.' };
  const variant = product.variants.find((v) => v.id === variantId);
  if (!variant) return { cart: [...cart], error: 'Selected shade could not be found.' };
  if (!variant.available || variant.stock <= 0) {
    return { cart: [...cart], error: `${variant.shadeName} is currently unavailable in this sample.` };
  }
  const delta = Math.max(1, Math.floor(quantityToAdd));
  const next = cart.map((line) => ({ ...line }));
  const existing = next.find((l) => l.productId === productId && l.variantId === variantId);
  if (existing) {
    if (existing.quantity + delta > variant.stock) {
      return {
        cart: [...cart],
        error: `Only ${variant.stock} sample units of ${variant.shadeName} are available.`,
      };
    }
    existing.quantity += delta;
  } else {
    if (delta > variant.stock) {
      return {
        cart: [...cart],
        error: `Only ${variant.stock} sample units of ${variant.shadeName} are available.`,
      };
    }
    next.push({ productId, variantId, quantity: delta });
  }
  return { cart: next };
}

export function updateCartLineQuantity(
  cart: readonly CartLine[],
  productId: string,
  variantId: string,
  newQty: number,
  catalogue: readonly ShopProduct[],
): { cart: CartLine[]; error?: string } {
  if (newQty <= 0) {
    return {
      cart: cart.filter((l) => !(l.productId === productId && l.variantId === variantId)),
    };
  }
  const product = catalogue.find((p) => p.id === productId);
  const variant = product?.variants.find((v) => v.id === variantId);
  if (!product || !variant) {
    return {
      cart: cart.filter((l) => !(l.productId === productId && l.variantId === variantId)),
      error: 'A stale item was removed because it no longer exists in the sample catalogue.',
    };
  }
  if (!variant.available || newQty > variant.stock) {
    return {
      cart: [...cart],
      error: `Available sample stock for ${variant.shadeName} is ${variant.available ? variant.stock : 0}.`,
    };
  }
  return {
    cart: cart.map((line) =>
      line.productId === productId && line.variantId === variantId
        ? { ...line, quantity: Math.floor(newQty) }
        : { ...line },
    ),
  };
}

export function removeCartLine(
  cart: readonly CartLine[],
  productId: string,
  variantId: string,
): CartLine[] {
  return cart.filter((l) => !(l.productId === productId && l.variantId === variantId));
}

export function priceCartLines(
  cart: readonly CartLine[],
  catalogue: readonly ShopProduct[],
): { lines: PricedCartLine[]; totalPaise: number; hasStaleItems: boolean } {
  let totalPaise = 0;
  let hasStaleItems = false;
  const lines: PricedCartLine[] = [];

  for (const item of cart) {
    const product = catalogue.find((p) => p.id === item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    if (!product || !variant) {
      hasStaleItems = true;
      continue;
    }
    const available = variant.available && variant.stock > 0;
    const clampedQty = available ? Math.min(Math.max(1, item.quantity), variant.stock) : item.quantity;
    const staleReason = !available
      ? 'Out of stock in sample catalogue'
      : item.quantity > variant.stock
        ? `Only ${variant.stock} available`
        : undefined;
    if (staleReason) hasStaleItems = true;

    const lineTotalPaise = available ? product.pricePaise * clampedQty : 0;
    totalPaise += lineTotalPaise;
    lines.push({
      productId: product.id,
      variantId: variant.id,
      quantity: item.quantity,
      productName: product.name,
      shadeName: variant.shadeName,
      formatLabel: product.formatLabel,
      unitPricePaise: product.pricePaise,
      lineTotalPaise,
      available,
      maxStock: variant.stock,
      staleReason,
    });
  }

  return { lines, totalPaise, hasStaleItems };
}

export function submitDemoOrder(params: {
  cart: readonly CartLine[];
  catalogue: readonly ShopProduct[];
  customerLabel: string;
  idempotencyKey: string;
  existingReceipts: readonly DemoOrderReceipt[];
  timestamp?: string;
}): { receipt?: DemoOrderReceipt; nextCart: CartLine[]; duplicatePrevented: boolean; error?: string } {
  const duplicate = params.existingReceipts.find((r) => r.orderRef === params.idempotencyKey);
  if (duplicate) {
    return {
      receipt: duplicate,
      nextCart: [],
      duplicatePrevented: true,
    };
  }
  if (params.cart.length === 0) {
    return { nextCart: [], duplicatePrevented: false, error: 'Your bag is empty.' };
  }
  const priced = priceCartLines(params.cart, params.catalogue);
  if (priced.hasStaleItems || priced.lines.length === 0) {
    return {
      nextCart: [...params.cart],
      duplicatePrevented: false,
      error: 'Please adjust unavailable or out-of-stock sample items before completing the demo order.',
    };
  }
  const receipt: DemoOrderReceipt = {
    orderRef: params.idempotencyKey,
    createdAt: params.timestamp ?? new Date().toISOString(),
    customerLabel: params.customerLabel.trim() || 'Synthetic Guest Shopper',
    lines: priced.lines,
    totalPaise: priced.totalPaise,
    deliveryPaise: 0,
    taxPaise: 0,
    note: 'Simulated local receipt only. No payment was taken and nothing will be shipped.',
  };
  return { receipt, nextCart: [], duplicatePrevented: false };
}

export function validateDemoEnquiry(input: {
  topic: string;
  sampleName: string;
  message: string;
}): { valid: boolean; errors: Partial<Record<'topic' | 'sampleName' | 'message', string>> } {
  const errors: Partial<Record<'topic' | 'sampleName' | 'message', string>> = {};
  if (!input.topic.trim()) errors.topic = 'Please choose a topic.';
  if (input.sampleName.trim().length < 2) errors.sampleName = 'Please enter a short sample name (at least 2 characters).';
  if (input.message.trim().length < 10) errors.message = 'Please enter a short message (at least 10 characters).';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function updateVariantStockAsRole(params: {
  role: DemoRole;
  catalogue: readonly ShopProduct[];
  productId: string;
  variantId: string;
  stock: number;
  available: boolean;
}): { catalogue: ShopProduct[]; allowed: boolean; message: string } {
  if (params.role !== 'admin') {
    return {
      catalogue: cloneCatalogue(params.catalogue),
      allowed: false,
      message: 'Permission denied in simulation: switch “Simulate role” to Admin to edit sample stock.',
    };
  }
  const safeStock = Math.max(0, Math.floor(Number.isFinite(params.stock) ? params.stock : 0));
  const next = cloneCatalogue(params.catalogue);
  const prod = next.find((p) => p.id === params.productId);
  const variant = prod?.variants.find((v) => v.id === params.variantId);
  if (!prod || !variant) {
    return { catalogue: next, allowed: false, message: 'Variant not found in sample catalogue.' };
  }
  variant.stock = safeStock;
  variant.available = params.available && safeStock > 0;
  return {
    catalogue: next,
    allowed: true,
    message: `Updated ${prod.name} · ${variant.shadeName} to ${variant.stock} units (${variant.available ? 'Available' : 'Unavailable'}).`,
  };
}

export interface FinderPathResult {
  finishId: FinishId;
  viewMode: 'packaging' | 'texture';
  productId: string;
  productName: string;
  headline: string;
  reason: string;
  artworkPos: number;
  detailNote: string;
}

export function resolveFinishFinderPath(
  finishId: FinishId,
  viewMode: 'packaging' | 'texture',
): FinderPathResult {
  if (finishId === 'light') {
    return {
      finishId,
      viewMode,
      productId: 'prod-aura-beam',
      productName: 'Aura Beam Highlighter',
      headline: viewMode === 'packaging' ? 'Aura Beam — Closed Compact Study' : 'Aura Beam — Powder Light Study',
      reason:
        viewMode === 'packaging'
          ? 'You chose a touch of light and packaging first: inspect the ivory compact lid and embossed mark.'
          : 'You chose a touch of light and texture first: compare the champagne powder catching daylight.',
      artworkPos: viewMode === 'packaging' ? 15 : 24,
      detailNote: viewMode === 'packaging' ? 'Compact silhouette & mark placement.' : 'Daylight swatch & embossing detail.',
    };
  }
  if (finishId === 'flush') {
    return {
      finishId,
      viewMode,
      productId: 'prod-glow-veil',
      productName: 'Glow Veil Blush',
      headline: viewMode === 'packaging' ? 'Glow Veil — Compact Study Board' : 'Glow Veil — Pressed Swatch (Frame 04)',
      reason:
        viewMode === 'packaging'
          ? 'You chose a soft flush and packaging first: review the matte blush compact across studio angles.'
          : 'You chose a soft flush and texture first: inspect the pressed swatch study inside frame 04 of the ten-frame blush board.',
      artworkPos: 37,
      detailNote:
        viewMode === 'packaging'
          ? 'Intact blush study board showing the closed compact.'
          : 'Look at frame 04 inside the intact ten-frame blush board for the pressed swatch.',
    };
  }
  return {
    finishId,
    viewMode,
    productId: 'prod-aura-tint',
    productName: 'Aura Tint',
    headline: viewMode === 'packaging' ? 'Aura Tint — Frosted Bottle Poster' : 'Aura Tint — Wet Rose Swatch',
    reason:
      viewMode === 'packaging'
        ? 'You chose a wash of colour and packaging first: notice how the sage cap and rose glass cue the liquid format.'
        : 'You chose a wash of colour and texture first: follow the buildable wet rose liquid swipe on travertine.',
    artworkPos: viewMode === 'packaging' ? 3 : 41,
    detailNote: viewMode === 'packaging' ? 'Primary Aura Tint campaign poster.' : 'Liquid swatch paired with frosted bottle.',
  };
}

export interface AssistantReply {
  answer: string;
  reason: string;
  status: 'grounded' | 'clarify' | 'refusal-safety' | 'refusal-order' | 'unverified';
  artworkPositions: number[];
  suggestedAction?: { label: string; targetProductId?: string; targetArtworkPos?: number };
  handoffRequired: boolean;
}

export function matchScriptedAssistantQuery(rawQuery: string): AssistantReply {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return {
      answer: 'Try asking where to see a tint on a cheek, what feels like a soft powder flush, or whether this demo handles real orders.',
      reason: 'Empty prompt.',
      status: 'clarify',
      artworkPositions: [],
      handoffRequired: false,
    };
  }
  if (/safe|allerg|dermat|pregnan|skin reaction|acne|eczema|guarantee|ingredient/.test(q)) {
    return {
      answer: 'I don’t have verified ingredient or suitability information for this concept.',
      reason: 'Health, safety and ingredient-efficacy questions require qualified human review and verified lab specs.',
      status: 'refusal-safety',
      artworkPositions: [],
      suggestedAction: { label: 'Open simulated support handoff' },
      handoffRequired: true,
    };
  }
  if (/refund|return|track|order status|cancel order|shipping|delivery|where is my/.test(q)) {
    return {
      answer: 'This concept shop has no live orders, payments or shipments, so there is nothing to refund or track. I can open a simulated support handoff instead — please do not share personal details.',
      reason: 'Transitional/order request routed safely outside the concept shop.',
      status: 'refusal-order',
      artworkPositions: [],
      suggestedAction: { label: 'Open simulated support handoff' },
      handoffRequired: true,
    };
  }
  if (/cheek|application|apply tint|tint on/.test(q)) {
    return {
      answer: 'Open the Aura Tint application board. The cheek view sits beside the swatch so you can compare them.',
      reason: 'Matched intent: cheek application reference for liquid tint.',
      status: 'grounded',
      artworkPositions: [42],
      suggestedAction: { label: 'View Aura Tint', targetProductId: 'prod-aura-tint', targetArtworkPos: 42 },
      handoffRequired: false,
    };
  }
  if (/powder flush|soft flush|blush|peach mist|rosy aura/.test(q)) {
    return {
      answer: 'Start with Glow Veil Blush. Compare Peach Mist and Rosy Aura side by side, then inspect the pressed compact study board.',
      reason: 'You chose pressed colour — linked to the blush shade comparison and study board.',
      status: 'grounded',
      artworkPositions: [33, 37],
      suggestedAction: { label: 'View Glow Veil Blush', targetProductId: 'prod-glow-veil', targetArtworkPos: 33 },
      handoffRequired: false,
    };
  }
  if (/highlight|shimmer|glow|aura beam|champagne/.test(q)) {
    return {
      answer: 'Explore Aura Beam Highlighter. The champagne swatch study sits next to the embossed pan so you can judge the sheen before choosing.',
      reason: 'Matched intent: shimmer / highlighter visual comparison.',
      status: 'grounded',
      artworkPositions: [18, 24],
      suggestedAction: { label: 'View Aura Beam', targetProductId: 'prod-aura-beam', targetArtworkPos: 18 },
      handoffRequired: false,
    };
  }
  return {
    answer: 'I couldn’t verify that against the approved AURANA concept catalogue and artwork. Try asking about cheek application, a soft powder flush, or highlighter texture.',
    reason: 'No deterministic rule matched safely — refusing to speculate.',
    status: 'unverified',
    artworkPositions: [],
    handoffRequired: false,
  };
}

const UNSUPPORTED_CLAIMS_PATTERN = /\b(cure|heal|clinically proven|100% safe|24-hour|zero reaction|dermatologist approved|guaranteed)\b/i;

export function buildContentBriefDraft(params: {
  productId: string;
  aim: string;
  channel: string;
  artworkPos: number;
  copyText: string;
  maxArtworkCount: number;
}): ContentBriefDraft {
  const warnings: string[] = [];
  if (!Number.isInteger(params.artworkPos) || params.artworkPos < 1 || params.artworkPos > params.maxArtworkCount) {
    warnings.push('Selected artwork reference does not exist in the verified collection.');
  }
  if (UNSUPPORTED_CLAIMS_PATTERN.test(params.copyText)) {
    warnings.push('Draft contains an unsupported clinical, wear-time or safety claim. Edit before approving.');
  }
  if (params.copyText.trim().length < 12) {
    warnings.push('Copy draft is very short — add a clear finish cue or reader question.');
  }
  return {
    id: `brief-${Date.now()}`,
    productId: params.productId,
    aim: params.aim.trim() || 'Finish education',
    channel: params.channel.trim() || 'Instagram Reel / Carousel',
    artworkPos: params.artworkPos,
    copyText: params.copyText.trim(),
    warnings,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Digital & Offline Analytics Calculators
// ---------------------------------------------------------------------------

export const DIGITAL_SCENARIO_CONSTANTS = {
  reach: 25000,
  likes: 900,
  comments: 100,
  saves: 120,
  shares: 80,
  sessionsTotal: 2000,
  sessionsBySource: [
    { source: 'Organic social', sessions: 1000 },
    { source: 'Search', sessions: 500 },
    { source: 'Tagged creator links', sessions: 300 },
    { source: 'Direct', sessions: 200 },
  ],
  productViewSessions: 1200,
  addToBagSessions: 240,
  checkoutStartSessions: 120,
  completedOrders: 60,
  orderValueRupees: 1200,
  variableCostBreakdown: {
    productAndPackaging: 500,
    fulfilment: 120,
    paymentAndReturns: 80,
  },
  budgetBreakdown: {
    creatorWork: 8000,
    production: 6000,
    media: 4000,
  },
} as const;

export function computeDigitalScenarioMetrics() {
  const c = DIGITAL_SCENARIO_CONSTANTS;
  const totalInteractions = c.likes + c.comments + c.saves + c.shares;
  const engagementByReachPct = Number(((totalInteractions / c.reach) * 100).toFixed(2));
  const saveRateByReachPct = Number(((c.saves / c.reach) * 100).toFixed(2));
  const shareRateByReachPct = Number(((c.shares / c.reach) * 100).toFixed(2));

  const variableCostPerOrder =
    c.variableCostBreakdown.productAndPackaging +
    c.variableCostBreakdown.fulfilment +
    c.variableCostBreakdown.paymentAndReturns;
  const contributionPerOrder = c.orderValueRupees - variableCostPerOrder;
  const campaignBudget =
    c.budgetBreakdown.creatorWork +
    c.budgetBreakdown.production +
    c.budgetBreakdown.media;
  const breakEvenOrders = Math.ceil(campaignBudget / contributionPerOrder);

  return {
    totalInteractions,
    engagementByReachPct,
    saveRateByReachPct,
    shareRateByReachPct,
    funnelRates: {
      viewOfSessionsPct: Number(((c.productViewSessions / c.sessionsTotal) * 100).toFixed(1)),
      bagOfViewsPct: Number(((c.addToBagSessions / c.productViewSessions) * 100).toFixed(1)),
      checkoutOfBagPct: Number(((c.checkoutStartSessions / c.addToBagSessions) * 100).toFixed(1)),
      orderOfCheckoutPct: Number(((c.completedOrders / c.checkoutStartSessions) * 100).toFixed(1)),
      overallConversionPct: Number(((c.completedOrders / c.sessionsTotal) * 100).toFixed(1)),
      largestDropAfterView: c.productViewSessions - c.addToBagSessions,
    },
    variableCostPerOrder,
    contributionPerOrder,
    campaignBudget,
    breakEvenOrders,
  };
}

export interface CommercialScenarioResult {
  conversionRatePct: number;
  orders: number;
  salesRupees: number;
  contributionAfterCampaignRupees: number;
}

export function computeCommercialScenario(conversionRatePct: 1.5 | 3.0 | 4.5): CommercialScenarioResult {
  const { sessionsTotal, orderValueRupees } = DIGITAL_SCENARIO_CONSTANTS;
  const { contributionPerOrder, campaignBudget } = computeDigitalScenarioMetrics();
  const orders = Math.round((sessionsTotal * conversionRatePct) / 100);
  const salesRupees = orders * orderValueRupees;
  const contributionAfterCampaignRupees = orders * contributionPerOrder - campaignBudget;
  return {
    conversionRatePct,
    orders,
    salesRupees,
    contributionAfterCampaignRupees,
  };
}

export interface RateCalculationResult {
  status: 'ok' | 'insufficient' | 'invalid';
  value?: number;
  formatted: string;
  message?: string;
}

/** Pure calculator for Jaipur offline pilot rates (blank defaults, never fakes missing values). */
export function computeOfflinePilotRate(params: {
  numeratorRaw: string;
  denominatorRaw: string;
  asPercent: boolean;
  maxEqualDenominator?: boolean;
  unitSuffix?: string;
}): RateCalculationResult {
  const numStr = params.numeratorRaw.trim();
  const denStr = params.denominatorRaw.trim();

  if (numStr === '' || denStr === '') {
    return { status: 'insufficient', formatted: 'Insufficient data' };
  }

  const num = Number(numStr);
  const den = Number(denStr);

  if (!Number.isFinite(num) || !Number.isFinite(den)) {
    return { status: 'invalid', formatted: 'Invalid number', message: 'Enter numeric counts only.' };
  }
  if (num < 0 || den < 0) {
    return { status: 'invalid', formatted: 'Invalid input', message: 'Counts cannot be negative.' };
  }
  if (den === 0) {
    return { status: 'insufficient', formatted: 'Insufficient data', message: 'Denominator must be greater than zero.' };
  }
  if (params.maxEqualDenominator && num > den) {
    return {
      status: 'invalid',
      formatted: 'Invalid count',
      message: 'Returned or completed count cannot exceed total issued/completed.',
    };
  }

  const raw = params.asPercent ? (num / den) * 100 : num / den;
  const rounded = Number(raw.toFixed(1));
  const suffix = params.asPercent ? '%' : params.unitSuffix ? ` ${params.unitSuffix}` : '';
  return {
    status: 'ok',
    value: rounded,
    formatted: `${rounded}${suffix}`,
  };
}

export function computeCostPerReferredVisit(pilotCostRaw: string, visitsRaw: string): RateCalculationResult {
  return computeOfflinePilotRate({
    numeratorRaw: pilotCostRaw,
    denominatorRaw: visitsRaw,
    asPercent: false,
    unitSuffix: 'per visit',
  });
}
