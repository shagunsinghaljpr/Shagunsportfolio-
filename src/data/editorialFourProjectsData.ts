export type EditorialFourSlug =
  | 'the-world-speaks-more-than-english'
  | 'spa-and-wellness-trifold-brochure'
  | 'frosted-edge-march-2025'
  | 'maaza-mango-in-motion';

export interface EditorialPdfPage {
  pageNumber: number; // 1-indexed
  label: string;
  shortLabel?: string;
  previewFile: string;
  alt: string;
  aspectRatioCss: string;
  width: number;
  height: number;
  isSpread?: boolean;
}

export interface EditorialFourProjectBase {
  slug: EditorialFourSlug;
  title: string;
  categoryHeading: string;
  cardCopy: string;
  buttonLabel: string;
  sourceFile: string;
  sourceOriginalName: string;
  designNote: string;
}

export interface LanguagesCarouselData extends EditorialFourProjectBase {
  slug: 'the-world-speaks-more-than-english';
  slides: EditorialPdfPage[];
}

export interface SpaBrochureData extends EditorialFourProjectBase {
  slug: 'spa-and-wellness-trifold-brochure';
  sheets: Array<EditorialPdfPage & { side: 'Outside' | 'Inside' }>;
}

export interface FrostedEdgeData extends EditorialFourProjectBase {
  slug: 'frosted-edge-march-2025';
  views: EditorialPdfPage[];
  quickJumps: Array<{ label: string; pageNumber: number }>;
}

export interface MaazaVideoData extends EditorialFourProjectBase {
  slug: 'maaza-mango-in-motion';
  posterFile: string;
  posterTimestampSeconds: number;
  durationSeconds: number;
  width: number;
  height: number;
  hasAudio: boolean;
  alt: string;
}

/**
 * Safely resolves Vite's BASE_URL in both browser bundles and Node test runs.
 */
export function getSafeBaseUrl(): string {
  try {
    const base =
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
    if (typeof base === 'string' && base.length > 0) {
      return base.endsWith('/') ? base : `${base}/`;
    }
  } catch {
    // Fallback for Node test runner
  }
  return '/';
}

