import {
  AURANA_ARTWORKS,
  AURANA_CONCEPT_ITEMS,
  type AuranaArtworkItem,
  type AuranaConceptItem,
} from './auranaData';

export interface AuranaChapterMeta {
  id: string;
  num: string;
  label: string;
  question: string;
  aliases?: readonly string[];
}

export const AURANA_CHAPTERS: readonly AuranaChapterMeta[] = [
  {
    id: 'ch-01',
    num: '01',
    label: 'Brand Identity & Strategy',
    question: 'How can someone recognise a finish before reading its name?',
    aliases: ['ch-identity', 'brand-strategy'],
  },
  {
    id: 'ch-02',
    num: '02',
    label: 'Graphic Design',
    question: 'What changes when the same mark moves from a compact to a shop window?',
    aliases: ['product-development', 'artwork-gallery', 'ch-11'],
  },
  {
    id: 'ch-03',
    num: '03',
    label: 'Digital Marketing Strategy',
    question: 'What should someone see after tapping a campaign post?',
    aliases: ['jaipur-offline-pilot', 'offline-growth'],
  },
  {
    id: 'ch-04',
    num: '04',
    label: 'Social Media Management',
    question: 'How does a feed lead into a useful product choice?',
    aliases: ['social-grid', 'ch-09-old'],
  },
  {
    id: 'ch-05',
    num: '05',
    label: 'Creative & Shoot Planning',
    question: 'How can light explain a finish?',
    aliases: ['shoot-planning', 'reel-storyboards'],
  },
  {
    id: 'ch-06',
    num: '06',
    label: 'UI/UX Design',
    question: 'Can a first-time visitor get from a swatch to a product without guessing its name?',
    aliases: ['find-your-finish'],
  },
  {
    id: 'ch-07',
    num: '07',
    label: 'Web Development',
    question: 'Can the interviewer complete a task and inspect what happened?',
    aliases: ['concept-shop', 'how-it-works'],
  },
  {
    id: 'ch-08',
    num: '08',
    label: 'AI & Automation',
    question: 'What business problem would an assistant solve?',
    aliases: ['scripted-assistant', 'automation-demo'],
  },
  {
    id: 'ch-09',
    num: '09',
    label: 'Performance & Analytics',
    question: 'If the campaign ran, what would you measure and what decision would follow?',
    aliases: ['analytics-dashboard', 'offline-pilot-review'],
  },
  {
    id: 'ch-10',
    num: '10',
    label: 'Final Brand Presentation',
    question: 'What did Shagun contribute, what works and what would it take to launch?',
    aliases: ['final-presentation', 'business-readiness'],
  },
] as const;

/** Maps old 11-chapter anchors and semantic hash aliases to the 10-chapter structure. */
export const OLD_ANCHOR_ALIAS_MAP: Record<string, string> = {
  'ch-11': 'ch-02',
  'product-development': 'product-development-section',
  'artwork-gallery': 'explore-all-artwork',
  'behind-the-identity': 'behind-the-identity',
  'offline-growth': 'jaipur-offline-pilot',
  'social-grid': 'ch-04',
  'shoot-planning': 'ch-05',
  'find-your-finish': 'find-your-finish-section',
  'concept-shop': 'ch-07',
  'how-it-works': 'shop-how-it-works',
  'scripted-assistant': 'ch-08',
  'offline-pilot-review': 'offline-pilot-review-section',
  'final-presentation': 'ch-10',
  'business-readiness': 'business-readiness-section',
};

/** 1-indexed lookup into the canonical ordered 62-work gallery. */
export function getGalleryByPosition(pos: number): AuranaArtworkItem | undefined {
  if (!Number.isInteger(pos) || pos < 1 || pos > AURANA_ARTWORKS.length) return undefined;
  return AURANA_ARTWORKS[pos - 1];
}

/** 1-indexed lookup into the canonical 18-item concept story. */
export function getConceptByPosition(pos: number): AuranaConceptItem | undefined {
  if (!Number.isInteger(pos) || pos < 1 || pos > AURANA_CONCEPT_ITEMS.length) return undefined;
  return AURANA_CONCEPT_ITEMS[pos - 1];
}

