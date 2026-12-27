import React from 'react';

interface MotifProps {
  className?: string;
  idSuffix?: string;
}

/**
 * Reusable Jaipur hand-block print SVG pattern: repeating four-petal flower inside an arch.
 */
export function BlockPrintPatternDefs({ id = 'jaipur-scarf-motif' }: { id?: string }) {
  return (
    <defs>
      <pattern id={id} width="64" height="76" patternUnits="userSpaceOnUse">
        <rect width="64" height="76" fill="#E7CBA4" />
        {/* Fine woven cotton texture lines */}
        <path
          d="M0 19H64 M0 38H64 M0 57H64 M16 0V76 M32 0V76 M48 0V76"
          stroke="#422515"
          strokeOpacity="0.06"
          strokeWidth="0.75"
        />
        {/* Outer Rich Wine Arch */}
        <path
          d="M11 66 V31 A21 21 0 0 1 53 31 V66 Z"
          fill="none"
          stroke="#3A1014"
          strokeWidth="2.2"
        />
        {/* Inner Antique Gold Arch */}
        <path
          d="M16 62 V31 A16 16 0 0 1 48 31 V62 Z"
          fill="none"
          stroke="#A3713E"
          strokeWidth="1.1"
        />
        {/* Four-petal flower inside arch */}
        <g transform="translate(32 42)">
          <path d="M0 -3 Q6 -11 0 -17 Q-6 -11 0 -3 Z" fill="#3A1014" />
          <path d="M0 3 Q6 11 0 17 Q-6 11 0 3 Z" fill="#3A1014" />
          <path d="M3 0 Q11 -6 17 0 Q11 6 3 0 Z" fill="#3A1014" />
          <path d="M-3 0 Q-11 -6 -17 0 Q-11 6 -3 0 Z" fill="#3A1014" />
          {/* Gold diagonal corner dots */}
          <circle cx="-9" cy="-9" r="1.5" fill="#A3713E" />
          <circle cx="9" cy="-9" r="1.5" fill="#A3713E" />
          <circle cx="-9" cy="9" r="1.5" fill="#A3713E" />
          <circle cx="9" cy="9" r="1.5" fill="#A3713E" />
          {/* Flower center */}
          <circle cx="0" cy="0" r="3" fill="#A3713E" />
        </g>
      </pattern>
    </defs>
  );
}

/**
 * Arched SS Monogram emblem used in Section 02 About Me (respecting portrait fallback rule).
 */
