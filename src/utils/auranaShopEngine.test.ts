import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SHOP_CATALOGUE,
  addOrMergeCartLine,
  buildContentBriefDraft,
  cloneCatalogue,
  computeCommercialScenario,
  computeCostPerReferredVisit,
  computeDigitalScenarioMetrics,
  computeOfflinePilotRate,
  formatINRFromPaise,
  matchScriptedAssistantQuery,
  priceCartLines,
  removeCartLine,
  resolveFinishFinderPath,
  submitDemoOrder,
  updateVariantStockAsRole,
  validateDemoEnquiry,
} from './auranaShopEngine';
import {
  AURANA_CHAPTERS,
  JAIPUR_OFFLINE_STRATEGIES,
  SOCIAL_CALENDAR_30_DAYS,
  SOCIAL_FEED_GRID_POSITIONS,
  getConceptByPosition,
  getGalleryByPosition,
} from '../data/auranaCaseStudyData';

test('Case study has exactly 10 chapters, 4 Jaipur strategies, 3x3 feed, and 30 calendar days', () => {
  assert.equal(AURANA_CHAPTERS.length, 10);
  assert.equal(JAIPUR_OFFLINE_STRATEGIES.length, 4);
  assert.equal(SOCIAL_FEED_GRID_POSITIONS.length, 9);
  assert.equal(SOCIAL_CALENDAR_30_DAYS.length, 30);
  assert.ok(getGalleryByPosition(1));
  assert.ok(getGalleryByPosition(62));
  assert.equal(getGalleryByPosition(63), undefined);
  assert.ok(getConceptByPosition(1));
  assert.ok(getConceptByPosition(18));
  assert.equal(getConceptByPosition(19), undefined);
});

test('Concept shop test flow: 2x Peach Mist (₹1,200) + 1x Petal (₹950) = ₹3,350; remove 1 = ₹2,150', () => {
  const catalogue = cloneCatalogue(DEFAULT_SHOP_CATALOGUE);
  let cart = addOrMergeCartLine([], 'prod-glow-veil', 'var-veil-peach', 1, catalogue).cart;
  cart = addOrMergeCartLine(cart, 'prod-glow-veil', 'var-veil-peach', 1, catalogue).cart;
  cart = addOrMergeCartLine(cart, 'prod-aura-tint', 'var-tint-petal', 1, catalogue).cart;

  assert.equal(cart.length, 2, 'identical variants should merge');
  const priced1 = priceCartLines(cart, catalogue);
  assert.equal(priced1.totalPaise, 335000);
  assert.equal(formatINRFromPaise(priced1.totalPaise), '₹3,350');

  cart = cart.map((l) => (l.variantId === 'var-veil-peach' ? { ...l, quantity: 1 } : l));
  const priced2 = priceCartLines(cart, catalogue);
  assert.equal(priced2.totalPaise, 215000);
  assert.equal(formatINRFromPaise(priced2.totalPaise), '₹2,150');

  const removed = removeCartLine(cart, 'prod-aura-tint', 'var-tint-petal');
  assert.equal(priceCartLines(removed, catalogue).totalPaise, 120000);
});

test('Unavailable shade is blocked and duplicate demo order submission is prevented', () => {
  const catalogue = cloneCatalogue(DEFAULT_SHOP_CATALOGUE);
  const blocked = addOrMergeCartLine([], 'prod-aura-beam', 'var-beam-moonlit', 1, catalogue);
  assert.equal(blocked.cart.length, 0);
  assert.ok(blocked.error);

  const validCart = addOrMergeCartLine([], 'prod-aura-beam', 'var-beam-champagne', 1, catalogue).cart;
  const first = submitDemoOrder({
    cart: validCart,
    catalogue,
    customerLabel: 'Synthetic Guest',
    idempotencyKey: 'AUR-DEMO-1001',
    existingReceipts: [],
  });
  assert.ok(first.receipt);
  assert.equal(first.nextCart.length, 0);
  assert.equal(first.duplicatePrevented, false);

  const second = submitDemoOrder({
    cart: validCart,
    catalogue,
    customerLabel: 'Synthetic Guest',
    idempotencyKey: 'AUR-DEMO-1001',
    existingReceipts: [first.receipt!],
  });
  assert.equal(second.duplicatePrevented, true);
  assert.equal(second.receipt?.orderRef, 'AUR-DEMO-1001');
});

test('Role simulation blocks shopper edits and permits admin stock updates', () => {
  const catalogue = cloneCatalogue(DEFAULT_SHOP_CATALOGUE);
  const shopperAttempt = updateVariantStockAsRole({
    role: 'shopper',
    catalogue,
    productId: 'prod-aura-tint',
    variantId: 'var-tint-petal',
    stock: 3,
    available: true,
  });
  assert.equal(shopperAttempt.allowed, false);

  const adminAttempt = updateVariantStockAsRole({
    role: 'admin',
    catalogue,
    productId: 'prod-aura-tint',
    variantId: 'var-tint-petal',
    stock: 0,
    available: false,
  });
  assert.equal(adminAttempt.allowed, true);
  assert.equal(adminAttempt.catalogue[2].variants[0].available, false);
});

test('Demo enquiry validation rejects incomplete input and accepts clean input', () => {
  assert.equal(validateDemoEnquiry({ topic: '', sampleName: 'A', message: 'Hi' }).valid, false);
  assert.equal(
    validateDemoEnquiry({ topic: 'Shade help', sampleName: 'Riya', message: 'Can I compare Petal and Coral?' }).valid,
    true,
  );
});