export const APPROVED_BRAND_PALETTE = [
  { name: 'Eggshell White', hex: '#F5F4EA', role: 'Calm neutral canvas from the source identity sheet' },
  { name: 'Sage Green', hex: '#899A7E', role: 'Primary quiet botanical surface and stationery ground' },
  { name: 'Steel Blue', hex: '#4575B5', role: 'High-contrast accent variant documented on the identity sheet' },
  { name: 'Light Mist Gray', hex: '#E6EAF0', role: 'Soft neutral balance tone from the source board' },
  { name: 'Jet Black', hex: '#171716', role: 'Monochrome legibility and print lockup contrast' },
] as const;

export const COMPETITOR_AUDIT_PLAN = [
  {
    brand: 'Kay Beauty',
    focus: 'Shade guidance & swatch placement',
    hypotheticalAlternative: 'Catalogue led by product names',
    observation: 'Gives experienced shoppers a direct route, while a first-time buyer may want a short plain-language finish cue.',
    designResponse: 'AURANA leads with the finish cue beside the pack and swatch before asking for a shade name.',
  },
  {
    brand: 'Rare Beauty',
    focus: 'Mood photography vs texture detail',
    hypotheticalAlternative: 'Campaign led by a full-face portrait',
    observation: 'Full-face editorial mood communicates aspiration quickly; pairing it with a close-up makes individual texture easier to inspect.',
    designResponse: 'Each finish pairs an editorial frame with a close powder or liquid study.',
  },
  {
    brand: 'e.l.f. Cosmetics',
    focus: 'Shade chart & product-in-use context',
    hypotheticalAlternative: 'Dense shade chart grid',
    observation: 'Charts speed up side-by-side colour scanning, while an in-use cheek view adds placement context.',
    designResponse: 'The demo couples a labelled shade picker with a toggle between packaging and texture/application.',
  },
] as const;

export interface ProductProfileSpec {
  id: 'aura-beam' | 'glow-veil' | 'aura-tint';
  name: string;
  finishLabel: string;
  summary: string;
  heroPos: number;
  detailPositions: readonly number[];
  labelNote: string;
}

export const PRODUCT_DEVELOPMENT_PROFILES: readonly ProductProfileSpec[] = [
  {
    id: 'aura-beam',
    name: 'Aura Beam Highlighter',
    finishLabel: 'A touch of light',
    summary: 'Champagne-toned shimmer. The arc of light on powder distinguishes the finish from the ivory case.',
    heroPos: 15,
    detailPositions: [14, 15, 16, 17, 18],
    labelNote: 'Reading order moves from the monogram symbol and AURANA wordmark down to the finish descriptor and compact edge.',
  },
  {
    id: 'glow-veil',
    name: 'Glow Veil Blush',
    finishLabel: 'A soft flush',
    summary: 'Pressed colour. A brush, a powder stroke and the two shades help the viewer compare the options.',
    heroPos: 33,
    detailPositions: [33, 37, 38],
    labelNote: 'Shade names sit directly beneath their respective open pans so Peach Mist and Rosy Aura can be compared in one glance.',
  },
  {
    id: 'aura-tint',
    name: 'Aura Tint',
    finishLabel: 'A wash of colour',
    summary: 'Liquid colour. The sage cap and the rose swipe identify the format before the label is enlarged.',
    heroPos: 41,
    detailPositions: [3, 41, 42, 43],
    labelNote: 'Vertical glass proportions keep the primary lockup centred at eye level, letting the wet pigment carry the format cue.',
  },
] as const;

export const GRAPHIC_DESIGN_COLLATERAL = {
  boxAndApplicatorPositions: [7, 11, 20],
  socialCreativePositions: [4],
  posterPositions: [1, 31],
  productAdPositions: [24],
  promoConceptPositions: [16, 17, 18],
  collateralConceptPositions: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
} as const;

export const SEO_KEYWORD_ROWS = [
  {
    query: 'powder blush vs liquid tint',
    destination: 'Comparison guide',
    cta: 'Compare textures',
    intent: 'Intent hypothesis · volume to validate',
    targetId: 'find-your-finish-section',
  },
  {
    query: 'where to apply highlighter',
    destination: 'Illustrated placement guide',
    cta: 'See Aura Beam',
    intent: 'Intent hypothesis · volume to validate',
    targetId: 'ch-02',
    artworkPos: 25,
  },
  {
    query: 'peach vs rosy blush',
    destination: 'Shade comparison poster',
    cta: 'View Glow Veil',
    intent: 'Intent hypothesis · volume to validate',
    targetId: 'ch-02',
    artworkPos: 33,
  },
  {
    query: 'Aurana liquid tint',
    destination: 'Aura Tint concept page',
    cta: 'See the swatch',
    intent: 'Verify intended use on approved packaging before live claims',
    targetId: 'ch-07',
    artworkPos: 41,
  },
] as const;

