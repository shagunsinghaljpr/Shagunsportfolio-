export type SoftwarePdfPortfolioSlug =
  | 'adobe-illustrator-portfolio'
  | 'nugget-jewels-coreldraw-portfolio'
  | 'adobe-photoshop-portfolio';

export interface SoftwarePdfChapter {
  id: string;
  label: string;
  startPage: number; // 1-based inclusive
  endPage: number; // 1-based inclusive
}

export interface SoftwarePdfDetailSection {
  id: string;
  heading: string;
  body: string;
}

export interface SoftwarePdfPageItem {
  pageNumber: number;
  label: string;
  shortLabel: string;
  previewUrl: string;
  alt: string;
}

export interface SoftwarePdfPortfolioConfig {
  slug: SoftwarePdfPortfolioSlug;
  softwareName: string;
  title: string;
  categoryLabel: string;
  subcategoryLabel?: string;
  description: string;
  overviewNote?: string;
  ctaLabel: string;
  pdfPath: string;
  downloadFilename: string;
  fileSizeLabel: string;
  dimensionsLabel: string;
  totalPages: number;
  aspectRatio: '16:9' | '1403:992' | '1403:1123';
  aspectLabel?: string;
  coverPageIndex?: number; // 0-based index into pages; defaults to 0
  chapters?: SoftwarePdfChapter[];
  skills?: string[];
  detailSections?: SoftwarePdfDetailSection[];
  toolsUsed?: string[];
  pages: SoftwarePdfPageItem[];
}

export function getSafePortfolioBaseUrl(): string {
  try {
    const envBase =
      typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL;
    if (typeof envBase === 'string' && envBase.length > 0) {
      return envBase.endsWith('/') ? envBase : `${envBase}/`;
    }
  } catch {
    // Fallback for Node.js unit test environment
  }
  return '/';
}

export function buildPortfolioAssetUrl(relativePath: string): string {
  const base = getSafePortfolioBaseUrl();
  const clean = relativePath.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function clampPortfolioPage(index: number, totalPages: number): number {
  if (totalPages <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(totalPages - 1, Math.trunc(index)));
}

export function stepPortfolioPage(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalPages: number,
): number {
  const delta = direction === 'next' ? 1 : -1;
  return clampPortfolioPage(currentIndex + delta, totalPages);
}

export function parseDirectPageInput(raw: string, totalPages: number): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed) || totalPages <= 0) return null;
  const pageNum = Number.parseInt(trimmed, 10);
  if (pageNum < 1 || pageNum > totalPages) return null;
  return pageNum - 1;
}

export function formatPortfolioPageCounter(index: number, totalPages: number): string {
  const safe = clampPortfolioPage(index, totalPages);
  return `Page ${safe + 1} of ${totalPages}`;
}

