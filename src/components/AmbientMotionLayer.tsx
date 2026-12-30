import React, { useEffect, useRef, useState } from 'react';
import { isFineDesktopPointer, isReducedMotionPreferred } from '../utils/advancedMotion';
import type { NavDestinationKey } from '../utils/navigationController';

interface SectionProgressDotsProps {
  activeKey: NavDestinationKey;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateBlog: () => void;
  visible: boolean;
}

const PROGRESS_CHAPTERS: Array<{
  key: NavDestinationKey;
  label: string;
  sectionId: string | null;
  kind: 'home' | 'section' | 'blog';
}> = [
  { key: 'cover', label: 'Cover', sectionId: 'section-01-cover', kind: 'home' },
  { key: 'about', label: 'About', sectionId: 'section-02-about', kind: 'section' },
  { key: 'projects', label: 'Projects', sectionId: 'section-projects', kind: 'section' },
  { key: 'work', label: 'Work', sectionId: 'section-05-work', kind: 'section' },
  { key: 'strategy', label: 'Strategy', sectionId: 'section-09-strategy', kind: 'section' },
  { key: 'reporting', label: 'Reporting', sectionId: 'section-11-reporting', kind: 'section' },
  { key: 'blog', label: 'Blog', sectionId: 'section-blog', kind: 'section' },
  { key: 'contact', label: 'Contact', sectionId: 'section-12-contact', kind: 'section' },
];

/**
 * A78 — Scroll-Synced Progress Dots
 * Unobtrusive editorial dot rail rendered strictly on wide desktop viewports (xl+)
 * when viewing the long-form homepage. Zero impact on mobile/tablet layouts.
 */
export function SectionProgressDots({
  activeKey,
  onNavigateHome,
  onNavigateSection,
  onNavigateBlog,
  visible,
}: SectionProgressDotsProps) {
  if (!visible) return null;

  return (
    <aside
      aria-label="Chapter progress navigation"
      data-testid="section-progress-dots"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {PROGRESS_CHAPTERS.map((chapter) => {
        const isActive = activeKey === chapter.key;
        return (
          <button
            key={chapter.key}
            type="button"
            aria-label={`Jump to ${chapter.label}`}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => {
              if (chapter.kind === 'home') onNavigateHome();
              else if (chapter.kind === 'blog') onNavigateBlog();
              else if (chapter.sectionId) onNavigateSection(chapter.sectionId);
            }}
            className="group flex items-center gap-2 rounded-sm py-0.5 pl-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
          >
            <span
              className={`pointer-events-none font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition-opacity duration-200 ${
                isActive
                  ? 'text-[#3A1014] opacity-90'
                  : 'text-[#5C3924] opacity-0 group-hover:opacity-80 group-focus-visible:opacity-90'
              }`}
            >
              {chapter.label}
            </span>
            <span
              aria-hidden="true"
              className={`block rounded-full border transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-2.5 border-[#3A1014] bg-[#5B0F1A] shadow-[0_0_0_3px_rgba(163,113,62,0.22)]'
                  : 'h-1.5 w-1.5 border-[#A3713E]/70 bg-[#F7EFE2] group-hover:scale-125 group-hover:bg-[#A3713E]'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}

/**
 * A74 (Fluid Cursor Trail) + A101 (Custom Cursor Morphing)
 * Lightweight, pointer-events-none decorative ring + fading trailing dots rendered
 * strictly on desktop fine-pointer devices with motion enabled. Keeps the native
 * cursor completely intact and functional at all times.
 */
export function DesktopCursorAccent() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sync = () => {
      setEnabled(isFineDesktopPointer() && !isReducedMotionPreferred());
    };
    sync();
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    mqMotion.addEventListener('change', sync);
    mqPointer.addEventListener('change', sync);
    return () => {
      mqMotion.removeEventListener('change', sync);
      mqPointer.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const TRAIL_COUNT = 5;
    let pointerX = -100;
    let pointerY = -100;
    let visible = false;
    let mode: 'default' | 'link' | 'card' | 'zoom' | 'drag' = 'default';
    const positions = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));
    let rafId = 0;
    let idleTimer: number | null = null;
    let isRunning = false;

    const renderFrame = () => {
      const ring = ringRef.current;
      if (ring) {
        const scale =
          mode === 'drag' ? 1.45 : mode === 'zoom' ? 1.5 : mode === 'card' ? 1.35 : mode === 'link' ? 1.25 : 1;
        ring.style.transform = `translate3d(${pointerX - 11}px, ${pointerY - 11}px, 0) scale(${scale})`;
        ring.style.opacity = visible ? (mode === 'default' ? '0.28' : '0.52') : '0';
        ring.dataset.cursorMode = mode;
      }

      let moving = false;
      for (let i = 0; i < TRAIL_COUNT; i += 1) {
        const targetX = i === 0 ? pointerX : positions[i - 1].x;
        const targetY = i === 0 ? pointerY : positions[i - 1].y;
        const ease = 0.28 - i * 0.03;
        positions[i].x += (targetX - positions[i].x) * ease;
        positions[i].y += (targetY - positions[i].y) * ease;
        if (Math.hypot(targetX - positions[i].x, targetY - positions[i].y) > 0.35) {
          moving = true;
        }
        const dot = trailRefs.current[i];
        if (dot) {
          const size = Math.max(2, 5 - i * 0.7);
          dot.style.transform = `translate3d(${positions[i].x - size / 2}px, ${positions[i].y - size / 2}px, 0)`;
          dot.style.opacity = visible ? String(Math.max(0.05, 0.22 - i * 0.038)) : '0';
        }
      }

      if (visible && moving) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        isRunning = false;
      }
    };

    const kick = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-drag-handle]')) {
        mode = 'drag';
      } else if (target?.closest('[data-spa-sheet-viewport], [data-focal-zoom-area]')) {
        mode = 'zoom';
      } else if (target?.closest('[data-folder-cover]')) {
        mode = 'card';
      } else if (target?.closest('a, button, [role="button"]')) {
        mode = 'link';
      } else {
        mode = 'default';
      }

      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        visible = false;
        kick();
      }, 900);

      kick();
    };

    const onLeave = () => {
      visible = false;
      kick();
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] hidden overflow-hidden md:block"
    >
      {[0, 1, 2, 3, 4].map((idx) => {
        const size = Math.max(2, 5 - idx * 0.7);
        return (
          <div
            key={idx}
            ref={(el) => {
              trailRefs.current[idx] = el;
            }}
            style={{ width: size, height: size, opacity: 0 }}
            className="absolute left-0 top-0 rounded-full bg-[#A3713E] transition-opacity duration-300 will-change-transform"
          />
        );
      })}
      <div
        ref={ringRef}
        data-cursor-mode="default"
        style={{ opacity: 0 }}
        className="desktop-cursor-morph absolute left-0 top-0 h-[22px] w-[22px] rounded-full border border-[#5B0F1A]/75 transition-[opacity,border-color,background-color] duration-200 will-change-transform"
      />
    </div>
  );
}
