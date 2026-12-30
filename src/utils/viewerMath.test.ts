import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeCounterRollDirection,
  computeFocalZoomPan,
  computeRailScrollLeft,
} from './viewerMath';

test('computeFocalZoomPan returns origin when resetting to 1x zoom', () => {
  const rect = { left: 100, top: 100, width: 400, height: 300 };
  assert.deepEqual(
    computeFocalZoomPan(450, 200, rect, 2, 1, { x: -120, y: 40 }),
    { x: 0, y: 0 },
  );
});

test('computeFocalZoomPan keeps center clicks anchored at (0, 0)', () => {
  const rect = { left: 100, top: 100, width: 400, height: 300 };
  // Center is (300, 250)
  assert.deepEqual(
    computeFocalZoomPan(300, 250, rect, 1, 2, { x: 0, y: 0 }),
    { x: 0, y: 0 },
  );
});

test('computeFocalZoomPan pans opposite to off-center pointer so detail stays under cursor', () => {
  const rect = { left: 0, top: 0, width: 400, height: 300 };
  // Pointer is at right-top quadrant (300, 75), offset dx=+100, dy=-75 from center (200, 150)
  const pan = computeFocalZoomPan(300, 75, rect, 1, 2, { x: 0, y: 0 });
  assert.equal(pan.x, -100);
  assert.equal(pan.y, 75);
});

test('computeRailScrollLeft keeps already-visible thumb stationary and scrolls clipped thumb cleanly', () => {
  assert.equal(computeRailScrollLeft(100, 500, 200, 80, 20), 100);
  // Clipped on right
  assert.equal(computeRailScrollLeft(0, 300, 260, 100, 20), 80);
  // Clipped on left
  assert.equal(computeRailScrollLeft(200, 300, 150, 80, 20), 130);
});

test('computeCounterRollDirection reports up/down/none accurately', () => {
  assert.equal(computeCounterRollDirection(0, 1), 'up');
  assert.equal(computeCounterRollDirection(3, 2), 'down');
  assert.equal(computeCounterRollDirection(2, 2), 'none');
});