export const LAUNCH_PHASES = [
  {
    window: 'Days 01–07',
    stage: 'Discovery',
    focus: 'Tease the closed compact, ask a finish question and prepare a creator demonstration.',
    measure: 'Reach and meaningful replies',
  },
  {
    window: 'Days 08–20',
    stage: 'Consideration & Trial',
    focus: 'Pair the launch artwork with the finder, link each guide to its matching product and invite exploration.',
    measure: 'Product views, bag adds and simulated checkout completion',
  },
  {
    window: 'Days 21–30',
    stage: 'Return',
    focus: 'Offer a saved comparison guide, an opt-in follow-up draft and a feedback question.',
    measure: 'Return sessions and repeat interaction (distinct from purchases)',
  },
] as const;

export const FUNNEL_STAGES = [
  { step: '01', name: 'See', question: 'Which finish is that?', metric: 'Reach & replies' },
  { step: '02', name: 'Compare', question: 'Is it glow, flush or tint?', metric: 'Finder starts & completes' },
  { step: '03', name: 'Inspect', question: 'How does the texture look?', metric: 'Product views & swatch switches' },
  { step: '04', name: 'Choose', question: 'Which shade and sample price?', metric: 'Add to bag sessions' },
  { step: '05', name: 'Return', question: 'Would I come back to try more?', metric: 'Return sessions & feedback' },
] as const;

export interface OfflineStrategySpec {
  num: string;
  title: string;
  subtitle: string;
  window: string;
  roleLabel: string;
  productFocus: string;
  summary: string;
  conversationStarter: string;
  whatSpreads: string;
  whatToCount: string;
  printFormat: string;
  printHint: string;
  artworkPositions: readonly number[];
  finderPreset: 'light' | 'flush' | 'tint';
}

