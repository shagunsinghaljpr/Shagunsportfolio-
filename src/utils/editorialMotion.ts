import { useEffect, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates numeric project counts cleanly from 0 to `target` when entering view,
 * settling immediately under `prefers-reduced-motion: reduce`.
 */
export function useAnimatedCounter(target: number, containerRef: RefObject<HTMLElement | null>): number {
  const [displayCount, setDisplayCount] = useState<number>(target);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayCount(target);
      return;
    }

    let rafId = 0;
    const duration = 520;
    const startVal = 0;
    let started = false;

    const runAnimation = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayCount(Math.round(startVal + (target - startVal) * eased));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayCount(target);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      runAnimation();
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [target, containerRef]);

  return displayCount;
}

/**
 * Binds lightweight GSAP ScrollTrigger entrance & scroll-progress indicator
 * inside Selected Works without touching hero Three.js scroll behavior.
 */
export function useProjectsSectionMotion(
  sectionRef: RefObject<HTMLElement | null>,
  progressRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const introNodes = sectionEl.querySelectorAll('[data-gsap-intro]');
      if (introNodes.length > 0) {
        gsap.fromTo(
          introNodes,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 88%',
              once: true,
            },
          },
        );
      }

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [sectionRef, progressRef]);
}

/**
 * Global scroll-reveal orchestrator for Motion #06 (section headings: 8px rise + fade once)
 * and Motion #07 (editorial divider rules: scaleX 0 -> 1 once on section enter).
 * Cleans up automatically on unmount and respects prefers-reduced-motion.
 */
export function useEditorialPageReveals(routeKey = '') {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const headings = gsap.utils.toArray<HTMLElement>('main section h2');
      for (const heading of headings) {
        if (heading.closest('[data-no-reveal]')) continue;
        const rect = heading.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          gsap.set(heading, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
          continue;
        }
        gsap.fromTo(
          heading,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 90%',
              once: true,
            },
          },
        );
      }

      const rules = gsap.utils.toArray<HTMLElement>('.editorial-rule');
      for (const rule of rules) {
        const rect = rule.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          gsap.set(rule, { scaleX: 1, clearProps: 'transform' });
          continue;
        }
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: rule,
              start: 'top 92%',
              once: true,
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, [routeKey]);
}
