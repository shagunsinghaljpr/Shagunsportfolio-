import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function isReducedMotionPreferred(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFineDesktopPointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * A06 / A102: Subtle magnetic pointer attraction (±3px max) for inner button label/arrow.
 * Button box, hit area, and native cursor stay fixed. Suspends during press and resets on leave/blur.
 */
export function useMagneticInnerProps(maxOffsetPx = 3) {
  const hostRef = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const pressedRef = useRef(false);

  const reset = () => {
    setOffset({ x: 0, y: 0 });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (pressedRef.current || e.pointerType !== 'mouse' || isReducedMotionPreferred()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setOffset({
      x: Number((Math.max(-1, Math.min(1, nx)) * maxOffsetPx).toFixed(2)),
      y: Number((Math.max(-1, Math.min(1, ny)) * maxOffsetPx).toFixed(2)),
    });
  };

  const onPointerDown = () => {
    pressedRef.current = true;
    reset();
  };

  const onPointerUp = () => {
    pressedRef.current = false;
  };

  const hostHandlers = {
    onPointerMove,
    onPointerLeave: () => {
      pressedRef.current = false;
      reset();
    },
    onBlur: () => {
      pressedRef.current = false;
      reset();
    },
    onPointerDown,
    onPointerUp,
    onClick: () => {
      pressedRef.current = false;
      reset();
    },
  };

  const innerStyle: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 110ms ease-out',
  };

  return { hostRef, hostHandlers, innerStyle };
}

/**
 * A07 / A98 / A103 / A110: Subtle pointer-responsive 3D tilt/perspective for non-folder
 * flat editorial cards (max ±2.5° on desktop hover; disabled on touch and reduced motion).
 */
export function useFlatCardTilt(maxDeg = 2.5) {
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
  });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || isReducedMotionPreferred()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 2 * maxDeg).toFixed(2)),
      ry: Number((px * 2 * maxDeg).toFixed(2)),
      active: true,
    });
  };

  const onPointerLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const style: React.CSSProperties = tilt.active
    ? {
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 120ms ease-out',
      }
    : {
        transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
      };

  return { handlers: { onPointerMove, onPointerLeave }, style };
}

/**
 * Global ambient motion coordinator for:
 * - A04: Chapter stagger headings & Working Habits 45ms stagger
 * - A05: Subtle hero decorative ground shadow parallax (desktop only)
 * - A16: Header hairline scroll progress (scaleX, fades after 600ms idle)
 * - A66: SVG stroke drawing on visible line icons
 * - A67: Left-to-right rule/divider draw animations
 * - A64: Subtle variable-font/weight reveal
 * - A114 / A119 / A120: Subtle chapter depth & scroll storytelling cues
 * - A104: Soft surface spotlight coordinates on desktop
 * - A18: Editorial blog card blur-to-focus reveal
 */