export const JAIPUR_OFFLINE_STRATEGIES: readonly OfflineStrategySpec[] = [
  {
    num: '01',
    title: 'What’s in my bag?',
    subtitle: 'Make the product visible in an everyday setting',
    window: 'Days 01–06',
    roleLabel: 'Designer-led discovery',
    productFocus: 'Aura Beam Highlighter',
    summary:
      'At two permission-based Jaipur design or college club meetups, Shagun carries a pocket-sized foldout shaped like the compact. Outside shows the closed ivory lid; inside opens to the powder stroke in daylight. Place it beside a sketchbook during introductions so curious attendees can pick it up.',
    conversationStarter:
      '“Which would you want to see before choosing a highlighter, the compact or the powder in the light?”',
    whatSpreads:
      'Attendees who ask about the object can take a small folding guide and show the reveal to a classmate. No cosmetic samples or skin application.',
    whatToCount:
      'Tally visitor-initiated questions separately from prompted conversations, plus guides taken after an unprompted question. Compare both meetups per staffed hour.',
    printFormat: 'Pocket Compact Foldout',
    printHint: 'Closed pack exterior → open compact & champagne swatch reveal inside',
    artworkPositions: [15, 18],
    finderPreset: 'light',
  },
  {
    num: '02',
    title: 'Five minutes at the mirror',
    subtitle: 'Turn a product question into a useful consultation',
    window: 'Days 07–12',
    roleLabel: 'Designer-led feedback',
    productFocus: 'Glow Veil Blush',
    summary:
      'Propose a small advice desk at a Jaipur maker market with organiser permission. Shagun introduces herself as the designer beside a freestanding mirror, the Peach Mist and Rosy Aura comparison poster, and the ten-frame blush study. Visitors point to a visual and explain what felt easy or unclear.',
    conversationStarter:
      '“For a college day or a family function, which of these two looks would you pick? What would you need to see first?”',
    whatSpreads:
      'Each visitor receives a paper look card to show a friend who helps them get ready, noting their chosen finish on the front and the next open desk window on the back once a venue confirms.',
    whatToCount:
      'Record completed consultations, how many end in a clear choice, and anonymous question themes. Example hypothesis: if visitors keep asking where blush sits, move the application panel ahead of shade names.',
    printFormat: 'Mirror Look Card',
    printHint: 'Front: chosen blush look · Back: next open demonstration time (once confirmed)',
    artworkPositions: [33, 37],
    finderPreset: 'flush',
  },
  {
    num: '03',
    title: 'The salon lookbook',
    subtitle: 'Get discovered through a useful local resource',
    window: 'Days 13–20',
    roleLabel: 'Proposed neighbourhood collaboration',
    productFocus: 'Aura Tint & Glow Veil',
    summary:
      'Invite two independent Jaipur salons or makeup artists to review a reusable tabletop flipbook pairing a pressed pan and brush on one spread with a liquid swipe and cheek view on the next. Venues remain anonymous and decide freely whether to keep it on display — no commission or paid endorsement.',
    conversationStarter:
      '“Do you like the look of pressed colour or a liquid tint? Here are both ways to picture it.”',
    whatSpreads:
      'A visitor can tear off a paper comparison slip stamped with a non-personal serial number under venue code S1 or S2 to discuss with a friend or bring to a later desk.',
    whatToCount:
      'For each venue, track slips handed out and unique slips returned by day 30 with full denominators. Low returns at a busy venue signal a clearer invitation or better desk timing is needed.',
    printFormat: 'Tabletop Salon Flipbook & Slip',
    printHint: 'Reusable visual guide · tear-off slips labelled S1 / S2 (no live tracking or QR)',
    artworkPositions: [37, 41, 42],
    finderPreset: 'tint',
  },
  {
    num: '04',
    title: 'One for you, one for a friend',
    subtitle: 'Create a referral people can pass by hand',
    window: 'Days 21–30',
    roleLabel: 'Peer recommendations',
    productFocus: 'All three finishes',
    summary:
      'At a community session on days 21–23, offer a two-part tear-off invitation. One half reminds the visitor of their chosen finish; the other invites a friend to a free three-minute comparison at a proposed return desk on days 24–30 — no purchase, posting or sign-up required.',
    conversationStarter:
      '“Who would pick a different finish from yours? Take this half for them.”',
    whatSpreads:
      'Each card leaves space for “I picked ___ for you because ___” across the three campaign visuals. At the return desk, invited visitors place a token under Light, Flush or Tint to compare with their friend.',
    whatToCount:
      'Use a non-personal serial number on the guest half and count each unique returned guest half once against invitations issued. Record walk-ins without cards separately.',
    printFormat: 'Two-Part Tear-Off Invitation',
    printHint: 'Visitor half (saved finish) | Guest half (“I picked ___ for you because ___”)',
    artworkPositions: [1, 2, 3],
    finderPreset: 'light',
  },
] as const;

export const SOCIAL_FEED_GRID_POSITIONS = [14, 22, 1, 25, 24, 23, 37, 3, 41] as const;

export const SOCIAL_HIGHLIGHTS = ['Shades', 'How To', 'Studio', 'Textures', 'FAQs'] as const;

export interface CalendarEntrySpec {
  day: number;
  week: 1 | 2 | 3 | 4 | 5;
  format: string;
  copy: string;
  artworkPositions: readonly number[];
  intendedAction: string;
  measure: string;
  offlineWindow?: string;
}