const ILLUSTRATOR_PAGES: SoftwarePdfPageItem[] = [
  {
    pageNumber: 1,
    label: 'Cover — Adobe Illustrator Portfolio',
    shortLabel: 'Cover',
    previewUrl: 'assets/portfolios/previews/illustrator/page-01.jpg',
    alt: 'Adobe Illustrator Portfolio cover featuring deep blue and teal marbled fluid artwork with translucent horizontal title band.',
  },
  {
    pageNumber: 2,
    label: 'Stickers — Character Sticker Pack',
    shortLabel: 'Stickers',
    previewUrl: 'assets/portfolios/previews/illustrator/page-02.jpg',
    alt: 'Five illustrated orange puppy character stickers in playful poses and cap with bold white die-cut outlines.',
  },
  {
    pageNumber: 3,
    label: 'Dangler — Magnum Product Dangler',
    shortLabel: 'Dangler',
    previewUrl: 'assets/portfolios/previews/illustrator/page-03.jpg',
    alt: 'Three-scale circular retail dangler layout featuring chocolate swirl backdrop and Magnum Almond, Classic, and White Almond ice cream bars.',
  },
  {
    pageNumber: 4,
    label: 'Invitation Card — Haldi Ceremony',
    shortLabel: 'Invitation',
    previewUrl: 'assets/portfolios/previews/illustrator/page-04.jpg',
    alt: 'Illustrated Haldi Ceremony wedding invitation card showing marigold garlands, bells, couple illustration inside floral wreath, and serif script.',
  },
  {
    pageNumber: 5,
    label: 'Mesh Product — Bleu de Chanel',
    shortLabel: 'Mesh Art',
    previewUrl: 'assets/portfolios/previews/illustrator/page-05.jpg',
    alt: 'Gradient mesh vector illustration of a Bleu de Chanel bottle with draped midnight satin background, wood notes, mint, and orchid.',
  },
  {
    pageNumber: 6,
    label: 'Digital Inking — Mandala Owl',
    shortLabel: 'Owl Ink',
    previewUrl: 'assets/portfolios/previews/illustrator/page-06.jpg',
    alt: 'Intricately inked mandala owl perched on a branch set inside glowing yellow circular medallions.',
  },
  {
    pageNumber: 7,
    label: 'Digital Inking — Surreal Heart & Eye',
    shortLabel: 'Heart Ink',
    previewUrl: 'assets/portfolios/previews/illustrator/page-07.jpg',
    alt: 'Bold digital inking illustration of a dripping crimson heart with surreal eye, blue wings, yellow tear, and leaves over bright green circles.',
  },
  {
    pageNumber: 8,
    label: 'Line Art — Continuous Contour Portrait',
    shortLabel: 'Line Portrait',
    previewUrl: 'assets/portfolios/previews/illustrator/page-08.jpg',
    alt: 'Minimal single-line white vector contour merging a feline profile and human face on rounded crimson squares over deep navy.',
  },
  {
    pageNumber: 9,
    label: 'Line Art — Geometric Fox Vector',
    shortLabel: 'Fox Vector',
    previewUrl: 'assets/portfolios/previews/illustrator/page-09.jpg',
    alt: 'Monochrome optical line-art fox portrait constructed from dense contoured vector strokes framed on crisp white panels.',
  },
  {
    pageNumber: 10,
    label: 'Infographics — Harry Potter Character Guides',
    shortLabel: 'Infographics',
    previewUrl: 'assets/portfolios/previews/illustrator/page-10.jpg',
    alt: 'Four vertical Harry Potter themed character infographic posters showcasing multi-column typography, portraits, and atmospheric backdrops.',
  },
  {
    pageNumber: 11,
    label: 'Packaging — Serene Glow Dieline',
    shortLabel: 'Dieline',
    previewUrl: 'assets/portfolios/previews/illustrator/page-11.jpg',
    alt: 'Flat carton packaging dieline for Serene Glow pregnancy-safe stretch mark serum with soft lilac gradients, line illustration, ingredients, and icons.',
  },
  {
    pageNumber: 12,
    label: 'Packaging Mockup — Box Pair',
    shortLabel: 'Box Mockup',
    previewUrl: 'assets/portfolios/previews/illustrator/page-12.jpg',
    alt: '3D packaging mockup showing two upright Serene Glow carton boxes angled on neutral architectural plinths.',
  },
  {
    pageNumber: 13,
    label: 'Packaging Mockup — Dropper Bottle',
    shortLabel: 'Dropper',
    previewUrl: 'assets/portfolios/previews/illustrator/page-13.jpg',
    alt: 'Packaging presentation pairing an amber glass dropper bottle with stacked Serene Glow lilac cartons against a warm sand background.',
  },
  {
    pageNumber: 14,
    label: 'Packaging Mockup — Spray Bottle',
    shortLabel: 'Spray Bottle',
    previewUrl: 'assets/portfolios/previews/illustrator/page-14.jpg',
    alt: 'Studio packaging mockup featuring a tall Serene Glow carton beside an amber pump spray bottle under soft directional lighting.',
  },
  {
    pageNumber: 15,
    label: 'Packaging Mockup — Sunlit & Pink Sets',
    shortLabel: 'Sets Mockup',
    previewUrl: 'assets/portfolios/previews/illustrator/page-15.jpg',
    alt: 'Dual packaging presentation showing sunlit stacked boxes with white dropper bottle alongside an angled carton and serum bottle on pastel pink.',
  },
  {
    pageNumber: 16,
    label: 'Closing — Thank You',
    shortLabel: 'Thank You',
    previewUrl: 'assets/portfolios/previews/illustrator/page-16.jpg',
    alt: 'Closing slide reading THANK YOU centered across a translucent horizontal band over deep blue marbled fluid artwork.',
  },
];

export const ILLUSTRATOR_PORTFOLIO_DATA: SoftwarePdfPortfolioConfig = {
  slug: 'adobe-illustrator-portfolio',
  softwareName: 'Adobe Illustrator',
  title: 'Adobe Illustrator Portfolio',
  categoryLabel: 'Vector Illustration & Packaging',
  description:
    'A 16-page vector design showcase spanning character stickers, retail danglers, Haldi ceremony invitations, gradient mesh product art, digital inking, continuous line art, character infographics, and Serene Glow packaging dielines with mockups.',
  ctaLabel: 'View Illustrator Portfolio',
  pdfPath: 'assets/aistudio/ADOBE_ILLUSTRATOR_PORTFOLIO_94801c24.pdf',
  downloadFilename: 'ADOBE-ILLUSTRATOR-PORTFOLIO.pdf',
  fileSizeLabel: '34.4 MB PDF',
  dimensionsLabel: '1440 × 810 pt · 16:9',
  totalPages: 16,
  aspectRatio: '16:9',
  pages: ILLUSTRATOR_PAGES,
};