export function JaipurArchMonogram({ className = '' }: MotifProps) {
  return (
    <div className={`animate-portrait-arch relative mx-auto w-full max-w-[340px] ${className}`}>
      <div className="arch-frame overflow-hidden border border-[#A3713E]/60 bg-[#3A1014] p-5 shadow-lg">
        <div className="arch-frame relative overflow-hidden border border-[#E7CBA4]/35 bg-[#3A1014] px-6 py-10 text-center">
          <svg
            viewBox="0 0 280 340"
            className="mx-auto w-full max-w-[260px]"
            role="img"
            aria-label="Arched SS monogram framed with repeating Jaipur four-petal arch print"
          >
            <BlockPrintPatternDefs id="about-arch-motif" />
            {/* Inner block-print arch backdrop band */}
            <path
              d="M24 326 V140 A116 116 0 0 1 256 140 V326 Z"
              fill="url(#about-arch-motif)"
              fillOpacity="0.22"
              stroke="#A3713E"
              strokeWidth="1.5"
            />
            {/* Rich Wine inner sanctuary arch */}
            <path
              d="M44 312 V142 A96 96 0 0 1 236 142 V312 Z"
              fill="#3A1014"
              stroke="#E7CBA4"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            {/* Four-petal floral crown */}
            <g transform="translate(140 84)">
              <path d="M0 -4 Q5 -12 0 -18 Q-5 -12 0 -4 Z" fill="#E7CBA4" />
              <path d="M0 4 Q5 12 0 18 Q-5 12 0 4 Z" fill="#E7CBA4" />
              <path d="M4 0 Q12 -5 18 0 Q12 5 4 0 Z" fill="#E7CBA4" />
              <path d="M-4 0 Q-12 -5 -18 0 Q-12 5 -4 0 Z" fill="#E7CBA4" />
              <circle cx="0" cy="0" r="3.5" fill="#A3713E" />
            </g>
            {/* Embossed SS Monogram */}
            <text
              x="140"
              y="196"
              textAnchor="middle"
              fill="#E7CBA4"
              fontFamily="'Playfair Display', Georgia, serif"
              fontStyle="italic"
              fontWeight="600"
              fontSize="82"
              letterSpacing="-2"
            >
              SS
            </text>
            <line x1="88" y1="226" x2="192" y2="226" stroke="#A3713E" strokeWidth="1.5" />
            <text
              x="140"
              y="254"
              textAnchor="middle"
              fill="#E7CBA4"
              fontFamily="'Montserrat', sans-serif"
              fontWeight="600"
              fontSize="12"
              letterSpacing="3"
            >
              SHAGUN SINGHAL
            </text>
            <text
              x="140"
              y="276"
              textAnchor="middle"
              fill="#E7CBA4"
              fillOpacity="0.82"
              fontFamily="'Montserrat', sans-serif"
              fontWeight="500"
              fontSize="11"
              letterSpacing="2"
            >
              JAIPUR · INDIA
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * 4:5 Bespoke Vector Artwork for the 5-Slide Instagram Styling Carousel.
 */
export function CarouselSlideIllustration({
  sceneType,
  headline,
}: {
  sceneType: 'cover' | 'office' | 'coffee' | 'dinner' | 'save';
  headline: string;
}) {
  const patternId = `carousel-motif-${sceneType}`;
  return (
    <svg
      viewBox="0 0 400 500"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Illustrated 4:5 Instagram slide for ${headline}`}
    >
      <BlockPrintPatternDefs id={patternId} />
      {/* Warm paper backdrop */}
      <rect width="400" height="500" fill="#F7EFE2" />
      <rect x="16" y="16" width="368" height="468" fill="none" stroke="#A3713E" strokeWidth="1.2" />

      {sceneType === 'cover' && (
        <g>
          {/* Arched block-print scarf draped diagonally */}
          <path
            d="M46 420 V190 A154 154 0 0 1 354 190 V420 Z"
            fill="#EFE0C9"
            stroke="#A3713E"
            strokeWidth="1.5"
          />
          <path
            d="M72 410 V195 A128 128 0 0 1 328 195 V410 Z"
            fill={`url(#${patternId})`}
            stroke="#3A1014"
            strokeWidth="3"
          />
          {/* Rich Wine editorial banner */}
          <rect x="44" y="348" width="312" height="92" fill="#3A1014" />
          <text
            x="200"
            y="386"
            textAnchor="middle"
            fill="#E7CBA4"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="24"
            fontWeight="600"
          >
            One scarf.
          </text>
          <text
            x="200"
            y="418"
            textAnchor="middle"
            fill="#E7CBA4"
            fontFamily="'Playfair Display', Georgia, serif"
            fontStyle="italic"
            fontSize="24"
            fontWeight="600"
          >
            Three plans.
          </text>
        </g>
      )}

      {sceneType === 'office' && (
        <g>
          {/* Crisp neutral shirt silhouette */}
          <path d="M52 465 L92 220 L150 185 L200 228 L250 185 L308 220 L348 465 Z" fill="#FBF6EE" stroke="#422515" strokeWidth="2" />
          {/* Shirt collar */}
          <path d="M150 185 L178 248 L200 228 L222 248 L250 185" fill="#EFE0C9" stroke="#422515" strokeWidth="1.5" />
          {/* Sunlit window shadow framing */}
          <path d="M68 380 V180 A132 132 0 0 1 332 180 V380" fill="none" stroke="#A3713E" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Loose neck knot in block-print scarf */}
          <path
            d="M158 205 Q200 250 242 205 L234 252 Q200 278 166 252 Z"
            fill={`url(#${patternId})`}
            stroke="#3A1014"
            strokeWidth="2.5"
          />
          <circle cx="200" cy="248" r="14" fill={`url(#${patternId})`} stroke="#3A1014" strokeWidth="2.5" />
          <path d="M192 258 L168 354 L198 362 L205 262 Z" fill={`url(#${patternId})`} stroke="#3A1014" strokeWidth="2.5" />
          <path d="M206 258 L216 338 L244 330 L214 254 Z" fill={`url(#${patternId})`} stroke="#3A1014" strokeWidth="2.5" />
          {/* Time tag */}
          <rect x="44" y="44" width="140" height="36" fill="#3A1014" />
          <text x="114" y="67" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="13" fontWeight="600">
            9 AM · WORK
          </text>
        </g>
      )}

      {sceneType === 'coffee' && (
        <g>
          {/* Café marble/wood table arc */}
          <path d="M40 430 H360" stroke="#422515" strokeWidth="2" />
          {/* Structured leather tote bag */}
          <path d="M108 210 Q108 118 200 118 Q292 118 292 210" fill="none" stroke="#422515" strokeWidth="10" strokeLinecap="round" />
          <rect x="92" y="210" width="216" height="218" rx="12" fill="#422515" />
          <rect x="108" y="226" width="184" height="186" rx="6" fill="none" stroke="#A3713E" strokeWidth="1.2" />
          {/* Block-print scarf knotted on the tote handle */}
          <path d="M104 205 L146 218 L122 308 L92 292 Z" fill={`url(#${patternId})`} stroke="#3A1014" strokeWidth="2.5" />
          <path d="M128 212 L154 278 L180 264 L142 204 Z" fill={`url(#${patternId})`} stroke="#3A1014" strokeWidth="2.5" />
          <ellipse cx="122" cy="208" rx="22" ry="15" fill={`url(#${patternId})`} stroke="#3A1014" strokeWidth="2.5" />
          {/* Iced coffee glass beside tote */}
          <path d="M294 316 L346 316 L338 428 L302 428 Z" fill="#EFE0C9" stroke="#422515" strokeWidth="2" />
          <path d="M297 346 L343 346 L338 428 L302 428 Z" fill="#A3713E" fillOpacity="0.45" />
          <line x1="322" y1="274" x2="316" y2="346" stroke="#3A1014" strokeWidth="3" />
          {/* Time tag */}
          <rect x="44" y="44" width="144" height="36" fill="#3A1014" />
          <text x="116" y="67" textAnchor="middle" fill="#E7CBA4" fontFamily="'Montserrat', sans-serif" fontSize="13" fontWeight="600">
            4 PM · COFFEE
          </text>
        </g>
      )}

      {sceneType === 'dinner' && (
        <g>
          {/* Warm evening wine backdrop inside arch */}
          <path d="M46 456 V190 A154 154 0 0 1 354 190 V456 Z" fill="#3A1014" />
          {/* Minimal silhouette head + low chignon/ponytail */}
          <circle cx="200" cy="186" r="64" fill="#E7CBA4" fillOpacity="0.22" stroke="#E7CBA4" strokeWidth="1.5" />
          <circle cx="200" cy="244" r="24" fill="#422515" stroke="#E7CBA4" strokeWidth="1.5" />
          {/* Block-print scarf woven as hair ribbon with trailing tails */}
          <path d="M168 232 Q200 264 232 232 Q226 266 200 272 Q174 266 168 232 Z" fill={`url(#${patternId})`} stroke="#E7CBA4" strokeWidth="2" />
          <path d="M192 264 L148 394 L182 406 L204 268 Z" fill={`url(#${patternId})`} stroke="#E7CBA4" strokeWidth="2" />
          <path d="M206 264 L244 384 L212 396 L198 268 Z" fill={`url(#${patternId})`} stroke="#E7CBA4" strokeWidth="2" />
          {/* Warm candlelight stars */}
          <circle cx="110" cy="144" r="4" fill="#E7CBA4" />
          <circle cx="290" cy="160" r="3" fill="#A3713E" />
          {/* Time tag */}
          <rect x="44" y="44" width="144" height="36" fill="#E7CBA4" />
          <text x="116" y="67" textAnchor="middle" fill="#3A1014" fontFamily="'Montserrat', sans-serif" fontSize="13" fontWeight="700">
            8 PM · DINNER
          </text>
        </g>
      )}

      {sceneType === 'save' && (
        <g>
          {/* Three mini arch panels summarizing the 3 stops */}
          {[
            { x: 42, label: '9 AM', sub: 'Work' },
            { x: 148, label: '4 PM', sub: 'Café' },
            { x: 254, label: '8 PM', sub: 'Dinner' },
          ].map((item) => (
            <g key={item.label}>
              <path
                d={`M${item.x} 290 V135 A52 52 0 0 1 ${item.x + 104} 135 V290 Z`}
                fill={`url(#${patternId})`}
                stroke="#3A1014"
                strokeWidth="2"
              />
              <rect x={item.x + 12} y="246" width="80" height="34" fill="#3A1014" />
              <text
                x={item.x + 52}
                y="268"
                textAnchor="middle"
                fill="#E7CBA4"
                fontFamily="'Montserrat', sans-serif"
                fontSize="12"
                fontWeight="600"
              >
                {item.label} · {item.sub}
              </text>
            </g>
          ))}
          <rect x="42" y="328" width="316" height="114" fill="#3A1014" />
          <text
            x="200"
            y="374"
            textAnchor="middle"
            fill="#E7CBA4"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="21"
            fontWeight="600"
          >
            Save this for your next
          </text>
          <text
            x="200"
            y="406"
            textAnchor="middle"
            fill="#E7CBA4"
            fontFamily="'Playfair Display', Georgia, serif"
            fontStyle="italic"
            fontSize="23"
            fontWeight="600"
          >
            outfit repeat.
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * Companion 4:5 Instagram posts (Print-Detail & Styling Question).
 */
export function CompanionPostIllustration({ variant }: { variant: 'print-detail' | 'styling-question' }) {
  const pid = `companion-motif-${variant}`;
  if (variant === 'print-detail') {
    return (
      <svg
        viewBox="0 0 400 500"
        className="h-full w-full select-none"
        role="img"
        aria-label="Macro Jaipur four-petal arch hand-block print detail illustration"
      >
        <BlockPrintPatternDefs id={pid} />
        <rect width="400" height="500" fill="#E7CBA4" />
        <rect x="14" y="14" width="372" height="472" fill={`url(#${pid})`} stroke="#3A1014" strokeWidth="3" />
        {/* Enlarged hero arch focal block */}
        <path
          d="M84 420 V192 A116 116 0 0 1 316 192 V420 Z"
          fill="#F7EFE2"
          stroke="#3A1014"
          strokeWidth="4"
        />
        <path
          d="M104 402 V194 A96 96 0 0 1 296 194 V402 Z"
          fill="none"
          stroke="#A3713E"
          strokeWidth="2"
        />
        {/* Large carved woodblock flower */}
        <g transform="translate(200 245) scale(3.1)">
          <path d="M0 -3 Q6 -11 0 -17 Q-6 -11 0 -3 Z" fill="#3A1014" />
          <path d="M0 3 Q6 11 0 17 Q-6 11 0 3 Z" fill="#3A1014" />
          <path d="M3 0 Q11 -6 17 0 Q11 6 3 0 Z" fill="#3A1014" />
          <path d="M-3 0 Q-11 -6 -17 0 Q-11 6 -3 0 Z" fill="#3A1014" />
          <circle cx="-10" cy="-10" r="1.5" fill="#A3713E" />
          <circle cx="10" cy="-10" r="1.5" fill="#A3713E" />
          <circle cx="-10" cy="10" r="1.5" fill="#A3713E" />
          <circle cx="10" cy="10" r="1.5" fill="#A3713E" />
          <circle cx="0" cy="0" r="3" fill="#A3713E" />
        </g>
        <rect x="84" y="370" width="232" height="50" fill="#3A1014" />
        <text x="200" y="401" textAnchor="middle" fill="#E7CBA4" fontFamily="'Playfair Display', Georgia, serif" fontSize="18">
          Jaipur Block-Print Study
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 500"
      className="h-full w-full select-none"
      role="img"
      aria-label="Editorial styling question card asking how followers wear printed scarves on weekdays"
    >
      <BlockPrintPatternDefs id={pid} />
      <rect width="400" height="500" fill="#3A1014" />
      <path
        d="M36 456 V194 A164 164 0 0 1 364 194 V456 Z"
        fill="#F7EFE2"
        stroke="#A3713E"
        strokeWidth="2.5"
      />
      {/* Top scarf swatch band */}
      <path d="M62 162 A138 138 0 0 1 338 162 Z" fill={`url(#${pid})`} stroke="#3A1014" strokeWidth="2" />
      <text x="200" y="218" textAnchor="middle" fill="#422515" fontFamily="'Montserrat', sans-serif" fontSize="12" fontWeight="600" letterSpacing="2">
        TUESDAY QUESTION
      </text>
      <text x="200" y="266" textAnchor="middle" fill="#3A1014" fontFamily="'Playfair Display', Georgia, serif" fontSize="27" fontWeight="600">
        How do you style a
      </text>
      <text x="200" y="302" textAnchor="middle" fill="#3A1014" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="27" fontWeight="600">
        printed scarf
      </text>
      <text x="200" y="338" textAnchor="middle" fill="#3A1014" fontFamily="'Playfair Display', Georgia, serif" fontSize="27" fontWeight="600">
        on a workday?
      </text>
      <line x1="120" y1="364" x2="280" y2="364" stroke="#A3713E" strokeWidth="1.5" />
      <text x="200" y="396" textAnchor="middle" fill="#422515" fontFamily="'Montserrat', sans-serif" fontSize="13" fontWeight="500">
        Collar knot · Tote tie · Weekend only
      </text>
      <text x="200" y="424" textAnchor="middle" fill="#3A1014" fontFamily="'Montserrat', sans-serif" fontSize="12" fontWeight="700">
        COMMENT YOUR GO-TO MOVE
      </text>
    </svg>
  );
}