export const SOCIAL_CALENDAR_30_DAYS: readonly CalendarEntrySpec[] = [
  { day: 1, week: 1, format: 'Story poll', copy: 'What catches your eye first, light or colour?', artworkPositions: [14], intendedAction: 'Vote', measure: 'Votes', offlineWindow: 'Jaipur Pilot 01 · What’s in my bag? (Days 01–06)' },
  { day: 2, week: 1, format: 'Feed still', copy: 'What is inside the ivory compact?', artworkPositions: [15], intendedAction: 'Save the preview', measure: 'Saves', offlineWindow: 'Jaipur Pilot 01 · What’s in my bag? (Days 01–06)' },
  { day: 3, week: 1, format: 'Research task', copy: 'Which finish words need a picture?', artworkPositions: [57], intendedAction: 'Prepare five interview prompts', measure: 'Questions ready', offlineWindow: 'Jaipur Pilot 01 · What’s in my bag? (Days 01–06)' },
  { day: 4, week: 1, format: 'Reel 1', copy: 'One lid, three finishes', artworkPositions: [14, 16, 37, 42, 1], intendedAction: 'Choose your finish', measure: 'Completions', offlineWindow: 'Jaipur Pilot 01 · What’s in my bag? (Days 01–06)' },
  { day: 5, week: 1, format: 'Story quiz', copy: 'Which swatch looks like powder?', artworkPositions: [18, 41], intendedAction: 'Pick a swatch', measure: 'Answers', offlineWindow: 'Jaipur Pilot 01 · What’s in my bag? (Days 01–06)' },
  { day: 6, week: 1, format: 'Creator brief', copy: 'The same compact in two lights', artworkPositions: [17, 18], intendedAction: 'Review storyboard', measure: 'Review status', offlineWindow: 'Jaipur Pilot 01 · What’s in my bag? (Days 01–06)' },
  { day: 7, week: 1, format: 'Email draft', copy: 'A little light for your makeup bag', artworkPositions: [1], intendedAction: 'Preview the range', measure: 'Link clicks if sent', offlineWindow: 'Jaipur Pilot 02 · Five minutes at the mirror (Days 07–12)' },
  { day: 8, week: 2, format: 'Launch poster', copy: 'Glow in your Own Light', artworkPositions: [1], intendedAction: 'Open the finder', measure: 'Finder starts', offlineWindow: 'Jaipur Pilot 02 · Five minutes at the mirror (Days 07–12)' },
  { day: 9, week: 2, format: 'Carousel 1', copy: 'Where would you place the light?', artworkPositions: [22, 24, 25], intendedAction: 'Save the guide', measure: 'Saves', offlineWindow: 'Jaipur Pilot 02 · Five minutes at the mirror (Days 07–12)' },
  { day: 10, week: 2, format: 'Story slider', copy: 'How much glow feels like you?', artworkPositions: [23], intendedAction: 'Move the slider', measure: 'Responses', offlineWindow: 'Jaipur Pilot 02 · Five minutes at the mirror (Days 07–12)' },
  { day: 11, week: 2, format: 'Guide', copy: 'Powder blush or liquid tint?', artworkPositions: [37, 42], intendedAction: 'Compare textures', measure: 'Comparison opens', offlineWindow: 'Jaipur Pilot 02 · Five minutes at the mirror (Days 07–12)' },
  { day: 12, week: 2, format: 'Feed still', copy: 'Peach Mist or Rosy Aura?', artworkPositions: [33], intendedAction: 'Compare shades', measure: 'Product views', offlineWindow: 'Jaipur Pilot 02 · Five minutes at the mirror (Days 07–12)' },
  { day: 13, week: 2, format: 'Reel 2', copy: 'Pan or wand?', artworkPositions: [37, 43, 42, 3], intendedAction: 'Try both paths', measure: 'Finder completions', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 14, week: 2, format: 'Community task', copy: 'What would help you decide?', artworkPositions: [59], intendedAction: 'Group common questions', measure: 'Question themes', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 15, week: 3, format: 'Story Q&A', copy: 'Where can I see tint on a cheek?', artworkPositions: [42], intendedAction: 'Open the application view', measure: 'Link taps', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 16, week: 3, format: 'Feed still', copy: 'A little colour. Your natural aura.', artworkPositions: [3], intendedAction: 'See Aura Tint', measure: 'Product views', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 17, week: 3, format: 'Carousel 2', copy: 'A shade, a swipe, a cheek', artworkPositions: [43, 41, 42], intendedAction: 'Save the comparison', measure: 'Saves', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 18, week: 3, format: 'Creator preview', copy: 'Window light and warm indoor light', artworkPositions: [18], intendedAction: 'Review the two frames', measure: 'Review status', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 19, week: 3, format: 'Story poll', copy: 'Packaging first or texture first?', artworkPositions: [15, 24], intendedAction: 'Vote', measure: 'Votes', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 20, week: 3, format: 'Email draft', copy: 'Choose the finish you want to see', artworkPositions: [4], intendedAction: 'Open the comparison', measure: 'Link clicks if sent', offlineWindow: 'Jaipur Pilot 03 · The salon lookbook (Days 13–20)' },
  { day: 21, week: 3, format: 'Planning task', copy: 'Which question belongs in Highlights?', artworkPositions: [59], intendedAction: 'Update the draft FAQ', measure: 'Questions covered', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 22, week: 4, format: 'How-to post', copy: 'Where to place the light', artworkPositions: [25], intendedAction: 'Save for later', measure: 'Saves', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 23, week: 4, format: 'Story', copy: 'How does a sponge shape change placement?', artworkPositions: [55], intendedAction: 'Choose a shape', measure: 'Replies', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 24, week: 4, format: 'Feed detail', copy: 'A closer look at pressed colour', artworkPositions: [38], intendedAction: 'See Glow Veil', measure: 'Detail opens', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 25, week: 4, format: 'Reel plan', copy: 'Three tools on the dressing table', artworkPositions: [52, 55, 56], intendedAction: 'Choose a tool', measure: 'Shares', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 26, week: 4, format: 'Guide', copy: 'From a rose swipe to a cheek view', artworkPositions: [41, 42], intendedAction: 'Compare the views', measure: 'Guide completions', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 27, week: 4, format: 'Email draft', copy: 'Your saved finish, one more way to wear it', artworkPositions: [25], intendedAction: 'Read the guide', measure: 'Return visits if sent', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 28, week: 4, format: 'Story prompt', copy: 'Which comparison is still missing?', artworkPositions: [4], intendedAction: 'Send a suggestion', measure: 'Useful replies', offlineWindow: 'Jaipur Pilot 04 · One for you, one for a friend (Days 21–30)' },
  { day: 29, week: 5, format: 'Review task', copy: 'Where would a shopper leave the journey?', artworkPositions: [58], intendedAction: 'Review the sample funnel', measure: 'Test priority', offlineWindow: 'Jaipur Pilot 04 · Return desk review (Days 24–30)' },
  { day: 30, week: 5, format: 'Campaign recap', copy: 'Light, flush or tint. What did you choose?', artworkPositions: [1, 2, 3], intendedAction: 'Explore the collection', measure: 'Finder completions', offlineWindow: 'Jaipur Pilot 04 · Return desk recap (Days 24–30)' },
] as const;

