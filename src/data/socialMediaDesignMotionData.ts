export type SocialMotionGroupId = 'food' | 'wellness' | 'interiors' | 'campus';

export type SocialMotionProjectSlug =
  | 'tell-a-tale-food'
  | 'lyef-meta-rebalance'
  | 'interiors-social-designs'
  | 'campus-jecrc-motion';

export interface SocialMotionImagePiece {
  id: string;
  groupId: SocialMotionGroupId;
  orderInGroup: number;
  title: string;
  formatLabel: string;
  brandCredit: string | null;
  caption: string;
  extraNote?: string;
  assetFileName: string;
  src: string;
  alt: string;
  aspectRatioCss: string;
  aspectBadge: string;
  width: number;
  height: number;
}

export interface SocialMotionVideoPiece {
  id: 'gandhi-jayanti' | 'dussehra';
  groupId: 'campus';
  title: string;
  subtitle: string;
  organization: string;
  caption: string;
  assetFileName: string;
  videoSrc: string;
  posterFileName: string;
  posterSrc: string;
  posterTimestampSeconds: number;
  durationSeconds: number;
  hasAudio: boolean;
  alt: string;
}

export interface SocialMotionGroupMeta {
  id: SocialMotionGroupId;
  indexLabel: string;
  projectSlug: SocialMotionProjectSlug;
  heading: string;
  subheading: string;
  intro: string;
}

export const SOCIAL_MOTION_COLLECTION_TITLE = 'Social Media Design & Motion';

export const SOCIAL_MOTION_COLORS = {
  burgundy: '#5B0F1A',
  ivory: '#F7F3EE',
  espresso: '#422515',
  warmCard: '#FBF6EE',
  antiqueGold: '#A3713E',
} as const;

export const SOCIAL_MOTION_GROUPS: SocialMotionGroupMeta[] = [
  {
    id: 'food',
    indexLabel: '01',
    projectSlug: 'tell-a-tale-food',
    heading: 'Food',
    subheading: 'Tell-a-Tale Studios and a separate carousel cover',
    intro:
      'Square culinary feed posts created with Tell-a-Tale Studios alongside a standalone 2×3 Pav Bhaji portrait carousel cover.',
  },
  {
    id: 'wellness',
    indexLabel: '02',
    projectSlug: 'lyef-meta-rebalance',
    heading: 'Wellness',
    subheading: 'Tell-a-Tale Studios',
    intro:
      'A 4×5 visual product advertisement placing product form, emerald-and-gold contrast, and stone pedestal texture at center stage.',
  },
  {
    id: 'interiors',
    indexLabel: '03',
    projectSlug: 'interiors-social-designs',
    heading: 'Interiors',
    subheading: 'Two independent designs',
    intro:
      'Two separate interior social designs: a square retail promotion for Modern Furniture Sale and an uncropped GoodHomes Instagram post mockup collage.',
  },
  {
    id: 'campus',
    indexLabel: '04',
    projectSlug: 'campus-jecrc-motion',
    heading: 'Campus',
    subheading: 'JECRC University and JU Makerspace Club',
    intro:
      'Past campus visual design and two 9:16 vertical festival motion greetings created for JECRC University and JU Makerspace Club.',
  },
];

