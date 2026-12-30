import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDiagonalToolDelayMs,
  computeReportBarScale,
  computeTravellingSealDelta,
  getGridColumnCountForWidth,
  shouldPlayFreshHomeEntrance,
} from './motionHelpers';

test('getGridColumnCountForWidth maps mobile, tablet, and desktop breakpoints accurately', () => {
  assert.equal(getGridColumnCountForWidth(360), 1);
  assert.equal(getGridColumnCountForWidth(639), 1);
  assert.equal(getGridColumnCountForWidth(768), 2);
  assert.equal(getGridColumnCountForWidth(1024), 3);
  assert.equal(getGridColumnCountForWidth(1440), 3);
});

test('computeDiagonalToolDelayMs calculates bounded diagonal stagger across columns', () => {
  assert.equal(computeDiagonalToolDelayMs(0, 3), 0);
  assert.equal(computeDiagonalToolDelayMs(1, 3), 45);
  assert.equal(computeDiagonalToolDelayMs(2, 3), 90);
  assert.equal(computeDiagonalToolDelayMs(3, 3), 45);
  assert.equal(computeDiagonalToolDelayMs(4, 3), 90);
  assert.equal(computeDiagonalToolDelayMs(20, 3), 180);
  assert.equal(computeDiagonalToolDelayMs(2, 1), 90);
});

test('shouldPlayFreshHomeEntrance gates on prior session flag and reduced motion', () => {
  assert.equal(shouldPlayFreshHomeEntrance(null, false), true);
  assert.equal(shouldPlayFreshHomeEntrance('0', false), true);
  assert.equal(shouldPlayFreshHomeEntrance('1', false), false);
  assert.equal(shouldPlayFreshHomeEntrance(null, true), false);
});

test('computeTravellingSealDelta calculates start anchor and displacement between DOM rects', () => {
  const delta = computeTravellingSealDelta(
    { left: 900, top: 300, width: 100, height: 100 },
    { left: 100, top: 800, width: 500, height: 400 },
  );
  assert.equal(delta.startX, 950);
  assert.equal(delta.startY, 350);
  assert.equal(delta.dx, 200 - 950);
  assert.equal(delta.dy, 940 - 350);

  const fallback = computeTravellingSealDelta(null, null);
  assert.equal(fallback.dy, 240);
});

test('computeReportBarScale clamps and normalizes metric ratios safely', () => {
  assert.equal(computeReportBarScale(0, 10), 0.08);
  assert.equal(computeReportBarScale(5, 10), 0.5);
  assert.equal(computeReportBarScale(15, 10), 1);
  assert.equal(computeReportBarScale(4, 0), 0.08);
});