export const SAMPLE_CAROUSELS = [
  {
    id: 'carousel-01',
    title: 'Carousel 01 · Where would you place the light?',
    slides: [
      'Slide 1: Where would you place the light?',
      'Slide 2: Start with the texture.',
      'Slide 3: Follow the brush in the placement guide.',
      'End: Save the guide.',
    ],
    artworkPositions: [22, 24, 25],
  },
  {
    id: 'carousel-02',
    title: 'Carousel 02 · Which shade would you reach for?',
    slides: [
      'Slide 1: Which shade would you reach for?',
      'Slide 2: Look at the edge of the swipe.',
      'Slide 3: Now compare it on the cheek.',
      'End: Explore Aura Tint.',
    ],
    artworkPositions: [43, 41, 42],
  },
] as const;

export const SHOOT_LIST_SPECS = [
  {
    product: 'Aura Beam Highlighter',
    setups:
      'Overhead closed pack on sage, then a 45° open compact on stone. Diffused side light with a movable reflector to catch pan embossing. Macro of the powder edge.',
    ratios: '9:16 vertical · 4:5 still · wide banner crop',
  },
  {
    product: 'Glow Veil Blush',
    setups:
      'Overhead Peach Mist and Rosy Aura side by side. Introduce a brush in frame two at an angle. Soft fill, uncluttered background, identical swatch scale.',
    ratios: '9:16 vertical · 4:5 still · wide banner crop',
  },
  {
    product: 'Aura Tint',
    setups:
      'Eye-level frosted bottle with sage cap, then top-down swipe and approved cheek application reference. Soft backlight on glass edge plus colour reference card.',
    ratios: '9:16 vertical · 4:5 still · wide banner crop',
  },
] as const;

export interface ReelStoryboardSpec {
  id: string;
  title: string;
  duration: string;
  linkedDay: string;
  beats: readonly {
    time: string;
    durationSec: number;
    artworkPos: number;
    line: string;
    visual: string;
    transition: string;
  }[];
}