export function getActivePortfolioChapter(
  chapters: SoftwarePdfChapter[] | undefined,
  pageIndex: number,
): SoftwarePdfChapter | null {
  if (!chapters || chapters.length === 0) return null;
  const pageNumber = pageIndex + 1;
  return (
    chapters.find((c) => pageNumber >= c.startPage && pageNumber <= c.endPage) ??
    null
  );
}

export function formatChapterRange(chapter: SoftwarePdfChapter): string {
  return chapter.startPage === chapter.endPage
    ? `Page ${chapter.startPage}`
    : `Pages ${chapter.startPage}–${chapter.endPage}`;
}

export function getPortfolioCoverPage(
  portfolio: SoftwarePdfPortfolioConfig,
): SoftwarePdfPageItem {
  const safeCoverIndex = clampPortfolioPage(
    portfolio.coverPageIndex ?? 0,
    portfolio.pages.length,
  );
  return portfolio.pages[safeCoverIndex];
}

export function getPortfolioAspectClass(
  aspectRatio: SoftwarePdfPortfolioConfig['aspectRatio'],
): string {
  if (aspectRatio === '1403:992') return 'aspect-[1403/992]';
  if (aspectRatio === '1403:1123') return 'aspect-[1403/1123]';
  return 'aspect-[16/9]';
}

const CORELDRAW_CHAPTERS: SoftwarePdfChapter[] = [
  { id: 'cover', label: 'Portfolio Cover', startPage: 1, endPage: 1 },
  { id: 'toc', label: 'Table of Contents', startPage: 2, endPage: 2 },
  { id: 'brand-intro', label: 'Brand Introduction', startPage: 3, endPage: 3 },
  { id: 'logo-variations', label: 'Logo Variations', startPage: 4, endPage: 4 },
  { id: 'colour-palette', label: 'Colour Palette', startPage: 5, endPage: 5 },
  { id: 'typography', label: 'Typography', startPage: 6, endPage: 6 },
  { id: 'logo-applications', label: 'Logo Design & Applications', startPage: 7, endPage: 12 },
  { id: 'business-cards', label: 'Business Card Designs', startPage: 13, endPage: 21 },
  { id: 'letterhead', label: 'Letterhead', startPage: 22, endPage: 22 },
  { id: 'envelope', label: 'Envelope Design', startPage: 23, endPage: 23 },
  { id: 'gift-voucher', label: 'Gift Voucher', startPage: 24, endPage: 24 },
  { id: 'stationery-set', label: 'Complete Stationery Set', startPage: 25, endPage: 25 },
  { id: 'brochure', label: 'Brochure Designs', startPage: 26, endPage: 29 },
  { id: 'posters', label: 'Poster Designs', startPage: 30, endPage: 33 },
  { id: 'flyer', label: 'Flyer Design', startPage: 34, endPage: 34 },
  { id: 'table-tents', label: 'Table Tent Designs', startPage: 35, endPage: 40 },
  { id: 'website', label: 'Website Design', startPage: 41, endPage: 41 },
  { id: 'dangler', label: 'Dangler Design', startPage: 42, endPage: 42 },
  { id: 'newspaper-ads', label: 'Newspaper Advertisements', startPage: 43, endPage: 44 },
  { id: 'web-banner', label: 'Web Banner', startPage: 45, endPage: 45 },
  { id: 'email-marketing', label: 'Email Marketing Design', startPage: 46, endPage: 46 },
  { id: 'billboards', label: 'Billboard Advertising', startPage: 47, endPage: 49 },
  { id: 'social-media', label: 'Social Media Creatives', startPage: 50, endPage: 51 },
  { id: 'closing', label: 'Closing Page', startPage: 52, endPage: 52 },
];