export const FOOD_GROUP_PIECES: SocialMotionImagePiece[] = [
  {
    id: 'tell-a-tale-kebabs',
    groupId: 'food',
    orderInGroup: 1,
    title: 'Kebabs with green chutney',
    formatLabel: 'Square feed post',
    brandCredit: 'Tell-a-Tale Studios',
    caption:
      'White serif lettering opens the line, and a handwritten yellow phrase finishes it against the dark wood.',
    assetFileName: 'tell-a-tale-kebabs.webp',
    src: '/assets/social-motion/tell-a-tale-kebabs.webp',
    alt: 'Square Tell-a-Tale Studios food post showing spiced kebabs with green chutney in a ceramic skillet on dark wood with headline text.',
    aspectRatioCss: '1 / 1',
    aspectBadge: '1:1 Square',
    width: 1080,
    height: 1080,
  },
  {
    id: 'tell-a-tale-pav-bhaji',
    groupId: 'food',
    orderInGroup: 2,
    title: 'Pav Bhaji',
    formatLabel: 'Square feed post',
    brandCredit: 'Tell-a-Tale Studios',
    caption:
      'The headline sits below the copper bowl, leaving the butter and coriander in focus.',
    assetFileName: 'tell-a-tale-pav-bhaji.webp',
    src: '/assets/social-motion/tell-a-tale-pav-bhaji.webp',
    alt: 'Square Tell-a-Tale Studios food post showing Pav Bhaji in a copper bowl with butter and coriander and headline text beneath.',
    aspectRatioCss: '1 / 1',
    aspectBadge: '1:1 Square',
    width: 1080,
    height: 1080,
  },
  {
    id: 'tell-a-tale-thali',
    groupId: 'food',
    orderInGroup: 3,
    title: 'Indian thali',
    formatLabel: 'Square feed post',
    brandCredit: 'Tell-a-Tale Studios',
    caption:
      'Terracotta bowls and folded flatbread frame the meal. The arrows visible in this artwork are part of the image.',
    assetFileName: 'tell-a-tale-thali.webp',
    src: '/assets/social-motion/tell-a-tale-thali.webp',
    alt: 'Square Tell-a-Tale Studios post displaying a traditional Indian thali in a terracotta platter with folded flatbread and bowls; decorative carousel arrows inside the artwork.',
    aspectRatioCss: '1 / 1',
    aspectBadge: '1:1 Square',
    width: 1080,
    height: 1080,
  },
  {
    id: 'pav-bhaji-cover',
    groupId: 'food',
    orderInGroup: 4,
    title: 'Pav Bhaji',
    formatLabel: 'Portrait carousel cover, 2×3',
    brandCredit: null,
    caption:
      'Standalone design with warm copper tones, melting butter, toasted pav, chopped red onions, and headline invitation.',
    extraNote: 'Standalone portrait carousel cover (no assumed studio credit; single cover frame supplied).',
    assetFileName: 'pav-bhaji-cover.webp',
    src: '/assets/social-motion/pav-bhaji-cover.webp',
    alt: 'Portrait 2:3 carousel cover titled Pav Bhaji like you have never seen it, plated with spiced bhaji, butter, toasted pav buns, diced onions, and lemon wedge.',
    aspectRatioCss: '2 / 3',
    aspectBadge: '2:3 Portrait Cover',
    width: 1024,
    height: 1536,
  },
];

export const PAV_BHAJI_LAYOUT_COMPARISON_NOTE =
  'The square post gives the dish the first word. The portrait cover starts with a headline and invites the viewer into the styling process.';

export const WELLNESS_GROUP_PIECES: SocialMotionImagePiece[] = [
  {
    id: 'tell-a-tale-lyef',
    groupId: 'wellness',
    orderInGroup: 1,
    title: 'Lyef Meta Re:Balance',
    formatLabel: 'Product advertisement, 4×5',
    brandCredit: 'Tell-a-Tale Studios',
    caption:
      'An emerald pack, a gold accent and a dark stone pedestal draw the eye to the label.',
    extraNote:
      'Presented strictly as visual product advertisement composition; the printed SHOP NOW motif inside the artwork has no active store link.',
    assetFileName: 'tell-a-tale-lyef.webp',
    src: '/assets/social-motion/tell-a-tale-lyef.webp',
    alt: 'Lyef Meta Re:Balance 4:5 dark green and gold product advertisement on a tiered dark stone pedestal with Tell-a-Tale Studios emblem.',
    aspectRatioCss: '4 / 5',
    aspectBadge: '4:5 Portrait Ad',
    width: 1080,
    height: 1350,
  },
];

export const INTERIORS_GROUP_PIECES: SocialMotionImagePiece[] = [
  {
    id: 'modern-furniture-sale',
    groupId: 'interiors',
    orderInGroup: 1,
    title: 'Modern Furniture Sale',
    formatLabel: 'Square retail promotion',
    brandCredit: null,
    caption: 'A fine border frames the offer over a neutral sofa.',
    extraNote:
      'Independent square retail promotional graphic. The printed Shop now typography is part of the artwork only.',
    assetFileName: 'modern-furniture-sale.webp',
    src: '/assets/social-motion/modern-furniture-sale.webp',
    alt: 'Square Modern Furniture Sale graphic featuring an upholstered sculpted sofa framed by thin hairline borders and 35% off text.',
    aspectRatioCss: '1 / 1',
    aspectBadge: '1:1 Square',
    width: 1080,
    height: 1080,
  },
  {
    id: 'goodhomes-mockup',
    groupId: 'interiors',
    orderInGroup: 2,
    title: 'GoodHomes',
    formatLabel: 'Instagram post mockup',
    brandCredit: null,
    caption:
      'A warm collage brings a home bar, dining area and bedroom into one composition.',
    extraNote:
      'Uncropped Instagram mockup frame preserved in full; username placeholder and engagement counters visible in the mockup belong solely to the template artwork.',
    assetFileName: 'goodhomes-mockup.webp',
    src: '/assets/social-motion/goodhomes-mockup.webp',
    alt: 'Complete uncropped GoodHomes Instagram post mockup displaying a multi-room interior collage of a home bar, dining table, and bedroom inside a social card frame.',
    aspectRatioCss: '1476 / 1904',
    aspectBadge: 'Instagram Mockup',
    width: 1476,
    height: 1904,
  },
];

