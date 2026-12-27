/**
 * Pure, testable helpers for interactive carousel navigation, swipe thresholds,
 * slide formatting, and zoom state management.
 */

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(totalSlides - 1, Math.trunc(index)));
}

export function stepCarouselSlide(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalSlides: number,
): number {
  if (totalSlides <= 0) return 0;
  const safeCurrent = clampSlideIndex(currentIndex, totalSlides);
  if (direction === 'prev') {
    return safeCurrent > 0 ? safeCurrent - 1 : 0;
  }
  return safeCurrent < totalSlides - 1 ? safeCurrent + 1 : totalSlides - 1;
}

export function formatSlideCounter(currentIndex: number, totalSlides: number): string {
  if (totalSlides <= 0) return '0/0';
  return `${clampSlideIndex(currentIndex, totalSlides) + 1}/${totalSlides}`;
}

export function formatPaddedSlideCounter(currentIndex: number, totalSlides: number): string {
  if (totalSlides <= 0) return '00 / 00';
  const current = String(clampSlideIndex(currentIndex, totalSlides) + 1).padStart(2, '0');
  const total = String(totalSlides).padStart(2, '0');
  return `${current} / ${total}`;
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function resolveHorizontalSwipe(
  deltaX: number,
  deltaY: number,
  thresholdPx = 40,
): 'prev' | 'next' | null {
  if (Math.abs(deltaX) < thresholdPx) return null;
  if (Math.abs(deltaX) <= Math.abs(deltaY)) return null;
  // Swiping left (negative deltaX) advances to the next slide; right goes to previous
  return deltaX < 0 ? 'next' : 'prev';
}

export function nextZoomLevel(currentZoom: number): number {
  if (currentZoom < 1.3) return 1.75;
  if (currentZoom < 2.1) return 2.25;
  return 1;
}
