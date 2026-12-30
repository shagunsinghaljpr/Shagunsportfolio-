/**
 * Pure viewer math helpers for A86 (counter direction), A88 (horizontal rail scroll),
 * and A90 (focal-point zoom anchor calculation).
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface RectSize {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Computes the next translation pan `{ x, y }` so that the point under
 * `(clientX, clientY)` stays anchored beneath the pointer when zooming
 * from `prevZoom` to `nextZoom` around the element's center origin.
 */
export function computeFocalZoomPan(
  clientX: number,
  clientY: number,
  rect: RectSize,
  prevZoom: number,
  nextZoom: number,
  prevPan: Point2D,
): Point2D {
  if (nextZoom <= 1) {
    return { x: 0, y: 0 };
  }
  const safePrev = Math.max(0.01, prevZoom);
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  // Offset of pointer relative to the element's unscaled center
  const dx = clientX - centerX;
  const dy = clientY - centerY;

  const scaleRatio = nextZoom / safePrev;
  const rawX = dx - (dx - prevPan.x) * scaleRatio;
  const rawY = dy - (dy - prevPan.y) * scaleRatio;

  // Clamp pan softly to half the overflowed zoomed dimension so media stays reachable
  const maxPanX = Math.max(0, (rect.width * (nextZoom - 1)) / 2 + 40);
  const maxPanY = Math.max(0, (rect.height * (nextZoom - 1)) / 2 + 40);

  return {
    x: Number(Math.max(-maxPanX, Math.min(maxPanX, rawX)).toFixed(2)),
    y: Number(Math.max(-maxPanY, Math.min(maxPanY, rawY)).toFixed(2)),
  };
}

/**
 * Determines horizontal rail scrollLeft that brings a child thumbnail fully
 * into view without ever scrolling the outer viewport vertically.
 */
export function computeRailScrollLeft(
  currentScrollLeft: number,
  railWidth: number,
  thumbLeft: number,
  thumbWidth: number,
  padding = 24,
): number {
  const viewLeft = currentScrollLeft;
  const viewRight = currentScrollLeft + railWidth;
  const itemLeft = thumbLeft - padding;
  const itemRight = thumbLeft + thumbWidth + padding;

  if (itemLeft < viewLeft) {
    return Math.max(0, itemLeft);
  }
  if (itemRight > viewRight) {
    return Math.max(0, itemRight - railWidth);
  }
  return currentScrollLeft;
}

/**
 * Determines slide direction for A86 counter roll ('up' for Next, 'down' for Prev).
 */
export function computeCounterRollDirection(
  prevIndex: number,
  nextIndex: number,
): 'up' | 'down' | 'none' {
  if (nextIndex > prevIndex) return 'up';
  if (nextIndex < prevIndex) return 'down';
  return 'none';
}