export function buildMediaAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${getSafeBaseUrl()}${clean}`;
}

export const LANGUAGES_CAROUSEL_DATA: LanguagesCarouselData = {
  slug: 'the-world-speaks-more-than-english',
  title: 'The World Speaks More Than English',
  categoryHeading: 'Social Media Design · Educational Carousel',
  cardCopy:
    'What can one word express that takes a whole sentence to explain? This six-slide carousel uses numbered cards, a soft lilac gradient and bold serif headings to introduce expressions from three languages.',
  buttonLabel: 'View carousel',
  sourceFile: 'assets/media/languages.pdf',
  sourceOriginalName: 'LANGUAGES.pdf',
  designNote:
    'Six portrait slides set inside crisp rounded-corner frames over a soft lilac wash, using numbered medallions and bold serif headings to pace the educational sequence.',
  slides: [
    {
      pageNumber: 1,
      label: 'Opening question',
      previewFile: 'assets/media/previews/languages-01.jpg',
      alt: 'Slide 1 of 6: White framed card on a soft lilac gradient asking “What if the words you know aren’t enough to feel everything the world has to say?” above a rounded badge reading “WORLD’S TOP 3 SECRETS”.',
      aspectRatioCss: '1350 / 1688',
      width: 1350,
      height: 1688,
    },
    {
      pageNumber: 2,
      label: 'Card 01 — Introduction',
      previewFile: 'assets/media/previews/languages-02.jpg',
      alt: 'Slide 2 of 6: Numbered card 01 titled “The World Speaks More Than English” introducing words shaped by other cultures.',
      aspectRatioCss: '1350 / 1688',
      width: 1350,
      height: 1688,
    },
    {
      pageNumber: 3,
      label: 'Card 02 — French',
      previewFile: 'assets/media/previews/languages-03.jpg',
      alt: 'Slide 3 of 6: Numbered card 02 featuring the French expression “L’esprit d’escalier” with serif display type and concise meaning note.',
      aspectRatioCss: '1350 / 1688',
      width: 1350,
      height: 1688,
    },
    {
      pageNumber: 4,
      label: 'Card 03 — Japanese',
      previewFile: 'assets/media/previews/languages-04.jpg',
      alt: 'Slide 4 of 6: Numbered card 03 featuring the Japanese word “Komorebi” — sunlight filtering gently through the leaves of trees.',
      aspectRatioCss: '1350 / 1688',
      width: 1350,
      height: 1688,
    },
    {
      pageNumber: 5,
      label: 'Card 04 — German',
      previewFile: 'assets/media/previews/languages-05.jpg',
      alt: 'Slide 5 of 6: Numbered card 04 featuring the German word “Fernweh” on a framed white card over a lilac gradient background.',
      aspectRatioCss: '1350 / 1688',
      width: 1350,
      height: 1688,
    },
    {
      pageNumber: 6,
      label: 'Card 05 — Closing invitation',
      previewFile: 'assets/media/previews/languages-06.jpg',
      alt: 'Slide 6 of 6: Numbered card 05 concluding with “Every language holds a universe of untranslatable emotions” and an invitation to join the Centre for Foreign Languages.',
      aspectRatioCss: '1350 / 1688',
      width: 1350,
      height: 1688,
    },
  ],
};

export const SPA_BROCHURE_DATA: SpaBrochureData = {
  slug: 'spa-and-wellness-trifold-brochure',
  title: 'Spa & Wellness',
  categoryHeading: 'Graphic Design · Tri-fold Brochure',
  cardCopy:
    'Candlelit photography, curved panels and warm browns set a quiet tone. Six panels guide the reader from the spa introduction to treatments and reservation details.',
  buttonLabel: 'Explore brochure',
  sourceFile: 'assets/media/spa-brochure.pdf',
  sourceOriginalName: 'shaguns brochure.pdf',
  designNote:
    'Two complete landscape tri-fold sheets preserved with all three panels visible side by side. Use zoom and pan controls to inspect smaller printed typography, details, and panel dividers.',
  sheets: [
    {
      pageNumber: 1,
      side: 'Outside',
      label: 'Outside spread — 3 panels',
      shortLabel: 'Outside',
      previewFile: 'assets/media/previews/spa-01.jpg',
      alt: 'Complete outside tri-fold brochure sheet showing three landscape panels with candlelit bath imagery, herbal poultices, massage and facial highlights, spa introduction, QR code, and front cover panel.',
      aspectRatioCss: '792 / 612',
      width: 1980,
      height: 1530,
      isSpread: true,
    },
    {
      pageNumber: 2,
      side: 'Inside',
      label: 'Inside spread — 3 panels',
      shortLabel: 'Inside',
      previewFile: 'assets/media/previews/spa-02.jpg',
      alt: 'Complete inside tri-fold brochure sheet showing three warm-brown curved panels presenting reservation details, testimonials, service menu, beauty treatments, and serene spa photography.',
      aspectRatioCss: '792 / 612',
      width: 1980,
      height: 1530,
      isSpread: true,
    },
  ],
};

export const FROSTED_EDGE_DATA: FrostedEdgeData = {
  slug: 'frosted-edge-march-2025',
  title: 'Frosted Edge | March 2025',
  categoryHeading: 'Graphic Design · Food Magazine',
  cardCopy:
    'A waffle cover opens this dessert issue. Inside, full-page photographs sit beside colour-coded recipe columns that separate ingredients from method.',
  buttonLabel: 'Browse magazine',
  sourceFile: 'assets/media/frosted-edge.pdf',
  sourceOriginalName: "shagun's food magazine.pdf",
  designNote:
    'Twelve PDF views preserved exactly as supplied: views 1 and 12 are portrait covers while views 2–11 are complete wide two-page editorial spreads.',
  quickJumps: [
    { label: 'Contents', pageNumber: 2 },
    { label: 'Coffee & Walnut Cake', pageNumber: 4 },
    { label: 'Back cover', pageNumber: 12 },
  ],
  views: [
    {
      pageNumber: 1,
      label: 'Front cover — Waffle stack',
      shortLabel: 'Cover',
      previewFile: 'assets/media/previews/frosted-edge-01.jpg',
      alt: 'Frosted Edge March 2025 portrait front cover featuring a stack of syrup-drizzled waffles with fresh raspberries and strawberries.',
      aspectRatioCss: '612 / 792',
      width: 1224,
      height: 1584,
      isSpread: false,
    },
    {
      pageNumber: 2,
      label: 'Table of Contents (pp. 2–3)',
      shortLabel: 'Contents',
      previewFile: 'assets/media/previews/frosted-edge-02.jpg',
      alt: 'Wide two-page spread showing a glossy red mirror-glaze dessert on page 2 opposite colour-coded Table of Contents columns on page 3.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 3,
      label: 'Chocolate Cake (pp. 4–5)',
      shortLabel: 'Chocolate',
      previewFile: 'assets/media/previews/frosted-edge-03.jpg',
      alt: 'Wide two-page spread presenting Chocolate Cake photography with strawberry cream layers opposite pastel pink method and teal/orange ingredient columns.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 4,
      label: 'Coffee & Walnut Cake (pp. 6–7)',
      shortLabel: 'Coffee & Walnut',
      previewFile: 'assets/media/previews/frosted-edge-04.jpg',
      alt: 'Wide two-page spread featuring Coffee & Walnut Cake with magenta intro block, orange ingredients column, and teal method column.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 5,
      label: 'Lemon Coconut Cake (pp. 8–9)',
      shortLabel: 'Lemon Coconut',
      previewFile: 'assets/media/previews/frosted-edge-05.jpg',
      alt: 'Wide two-page spread pairing frosted Lemon Coconut Cake photography with peach method and ingredients columns.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 6,
      label: 'Carrot and Caramel Cake (pp. 10–11)',
      shortLabel: 'Carrot Caramel',
      previewFile: 'assets/media/previews/frosted-edge-06.jpg',
      alt: 'Wide two-page spread showcasing Carrot and Caramel Cake beside magenta and blue method columns and a bakery feature box.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 7,
      label: 'Almond Cake (pp. 12–13)',
      shortLabel: 'Almond Cake',
      previewFile: 'assets/media/previews/frosted-edge-07.jpg',
      alt: 'Wide two-page spread featuring sliced toasted Almond Cake framed between bright magenta method copy, bakery illustration, and green/blue ingredient columns.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 8,
      label: 'Chocolate Peanut Butter Cake',
      shortLabel: 'Peanut Butter',
      previewFile: 'assets/media/previews/frosted-edge-08.jpg',
      alt: 'Wide two-page spread pairing Chocolate Peanut Butter Cake photography with bright blue method, yellow/navy ingredients, and cake collage.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 9,
      label: 'Raspberry Swiss Roll',
      shortLabel: 'Swiss Roll',
      previewFile: 'assets/media/previews/frosted-edge-09.jpg',
      alt: 'Wide two-page spread displaying a berry-swirled Raspberry Swiss Roll alongside colour-blocked ingredients, method, and assembly columns.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 10,
      label: 'The Heartwarming World of Bakeries',
      shortLabel: 'Bakeries',
      previewFile: 'assets/media/previews/frosted-edge-10.jpg',
      alt: 'Wide two-page editorial spread featuring a three-column article on baking heritage over cerulean blue opposite pistachio baklava photography.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 11,
      label: 'Chocolate Brownie',
      shortLabel: 'Brownie',
      previewFile: 'assets/media/previews/frosted-edge-11.jpg',
      alt: 'Wide two-page spread featuring green method and crimson ingredients columns opposite warm ice-cream-topped Chocolate Brownie photography.',
      aspectRatioCss: '1224 / 792',
      width: 2448,
      height: 1584,
      isSpread: true,
    },
    {
      pageNumber: 12,
      label: 'Back cover — Blueberry Cheesecake',
      shortLabel: 'Back cover',
      previewFile: 'assets/media/previews/frosted-edge-12.jpg',
      alt: 'Frosted Edge March 2025 portrait back cover displaying a plated slice of blueberry cheesecake with mint and cream.',
      aspectRatioCss: '612 / 792',
      width: 1224,
      height: 1584,
      isSpread: false,
    },
  ],
};

export const MAAZA_VIDEO_DATA: MaazaVideoData = {
  slug: 'maaza-mango-in-motion',
  title: 'Maaza | Mango in Motion',
  categoryHeading: 'Reels & Video Content · Product Ad Concept',
  cardCopy:
    'A yellow sunburst draws the eye to a ring of mangoes. The eight-second spot moves from the fruit to a bottle reveal against oversized red lettering.',
  buttonLabel: 'Play ad',
  sourceFile: 'assets/media/maaza.mp4',
  sourceOriginalName: 'maazaa add.mp4',
  posterFile: 'assets/media/previews/maaza-poster.jpg',
  posterTimestampSeconds: 7.1,
  durationSeconds: 8.06,
  width: 1080,
  height: 1920,
  hasAudio: true,
  designNote:
    'Independent eight-second vertical 9:16 product ad concept featuring original audio and full uncropped framing at 1080 × 1920.',
  alt: 'Vertical 9:16 Maaza product ad concept moving from a yellow sunburst and ring of mangoes to a chilled bottle reveal in front of oversized red lettering.',
};

export const EDITORIAL_FOUR_SLUGS: ReadonlySet<EditorialFourSlug> = new Set<EditorialFourSlug>([
  'the-world-speaks-more-than-english',
  'spa-and-wellness-trifold-brochure',
  'frosted-edge-march-2025',
  'maaza-mango-in-motion',
]);

export function clampPageIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, index));
}

export function stepPageIndex(current: number, direction: 'prev' | 'next', total: number): number {
  if (total <= 1) return 0;
  if (direction === 'prev') return current <= 0 ? 0 : current - 1;
  return current >= total - 1 ? total - 1 : current + 1;
}

export function formatSimpleCounter(currentIndex: number, total: number, prefix = ''): string {
  const safeIdx = clampPageIndex(currentIndex, total) + 1;
  return prefix ? `${prefix} ${safeIdx} of ${total}` : `${safeIdx} of ${total}`;
}

export function formatVideoTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
