/**
 * Pure, framework-agnostic motion calculations unit-tested via node:test.
 */

export function getGridColumnCountForWidth(widthPx: number): number {
  if (!Number.isFinite(widthPx) || widthPx < 640) return 1;
  if (widthPx < 1024) return 2;
  return 3;
}

export function computeDiagonalToolDelayMs(
  index: number,
  columns: number,
  stepMs = 45,
  maxDelayMs = 180,
): number {
  const safeIdx = Math.max(0, Math.floor(index));
  const safeCols = Math.max(1, Math.floor(columns));
  const row = Math.floor(safeIdx / safeCols);
  const col = safeIdx % safeCols;
  return Math.min(maxDelayMs, (row + col) * stepMs);
}

export function shouldPlayFreshHomeEntrance(
  seenFlag: string | null | undefined,
  reducedMotion: boolean,
): boolean {
  if (reducedMotion) return false;
  return seenFlag !== '1';
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function computeTravellingSealDelta(
  sourceRect: RectLike | null,
  targetRect: RectLike | null,
): { startX: number; startY: number; dx: number; dy: number } {
  if (!sourceRect || !targetRect) {
    return { startX: 0, startY: 0, dx: 0, dy: 240 };
  }
  const startX = sourceRect.left + sourceRect.width / 2;
  const startY = sourceRect.top + sourceRect.height / 2;
  const endX = targetRect.left + Math.min(120, targetRect.width * 0.2);
  const endY = targetRect.top + Math.min(140, targetRect.height * 0.35);
  return {
    startX: Math.round(startX),
    startY: Math.round(startY),
    dx: Math.round(endX - startX),
    dy: Math.round(endY - startY),
  };
}

export function computeReportBarScale(saveRate: number, maxRate: number): number {
  if (!Number.isFinite(saveRate) || !Number.isFinite(maxRate) || maxRate <= 0) {
    return 0.08;
  }
  const ratio = Math.max(0.08, Math.min(1, saveRate / maxRate));
  return Number(ratio.toFixed(4));
}