export function useGlobalEditorialMotion(isHomepageRendered: boolean, routeKey = '') {
  useEffect(() => {
    if (typeof window === 'undefined' || isReducedMotionPreferred()) return;

    const cleanupFns: Array<() => void> = [];

    // 1. A66 / A67 / A04 / A18 / A63 — IntersectionObserver-based once-per-element reveals
    const revealTargets = document.querySelectorAll<HTMLElement>(
      '[data-motion-reveal], [data-svg-draw], [data-editorial-rule-draw], [data-blur-reveal], [data-habit-item], [data-education-item], [data-tool-wave], [data-workflow-card], [data-arch-echo], [data-split-flap], [data-calendar-row]',
    );

    const syncVisibleReveals = () => {
      revealTargets.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
          el.classList.add('is-revealed');
        }
      });
    };

    if (typeof IntersectionObserver !== 'undefined' && revealTargets.length > 0) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.classList.add('is-revealed');
              io.unobserve(el);
            }
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -10px 0px' },
      );

      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
          el.classList.add('is-revealed');
        } else {
          io.observe(el);
        }
      });

      const syncRaf = window.requestAnimationFrame(syncVisibleReveals);
      cleanupFns.push(() => {
        window.cancelAnimationFrame(syncRaf);
        io.disconnect();
      });
    } else {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
    }

    // 2. A104 — Desktop fine-pointer interactive spotlight surface variables
    if (isFineDesktopPointer()) {
      let rafId = 0;
      let latestX = 0;
      let latestY = 0;
      let activeSurface: HTMLElement | null = null;

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
          '[data-spotlight-surface]',
        );
        if (!target) {
          if (activeSurface) {
            activeSurface.style.setProperty('--spot-opacity', '0');
            activeSurface = null;
          }
          return;
        }
        if (activeSurface && activeSurface !== target) {
          activeSurface.style.setProperty('--spot-opacity', '0');
        }
        activeSurface = target;
        latestX = e.clientX;
        latestY = e.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            if (!activeSurface) return;
            const rect = activeSurface.getBoundingClientRect();
            const relX = latestX - rect.left;
            const relY = latestY - rect.top;
            activeSurface.style.setProperty('--spot-x', `${relX}px`);
            activeSurface.style.setProperty('--spot-y', `${relY}px`);
            activeSurface.style.setProperty('--spot-opacity', '1');
          });
        }
      };

      const onLeave = () => {
        if (activeSurface) {
          activeSurface.style.setProperty('--spot-opacity', '0');
          activeSurface = null;
        }
      };

      document.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      cleanupFns.push(() => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerleave', onLeave);
        if (rafId) window.cancelAnimationFrame(rafId);
      });
    }

    // 3. A05 / A112 / A114 / A119 / A120 — Lightweight GSAP ScrollTrigger depth on homepage chapters
    if (isHomepageRendered) {
      const ctx = gsap.context(() => {
        // Subtle parallax shift on hero ambient shadow element (<= 4px)
        const heroShadow = document.querySelector<HTMLElement>('[data-hero-parallax]');
        if (heroShadow && isFineDesktopPointer()) {
          gsap.to(heroShadow, {
            y: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '#section-01-cover',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        // Subtle scroll-linked crop reveal on showcase editorial image frames (A70)
        const cropFrames = gsap.utils.toArray<HTMLElement>('[data-scroll-crop]');
        for (const frame of cropFrames) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(3% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.out',
              duration: 0.45,
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: frame,
                start: 'top 90%',
                once: true,
              },
            },
          );
        }

        // Subtle chapter background depth shift (A115 / A119 / A120)
        const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter-depth]');
        for (const chapter of chapters) {
          gsap.fromTo(
            chapter,
            { y: 10 },
            {
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 92%',
                once: true,
              },
            },
          );
        }
      });

      cleanupFns.push(() => ctx.revert());
    }

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, [isHomepageRendered, routeKey]);
}

/**
 * A16: Tracks reading scroll progress for the sticky header bottom hairline accent.
 * Fades back to the resting rule after 600ms of inactivity.
 */
export function useHeaderScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || isReducedMotionPreferred()) return;
    let idleTimer: number | null = null;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(next);
      setActive(window.scrollY > 8);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setActive(false);
        idleTimer = null;
      }, 600);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { progress, active };
}

/**
 * A10 (refined): Animated standalone numeric counter for KPI percentages/values.
 * Counts once when entering view (550ms), immediately settles if user edits input
 * or prefers reduced motion.
 */
export function useKpiCountOnce(
  target: number,
  containerRef: RefObject<HTMLElement | null>,
  durationMs = 550,
): number {
  const [value, setValue] = useState<number>(target);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (hasPlayedRef.current || isReducedMotionPreferred()) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const play = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - p, 3);
        const raw = target * eased;
        setValue(Number(raw.toFixed(1)));
        if (p < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      play();
      return () => window.cancelAnimationFrame(rafId);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [target, containerRef, durationMs]);

  return value;
}