export const CAMPUS_STATIC_PIECES: SocialMotionImagePiece[] = [
  {
    id: 'maker-x-bootcamp',
    groupId: 'campus',
    orderInGroup: 1,
    title: 'Maker-X Bootcamp',
    formatLabel: 'Robotics workshop poster',
    brandCredit: 'JECRC University · JU Makerspace Club',
    caption: 'Blue and yellow brush strokes frame the robots and the event details.',
    extraNote:
      'Past campus poster showcasing layout and graphic hierarchy for JECRC University and JU Makerspace Club.',
    assetFileName: 'maker-x-bootcamp.webp',
    src: '/assets/social-motion/maker-x-bootcamp.webp',
    alt: 'Maker-X Bootcamp square robotics workshop poster with cobalt blue and yellow textured paint strokes, dual omni-wheel robot illustrations, and JECRC University and JU Makerspace Club emblems.',
    aspectRatioCss: '1 / 1',
    aspectBadge: '1:1 Poster',
    width: 1024,
    height: 1024,
  },
];

export const CAMPUS_VIDEO_PIECES: SocialMotionVideoPiece[] = [
  {
    id: 'gandhi-jayanti',
    groupId: 'campus',
    title: 'Gandhi Jayanti',
    subtitle: '5 seconds, vertical, silent',
    organization: 'JECRC University · JU Makerspace Club',
    caption: 'An illustrated walk toward a monument with a message about truth and peace.',
    assetFileName: 'gandhi-jayanti.mp4',
    videoSrc: '/assets/social-motion/gandhi-jayanti.mp4',
    posterFileName: 'gandhi-jayanti-poster.webp',
    posterSrc: '/assets/social-motion/gandhi-jayanti-poster.webp',
    posterTimestampSeconds: 3.75,
    durationSeconds: 5,
    hasAudio: false,
    alt: 'Vertical 9:16 Gandhi Jayanti motion greeting showing an illustrated figure walking with a child toward a dome monument with JU Makerspace Club wish.',
  },
  {
    id: 'dussehra',
    groupId: 'campus',
    title: 'Happy Dussehra',
    subtitle: '11.6 seconds, vertical, with audio',
    organization: 'JECRC University · JU Makerspace Club',
    caption: 'A red and orange composition reveals an archer silhouette.',
    assetFileName: 'dussehra.mp4',
    videoSrc: '/assets/social-motion/dussehra.mp4',
    posterFileName: 'dussehra-poster.webp',
    posterSrc: '/assets/social-motion/dussehra-poster.webp',
    posterTimestampSeconds: 8.7,
    durationSeconds: 11.6,
    hasAudio: true,
    alt: 'Vertical 9:16 Happy Dussehra motion greeting with crimson-and-amber atmosphere revealing a bowman silhouette and JU Makerspace Club message.',
  },
];

export const ALL_SOCIAL_MOTION_STATIC_PIECES: SocialMotionImagePiece[] = [
  ...FOOD_GROUP_PIECES,
  ...WELLNESS_GROUP_PIECES,
  ...INTERIORS_GROUP_PIECES,
  ...CAMPUS_STATIC_PIECES,
];

/**
 * Resolves available Food group artworks strictly without inserting broken images
 * or fabricating missing source artwork (`tell-a-tale-pav-bhaji.webp` stays omitted unless present).
 */
export function resolveAvailableFoodGroupPieces(
  isAssetAvailable: (fileName: string) => boolean,
): SocialMotionImagePiece[] {
  return FOOD_GROUP_PIECES.filter((piece) => isAssetAvailable(piece.assetFileName));
}

/**
 * Builds the "One dish, two layouts" Pav Bhaji pairing purely from available Pav Bhaji pieces.
 * When both `tell-a-tale-pav-bhaji.webp` and `pav-bhaji-cover.webp` exist, returns both in side-by-side order.
 */
export function resolvePavBhajiLayoutPairing(
  isAssetAvailable: (fileName: string) => boolean,
): SocialMotionImagePiece[] {
  return FOOD_GROUP_PIECES.filter(
    (piece) =>
      (piece.id === 'tell-a-tale-pav-bhaji' || piece.id === 'pav-bhaji-cover') &&
      isAssetAvailable(piece.assetFileName),
  );
}

/**
 * Maps any of the four Social Media Design & Motion project slugs to its default group tab.
 */
export function resolveGroupForProjectSlug(slug: string): SocialMotionGroupId {
  const match = SOCIAL_MOTION_GROUPS.find((g) => g.projectSlug === slug);
  return match ? match.id : 'food';
}