const CORELDRAW_PAGE_DEFS: Array<[string, string, string]> = [
  ['Portfolio Cover — CorelDRAW Portfolio', 'Cover', 'Portfolio cover featuring pearl backdrop and script title for Shagun Singhal.'],
  ['Table of Contents — Branding & Print Platforms', 'Contents', 'Table of contents listing Branding & Identity items and Print Platforms deliverables.'],
  ['Brand Introduction — About Nugget Jewels', 'Brand Intro', 'About Us page introducing Nugget Jewels alongside a hanging blush-pink jewellery tag mockup.'],
  ['Logo Variations — Logo in Shades', 'Logo Shades', 'Five arched logo colourway variations on light peach, soft pink, light green, white, and black backgrounds.'],
  ['Colour Palette — Brand Swatches', 'Palette', 'Brand colour palette featuring Light Peach (#FFE2D3), Soft Pink (#FF9999), Burnt Orange (#CC3200), and Light Green (#ACCF88).'],
  ['Typography — Typeface Pairing', 'Typography', 'Brand typography showcase pairing Baskerville Old Face and Onyx typefaces.'],
  ['Logo Design — Embossed Paper Concept', 'Embossed Logo', 'Nugget Jewels debossed logo presentation on warm taupe textured paper with brand story copy.'],
  ['Logo Application — Projecting Storefront Sign', 'Signage', 'Square illuminated wall-mounted storefront blade sign displaying the Nugget Jewels emblem.'],
  ['Logo Application — Woven Fabric Print', 'Fabric Print', 'Monochrome Nugget Jewels wordmark printed across natural woven linen textile.'],
  ['Logo Application — Engraved Wood Surface', 'Wood Engraving', 'Laser-engraved Nugget Jewels wordmark and tagline on light natural wood board.'],
  ['Logo Application — Copper Foil Paper Curl', 'Foil Paper', 'Metallic copper foil stamped Nugget Jewels logo on curled blush kraft paper.'],
  ['Logo Application — Jewellery Hang Tag', 'Hang Tag', 'Square blush-pink hanging jewellery tag with string and botanical shadow styling.'],
  ['Business Card — Primary Front Concept', 'Card Concept', 'Rounded-corner front business card design on warm neutral surface.'],
  ['Business Card Mockup — Stone Display', 'Card Stone', 'Front and back Nugget Jewels rounded business cards propped on a natural stone.'],
  ['Business Card Mockup — Wood & Shadow', 'Card Wood', 'Dual business card layout photographed across raw timber grain and sunlit terracotta backdrop.'],
  ['Business Card Mockup — Woven Tray Angle', 'Card Tray 1', 'Front and back rounded cards resting along a textured round woven basket tray.'],
  ['Business Card Mockup — Woven Tray Close-Up', 'Card Tray 2', 'Elevated close-up view of front and back Nugget Jewels cards over a woven tray.'],
  ['Business Card Mockup — Flat-Lay Grid', 'Card Grid', 'Top-down multi-card flat-lay showcasing front wordmark and back beaded bracelet graphic.'],
  ['Business Card Mockup — Minimalist Stack', 'Card Stack', 'Printed stack of Nugget Jewels business cards beside the contact reverse side on white plinths.'],
  ['Business Card Mockup — Dappled Stone', 'Card Rock', 'Shadow-dappled presentation of rounded front and back cards leaning against a rough stone.'],
  ['Business Card Mockup — Pebble Surface', 'Card Pebbles', 'Single front-facing Nugget Jewels business card displayed over smooth river pebbles.'],
  ['Letterhead Design — Brand Stationery', 'Letterhead', 'A4 peach and soft pink Nugget Jewels letterhead featuring header jewellery motif and contact footer.'],
  ['Envelope Design — Front & Back Flap', 'Envelope', 'Coordinated front and reverse envelope designs in soft pink and light peach with dotted trim.'],
  ['Gift Voucher — 50% Off Front & Back', 'Gift Voucher', 'Two-sided Nugget Jewels 50% off gift voucher with layered necklace photography and redemption terms.'],
  ['Complete Stationery Set — Brand Suite', 'Stationery Set', 'Complete stationery system bringing together letterhead, logo shades, envelope, business cards, paperclips, and pens.'],
  ['Brochure Design — Tri-Fold Spread Layout', 'Brochure Flat', 'Open tri-fold Nugget Jewels brochure showing outer panels, Lavish Jewelry cover, and catalogue prices.'],
  ['Brochure Mockup — Angled Standing Fold', 'Brochure 1', 'Standing angled tri-fold brochure showing inside catalogue and Rise & Shine editorial collage.'],
  ['Brochure Mockup — Stacked Covers', 'Brochure 2', 'Fanned stack of folded Lavish Jewelry front covers highlighting gold earrings on sand.'],
  ['Brochure Mockup — Closed Over Open', 'Brochure 3', 'Top-down mockup pairing the folded front cover over the open jewelry collection spread.'],
  ['Poster Design — Happy New Year Event', 'Poster Intro', 'Hanging clip mockup of the Nugget Jewels Happy New Year event poster with schedule highlights.'],
  ['Poster Mockup — Architectural Wall Mount', 'Poster Wall', 'Large vertical New Year event poster mounted with metal rails on a concrete wall beside greenery.'],
  ['Poster Mockup — Wooden Magnetic Hanger', 'Poster Frame', 'Event poster suspended with timber bars above a desk with notebook and succulent.'],
  ['Poster Mockup — Street Display Frame', 'Poster Street', 'Outdoor framed New Year event poster installed beside a bicycle on a stone facade.'],
  ['Flyer Design — Elegant Jewelry Promotion', 'Flyer', 'Outdoor poster frame mockup presenting the Nugget Jewels promotional flyer featuring 20% off bestsellers.'],
  ['Table Tent Designs — Front & Back Pair', 'Tent Intro', 'Dual triangular retail table tents displaying Buy 2 Get 1 Free jewellery promotions.'],
  ['Table Tent Mockup — Pendant Side', 'Tent 1', 'Single angled table tent highlighting layered gold pendant necklaces on studio backdrop.'],
  ['Table Tent Mockup — Neutral Studio Pair', 'Tent 2', 'Front and back table tents paired on a warm mauve studio surface.'],
  ['Table Tent Mockup — Tabletop Pendant', 'Tent 3', 'Necklace promotional table tent photographed on a pale wood counter with soft foliage bokeh.'],
  ['Table Tent Mockup — Tabletop Earrings', 'Tent 4', 'Pearl earring and locket table tent styled on a sunlit wood tabletop.'],
  ['Table Tent Mockup — Two-Sided Overview', 'Tent 5', 'Side-by-side overview of both table tent faces showing balanced typography and offer lockups.'],
  ['Website Design — Desktop E-Commerce Layout', 'Web Page', 'Nugget Jewels storefront UI mockup featuring header, hero, curated collections, and product grids.'],
  ['Dangler Design — Circular Hanging Display', 'Dangler', 'Dual circular hanging retail danglers showcasing diamond and rose-gold floral jewellery.'],
  ['Newspaper Advertisement — Editorial Column', 'Newspaper 1', 'Print newspaper layout integrating a vertical Nugget Jewels 20% off ad panel beside editorial columns.'],
  ['Newspaper Advertisement — Open Spread Mockup', 'Newspaper 2', 'Realistic double-page newspaper spread mockup featuring the placed Nugget Jewels advertisement.'],
  ['Web Banner — Sparkle Hero Strip', 'Web Banner', 'Wide digital hero banner pairing a pear-cut pendant necklace, white roses, and Shop Now button.'],
  ['Email Marketing Design — Campaign Suite', 'Emailer', 'Promotional email layouts including The Statement Edit newsletter, summer jewellery banner, and featured grid.'],
  ['Billboard Advertising — Wide Campaign Layout', 'Billboard Flat', 'Wide-format Nugget Jewels billboard design featuring split portraits and 20% off promotion.'],
  ['Billboard Mockup — Night Bus Shelter', 'Bus Shelter', 'Twin backlit transit shelter billboards photographed along a lit evening city street with light trails.'],
  ['Billboard Mockup — Highway Hoarding', 'Highway Board', 'Daytime roadside billboard installation showing the Nugget Jewels 20% off campaign against autumn trees.'],
  ['Social Media Creative — New Collection', 'Social Post 1', 'Square Instagram announcement post with arched gold ring photography for New Collection December 2024.'],
  ['Social Media Creative — Dazzling Rings Offer', 'Social Post 2', 'Square promotional post showing sculpted gold rings with a Stack 3 Rings Get 40% Off badge.'],
  ['Closing Page — Thank You', 'Thank You', 'Closing slide reading Thank You over the signature pearl backdrop with Shagun Singhal contact details.'],
];

