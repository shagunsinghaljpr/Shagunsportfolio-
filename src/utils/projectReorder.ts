/**
 * Pure, decoupled reordering logic for the Project Showcase (A79 + Section 4).
 *
 * Guarantees:
 * - Stable project IDs only (never mutates the original registry array).
 * - Filtered reordering moves only visible items within the exact slots they occupy
 *   in the full order array, leaving hidden projects pinned at their original slots.
 * - Cancel restores the exact pre-drag snapshot.
 * - Reset restores the initial canonical order (and refresh naturally resets since
 *   reorder state is ephemeral per-visitor React state, never persisted).
 */

export type MoveDirection = 'prev' | 'next';

/**
 * Normalizes an order array against the canonical list of project IDs.
 * Preserves existing relative order for known IDs and appends any newly added IDs.
 */
export function normalizeProjectOrder(
  currentOrder: readonly string[],
  canonicalIds: readonly string[],
): string[] {
  const canonicalSet = new Set(canonicalIds);
  const seen = new Set<string>();
  const result: string[] = [];

  for (const id of currentOrder) {
    if (canonicalSet.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }

  for (const id of canonicalIds) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }

  return result;
}

/**
 * Orders an array of items having a stable `id` according to `orderIds`.
 */
export function applyProjectOrder<T extends { id: string }>(
  items: readonly T[],
  orderIds: readonly string[],
): T[] {
  const rankMap = new Map<string, number>();
  orderIds.forEach((id, index) => {
    rankMap.set(id, index);
  });

  return items
    .slice()
    .sort((a, b) => {
      const rankA = rankMap.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const rankB = rankMap.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      return rankA - rankB;
    });
}

/**
 * Reorders `activeId` to `targetId`'s position within `visibleIds`, then maps
 * that updated visible sequence back into the exact indices those visible IDs
 * currently occupy inside `fullOrder`.
 *
 * Hidden items never move when reordering a filtered subset.
 *
 * `placement`:
 * - 'before': place activeId immediately before targetId in visible sequence
 * - 'after': place activeId immediately after targetId in visible sequence
 */
export function reorderWithinVisibleSubset(
  fullOrder: readonly string[],
  visibleIds: readonly string[],
  activeId: string,
  targetId: string,
  placement: 'before' | 'after' = 'before',
): string[] {
  if (activeId === targetId) return fullOrder.slice();
  const visibleSet = new Set(visibleIds);
  if (!visibleSet.has(activeId) || !visibleSet.has(targetId)) {
    return fullOrder.slice();
  }

  // Extract current visible order as it actually sits inside fullOrder
  const slotIndices: number[] = [];
  const currentVisible: string[] = [];
  fullOrder.forEach((id, idx) => {
    if (visibleSet.has(id)) {
      slotIndices.push(idx);
      currentVisible.push(id);
    }
  });

  const fromIndex = currentVisible.indexOf(activeId);
  if (fromIndex === -1) return fullOrder.slice();

  const nextVisible = currentVisible.slice();
  nextVisible.splice(fromIndex, 1);

  const targetIndexAfterRemoval = nextVisible.indexOf(targetId);
  if (targetIndexAfterRemoval === -1) return fullOrder.slice();

  const insertAt = placement === 'after' ? targetIndexAfterRemoval + 1 : targetIndexAfterRemoval;
  nextVisible.splice(insertAt, 0, activeId);

  // If nothing actually changed, return a shallow copy matching original order
  let changed = false;
  for (let i = 0; i < nextVisible.length; i += 1) {
    if (nextVisible[i] !== currentVisible[i]) {
      changed = true;
      break;
    }
  }
  if (!changed) return fullOrder.slice();

  // Map the reordered visible items back strictly into the original slot positions
  const nextFull = fullOrder.slice();
  slotIndices.forEach((slotIdx, i) => {
    nextFull[slotIdx] = nextVisible[i];
  });

  return nextFull;
}

/**
 * Keyboard-friendly single-step move within the visible subset.
 * Swaps the item with its immediate previous or next visible neighbour inside
 * `fullOrder`, keeping all hidden items untouched in their exact slots.
 */
export function moveProjectInVisibleSubset(
  fullOrder: readonly string[],
  visibleIds: readonly string[],
  activeId: string,
  direction: MoveDirection,
): string[] {
  const visibleSet = new Set(visibleIds);
  const currentVisible = fullOrder.filter((id) => visibleSet.has(id));
  const currentIndex = currentVisible.indexOf(activeId);
  if (currentIndex === -1) return fullOrder.slice();

  const targetIndex = direction === 'prev' ? currentIndex - 1 : currentIndex + 1;
  if (targetIndex < 0 || targetIndex >= currentVisible.length) {
    return fullOrder.slice();
  }

  const targetId = currentVisible[targetIndex];
  return reorderWithinVisibleSubset(
    fullOrder,
    visibleIds,
    activeId,
    targetId,
    direction === 'prev' ? 'before' : 'after',
  );
}

/**
 * Computes whether a reorder array differs from a baseline order.
 */
export function isOrderModified(
  currentOrder: readonly string[],
  canonicalOrder: readonly string[],
): boolean {
  if (currentOrder.length !== canonicalOrder.length) return true;
  for (let i = 0; i < currentOrder.length; i += 1) {
    if (currentOrder[i] !== canonicalOrder[i]) return true;
  }
  return false;
}

/**
 * Computes the insertion indicator placement ('before' or 'after') from pointer
 * position inside a target card rect. Supports both horizontal grids and vertical stacks.
 */
export function computeInsertionPlacement(
  pointerX: number,
  pointerY: number,
  rect: { left: number; top: number; width: number; height: number },
  isSingleColumn: boolean,
): 'before' | 'after' {
  if (isSingleColumn) {
    return pointerY < rect.top + rect.height / 2 ? 'before' : 'after';
  }
  return pointerX < rect.left + rect.width / 2 ? 'before' : 'after';
}