test('All six Find your finish paths resolve to verified positions', () => {
  const finishes = ['light', 'flush', 'tint'] as const;
  const views = ['packaging', 'texture'] as const;
  for (const f of finishes) {
    for (const v of views) {
      const res = resolveFinishFinderPath(f, v);
      assert.ok(res.artworkPos >= 1 && res.artworkPos <= 62);
      assert.ok(getGalleryByPosition(res.artworkPos));
    }
  }
  assert.equal(resolveFinishFinderPath('light', 'packaging').artworkPos, 15);
  assert.equal(resolveFinishFinderPath('light', 'texture').artworkPos, 24);
  assert.equal(resolveFinishFinderPath('tint', 'packaging').artworkPos, 3);
  assert.equal(resolveFinishFinderPath('tint', 'texture').artworkPos, 41);
});

test('Scripted AI grounds cheek view, blush query, refuses safety/refund, and catches unsupported claims', () => {
  const cheek = matchScriptedAssistantQuery('Where can I see Aura Tint on a cheek?');
  assert.equal(cheek.status, 'grounded');
  assert.deepEqual(cheek.artworkPositions, [42]);

  const flush = matchScriptedAssistantQuery('I want a soft powder flush');
  assert.equal(flush.status, 'grounded');
  assert.deepEqual(flush.artworkPositions, [33, 37]);

  const safety = matchScriptedAssistantQuery('Can you guarantee this is safe for my skin?');
  assert.equal(safety.status, 'refusal-safety');
  assert.equal(safety.handoffRequired, true);

  const refund = matchScriptedAssistantQuery('I need a refund on my order');
  assert.equal(refund.status, 'refusal-order');
  assert.equal(refund.handoffRequired, true);

  const unknown = matchScriptedAssistantQuery('Tell me the stock market price tomorrow');
  assert.equal(unknown.status, 'unverified');

  const flaggedBrief = buildContentBriefDraft({
    productId: 'prod-aura-beam',
    aim: 'Launch',
    channel: 'Reel',
    artworkPos: 99,
    copyText: 'Clinically proven 24-hour glow!',
    maxArtworkCount: 62,
  });
  assert.equal(flaggedBrief.warnings.length, 2);
});

test('Digital analytics math matches exact brief specifications', () => {
  const m = computeDigitalScenarioMetrics();
  assert.equal(m.totalInteractions, 1200);
  assert.equal(m.engagementByReachPct, 4.8);
  assert.equal(m.saveRateByReachPct, 0.48);
  assert.equal(m.shareRateByReachPct, 0.32);
  assert.equal(m.funnelRates.viewOfSessionsPct, 60);
  assert.equal(m.funnelRates.bagOfViewsPct, 20);
  assert.equal(m.funnelRates.checkoutOfBagPct, 50);
  assert.equal(m.funnelRates.orderOfCheckoutPct, 50);
  assert.equal(m.funnelRates.overallConversionPct, 3);
  assert.equal(m.funnelRates.largestDropAfterView, 960);
  assert.equal(m.variableCostPerOrder, 700);
  assert.equal(m.contributionPerOrder, 500);
  assert.equal(m.campaignBudget, 18000);
  assert.equal(m.breakEvenOrders, 36);

  const s1 = computeCommercialScenario(1.5);
  assert.equal(s1.orders, 30);
  assert.equal(s1.salesRupees, 36000);
  assert.equal(s1.contributionAfterCampaignRupees, -3000);

  const s2 = computeCommercialScenario(3.0);
  assert.equal(s2.orders, 60);
  assert.equal(s2.salesRupees, 72000);
  assert.equal(s2.contributionAfterCampaignRupees, 12000);

  const s3 = computeCommercialScenario(4.5);
  assert.equal(s3.orders, 90);
  assert.equal(s3.salesRupees, 108000);
  assert.equal(s3.contributionAfterCampaignRupees, 27000);
});

test('Offline pilot calculator handles 6/30=20%, 0/30=0%, 0/0=Insufficient data, and rejects negatives/impossible', () => {
  assert.equal(
    computeOfflinePilotRate({ numeratorRaw: '6', denominatorRaw: '30', asPercent: true, maxEqualDenominator: true }).formatted,
    '20%',
  );
  assert.equal(
    computeOfflinePilotRate({ numeratorRaw: '0', denominatorRaw: '30', asPercent: true, maxEqualDenominator: true }).formatted,
    '0%',
  );
  assert.equal(
    computeOfflinePilotRate({ numeratorRaw: '0', denominatorRaw: '0', asPercent: true, maxEqualDenominator: true }).formatted,
    'Insufficient data',
  );
  assert.equal(
    computeOfflinePilotRate({ numeratorRaw: '', denominatorRaw: '', asPercent: true, maxEqualDenominator: true }).formatted,
    'Insufficient data',
  );
  assert.equal(
    computeOfflinePilotRate({ numeratorRaw: '-1', denominatorRaw: '10', asPercent: true, maxEqualDenominator: true }).status,
    'invalid',
  );
  assert.equal(
    computeOfflinePilotRate({ numeratorRaw: '35', denominatorRaw: '30', asPercent: true, maxEqualDenominator: true }).status,
    'invalid',
  );
  assert.equal(computeCostPerReferredVisit('600', '6').formatted, '100 per visit');
  assert.equal(computeCostPerReferredVisit('', '6').formatted, 'Insufficient data');
});