const CORELDRAW_PAGES: SoftwarePdfPageItem[] = CORELDRAW_PAGE_DEFS.map(
  ([label, shortLabel, alt], index) => {
    const pageNumber = index + 1;
    const padded = String(pageNumber).padStart(2, '0');
    return {
      pageNumber,
      label,
      shortLabel,
      previewUrl: `assets/portfolios/coreldraw/page-${padded}.jpg`,
      alt,
    };
  },
);

export const CORELDRAW_PORTFOLIO_DATA: SoftwarePdfPortfolioConfig = {
  slug: 'nugget-jewels-coreldraw-portfolio',
  softwareName: 'CorelDRAW',
  title: 'Nugget Jewels – Branding & Visual Identity',
  categoryLabel: 'Branding & Visual Identity',
  subcategoryLabel: 'Brand Identity & Print Design',
  description:
    'A 52-page jewellery branding and visual identity portfolio exploring logo development, brand colour palette, typography, business stationery, print advertising, and digital marketing applications for Nugget Jewels.',
  overviewNote:
    'The collection showcases logo development, brand colour selection, typography, business stationery, promotional materials, print advertising, and digital marketing designs across multiple brand applications.',
  ctaLabel: 'View Portfolio',
  pdfPath: 'assets/portfolios/coreldraw.pdf',
  downloadFilename: 'CORELDRAW-NUGGET-JEWELS-PORTFOLIO.pdf',
  fileSizeLabel: '5.2 MB PDF',
  dimensionsLabel: '842 × 595 pt · A4 Landscape',
  totalPages: 52,
  aspectRatio: '1403:992',
  aspectLabel: 'A4 landscape',
  coverPageIndex: 24, // Page 25 — Complete Stationery Set
  chapters: CORELDRAW_CHAPTERS,
  skills: [
    'Brand Identity',
    'Logo Variations',
    'Stationery Design',
    'Print Collateral',
    'Advertising & Billboards',
    'Digital & Social Design',
  ],
  pages: CORELDRAW_PAGES,
};

