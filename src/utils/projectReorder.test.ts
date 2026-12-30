import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyProjectOrder,
  computeInsertionPlacement,
  isOrderModified,
  moveProjectInVisibleSubset,
  normalizeProjectOrder,
  reorderWithinVisibleSubset,
} from './projectReorder';

test('normalizeProjectOrder preserves valid order and appends newly discovered IDs', () => {
  const result = normalizeProjectOrder(['c', 'missing', 'a', 'c'], ['a', 'b', 'c', 'd']);
  assert.deepEqual(result, ['c', 'a', 'b', 'd']);
});

test('applyProjectOrder sorts items by stable ID without mutating input array', () => {
  const items = [
    { id: 'alpha', title: 'Alpha' },
    { id: 'beta', title: 'Beta' },
    { id: 'gamma', title: 'Gamma' },
  ];
  const ordered = applyProjectOrder(items, ['gamma', 'alpha', 'beta']);
  assert.deepEqual(
    ordered.map((item) => item.id),
    ['gamma', 'alpha', 'beta'],
  );
  assert.deepEqual(
    items.map((item) => item.id),
    ['alpha', 'beta', 'gamma'],
  );
});

test('reorderWithinVisibleSubset moves forward and backward cleanly on unfiltered list', () => {
  const full = ['p1', 'p2', 'p3', 'p4'];
  assert.deepEqual(
    reorderWithinVisibleSubset(full, full, 'p1', 'p3', 'after'),
    ['p2', 'p3', 'p1', 'p4'],
  );
  assert.deepEqual(
    reorderWithinVisibleSubset(full, full, 'p4', 'p2', 'before'),
    ['p1', 'p4', 'p2', 'p3'],
  );
});

test('reorderWithinVisibleSubset preserves hidden items at their exact original slots when filtered', () => {
  // Hidden items: h1 (index 0), h2 (index 2), h3 (index 4)
  // Visible items occupy slots: 1 ('v1'), 3 ('v2'), 5 ('v3')
  const full = ['h1', 'v1', 'h2', 'v2', 'h3', 'v3'];
  const visible = ['v1', 'v2', 'v3'];

  const moved = reorderWithinVisibleSubset(full, visible, 'v3', 'v1', 'before');
  assert.deepEqual(moved, ['h1', 'v3', 'h2', 'v1', 'h3', 'v2']);

  // Hidden indices remain completely pinned
  assert.equal(moved[0], 'h1');
  assert.equal(moved[2], 'h2');
  assert.equal(moved[4], 'h3');
});

test('reorderWithinVisibleSubset is a no-op when dropping on self or unknown ID', () => {
  const full = ['p1', 'p2', 'p3'];
  assert.deepEqual(reorderWithinVisibleSubset(full, full, 'p2', 'p2', 'before'), full);
  assert.deepEqual(reorderWithinVisibleSubset(full, ['p1', 'p2'], 'p1', 'p3', 'after'), full);
});

test('moveProjectInVisibleSubset moves one step prev/next inside filtered slots and clamps at bounds', () => {
  const full = ['h1', 'v1', 'h2', 'v2', 'v3'];
  const visible = ['v1', 'v2', 'v3'];

  assert.deepEqual(moveProjectInVisibleSubset(full, visible, 'v1', 'prev'), full);
  assert.deepEqual(moveProjectInVisibleSubset(full, visible, 'v3', 'next'), full);

  const stepRight = moveProjectInVisibleSubset(full, visible, 'v1', 'next');
  assert.deepEqual(stepRight, ['h1', 'v2', 'h2', 'v1', 'v3']);

  const stepLeft = moveProjectInVisibleSubset(stepRight, visible, 'v1', 'prev');
  assert.deepEqual(stepLeft, full);
});

test('isOrderModified accurately detects custom order vs canonical order', () => {
  assert.equal(isOrderModified(['a', 'b', 'c'], ['a', 'b', 'c']), false);
  assert.equal(isOrderModified(['a', 'c', 'b'], ['a', 'b', 'c']), true);
  assert.equal(isOrderModified(['a', 'b'], ['a', 'b', 'c']), true);
});

test('computeInsertionPlacement switches between horizontal and vertical midpoints', () => {
  const rect = { left: 100, top: 200, width: 200, height: 100 };
  assert.equal(computeInsertionPlacement(150, 290, rect, false), 'before');
  assert.equal(computeInsertionPlacement(250, 210, rect, false), 'after');
  assert.equal(computeInsertionPlacement(290, 220, rect, true), 'before');
  assert.equal(computeInsertionPlacement(110, 270, rect, true), 'after');
});
