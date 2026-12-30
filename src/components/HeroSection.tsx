import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, BookOpen, Download } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { resolvePortrait } from '../data/portraitsData';
import { useMagneticInnerProps } from '../utils/advancedMotion';
import { shouldPlayFreshHomeEntrance } from '../utils/motionHelpers';
import { PortraitMedia } from './PortraitMedia';
import { StaticFolioFallback } from './StaticFolioFallback';

const LazyFolioScene3D = lazy(async () => {
  try {
    const mod = await import('./FolioScene3D');
    return { default: mod.FolioScene3D };
  } catch {
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      const mod = await import('./FolioScene3D');
      return { default: mod.FolioScene3D };
    } catch {
      return {
        default: function UnavailableFolioScene3D(props: {
          isOpen: boolean;
          sealPressed?: boolean;
          reducedMotion: boolean;
          entranceSkipped?: boolean;
          isVisible: boolean;
          onFolioClick: () => void;
          onContextLost: () => void;
        }) {
          useEffect(() => {
            props.onContextLost();
          }, [props.onContextLost]);
          return <></>;
        },
      };
    }
  }
});

interface Folio3DErrorBoundaryProps {
  fallback: React.ReactNode;
  onError?: () => void;
  children: React.ReactNode;
}

class Folio3DErrorBoundary extends React.Component<
  Folio3DErrorBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface HeroSectionProps {
  folioOpen: boolean;
  onToggleFolio: () => void;
  onViewWork: () => void;
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  if (new URLSearchParams(window.location.search).get('nowebgl') === '1') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function HeroSection({
  folioOpen,
  onToggleFolio,
  onViewWork,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mounted3D, setMounted3D] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [hasSwappedRole, setHasSwappedRole] = useState(false);
  const [sealPressed, setSealPressed] = useState(false);
  const [peekHoverActive, setPeekHoverActive] = useState(false);
  const [entranceSkipped, setEntranceSkipped] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const seen = window.sessionStorage.getItem('ss_home_entrance_seen');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return !shouldPlayFreshHomeEntrance(seen, reduced);
    } catch {
      return false;
    }
  });
  const sealTimerRef = useRef<number | null>(null);
  const primaryMagnet = useMagneticInnerProps(3);
  const secondaryMagnet = useMagneticInnerProps(2.5);

  const homePortraitWide = useMemo(() => resolvePortrait('P01'), []);
  const homePortraitNarrow = useMemo(() => resolvePortrait('P02'), []);

  useEffect(() => {
    return () => {
      if (sealTimerRef.current !== null) window.clearTimeout(sealTimerRef.current);
    };
  }, []);

  const handleSealToggleFolio = () => {
    setSealPressed(true);
    if (sealTimerRef.current !== null) window.clearTimeout(sealTimerRef.current);
    sealTimerRef.current = window.setTimeout(() => {
      setSealPressed(false);
      sealTimerRef.current = null;
    }, 160);
    onToggleFolio();
  };

  const roles = PORTFOLIO_DATA.brand.supportingRoles;
  const currentRole = roles[roleIndex % roles.length] ?? roles[0];

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnv = () => {
      setIsDesktop(desktopMq.matches);
      setReducedMotion(motionMq.matches);
      if (motionMq.matches) {
        setEntranceSkipped(true);
      }
    };

    syncEnv();
    setHasWebGL(checkWebGLSupport());
    setMounted3D(true);

    desktopMq.addEventListener('change', syncEnv);
    motionMq.addEventListener('change', syncEnv);
    return () => {
      desktopMq.removeEventListener('change', syncEnv);
      motionMq.removeEventListener('change', syncEnv);
    };
  }, []);

  // Gate once-per-session fresh entrance & skip early on user interaction during initial 1400ms
  useEffect(() => {
    if (typeof window === 'undefined' || entranceSkipped) return;
    try {
      window.sessionStorage.setItem('ss_home_entrance_seen', '1');
    } catch {
      // Ignore storage failures cleanly
    }

    const handleSkip = () => {
      setEntranceSkipped(true);
    };

    const stopListeningTimer = window.setTimeout(() => {
      window.removeEventListener('wheel', handleSkip);
      window.removeEventListener('touchstart', handleSkip);
      window.removeEventListener('keydown', handleSkip);
      window.removeEventListener('pointerdown', handleSkip);
    }, 1400);

    window.addEventListener('wheel', handleSkip, { passive: true, once: true });
    window.addEventListener('touchstart', handleSkip, { passive: true, once: true });
    window.addEventListener('keydown', handleSkip, { once: true });
    window.addEventListener('pointerdown', handleSkip, { passive: true, once: true });

    return () => {
      window.clearTimeout(stopListeningTimer);
      window.removeEventListener('wheel', handleSkip);
      window.removeEventListener('touchstart', handleSkip);
      window.removeEventListener('keydown', handleSkip);
      window.removeEventListener('pointerdown', handleSkip);
    };
  }, [entranceSkipped]);

  // Motion #04: Crossfade supporting specialisations smoothly in fixed reserved height
  useEffect(() => {
    if (reducedMotion || roles.length <= 1) return;
    const timer = window.setInterval(() => {
      setHasSwappedRole(true);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [reducedMotion, roles.length]);

  // Pause 3D rendering when scrolled offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const show3DFolio = mounted3D && isDesktop && hasWebGL && !reducedMotion && !contextLost;

  return (
    <section
      id="section-01-cover"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      data-spotlight-surface
      className={`relative scroll-mt-20 overflow-x-clip overflow-y-hidden border-b border-[#A3713E]/30 bg-[#F7EFE2] ${
        entranceSkipped ? 'hero-entrance-skipped' : ''
      }`}
    >
      {/* A05: Subtle hero decorative ambient shadow parallax layer */}
      <div
        aria-hidden="true"
        data-hero-parallax
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-full max-w-[520px] rounded-full bg-[radial-gradient(circle,rgba(58,16,20,0.055),transparent_70%)] opacity-80"
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Hero identity & primary CTAs */}
          <div className="order-1 lg:col-span-6">
            <div className="animate-hero-enter">
              <p className="text-sm font-semibold tracking-wide text-[#5C3924]">
                01 · Cover · {PORTFOLIO_DATA.brand.locationFull}
              </p>

              <h1
                id="hero-heading"
                className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#3A1014] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                <span className="hero-mask-word">Shagun</span>{' '}
                <span className="hero-mask-word hero-mask-word-2">Singhal</span>
              </h1>

              <p className="hero-stagger-1 mt-3 text-lg sm:text-xl font-semibold text-[#3A1014]">
                {PORTFOLIO_DATA.brand.role}
              </p>

              {/* Fixed-height specialisation container (zero layout jump during crossfade) */}
              <div className="hero-stagger-2 mt-1.5 min-h-[1.75rem] flex items-center text-sm sm:text-base font-medium text-[#5C3924]">
                <span className="mr-2 text-[#A3713E]" aria-hidden="true">
                  ·
                </span>
                <span
                  key={currentRole}
                  className={hasSwappedRole && !reducedMotion ? 'animate-specialisation-swap inline-block' : 'inline-block'}
                >
                  {currentRole}
                </span>
              </div>
            </div>

            {/* Four-line Playfair Display editorial introduction */}
            <p
              data-testid="hero-intro-quote"
              className="mt-6 font-serif text-[1.22rem] sm:text-[1.45rem] lg:text-[1.52rem] leading-[1.38] tracking-[-0.01em] text-[#3A1014] overflow-visible"
            >
              <span className="hero-intro-line hero-intro-line-1 font-medium">
                I design for the moment you recognise
              </span>
              <span className="hero-intro-line hero-intro-line-2 font-medium">
                a brand before you see its logo.
              </span>
              <span className="hero-intro-line hero-intro-line-3 mt-1.5 italic font-normal">
                It’s in the cadence of a caption,
              </span>
              <span className="hero-intro-line hero-intro-line-4 italic font-normal">
                the colours and the way a page unfolds.
              </span>
            </p>

            {/* Primary Actions: work immediately even before 3D loads (Motion #17, A06, A102, T12) */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                {...primaryMagnet.hostHandlers}
                onClick={() => {
                  primaryMagnet.hostHandlers.onClick();
                  onViewWork();
                }}
                className="btn-press elastic-icon-btn inline-flex min-h-[44px] items-center gap-2 bg-[#3A1014] px-6 py-3 text-sm font-semibold text-[#E7CBA4] hover:bg-[#4E181D] whitespace-nowrap shrink-0"
              >
                <span className="inline-flex items-center gap-2" style={primaryMagnet.innerStyle}>
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href="#section-12-contact"
                {...secondaryMagnet.hostHandlers}
                className="btn-press inline-flex min-h-[44px] items-center justify-center border border-[#3A1014] bg-[#E7CBA4] px-6 py-3 text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] whitespace-nowrap shrink-0"
              >
                <span style={secondaryMagnet.innerStyle}>Let's Connect</span>
              </a>

              {PORTFOLIO_DATA.contact.resumeUrl && (
                <a
                  href={PORTFOLIO_DATA.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press elastic-icon-btn inline-flex min-h-[44px] items-center gap-1.5 border border-[#3A1014]/35 bg-[#FBF6EE] px-5 py-3 text-sm font-semibold text-[#3A1014] hover:bg-[#EFE0C9] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}
            </div>
          </div>

          {/* Right column on desktop / third on phones: Tactile Wine Folio */}
          <div className="order-3 lg:order-2 lg:col-span-6">
            <div className="relative overflow-hidden" data-hero-seal-source>
              {/* A12: Temporary soft ivory reflected sweep layer behind book */}
              <div
                aria-hidden="true"
                className="hero-reflected-sweep pointer-events-none absolute inset-y-4 inset-x-0 rounded-full bg-[linear-gradient(105deg,transparent_25%,rgba(255,250,240,0.95)_50%,transparent_75%)]"
              />
              {show3DFolio ? (
                <Folio3DErrorBoundary
                  onError={() => setContextLost(true)}
                  fallback={
                    <StaticFolioFallback
                      isOpen={folioOpen}
                      sealPressed={sealPressed}
                      peekActive={peekHoverActive}
                      entranceSkipped={entranceSkipped}
                      onToggleOpen={handleSealToggleFolio}
                      onOpenAndGoToWork={onViewWork}
                    />
                  }
                >
                  <Suspense
                    fallback={
                      <StaticFolioFallback
                        isOpen={folioOpen}
                        sealPressed={sealPressed}
                        peekActive={peekHoverActive}
                        entranceSkipped={entranceSkipped}
                        onToggleOpen={handleSealToggleFolio}
                        onOpenAndGoToWork={onViewWork}
                      />
                    }
                  >
                    <div className="relative">
                      <LazyFolioScene3D
                        isOpen={folioOpen}
                        sealPressed={sealPressed}
                        reducedMotion={reducedMotion}
                        entranceSkipped={entranceSkipped}
                        isVisible={isVisible}
                        onFolioClick={onViewWork}
                        onContextLost={() => setContextLost(true)}
                      />
                      {/* A122: Subtle three-look campaign filmstrip strip when hovering/focusing Peek inside folio */}
                      {peekHoverActive && !folioOpen && !reducedMotion && (
                        <div
                          aria-hidden="true"
                          data-testid="a122-filmstrip-preview"
                          className="pointer-events-none absolute right-6 bottom-6 z-20 flex items-center gap-2 border border-[#A3713E]/65 bg-[#3A1014]/92 px-3 py-2 text-[#F7EFE2] shadow-lg backdrop-blur-xs"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#E5B76D]" />
                          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E7CBA4]">
                            9 AM · 4 PM · 8 PM · One Scarf, Three Plans
                          </span>
                        </div>
                      )}
                    </div>
                  </Suspense>
                </Folio3DErrorBoundary>
              ) : (
                <StaticFolioFallback
                  isOpen={folioOpen}
                  sealPressed={sealPressed}
                  peekActive={peekHoverActive}
                  entranceSkipped={entranceSkipped}
                  onToggleOpen={handleSealToggleFolio}
                  onOpenAndGoToWork={onViewWork}
                />
              )}

              {/* Subtle accessible caption & direct cover toggle below folio (A82 seal press + A122 peek strip trigger) */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#A3713E]/25 pt-3 text-xs sm:text-sm text-[#5C3924]">
                <span>
                  Campaign Folio · {PORTFOLIO_DATA.brand.campaignName} ({PORTFOLIO_DATA.brand.campaignBadge})
                </span>
                <button
                  type="button"
                  data-testid="peek-inside-folio"
                  aria-pressed={folioOpen}
                  onMouseEnter={() => setPeekHoverActive(true)}
                  onMouseLeave={() => setPeekHoverActive(false)}
                  onFocus={() => setPeekHoverActive(true)}
                  onBlur={() => setPeekHoverActive(false)}
                  onClick={handleSealToggleFolio}
                  className="btn-press elastic-icon-btn inline-flex items-center gap-1.5 font-semibold text-[#3A1014] hover:underline underline-offset-4"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{folioOpen ? 'Close folio cover' : 'Peek inside folio'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Portrait & Personal Introduction row: directly near name on phones, directly below folio on desktop */}
          <div className="order-2 lg:order-3 lg:col-span-12 border-t border-[#A3713E]/30 pt-8">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-10">
              <div className="md:col-span-4 lg:col-span-3">
                <figure className="animate-print-place mx-auto w-full max-w-[260px] md:mx-0 md:max-w-none overflow-hidden border border-[#A3713E]/50 bg-[#FBF6EE] p-1.5 shadow-sm">
                  <PortraitMedia
                    primary={homePortraitNarrow}
                    wide={homePortraitWide}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[1169/1280] md:aspect-[4/3] w-full object-cover"
                  />
                </figure>
              </div>

              <div className="md:col-span-8 lg:col-span-9">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3924]">
                  Introduction · Jaipur, India
                </p>
                <p className="mt-2 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[#422515]">
                  {PORTFOLIO_DATA.brand.heroSupportingCopy}
                </p>
                <a
                  href="#section-02-about"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3A1014] hover:underline underline-offset-4"
                >
                  <span>Read more in About Me →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