const PHOTOSHOP_CHAPTERS: SoftwarePdfChapter[] = [
  { id: 'ps-cover', label: 'Portfolio Cover', startPage: 1, endPage: 1 },
  { id: 'ps-index', label: 'Index', startPage: 2, endPage: 2 },
  { id: 'ps-social', label: 'Social Media Posts', startPage: 3, endPage: 4 },
  { id: 'ps-magazine', label: 'Magazine Design', startPage: 5, endPage: 5 },
  { id: 'ps-album', label: 'Album Cover Design', startPage: 6, endPage: 6 },
  { id: 'ps-product-ads', label: 'Product Advertisements', startPage: 7, endPage: 8 },
  { id: 'ps-movie-poster', label: 'Movie Poster Design', startPage: 9, endPage: 9 },
  { id: 'ps-billboards', label: 'Billboard Advertising', startPage: 10, endPage: 11 },
  { id: 'ps-youtube', label: 'YouTube Thumbnails', startPage: 12, endPage: 12 },
  { id: 'ps-hoardings', label: 'Hoarding Board Designs', startPage: 13, endPage: 14 },
  { id: 'ps-facebook', label: 'Facebook Cover Designs', startPage: 15, endPage: 16 },
  { id: 'ps-web-banners', label: 'Website Banners', startPage: 17, endPage: 18 },
  { id: 'ps-emailer', label: 'Email Marketing Design', startPage: 19, endPage: 19 },
  { id: 'ps-web-layout', label: 'Website Layout Design', startPage: 20, endPage: 20 },
  { id: 'ps-closing', label: 'Thank You Page', startPage: 21, endPage: 21 },
];

