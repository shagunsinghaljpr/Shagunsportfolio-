import React, { useRef, useState } from 'react';
import { BlockPrintPatternDefs } from './ScarfArtwork';
import type {
  ProjectArtworkKey,
  ProjectCaseStudy,
  ProjectGalleryItem,
} from '../data/projectTemplates';
import { resolveUploadedAsset } from '../utils/uploadedAssets';

/**
 * Editorial Magnetic Button wrapper (±5px damped subtle pull on mouse hover)
 * respecting prefers-reduced-motion cleanly.
 */
export function MagneticActionWrap({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setOffset({ x: Number(dx.toFixed(1)), y: Number(dy.toFixed(1)) });
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Bespoke artboard visuals representing each project's exact subject matter and palette
 * cleanly in native aspect ratio whenever the raw binary upload file is not yet mounted
 * in `src/assets/uploads/`. Never substitutes unrelated stock photos.
 */
export function BespokeProjectArtwork({
  artworkKey,
  title,
  assetLabel,
}: {
  artworkKey: ProjectArtworkKey;
  title: string;
  assetLabel?: string;
}) {
  if (artworkKey === 'zero-wood-homes') {
    return (
      <svg viewBox="0 0 600 600" className="h-full w-full select-none" role="img" aria-label={title}>
        <rect width="600" height="600" fill="#F5EFE5" />
        <rect x="28" y="28" width="544" height="544" fill="none" stroke="#4C993F" strokeOpacity="0.45" strokeWidth="1.4" />
        <rect x="44" y="44" width="512" height="512" fill="#EFE8DB" fillOpacity="0.6" stroke="#594238" strokeOpacity="0.18" />
        <text x="300" y="168" textAnchor="middle" fill="#106448" fontFamily="'Montserrat', sans-serif" fontSize="11" fontWeight="600" letterSpacing="3">
          POLYWOOD / DHABRIYA GROUP
        </text>
        <text x="300" y="268" textAnchor="middle" fill="#353434" fontFamily="'Playfair Display', Georgia, serif" fontSize="48" fontWeight="600">
          Zero Wood
        </text>
        <text x="300" y="324" textAnchor="middle" fill="#4C993F" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="46" fontWeight="600">
          Homes
        </text>
        <line x1="215" y1="360" x2="385" y2="360" stroke="#C55D1D" strokeWidth="1.5" />
        <text x="300" y="396" textAnchor="middle" fill="#594238" fontFamily="'Montserrat', sans-serif" fontSize="12" fontWeight="500" letterSpacing="1.6">
          INSTAGRAM CAROUSEL · 6 SQUARE SLIDES
        </text>
        <text x="300" y="486" textAnchor="middle" fill="#594238" fillOpacity="0.72" fontFamily="'Montserrat', sans-serif" fontSize="10.5">
          Awaiting upload: {assetLabel ?? '01-cover.webp'}
        </text>
      </svg>
    );
  }

  if (artworkKey === 'elite-swarn-mahal') {
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <defs>
          <radialGradient id="swarn-glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#A3713E" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#3A1014" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="600" height="450" fill="url(#swarn-glow)" />
        <rect x="26" y="26" width="548" height="398" fill="none" stroke="#A3713E" strokeWidth="1.4" />
        <path
          d="M140 385 V180 A160 150 0 0 1 460 180 V385 Z"
          fill="#260A0D"
          stroke="#E7CBA4"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <text x="300" y="138" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="11" letterSpacing="4">
          LUXURY LOUNGE · FEATURED COVER
        </text>
        <text x="300" y="214" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontSize="38" fontWeight="600">
          Swarn Mahal
        </text>
        <text x="300" y="250" textAnchor="middle" fill="#A3713E" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="22">
          The Imperial Lounge
        </text>
        <line x1="210" y1="274" x2="390" y2="274" stroke="#A3713E" strokeWidth="1.2" />
        <text x="300" y="308" textAnchor="middle" fill="#F7EFE2" fontFamily="'Montserrat', sans-serif" fontSize="11" letterSpacing="1.8">
          ROYAL INTERIORS · LUXURY BEVERAGE PROMOTION
        </text>
        {assetLabel && (
          <text x="300" y="408" textAnchor="middle" fill="#E7CBA4" fillOpacity="0.72" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Original creative slot: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (artworkKey === 'elite-kurki' || artworkKey === 'elite-darbar' || artworkKey === 'elite-hunky-dory' || artworkKey === 'elite-jhotwara') {
    const map: Record<string, { bg: string; accent: string; heading: string; sub: string; desc: string }> = {
      'elite-kurki': {
        bg: '#311B0E',
        accent: '#E7CBA4',
        heading: 'The Kurki Heritage',
        sub: 'by Elite · Fine Dining & Billiards',
        desc: 'ARCHITECTURAL STORYTELLING · HERITAGE HOSPITALITY',
      },
      'elite-darbar': {
        bg: '#231317',
        accent: '#D8B077',
        heading: 'Darbar Sky Lounge',
        sub: 'Rooftop Dining · Evening Ambience',
        desc: 'ROYAL ROOFTOP AESTHETICS · ANIMATED STORIES',
      },
      'elite-hunky-dory': {
        bg: '#1E2D24',
        accent: '#E7CBA4',
        heading: 'Hunky Dory',
        sub: 'Dalhousie Hills by Elite',
        desc: 'DESTINATION RESORT · TRAVEL & TOURISM',
      },
      'elite-jhotwara': {
        bg: '#3A1014',
        accent: '#E7CBA4',
        heading: "The Elite's",
        sub: 'Jhotwara · Hotel & Banquets',
        desc: 'BANQUET PROMOTION · ACCOMMODATION SUITES',
      },
    };
    const spec = map[artworkKey];
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <rect width="600" height="450" fill={spec.bg} />
        <rect x="28" y="28" width="544" height="394" fill="none" stroke="#A3713E" strokeWidth="1.4" />
        <path d="M180 356 V176 A120 112 0 0 1 420 176 V356 Z" fill="#FFFFFF" fillOpacity="0.04" stroke="#A3713E" strokeOpacity="0.55" />
        <text x="300" y="182" textAnchor="middle" fill={spec.accent} fontFamily="'Playfair Display', Georgia, serif" fontSize="34" fontWeight="600">
          {spec.heading}
        </text>
        <text x="300" y="220" textAnchor="middle" fill="#A3713E" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="20">
          {spec.sub}
        </text>
        <line x1="190" y1="248" x2="410" y2="248" stroke="#A3713E" strokeOpacity="0.6" />
        <text x="300" y="282" textAnchor="middle" fill="#F7EFE2" fontFamily="'Montserrat', sans-serif" fontSize="11" letterSpacing="1.6">
          {spec.desc}
        </text>
        {assetLabel && (
          <text x="300" y="402" textAnchor="middle" fill={spec.accent} fillOpacity="0.7" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Original creative slot: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (artworkKey === 'hangrr-suit') {
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <rect width="600" height="450" fill="#FBF6EE" />
        <rect x="20" y="20" width="560" height="410" fill="#EFE0C9" fillOpacity="0.45" stroke="#A3713E" strokeWidth="1.2" />
        {/* 3 Instagram Panel Representation: Post / Profile Grid / Explore */}
        {[
          { x: 42, title: 'INSTAGRAM POST', sub: 'Tailored Fit Storytelling' },
          { x: 218, title: 'PROFILE GRID', sub: '3×3 Menswear Rhythm' },
          { x: 394, title: 'EXPLORE PAGE', sub: 'Visual Contrast Hook' },
        ].map((pane, idx) => (
          <g key={pane.title}>
            <rect x={pane.x} y="56" width="164" height="316" fill="#FFFFFF" stroke="#3A1014" strokeOpacity="0.25" strokeWidth="1.2" />
            <rect x={pane.x + 12} y="68" width="140" height="22" fill="#3A1014" />
            <text x={pane.x + 82} y="83" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="8.5" fontWeight="700" letterSpacing="1">
              {pane.title}
            </text>
            {idx === 1 ? (
              <g>
                {[0, 1, 2].map((r) =>
                  [0, 1, 2].map((c) => (
                    <rect
                      key={`${r}-${c}`}
                      x={pane.x + 16 + c * 46}
                      y={104 + r * 54}
                      width="40"
                      height="46"
                      fill={(r + c) % 2 === 0 ? '#23201E' : '#E7CBA4'}
                      stroke="#A3713E"
                      strokeWidth="0.6"
                    />
                  )),
                )}
              </g>
            ) : (
              <g>
                <rect x={pane.x + 16} y="106" width="132" height="172" fill={idx === 0 ? '#23201E' : '#3A1014'} />
                <text x={pane.x + 82} y="186" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="15">
                  HANGRR
                </text>
                <text x={pane.x + 82} y="208" textAnchor="middle" fill="#F7EFE2" fontFamily="'Montserrat', sans-serif" fontSize="9" letterSpacing="1.6">
                  MODERN TAILORING
                </text>
              </g>
            )}
            <text x={pane.x + 82} y="346" textAnchor="middle" fill="#422515" fontFamily="'Montserrat', sans-serif" fontSize="9.5" fontWeight="600">
              {pane.sub}
            </text>
          </g>
        ))}
        <text x="300" y="408" textAnchor="middle" fill="#5C3924" fontFamily="'Montserrat', sans-serif" fontSize="10" fontWeight="600">
          HANGRR INDIA · {assetLabel ?? 'hangr.webp'}
        </text>
      </svg>
    );
  }

  if (artworkKey === 'lyef-wellness') {
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <defs>
          <radialGradient id="lyef-radial" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#264C37" />
            <stop offset="100%" stopColor="#0C1711" />
          </radialGradient>
        </defs>
        <rect width="600" height="450" fill="url(#lyef-radial)" />
        <rect x="24" y="24" width="552" height="402" fill="none" stroke="#C79B4B" strokeOpacity="0.65" strokeWidth="1.3" />
        {/* Stylized bottle silhouette */}
        <rect x="266" y="128" width="68" height="24" rx="4" fill="#C79B4B" />
        <rect x="244" y="152" width="112" height="176" rx="14" fill="#14291E" stroke="#C79B4B" strokeWidth="2" />
        <text x="300" y="218" textAnchor="middle" fill="#C79B4B" fontFamily="'Playfair Display', Georgia, serif" fontSize="19" fontWeight="600">
          LYEF
        </text>
        <text x="300" y="240" textAnchor="middle" fill="#F3EAD8" fontFamily="'Montserrat', sans-serif" fontSize="9.5" letterSpacing="1.6">
          META RE:BALANCE
        </text>
        <text x="300" y="88" textAnchor="middle" fill="#F3EAD8" fontFamily="'Playfair Display', Georgia, serif" fontSize="27" fontWeight="600">
          Nature Meets <tspan fontStyle="italic" fill="#C79B4B">Modern Wellness</tspan>
        </text>
        <text x="300" y="368" textAnchor="middle" fill="#C79B4B" fontFamily="'Montserrat', sans-serif" fontSize="10.5" letterSpacing="1.8">
          TELL-A-TALE STUDIOS COLLABORATION
        </text>
        {assetLabel && (
          <text x="300" y="402" textAnchor="middle" fill="#F3EAD8" fillOpacity="0.68" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Original creative slot: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (artworkKey === 'pav-bhaji-cover') {
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <defs>
          <radialGradient id="bhaji-warm" cx="50%" cy="56%" r="54%">
            <stop offset="0%" stopColor="#9E3B1D" />
            <stop offset="100%" stopColor="#2A120A" />
          </radialGradient>
        </defs>
        <rect width="600" height="450" fill="url(#bhaji-warm)" />
        <rect x="24" y="24" width="552" height="402" fill="none" stroke="#E7CBA4" strokeOpacity="0.55" strokeWidth="1.2" />
        {/* Warm Plated Dish Frame */}
        <circle cx="246" cy="266" r="96" fill="#B5381A" stroke="#E7CBA4" strokeWidth="2.4" />
        <rect x="224" y="244" width="44" height="44" rx="4" fill="#F3C969" />
        <rect x="358" y="218" width="96" height="84" rx="12" fill="#D99B4E" stroke="#F7EFE2" strokeWidth="1.8" />
        <line x1="364" y1="260" x2="448" y2="260" stroke="#7A4419" strokeWidth="2" />
        <text x="300" y="88" textAnchor="middle" fill="#F7EFE2" fontFamily="'Playfair Display', Georgia, serif" fontSize="30" fontWeight="600">
          From Ingredients to <tspan fontStyle="italic" fill="#F3C969">Appetite</tspan>
        </text>
        <text x="300" y="122" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="11" letterSpacing="2">
          INSTAGRAM CAROUSEL COVER · PAV BHAJI
        </text>
        {assetLabel && (
          <text x="300" y="404" textAnchor="middle" fill="#F7EFE2" fillOpacity="0.72" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Original creative slot: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (artworkKey === 'frohes-diwali') {
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <defs>
          <radialGradient id="diya-glow" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#E09F3E" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2E0B10" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="600" height="450" fill="url(#diya-glow)" />
        <circle cx="300" cy="240" r="142" fill="none" stroke="#E09F3E" strokeOpacity="0.4" strokeDasharray="6 6" />
        <circle cx="300" cy="240" r="108" fill="none" stroke="#E7CBA4" strokeOpacity="0.55" />
        {/* Stylized clay diya & flame */}
        <path d="M236 272 Q300 326 364 272 Z" fill="#9E2A2B" stroke="#E09F3E" strokeWidth="1.5" />
        <path d="M300 182 Q322 222 300 256 Q278 222 300 182 Z" fill="#F5CB5C" />
        <text x="300" y="96" textAnchor="middle" fill="#F7EFE2" fontFamily="'Playfair Display', Georgia, serif" fontSize="34" fontWeight="600">
          Frohes <tspan fontStyle="italic" fill="#F5CB5C">Diwali</tspan>
        </text>
        <text x="300" y="130" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="11" letterSpacing="2">
          ONE FESTIVAL, MANY LANGUAGES
        </text>
        {assetLabel && (
          <text x="300" y="408" textAnchor="middle" fill="#E7CBA4" fillOpacity="0.72" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Original creative slot: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (artworkKey === 'mood-dark-luxury' || artworkKey === 'mood-cinematic-fb' || artworkKey === 'mood-editorial-restaurant') {
    const themes: Record<string, { bg: string; swatches: string[]; heading: string; sub: string }> = {
      'mood-dark-luxury': {
        bg: '#262B1E',
        swatches: ['#3A422B', '#A3713E', '#231D19', '#E6D6BC'],
        heading: 'Dark Luxury Dining',
        sub: 'OLIVE GREEN · MUTED GOLD · ARCHITECTURAL PLATING',
      },
      'mood-cinematic-fb': {
        bg: '#2B180E',
        swatches: ['#C77D32', '#E5B26E', '#3E2214', '#1E110A'],
        heading: 'Cinematic Food & Beverage',
        sub: 'WARM AMBER · COCKTAILS · RESTAURANT ATMOSPHERE',
      },
      'mood-editorial-restaurant': {
        bg: '#381014',
        swatches: ['#4E141A', '#1C3628', '#F3EAE0', '#281813'],
        heading: 'Editorial Restaurant',
        sub: 'DEEP BURGUNDY · FOREST GREEN · MINIMAL COMPOSITIONS',
      },
    };
    const cfg = themes[artworkKey];
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <rect width="600" height="450" fill={cfg.bg} />
        <rect x="26" y="26" width="548" height="398" fill="none" stroke="#E7CBA4" strokeOpacity="0.45" />
        <text x="300" y="138" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontSize="31" fontWeight="600">
          {cfg.heading}
        </text>
        <text x="300" y="172" textAnchor="middle" fill="#F7EFE2" fontFamily="'Montserrat', sans-serif" fontSize="10.5" letterSpacing="1.8">
          {cfg.sub}
        </text>
        {cfg.swatches.map((hex, i) => (
          <g key={hex}>
            <rect x={126 + i * 92} y="218" width="72" height="72" fill={hex} stroke="#E7CBA4" strokeOpacity="0.45" />
            <text x={162 + i * 92} y="312" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="10">
              {hex}
            </text>
          </g>
        ))}
        {assetLabel && (
          <text x="300" y="398" textAnchor="middle" fill="#E7CBA4" fillOpacity="0.72" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Visual Research Slot: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (artworkKey === 'reel-home-craves' || artworkKey === 'reel-s-lounge') {
    const isHome = artworkKey === 'reel-home-craves';
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <rect width="600" height="450" fill="#23120B" />
        {/* Dual vertical reel phone framing centered cleanly */}
        <rect x="200" y="28" width="200" height="394" rx="18" fill={isHome ? '#3A1014' : '#1E2D24'} stroke="#A3713E" strokeWidth="2" />
        <text x="300" y="140" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="10" letterSpacing="2">
          9:16 VERTICAL REEL
        </text>
        <text x="300" y="204" textAnchor="middle" fill="#F7EFE2" fontFamily="'Playfair Display', Georgia, serif" fontSize="24" fontWeight="600">
          {isHome ? 'Home Craves' : 'The S Lounge'}
        </text>
        <text x="300" y="232" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="15">
          {isHome ? 'Interactive Menu Concept' : 'by Swagath · Dining'}
        </text>
        {assetLabel && (
          <text x="300" y="388" textAnchor="middle" fill="#E7CBA4" fillOpacity="0.75" fontFamily="'Montserrat', sans-serif" fontSize="9.5">
            {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  if (
    artworkKey === 'aurana-luxury' ||
    artworkKey === 'brew-bite-cafe' ||
    artworkKey === 'nexora-ecommerce' ||
    artworkKey === 'aurelle-fashion' ||
    artworkKey === 'campus-pulse-ai'
  ) {
    const conceptSpecs: Record<
      string,
      { bg: string; title: string; sub: string; tag: string }
    > = {
      'aurana-luxury': {
        bg: '#2F1D14',
        title: 'AURANA Botanical',
        sub: 'Amber Skincare Concept',
        tag: 'SELF-INITIATED CONCEPT PROJECT',
      },
      'brew-bite-cafe': {
        bg: '#311B0E',
        title: 'Brew & Bite',
        sub: 'Artisan Café & Local Social',
        tag: 'SELF-INITIATED CONCEPT PROJECT',
      },
      'nexora-ecommerce': {
        bg: '#1E1A18',
        title: 'NEXORA Commerce',
        sub: 'Storefront UI & Funnel',
        tag: 'SELF-INITIATED CONCEPT PROJECT',
      },
      'aurelle-fashion': {
        bg: '#3A1014',
        title: 'AURELLE',
        sub: 'Luxury Fashion Editorial',
        tag: 'SELF-INITIATED CONCEPT PROJECT',
      },
      'campus-pulse-ai': {
        bg: '#211915',
        title: 'Campus Pulse AI',
        sub: 'Smart College Management UI',
        tag: 'SELF-INITIATED CONCEPT · MERN & AI',
      },
    };
    const spec = conceptSpecs[artworkKey];
    return (
      <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
        <rect width="600" height="450" fill={spec.bg} />
        <rect x="24" y="24" width="552" height="402" fill="none" stroke="#A3713E" strokeWidth="1.4" />
        <text x="300" y="148" textAnchor="middle" fill="#A3713E" fontFamily="'Montserrat', sans-serif" fontSize="10.5" letterSpacing="2.2">
          {spec.tag}
        </text>
        <text x="300" y="218" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontSize="34" fontWeight="600">
          {spec.title}
        </text>
        <text x="300" y="254" textAnchor="middle" fill="#F7EFE2" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="20">
          {spec.sub}
        </text>
        {assetLabel && (
          <text x="300" y="402" textAnchor="middle" fill="#E7CBA4" fillOpacity="0.72" fontFamily="'Montserrat', sans-serif" fontSize="10">
            Visual asset: {assetLabel}
          </text>
        )}
      </svg>
    );
  }

  // portfolio-folio / portfolio-hero
  return (
    <svg viewBox="0 0 600 450" className="h-full w-full select-none" role="img" aria-label={title}>
      <BlockPrintPatternDefs id="proj-art-portfolio" />
      <rect width="600" height="450" fill="#EFE0C9" />
      <rect x="20" y="20" width="560" height="410" fill="#F7EFE2" stroke="#A3713E" strokeWidth="1.4" />
      <ellipse cx="375" cy="378" rx="145" ry="18" fill="#311B0E" fillOpacity="0.16" />
      <rect x="242" y="54" width="26" height="320" rx="6" fill="#311B0E" />
      <rect x="242" y="96" width="26" height="4" fill="#A3713E" />
      <rect x="242" y="212" width="26" height="4" fill="#A3713E" />
      <rect x="242" y="328" width="26" height="4" fill="#A3713E" />
      <rect x="466" y="64" width="12" height="300" fill="#E7CBA4" stroke="#A3713E" strokeWidth="1" />
      <rect x="260" y="54" width="210" height="320" fill="#3A1014" stroke="#A3713E" strokeWidth="1.8" />
      <path d="M298 258 V162 A67 67 0 0 1 432 162 V258 Z" fill="url(#proj-art-portfolio)" stroke="#A3713E" strokeWidth="2.5" />
      <circle cx="365" cy="316" r="24" fill="#3A1014" stroke="#A3713E" strokeWidth="1.4" />
      <text x="365" y="324" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="22">
        SS
      </text>
      <text x="52" y="144" fill="#5C3924" fontFamily="'Montserrat', sans-serif" fontWeight="600" fontSize="11" letterSpacing="1.8">
        LIVE WORKSPACE BUILD
      </text>
      <text x="52" y="188" fill="#3A1014" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600" fontSize="28">
        The Social
      </text>
      <text x="52" y="222" fill="#3A1014" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="28">
        Edit
      </text>
      <line x1="52" y1="244" x2="156" y2="244" stroke="#A3713E" strokeWidth="1.5" />
      <rect x="52" y="268" width="124" height="36" fill="#3A1014" />
      <text x="114" y="291" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontWeight="600" fontSize="11">
        3D FOLIO APP
      </text>
    </svg>
  );
}

/**
 * Resolves uploaded files seamlessly from `src/assets/uploads/` when present,
 * preserving natural uncropped proportions (object-contain so text/logos are never clipped).
 */
export function ProjectCoverMedia({
  project,
  className = '',
  hoverZoom = false,
  eager = false,
}: {
  project: Pick<
    ProjectCaseStudy,
    'title' | 'coverImageUrl' | 'coverAssetFileName' | 'coverAlt' | 'coverArtworkKey'
  >;
  className?: string;
  hoverZoom?: boolean;
  eager?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const uploaded = resolveUploadedAsset(project.coverAssetFileName);
  const activeUrl = uploaded.url ?? project.coverImageUrl;

  if (activeUrl && !imgError) {
    return (
      <img
        src={activeUrl}
        alt={project.coverAlt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setImgError(true)}
        className={`h-full w-full object-contain ${
          hoverZoom
            ? 'transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]'
            : ''
        } ${className}`}
      />
    );
  }

  return (
    <div
      className={`animate-masked-reveal h-full w-full overflow-hidden ${
        hoverZoom
          ? 'transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]'
          : ''
      } ${className}`}
    >
      <BespokeProjectArtwork
        artworkKey={project.coverArtworkKey}
        title={project.coverAlt}
        assetLabel={project.coverAssetFileName}
      />
    </div>
  );
}

export function GalleryItemMedia({
  item,
  className = '',
}: {
  item: ProjectGalleryItem;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const uploaded = resolveUploadedAsset(item.assetFileName);
  const activeUrl = uploaded.url ?? item.imageUrl;

  if (activeUrl && !imgError) {
    return (
      <img
        src={activeUrl}
        alt={item.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`h-full w-full object-contain ${className}`}
      />
    );
  }

  return (
    <BespokeProjectArtwork
      artworkKey={item.artworkKey ?? 'portfolio-hero'}
      title={item.title}
      assetLabel={item.assetFileName}
    />
  );
}
