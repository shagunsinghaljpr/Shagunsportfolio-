import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useHeaderScrollProgress } from '../utils/advancedMotion';
import {
  PRIMARY_NAV_ITEMS,
  type NavDestinationKey,
} from '../utils/navigationController';

interface HeaderNavProps {
  activeKey: NavDestinationKey;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateBlog: () => void;
  onViewWork: () => void;
  sticky?: boolean;
}

export function HeaderNav({
  activeKey,
  onNavigateHome,
  onNavigateSection,
  onNavigateBlog,
  onViewWork,
  sticky = true,
}: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const [shimmerKey, setShimmerKey] = useState(0);
  const { progress: scrollProgress, active: scrollBarActive } = useHeaderScrollProgress();

  const navRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Sync gliding indicator bar position strictly from route/scroll-spy activeKey (Motion #08)
  useEffect(() => {
    const updateIndicator = () => {
      const navEl = navRef.current;
      const activeEl = activeKey !== 'cover' ? linkRefs.current[activeKey] : null;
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
      setShimmerKey((prev) => prev + 1);
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeKey]);

  // Close mobile drawer on Escape, trap Tab focus inside drawer, and restore focus to toggle button
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const drawerEl = drawerRef.current;
    if (drawerEl) {
      const firstFocusable = drawerEl.querySelector<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      window.requestAnimationFrame(() => firstFocusable?.focus());
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => {
          menuToggleRef.current?.focus();
        });
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    kind: 'home' | 'section' | 'blog',
    sectionId?: string | null,
  ) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);

    if (kind === 'home') {
      onNavigateHome();
      return;
    }
    if (kind === 'blog') {
      onNavigateBlog();
      return;
    }
    if (sectionId) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header
      className={`${
        sticky ? 'sticky top-0 z-50' : 'relative z-40'
      } border-b border-[#A3713E]/30 bg-[#F7EFE2]/95 backdrop-blur-sm`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Personal Logo / Wordmark -> Homepage Cover */}
        <a
          href="/"
          aria-current={activeKey === 'cover' ? 'page' : undefined}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-serif text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-[#3A1014] whitespace-nowrap shrink-0 hover:text-[#4E181D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014]"
        >
          {PORTFOLIO_DATA.brand.name}
        </a>

        {/* Zone 2: Single-line navigation links + Gliding active underline */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden md:flex items-center md:gap-2.5 lg:gap-4 xl:gap-5"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <a
                key={item.key}
                ref={(el) => {
                  linkRefs.current[item.key] = el;
                }}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, item.kind, item.sectionId)}
                className={`py-1.5 text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1014] ${
                  isActive
                    ? 'text-[#3A1014] font-semibold'
                    : 'text-[#422515] hover:text-[#3A1014]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Gliding Active Indicator + A68/A117 spotlight shimmer */}
          <span
            key={shimmerKey}
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicatorStyle.left}px, 0, 0)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.visible ? 1 : 0,
            }}
            className="nav-indicator-shimmer pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#3A1014] transition-[transform,width,opacity] duration-300 ease-out"
          />
        </nav>

        {/* Zone 3: Single primary CTA -> Work Showcase section */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onViewWork();
            }}
            className="btn-press hidden sm:inline-flex items-center justify-center bg-[#3A1014] px-3 py-2 lg:px-4 text-xs lg:text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
          >
            Explore My Work
          </button>

          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="elastic-icon-btn inline-flex h-10 w-10 items-center justify-center border border-[#A3713E]/45 text-[#3A1014] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* A16: Hairline reading scroll progress bar along bottom edge */}
      <div
        aria-hidden="true"
        data-testid="header-scroll-progress"
        style={{
          transform: `scaleX(${scrollProgress})`,
          opacity: scrollBarActive ? 0.92 : 0,
        }}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-[#5B0F1A] transition-opacity duration-300"
      />

      {/* Mobile navigation drawer (T14 + focus trap + 40ms staggered entrance) */}
      {mobileMenuOpen && (
        <nav
          ref={drawerRef}
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="animate-mobile-drawer border-t border-[#A3713E]/25 bg-[#FBF6EE] px-5 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {PRIMARY_NAV_ITEMS.map((item, idx) => {
              const isActive = activeKey === item.key;
              return (
                <li
                  key={item.key}
                  style={{ '--drawer-delay': `${idx * 40}ms` } as React.CSSProperties}
                  className="mobile-drawer-stagger"
                >
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, item.kind, item.sectionId)}
                    className={`block py-2.5 text-base font-medium hover:underline underline-offset-4 ${
                      isActive ? 'font-semibold text-[#3A1014] underline' : 'text-[#3A1014]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            style={{ '--drawer-delay': `${PRIMARY_NAV_ITEMS.length * 40}ms` } as React.CSSProperties}
            onClick={() => {
              setMobileMenuOpen(false);
              onViewWork();
            }}
            className="mobile-drawer-stagger btn-press mt-3 w-full bg-[#3A1014] px-4 py-3 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D]"
          >
            Explore My Work
          </button>
        </nav>
      )}
    </header>
  );
}
