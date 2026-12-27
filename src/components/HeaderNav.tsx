import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeaderNavProps {
  onViewWork: () => void;
}

export function HeaderNav({ onViewWork }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#section-projects');
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Sync gliding indicator bar position whenever activeHref or viewport changes (Motion #08)
  useEffect(() => {
    const updateIndicator = () => {
      const navEl = navRef.current;
      const activeEl = linkRefs.current[activeHref];
      if (!navEl || !activeEl) {
        setIndicatorStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const navRect = navEl.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      if (linkRect.width === 0) return;

      setIndicatorStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeHref]);

  // Observe homepage sections on scroll to update active link cleanly
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = PORTFOLIO_DATA.navigation
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveHref(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#A3713E]/30 bg-[#F7EFE2]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#section-01-cover"
          onClick={() => setActiveHref('#section-projects')}
          className="font-serif text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-[#3A1014] whitespace-nowrap shrink-0"
        >
          {PORTFOLIO_DATA.brand.name}
        </a>

        {/* Zone 2: Concise single-line navigation links + Gliding active underline (Motion #08) */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden md:flex items-center md:gap-4 lg:gap-7"
        >
          {PORTFOLIO_DATA.navigation.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveHref(item.href)}
                onFocus={() => setActiveHref(item.href)}
                className={`py-1.5 text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#3A1014] font-semibold' : 'text-[#422515] hover:text-[#3A1014]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Gliding Active Indicator */}
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicatorStyle.left}px, 0, 0)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.visible ? 1 : 0,
            }}
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#3A1014] transition-[transform,width,opacity] duration-300 ease-out"
          />
        </nav>

        {/* Zone 3: Single primary CTA aligned cleanly inside 768px–1920px */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onViewWork}
            className="btn-press hidden sm:inline-flex items-center justify-center bg-[#3A1014] px-3.5 py-2 lg:px-4 text-xs lg:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
          >
            Explore My Work
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#A3713E]/45 text-[#3A1014] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#A3713E]/25 bg-[#FBF6EE] px-5 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {PORTFOLIO_DATA.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileMenuOpen(false);
                  }}
                  className="block py-2.5 text-base font-medium text-[#3A1014] hover:underline underline-offset-4"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onViewWork();
            }}
            className="btn-press mt-3 w-full bg-[#3A1014] px-4 py-3 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
          >
            Explore My Work
          </button>
        </nav>
      )}
    </header>
  );
}