const PHOTOSHOP_PAGE_DEFS: Array<[string, string, string]> = [
  ['Portfolio Cover — Adobe Photoshop Portfolio', 'Cover', 'Aged parchment collage cover featuring dried botanicals, sunflower bouquet, torn newsprint, ticket accent, and script title for Shagun Singhal.'],
  ['Index — Creative Categories', 'Index', 'Portfolio index listing Social Media Posts, Magazine, Album Cover, Advertisement, Movie Poster, Bill Board, YouTube Thumbnail, Hoarding Board, Facebook Cover, Web Banner, Emailer, and Web Page.'],
  ['Social Media Posts — Apple Watch & GoodHomes', 'Social Posts 1', 'Facebook post mockup presenting an Apple Watch Series 9 splash composition with 3D reaction icons beside a GoodHomes India Instagram feed mockup.'],
  ['Social Media Posts — boAt Headphones & Open Mic', 'Social Posts 2', 'Orange Facebook post mockup for boAt wireless headphones with floating reaction icons alongside a three-panel City Bhaskar Open Mic event promotion.'],
  ['Magazine Design — Entertainment & Decor Covers', 'Magazine', 'Flat-lay desk mockup showcasing The Vampire Diaries magazine cover beside a botanical flat-lay displaying The 2023 Decor Manual cover.'],
  ['Album Cover Design — Heeramandi & Nine Track Mind', 'Album Covers', 'Warm lantern backdrop displaying the Heeramandi vinyl sleeve and disc beside a violet-magenta Nine Track Mind vinyl sleeve mockup.'],
  ['Product Advertisements — NIVEA & Dove', 'Product Ads 1', 'Urban storefront frame displaying a NIVEA Blueberry & Milk poster beside an outdoor display board featuring Dove Cucumber & Green Tea body wash.'],
  ['Product Advertisements — Abeille Royale & Dior', 'Product Ads 2', 'Window frame display highlighting Abeille Royale golden splash artwork beside an outdoor poster board featuring Dior Midnight Poison fragrance.'],
  ['Movie Poster Design — Brave & The Lion King', 'Movie Posters', 'Street kiosk poster mockup displaying Brave artwork beside an elevated illuminated pole display featuring The Lion King poster.'],
  ['Billboard Advertising — Starbucks Rewards 20% Off', 'Starbucks Board', 'Wide brick-wall outdoor billboard frame promoting 20% off Starbucks Rewards across blended beverages with layered green branding.'],
  ['Billboard Advertising — Delicious Pizza 20% Off', 'Pizza Board', 'Horizontal outdoor brick-wall billboard advertisement combining overhead pizza photography, deep red brick texture, 20% off offer badge, and delivery scooter illustration.'],
  ['YouTube Thumbnails — Canva Course & Garden House', 'YT Thumbnails', 'Dual dark-mode YouTube mockups displaying a high-contrast Canva Full Course tutorial thumbnail and a four-panel Garden House exterior thumbnail.'],
  ['Hoarding Board Designs — Cambridge International School', 'School Hoarding', 'Daytime roadside yellow hoarding board mockup announcing 2024–2025 admissions with circular classroom photos and contact strip.'],
  ['Hoarding Board Designs — Purity Nail Art Salon', 'Salon Hoarding', 'Pastel pink roadside hoarding board mockup highlighting 50% off bridal and acrylic nail services with circular treatment photographs.'],
  ['Facebook Cover Designs — Fitness Pro', 'FB Cover 1', 'Desktop Facebook profile mockup featuring an angled monochrome gym collage with bold condensed Fitness Pro typography.'],
  ['Facebook Cover Designs — blk Cosmetics Summer Sale', 'FB Cover 2', 'Desktop Facebook profile mockup pairing cosmetic product photography, warm taupe arch framing, and a 20% off Summer Sale 2024 header.'],
  ['Website Banners — iPhone 14 Pro Max', 'Web Banner 1', 'Angled browser hero banner mockup on deep violet backdrop highlighting the titanium camera array with crisp CTA styling.'],
  ['Website Banners — McDonald’s Combo', 'Web Banner 2', 'Angled browser hero banner mockup on bold crimson backdrop composing burger, fries, nuggets, and Coca-Cola cup with Buy Now action.'],
  ['Email Marketing Design — Nugget Jewels Suite', 'Emailer', 'Blush-pink layout grouping jewellery line icon graphics, summer collection banner, featured grid, and full Statement Edit email newsletter mockup.'],
  ['Website Layout Design — Nugget Jewels Storefront', 'Web Layout', 'Lavender-backed desktop e-commerce mockup displaying hero, jewellery highlights, featured collections, and structured product grids.'],
  ['Thank You Page — Floral Wreath Closing', 'Thank You', 'Closing page presenting Thank You typography centered inside a sunflower and wildflower wreath over parchment scroll with bicycle accent.'],
];

const PHOTOSHOP_PAGES: SoftwarePdfPageItem[] = PHOTOSHOP_PAGE_DEFS.map(
  ([label, shortLabel, alt], index) => {
    const pageNumber = index + 1;
    const padded = String(pageNumber).padStart(2, '0');
    return {
      pageNumber,
      label,
      shortLabel,
      previewUrl: `assets/portfolios/photoshop/page-${padded}.jpg`,
      alt,
    };
  },
);

