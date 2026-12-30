import type React from 'react';

export type FolderTone = 'wine' | 'espresso' | 'ivory';

export const FOLDER_TONES: Record<FolderTone, [string, string, string, string, string, string]> = {
  wine: ['#822C39', '#590F1D', '#400813', '#FAEBD6', '#E5B76D', '#400C14'],
  espresso: ['#62463B', '#412D28', '#2F1D19', '#FFF0DB', '#E3B87D', '#341B17'],
  ivory: ['#FFF8EC', '#F9ECD9', '#F1DEC1', '#561822', '#9A6934', '#591321'],
};

function approxWidth(s: string): number {
  return [...s].reduce(
    (n, c) =>
      n + (/[jlI.,'’i !:·|]/.test(c) ? 0.32 : /[mwMW@%&]/.test(c) ? 0.96 : /[A-Z]/.test(c) ? 0.75 : 0.555),
    0,
  );
}

/**
 * Wraps the project title cleanly into balanced editorial lines sized for the
 * Playfair Display wordmark column on the left face of the folder.
 */
export function computeFolderTitleLayout(title: string): { rows: string[]; size: number } {
  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) return { rows: ['Untitled'], size: 54 };

  const words = cleanTitle.split(/\s+/);
  const rows: string[] = [];
  const maxUnits = cleanTitle.length > 34 ? 9.6 : cleanTitle.length > 22 ? 8.1 : 6.94;
  let line = '';

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && approxWidth(next) > maxUnits) {
      rows.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) rows.push(line);

  // Merge tail if overly fragmented (keeps <= 4 balanced lines)
  while (rows.length > 4) {
    const last = rows.pop()!;
    rows[rows.length - 1] = `${rows[rows.length - 1]} ${last}`;
  }

  const maxRowUnits = Math.max(1, ...rows.map(approxWidth));
  const size = Math.min(
    68,
    Math.floor(378 / maxRowUnits),
    Math.floor(227 / Math.max(1, rows.length) / 1.12),
  );
  return { rows, size: Math.max(18, size) };
}

/** Deterministic tone selector keyed by stable project id/slug so order changes keep card identity. */
export function getFolderToneForProject(idOrSlug: string, category?: string): FolderTone {
  const key = `${idOrSlug}::${category ?? ''}`.toLowerCase();
  if (
    /spa-and-wellness|the-beige-edit|zero-wood|ivory|house-of-aks|pranmaya|aurana/.test(key)
  ) {
    return 'ivory';
  }
  if (
    /maaza|omasra|sonatura|sana-barreja|shanti|koashee|amit-aggarwal|image-editing|campus-pulse|photoshop|illustrator|coreldraw|snackezy|dark|espresso/.test(
      key,
    )
  ) {
    return 'espresso';
  }
  if (
    /vilasa|frosted-edge|languages|the-world-speaks|swarn-mahal|darbar|kurki|hunky-dory|elites|meeoow|revora|mobile-photography|at-the-pass|after-hours|the-velvet-booth|dinner-light|the-roast-room|home-craves-menu|the-s-lounge-dining|the-colony-and-co-cocktails/.test(
      key,
    )
  ) {
    return 'wine';
  }
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const palette: FolderTone[] = ['wine', 'espresso', 'ivory'];
  return palette[hash % palette.length];
}

export function parseAspectRatioHint(hint?: string | null): number {
  if (!hint) return 1;
  const parts = hint.split(':').map((n) => Number(n.trim()));
  if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1]) && parts[0] > 0 && parts[1] > 0) {
    return parts[0] / parts[1];
  }
  return 1;
}

export interface RenderFolderOptions {
  uid: string;
  title: string;
  category: string;
  src?: string;
  ratio?: number;
  tone?: FolderTone;
  tabMeta?: string;
  previews?: string[];
  /** When true, leaves the pinned print interior transparent so an HTML media layer (e.g. video) sits aligned inside. */
  hasOverlayMedia?: boolean;
  onError?: () => void;
}