export const REEL_STORYBOARDS: readonly ReelStoryboardSpec[] = [
  {
    id: 'reel-1',
    title: 'Reel 1 · One lid, three finishes',
    duration: '15 seconds',
    linkedDay: 'Day 04',
    beats: [
      { time: '00–02s', durationSec: 2, artworkPos: 14, visual: 'Closed ivory compact, slow push in', line: 'What finish are you looking for?', transition: 'Match cut on circular lid' },
      { time: '02–05s', durationSec: 3, artworkPos: 16, visual: 'Powder pan catching afternoon light', line: 'A touch of light.', transition: 'Swipe cut across powder edge' },
      { time: '05–08s', durationSec: 3, artworkPos: 37, visual: 'Brush meets the pressed blush pan', line: 'A soft flush.', transition: 'Action cut on brush stroke' },
      { time: '08–12s', durationSec: 4, artworkPos: 42, visual: 'Follow liquid swipe into cheek view', line: 'A wash of colour.', transition: 'Clean dissolve to key art' },
      { time: '12–15s', durationSec: 3, artworkPos: 1, visual: 'Hold campaign poster & separate CTA', line: 'Find your finish.', transition: 'Static hold for silent reading' },
    ],
  },
  {
    id: 'reel-2',
    title: 'Reel 2 · Pan or wand?',
    duration: '15 seconds',
    linkedDay: 'Day 13',
    beats: [
      { time: '00–03s', durationSec: 3, artworkPos: 37, visual: 'Two formats framed side by side', line: 'Same colour family. Which format?', transition: 'Clean split wipe' },
      { time: '03–06s', durationSec: 3, artworkPos: 38, visual: 'Highlight pressed pan texture below board', line: 'Powder with a brush.', transition: 'Match cut to applicator' },
      { time: '06–10s', durationSec: 4, artworkPos: 43, visual: 'Liquid wand beside rose glass bottle', line: 'Liquid with a wand.', transition: 'Vertical slide up' },
      { time: '10–13s', durationSec: 3, artworkPos: 42, visual: 'Hold on cheek application study', line: 'Check the cheek view.', transition: 'Soft crossfade' },
      { time: '13–15s', durationSec: 2, artworkPos: 3, visual: 'End card linking comparison guide', line: 'Compare textures.', transition: 'Static hold for tap' },
    ],
  },
] as const;

export const JOURNEY_MAP_STEPS = [
  { step: 1, stage: 'Social preview', question: 'Which finish is that?', response: 'Preserve a direct link to the matching product.', event: 'campaign_open' },
  { step: 2, stage: 'Home', question: 'Where should I start?', response: 'Show one clear finder action beside Shop all.', event: 'finder_start' },
  { step: 3, stage: 'Finder', question: 'Is it a glow, a flush or a tint?', response: 'Offer labelled choices and a back button.', event: 'finder_complete' },
  { step: 4, stage: 'Collection', question: 'How do these compare?', response: 'Show format, finish and sample price together.', event: 'collection_view' },
  { step: 5, stage: 'Product', question: 'Can I see the swatch?', response: 'Switch view (pack vs texture) and select a named shade.', event: 'product_view / shade_select' },
  { step: 6, stage: 'Bag', question: 'What will I pay?', response: 'Expose quantity, remove and recomputed INR total.', event: 'add_to_bag / bag_view' },
  { step: 7, stage: 'Demo checkout', question: 'Did that work?', response: 'Review, confirm once and show a local sample receipt.', event: 'checkout_start / demo_complete' },
] as const;

export const INTERVIEWER_ROUTE = [
  {
    time: '00:00–00:45',
    pillar: 'Creative thinking',
    targetId: 'ch-02',
    prompt: 'Open the logo study, then compare the powder and liquid cues. Why does a highlight differ from a tint at a glance?',
  },
  {
    time: '00:45–01:35',
    pillar: 'Marketing understanding',
    targetId: 'jaipur-offline-pilot',
    prompt: 'Trace a post to its landing view. Then: “If Instagram disappeared tomorrow, how would you know that someone recommended AURANA?” Show the paper guest half & return tally.',
  },
  {
    time: '01:35–03:00',
    pillar: 'Technical knowledge',
    targetId: 'ch-07',
    prompt: 'Use the finder, switch views, choose a shade, edit the bag and complete demo checkout. Show which layer validates the price.',
  },
  {
    time: '03:00–04:00',
    pillar: 'AI integration',
    targetId: 'ch-08',
    prompt: 'Ask for the cheek view, open the reference, then try an unsupported question. Explain the real mode, limits and human review.',
  },
  {
    time: '04:00–05:00',
    pillar: 'Business understanding',
    targetId: 'ch-09',
    prompt: 'Change the conversion assumption, explain the 36-order threshold and name the next validation task.',
  },
] as const;