const PHOTOSHOP_DETAIL_SECTIONS: SoftwarePdfDetailSection[] = [
  {
    id: 'ps-brief',
    heading: 'Design Brief',
    body: 'Bring together a broad set of Adobe Photoshop practice and concept executions across digital feeds, print covers, outdoor boards, and web layouts in one browsable sequence showing format adaptability.',
  },
  {
    id: 'ps-concept',
    heading: 'Creative Concept',
    body: 'Each chapter pairs a distinct product, event, or editorial subject with a framing device matched to where a viewer meets it—scroll-stopping social mockups, shelf-ready print covers, street-level billboards, and angled browser headers.',
  },
  {
    id: 'ps-inspiration',
    heading: 'Visual Inspiration',
    body: 'The scrapbook parchment framing throughout the PDF draws on warm editorial collage textures, botanical accents, and soft drop shadows, letting bold commercial artwork inside each frame remain the focal point.',
  },
  {
    id: 'ps-palette-type',
    heading: 'Colour Palette and Typography',
    body: 'Surrounding slides pair warm beige paper (#DFD5C8) and vintage cream parchment with crisp charcoal serif headings, while individual ads adapt to their category: electric orange, crimson red, deep violet, emerald green, and blush pink.',
  },
  {
    id: 'ps-approach',
    heading: 'Design Approach',
    body: 'Layers, masking, splash blending, colour grading, perspective placement, and legible display hierarchy are balanced so key offers, headlines, and focal imagery stay readable at both thumbnail and billboard scales.',
  },
  {
    id: 'ps-final-designs',
    heading: 'Final Designs',
    body: 'Covers 12 creative categories across 21 original pages: social media posts, magazine covers, album sleeves, outdoor product ads, movie posters, horizontal billboards, YouTube thumbnails, roadside hoardings, Facebook headers, web banners, email marketing, and an e-commerce web layout.',
  },
  {
    id: 'ps-mockups',
    heading: 'Mockups and Applications',
    body: 'Final compositions are staged in realistic environmental mockups—desk flat-lays, vinyl sleeves, brick-wall boards, illuminated street kiosks, roadside hoardings, desktop browser frames, and social feed templates—to show real-world proportion and viewing context.',
  },
];

export const PHOTOSHOP_PORTFOLIO_DATA: SoftwarePdfPortfolioConfig = {
  slug: 'adobe-photoshop-portfolio',
  softwareName: 'Adobe Photoshop',
  title: 'Adobe Photoshop – Creative Advertising & Digital Design',
  categoryLabel: 'Creative Advertising & Digital Design',
  subcategoryLabel: 'Digital Advertising & Visual Communication',
  description:
    'A creative collection of advertising and graphic design projects developed using Adobe Photoshop, exploring visual storytelling, image manipulation, typography, composition and brand communication across 21 pages.',
  overviewNote:
    'A creative collection of advertising and graphic design projects developed using Adobe Photoshop, exploring visual storytelling, image manipulation, typography, composition and brand communication. Demonstrates creative applications across social media marketing, print advertising, outdoor campaigns, promotional designs and digital platforms.',
  ctaLabel: 'View Portfolio',
  pdfPath: 'assets/portfolios/photoshop.pdf',
  downloadFilename: 'ADOBE-PHOTOSHOP-PORTFOLIO.pdf',
  fileSizeLabel: '13.4 MB PDF',
  dimensionsLabel: '1403 × 1123 px · 5:4 Landscape',
  totalPages: 21,
  aspectRatio: '1403:1123',
  aspectLabel: '5:4 landscape',
  coverPageIndex: 10, // Page 11 — Delicious Pizza Billboard
  chapters: PHOTOSHOP_CHAPTERS,
  skills: [
    'Social Media Design',
    'Photo Manipulation',
    'Digital Advertising',
    'Typography',
    'Visual Hierarchy',
    'Creative Composition',
    'Print Media Design',
    'Outdoor Advertising',
    'Brand Communication',
    'Promotional Design',
    'Mockup Presentation',
  ],
  detailSections: PHOTOSHOP_DETAIL_SECTIONS,
  toolsUsed: ['Adobe Photoshop'],
  pages: PHOTOSHOP_PAGES,
};

export const SOFTWARE_PDF_PORTFOLIOS: Record<
  SoftwarePdfPortfolioSlug,
  SoftwarePdfPortfolioConfig
> = {
  'adobe-illustrator-portfolio': ILLUSTRATOR_PORTFOLIO_DATA,
  'nugget-jewels-coreldraw-portfolio': CORELDRAW_PORTFOLIO_DATA,
  'adobe-photoshop-portfolio': PHOTOSHOP_PORTFOLIO_DATA,
};

export const SOFTWARE_PDF_PORTFOLIO_SLUGS = new Set<SoftwarePdfPortfolioSlug>([
  'adobe-illustrator-portfolio',
  'nugget-jewels-coreldraw-portfolio',
  'adobe-photoshop-portfolio',
]);

export function getSoftwarePdfPortfolioBySlug(
  slug: string,
): SoftwarePdfPortfolioConfig | null {
  return SOFTWARE_PDF_PORTFOLIOS[slug as SoftwarePdfPortfolioSlug] ?? null;
}