export interface PrintBoxGeometry {
  cx: number;
  cy: number;
  w: number;
  h: number;
  rotateDeg: number;
}

/** Shared geometry for positioning the pinned print and any aligned HTML video/scrub overlay. */
export function computePinnedPrintGeometry(ratio = 1): PrintBoxGeometry {
  const ar = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  const w = Math.round(Math.min(395, ar * 460));
  const h = Math.round(w / ar);
  return { cx: 704, cy: 392, w, h, rotateDeg: 4 };
}

/**
 * Reusable, dependency-free SVG wordmark folder cover renderer.
 * Mirrors the exact geometry from the supplied FolderArt specification:
 *  - Burgundy (`wine`), `espresso`, or `ivory` front jacket with fine gold rule & corner mark
 *  - Gold 8-petal medallion + Playfair Display project wordmark + italic SS seal + SHAGUN SINGHAL
 *  - Uppercase Montserrat category tab with gold highlight line + layered ivory back sheets
 *  - Gold metallic paperclip pinning the angled artwork print (or nested gold arch fallback)
 *  - Optional two-sheet secondary preview fan (`ss-fan-0`, `ss-fan-1`)
 */
export function renderFolder(h: typeof React.createElement, options: RenderFolderOptions): React.ReactElement {
  const {
    uid,
    title,
    category,
    src,
    ratio = 1,
    tone = 'wine',
    tabMeta,
    previews = [],
    hasOverlayMedia = false,
    onError,
  } = options;

  const id = `ssf${String(uid).replace(/[^A-Za-z0-9_-]/g, '')}`;
  const [light, mid, dark, ink, foil, back] = FOLDER_TONES[tone] || FOLDER_TONES.wine;
  const cream = tone === 'ivory';

  const path = (d: string, fill: string, p: Record<string, unknown> = {}) => h('path', { d, fill, ...p });
  const stroke = (d: string, c: string, w = 2, p: Record<string, unknown> = {}) =>
    path(d, 'none', { stroke: c, strokeWidth: w, ...p });
  const rect = (
    x: number,
    y: number,
    width: number,
    height: number,
    fill: string,
    rx = 0,
    p: Record<string, unknown> = {},
  ) => h('rect', { x, y, width, height, rx, fill, ...p });
  const circ = (cx: number, cy: number, r: number, fill: string, p: Record<string, unknown> = {}) =>
    h('circle', { cx, cy, r, fill, ...p });
  const g = (t: string, ...kids: React.ReactNode[]) => h('g', { transform: t }, ...kids);
  const txt = (
    x: number,
    y: number,
    label: string,
    size: number,
    clr: string,
    extra: Record<string, unknown> = {},
  ) =>
    h(
      'text',
      { x, y, fill: clr, fontFamily: 'Playfair Display, Georgia, serif', fontSize: size, ...extra },
      label,
    );
  const url = (key: string) => `url(#${id}${key})`;
  const grad = (k: string, colors: string[]) =>
    h(
      'linearGradient',
      { id: `${id}${k}`, x1: '0%', y1: '0%', x2: '98%', y2: '65%' },
      ...colors.map((a, i) => h('stop', { key: i, offset: i / (colors.length - 1), stopColor: a })),
    );

  const label = String(category || '').toUpperCase();
  const { rows, size } = computeFolderTitleLayout(title);
  const printBox = computePinnedPrintGeometry(ratio);
  const w = printBox.w;
  const H = printBox.h;
  const x = -w / 2;
  const y = -H / 2;
  const showPrintFrame = Boolean(src) || hasOverlayMedia;

  const petals = Array.from({ length: 8 }, (_, i) =>
    h('path', {
      key: i,
      d: 'M0 0 Q-10 -8 0 -20 Q10 -8 0 0',
      fill: 'none',
      stroke: foil,
      strokeWidth: 1.9,
      transform: `rotate(${45 * i})`,
    }),
  );
  const medallion = g('translate(0 0)', ...petals, circ(0, 0, 4, foil));

  const arch =
    'M-117 133 L-117 -15 C-117 -56 -85 -85 -58 -91 Q-10 -112 0 -144 Q10 -112 58 -91 C85 -85 117 -56 117 -15 L117 133 Z';
  const lines: React.ReactElement[] = [];
  for (let i = 0; i < 5; i += 1) {
    lines.push(
      stroke(arch, foil, 1.7, {
        key: i,
        transform: `scale(${1 - i * 0.075})`,
        opacity: 0.88 - i * 0.1,
      }),
    );
  }
  const empty = g('translate(704 398)', ...lines, g('scale(2.45)', medallion));

  const fan = previews.slice(0, 2).map((u, i) =>
    h(
      'g',
      { key: `fan${i}`, className: `ss-fan ss-fan-${i}` },
      rect(-154, -194, 308, 388, '#FFFAF1', 4, { stroke: '#BEA886', strokeWidth: 2 }),
      h('image', {
        x: -145,
        y: -185,
        width: 290,
        height: 370,
        href: u,
        preserveAspectRatio: 'xMidYMid meet',
        onError: (e: React.SyntheticEvent<SVGImageElement>) => {
          const parent = e.currentTarget.parentNode as SVGGElement | null;
          if (parent) parent.style.visibility = 'hidden';
        },
      }),
    ),
  );

  const artwork = g(
    `translate(${printBox.cx} ${printBox.cy}) rotate(${printBox.rotateDeg})`,
    g(
      'rotate(-9)',
      rect(x - 13, y - 8, w + 34, H + 35, '#210F0A', 3, { opacity: 0.17 }),
      rect(x - 17, y - 16, w + 34, H + 32, '#D1AE85', 3),
      rect(x - 14, y - 14, w + 28, H + 28, '#FFF2DE', 2),
    ),
    rect(x - 7, y - 4, w + 32, H + 38, '#260E08', 6, { opacity: 0.14 }),
    rect(x - 11, y - 9, w + 34, H + 36, '#260E08', 6, { opacity: 0.15 }),
    rect(x - 16, y - 16, w + 32, H + 32, '#FFFAF1', 3),
    rect(x - 3, y - 3, w + 6, H + 6, 'none', 0, { stroke: '#C6AD88', strokeWidth: 1.2 }),
    src
      ? h('image', {
          x,
          y,
          width: w,
          height: H,
          href: src,
          preserveAspectRatio: 'xMidYMid meet',
          onError,
        })
      : hasOverlayMedia
        ? rect(x, y, w, H, '#221814', 1)
        : null,
    h(
      'g',
      { transform: `translate(${x + w * 0.73} ${y - 19})` },
      h(
        'g',
        { className: 'ss-folder-clip' },
        stroke('M-4 18 V3 C-4 -17 25 -17 25 4 V37 C25 51 6 51 6 37 V7', '#2F150C', 6, {
          opacity: 0.28,
          transform: 'translate(1 2)',
        }),
        stroke('M-4 18 V3 C-4 -17 25 -17 25 4 V37 C25 51 6 51 6 37 V7', url('metal'), 4.5, {
          strokeLinecap: 'round',
        }),
      ),
    ),
  );

  return h(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      className: 'ss-folder',
      'data-ss-cover': showPrintFrame ? 'print' : 'arch',
      'data-ss-tone': tone,
      viewBox: '0 0 1000 750',
      width: '100%',
      height: '100%',
      preserveAspectRatio: 'xMidYMid meet',
      'aria-hidden': 'true',
      focusable: 'false',
      style: { display: 'block', overflow: 'hidden' },
    },
    h(
      'defs',
      null,
      grad('bg', ['#F9F1E6', '#EBDCC8', '#E2D0B7']),
      grad('panel', [light, mid, dark]),
      grad('metal', ['#946227', '#E9C680', '#BD8744', '#F7D994', '#91612D']),
      grad('tab', [cream ? '#8D3643' : mid, back]),
    ),
    rect(0, 0, 1000, 750, url('bg')),
    h('ellipse', { cx: 510, cy: 681, rx: 422, ry: 22, fill: '#422319', opacity: 0.054 }),
    rect(62, 191, 889, 503, '#512C16', 26, { opacity: 0.065 }),
    rect(64, 181, 880, 505, '#512C16', 21, { opacity: 0.108 }),
    h(
      'g',
      { className: 'ss-folder-back' },
      path(
        'M61 652 V104 Q61 78 87 78 H352 Q370 78 381 92 L412 130 Q422 141 441 141 H912 Q937 141 937 168 V652 Q937 676 914 676 H84 Q61 676 61 652Z',
        url('tab'),
      ),
      stroke('M75 154 V106 Q75 92 90 92 H348 Q361 92 370 104 L396 136', '#F3CB89', 1.6, {
        opacity: 0.54,
      }),
      txt(102, 140, label, Math.min(22, 355 / Math.max(1, label.length)), '#F5DEBC', {
        fontFamily: 'Montserrat, Arial, sans-serif',
        fontWeight: 700,
        letterSpacing: Math.min(2, 22 / Math.max(1, label.length)),
      }),
      tabMeta
        ? txt(902, 128, String(tabMeta).toUpperCase(), 16, '#6B4E42', {
            fontFamily: 'Montserrat, Arial, sans-serif',
            fontWeight: 700,
            letterSpacing: 1.6,
            textAnchor: 'end',
          })
        : null,
      g(
        'rotate(-2 491 183)',
        rect(101, 170, 800, 387, '#CFAE82', 9),
        rect(101, 173, 800, 381, '#FFF7EA', 9),
      ),
      g(
        'rotate(1.25 483 200)',
        rect(91, 185, 820, 385, '#D7B68C', 8),
        rect(91, 188, 820, 380, '#F9E9D4', 8),
      ),
      rect(84, 198, 828, 375, '#FFFCF5', 8),
      rect(70, 215, 860, 439, '#34120D', 9, { opacity: 0.21 }),
    ),
    h(
      'g',
      { className: 'ss-folder-face' },
      rect(56, 218, 888, 456, url('panel'), 19),
      rect(56, 220, 888, 456, 'none', 18, { stroke: cream ? '#BD9163' : back, strokeWidth: 2 }),
      rect(73, 235, 854, 423, 'none', 9, { stroke: foil, strokeWidth: 1.7, opacity: 0.73 }),
      stroke('M78 243 h28 M82 238 v29 M917 624 v23 h-25', foil, 2.2),
      g('translate(133 289) scale(.97)', medallion),
      stroke('M172 289 H265', foil, 1.8),
      ...rows.map((r, i) =>
        txt(110, 427 + size * 0.31 + (i - (rows.length - 1) * 0.5) * size * 1.12, r, size, ink, {
          key: `t${i}`,
          fontWeight: 700,
          letterSpacing: -0.8,
        }),
      ),
      h(
        'g',
        { className: 'ss-folder-seal', transform: 'translate(148 590)' },
        circ(0, 0, 40, 'none', { stroke: foil, strokeWidth: 1.7 }),
        circ(0, 0, 34, 'none', { stroke: foil, strokeWidth: 1 }),
        txt(-2, 11, 'SS', 33, ink, {
          fontStyle: 'italic',
          textAnchor: 'middle',
          fontWeight: 700,
          letterSpacing: -1,
        }),
      ),
      txt(205, 598, 'SHAGUN SINGHAL', 17.5, ink, {
        fontFamily: 'Montserrat, Arial, sans-serif',
        fontWeight: 700,
        letterSpacing: 2.2,
      }),
    ),
    fan.length ? g('translate(704 392)', ...fan) : null,
    h('g', { className: 'ss-folder-print' }, showPrintFrame ? artwork : empty),
  );
}