export const VERIFIED_TECH_STACK = [
  { name: 'React 19', role: 'Component views, state & accessible modals (verified in package.json)', status: 'Active' },
  { name: 'TypeScript 7 & Vite 8', role: 'Typed catalogue, shop engine & SPA build pipeline', status: 'Active' },
  { name: 'Tailwind CSS 4', role: 'Scoped warm editorial styling & responsive grids', status: 'Active' },
  { name: 'pdfjs-dist', role: 'Inline 26-page brand presentation canvas viewer', status: 'Active' },
  { name: 'lucide-react', role: 'Accessible UI iconography', status: 'Active' },
  { name: 'node:test & tsx', role: 'Fast unit tests for cart math, AI matcher & calculators', status: 'Active' },
  { name: 'Express / MongoDB Sandbox API', role: 'Proposed backend persistence & server-enforced auth', status: 'Proposed' },
  { name: 'Approved LLM Integration', role: 'Future grounded server proxy (currently scripted demo)', status: 'Proposed' },
] as const;

export const BUSINESS_READINESS_GATES = [
  {
    gate: '01 · Formulation, safety & claims',
    owner: 'Qualified cosmetic specialist & legal reviewer',
    evidence: 'Stability, ingredient safety review & substantiation for any label or ad claim.',
  },
  {
    gate: '02 · Shade validation & packaging',
    owner: 'Product designer & packaging supplier',
    evidence: 'Approved physical drawdown, carton dielines, allergen/INCI copy & print proofs.',
  },
  {
    gate: '03 · Production, QA & inventory',
    owner: 'Manufacturing partner & operations lead',
    evidence: 'Vendor quotes, batch QA sign-off, stock-keeping SKUs & shelf-life records.',
  },
  {
    gate: '04 · Checkout, fulfilment & support',
    owner: 'Engineering & customer operations',
    evidence: 'Payment gateway, GST/shipping policy, returns workflow, privacy notice & WCAG audit.',
  },
  {
    gate: '05 · Small pilot & measurement',
    owner: 'Brand & marketing lead',
    evidence: 'Real baseline analytics, moderated usability sessions & transparent post-launch review.',
  },
] as const;

export const SIX_STEP_PRESENTATION = [
  {
    step: 1,
    title: 'The question',
    takeaway: 'Can a shopper tell the difference between a glow, a flush and a tint on their phone without trying them in person?',
    body: 'Instead of crowding the screen with claims, AURANA pairs every format with one clear visual clue: sunlight across powder, a brush beside blush, and a rose swipe next to tint.',
    artworkPos: 16,
  },
  {
    step: 2,
    title: 'The identity',
    takeaway: 'One monogram holds steady across a compact lid, an app icon, a business card and a storefront window.',
    body: 'Approved source palette (Eggshell White, Sage Green, Steel Blue, Light Mist Gray and Jet Black) grounds the quiet botanical system while ivory and rose tones carry the campaign.',
    artworkPos: 15,
  },
  {
    step: 3,
    title: 'Three finishes',
    takeaway: 'Every product profile shows both packaging and texture so colour and format read before a label is enlarged.',
    body: 'Aura Beam Highlighter brings champagne shimmer, Glow Veil Blush contrasts Peach Mist and Rosy Aura pressed pans, and Aura Tint reveals a buildable liquid wash beside its cheek view.',
    artworkPos: 33,
  },
  {
    step: 4,
    title: 'The launch plan',
    takeaway: 'One cohesive 30-day route connects social Reels, SEO intent guides, and a zero-ad-spend Jaipur offline pilot.',
    body: 'Digital discovery proposes ₹18,000 across creator, production and media. Alongside it, four paper-only community touchpoints test organic word of mouth without paid ads or live tracking.',
    artworkPos: 58,
  },
  {
    step: 5,
    title: 'Try the shop',
    takeaway: 'An end-to-end simulated shop proves how the choice carries from finder to bag, receipt and role-gated stock control.',
    body: 'Integer-paise INR pricing, shade switching, duplicate-safe mock orders, local enquiries and a transparent “How this works” contract keep the flow honest inside the preview.',
    artworkPos: 60,
  },
  {
    step: 6,
    title: 'What I would test',
    takeaway: 'Before spending on production or media, validate shade comprehension, mobile swatch findability and variable costs.',
    body: 'Start with five short interviews, a mobile comparison task (target: at least 4 of 5 finding the swatch unassisted) and actual fulfilment quotes to stress-test the 36-order break-even assumption.',
    artworkPos: 62,
  },
] as const;
