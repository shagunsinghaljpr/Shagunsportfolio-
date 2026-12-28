export type AuranaProductLine =
  | 'Glow Veil Blush'
  | 'Aura Beam Highlighter'
  | 'Aura Tint'
  | 'Aura Base Foundation'
  | 'Tools & Accessories'
  | 'Beauty Sponge'
  | 'Brush Sets'
  | 'Lash Curler'
  | 'Aura Prime Cooling Primer Stick'
  | 'BB Cream'
  | 'Aura Conceal Concealer'
  | 'Define Aura Contour Stick'
  | 'Sculpt Aura Bronzer'
  | 'Eye Edit Eyeshadow Palette'
  | 'Soft Aura Kajal'
  | 'Aura Line Liquid Eyeliner Pen'
  | 'Define Lash Mascara'
  | 'Aura Lip Colour'
  | 'Lip Gloss'
  | 'Lip Veil Liquid Lipstick'
  | 'Brand Identity'
  | 'Skincare Concepts'
  | 'Haircare Concept';

export type AuranaArtworkType =
  | 'Campaign Poster'
  | 'Contact Sheet'
  | 'Social Media Creative'
  | 'Stationery Mockup'
  | 'Packaging Mockup'
  | 'Signage Mockup'
  | 'Brand Application Board'
  | 'Merchandise Mockup'
  | 'Identity Archive'
  | 'Strategy'
  | 'Catalogue'
  | 'UI/UX'
  | 'Shot Board'
  | 'Case Study';

export type AuranaChapterKey = '01' | '02' | '03' | '04' | '06' | '07' | '08' | '09' | '11';

export type AuranaFinderMood = 'soft-daily' | 'warm-editorial' | 'brand-world';
export type AuranaFinderFocus = 'packaging' | 'texture';

export interface AuranaArtworkItem {
  id: string;
  imageUrl: string;
  sourceFile: string;
  contentHash: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  altText: string;
  product: AuranaProductLine;
  parentCategory?: AuranaProductLine;
  type: AuranaArtworkType;
  chapter: AuranaChapterKey;
  sourceGroup:
    | 'batch-01-verified'
    | 'identity-archive'
    | 'campaign-restored'
    | 'batch-04-verified'
    | 'batch-05-verified'
    | 'batch-06-verified';
  includeInEditorialSpread: boolean;
}

export interface AuranaDocumentAsset {
  id: string;
  title: string;
  description: string;
  label: string;
  pageCount: number;
  fileSizeBytes: number;
  contentHash: string;
  url: string;
  downloadFileName: string;
}

export const AURANA_BRAND_PRESENTATION_PDF: AuranaDocumentAsset = {
  id: 'AURANA-PDF-001',
  title: 'AURANA Brand Identity Presentation',
  description:
    'Explore the logo, colour palette and typography, then see how the identity appears on packaging, storefronts, business cards and social media.',
  label: 'PDF · 26 pages · 2.8 MB',
  pageCount: 26,
  fileSizeBytes: 2781352,
  contentHash: '3f9b31dc4a072ab07028618996211a1410be4752eccb0da9f2185853cdd8a80a',
  url: '/assets/aistudio/BRAND_NAME-_AURANA__SHAGUN_SINGHA_3f9b31dc.pdf',
  downloadFileName: 'AURANA-Brand-Identity-Presentation.pdf',
};

export interface AuranaFinderResult {
  key: string;
  headline: string;
  summary: string;
  recommendationNote: string;
  artworkIds: string[];
}

export const AURANA_COVER_ARTWORK_ID = 'AU-011';

export const AURANA_ALL_ARTWORKS: AuranaArtworkItem[] = [
  // Verified Batch 01 artworks (9 exact visual matches from the current upload)
  {
    id: 'AU-011',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.05_AM_beaea28c.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.05_AM_beaea28c.jpeg',
    contentHash: 'beaea28c6005631fea57b40164f29373f54b46cfdbd670826d98543b59cba505',
    width: 1122,
    height: 1402,
    title: 'A little colour. Your natural aura.',
    caption:
      'Aura Tint key poster pairing a frosted rose bottle and sage cap on travertine stone with soft botanical shadows and quiet editorial typography.',
    altText:
      'AURANA Aura Tint editorial poster showing a frosted rose glass bottle with a sage green cap on stone beside white baby’s breath flowers.',
    product: 'Aura Tint',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-013',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.05_AM__1__1432bf5f.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.05_AM__1__1432bf5f.jpeg',
    contentHash: '1432bf5f9f238932e00590065ada0c0876207801b4e2abc1048719ac8a20945f',
    width: 1536,
    height: 1024,
    title: 'From bottle to cheek',
    caption:
      'Ten-frame visual sequence following the Aura Tint bottle from studio elevations and macro frosting to swatch texture, cheek application, and sunlit surfaces.',
    altText:
      'Ten-panel contact sheet showing the AURANA Aura Tint bottle in studio light, texture swatch, cheek application, mirror vanity, and botanical still lifes.',
    product: 'Aura Tint',
    type: 'Contact Sheet',
    chapter: '07',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-014',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.05_AM__2__7892044c.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.05_AM__2__7892044c.jpeg',
    contentHash: '7892044cccb10e37cc8efe573d188aafa26d4fef4d289e2084e15ce0684614bf',
    width: 1080,
    height: 600,
    title: 'Winter offer and product explainer',
    caption:
      'Side-by-side skincare social concepts pairing a warm coral winter bundle promotion with a benefit-callout flatlay for an orange cream tube. Promotional copy and offers are illustrative concepts.',
    altText:
      'Two AURANA skincare social media creatives side by side: a coral winter bundle offer and a cream tube flatlay with benefit callouts.',
    product: 'Skincare Concepts',
    type: 'Social Media Creative',
    chapter: '08',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-015',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.06_AM_01feca7e.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.06_AM_01feca7e.jpeg',
    contentHash: '01feca7eeccc600ebfcb1195abfddfea78efc66bdef23fa535898e64e37998f9',
    width: 1080,
    height: 596,
    title: 'Two settings for a jar',
    caption:
      'Paired jar creatives contrasting a twilight violet mountain hydration concept with a warm wheat-toned cream jar composition. Promotional copy and offers are illustrative concepts.',
    altText:
      'Two side-by-side AURANA jar social posts: a pink-lidded berry moisture jar over a dark mountain backdrop and a cream jar beside golden wheat.',
    product: 'Skincare Concepts',
    type: 'Social Media Creative',
    chapter: '08',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-016',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.06_AM__1__c1eb1204.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.06_AM__1__c1eb1204.jpeg',
    contentHash: 'c1eb120414c392f3e094ac3624509c2ebb220bcace42be75a1f80033b3193c13',
    width: 1080,
    height: 606,
    title: 'Around the pump bottle',
    caption:
      'Haircare social post concept framing a matte frosted pump bottle on raw wood with benefit callouts and towel texture. Promotional copy and offers are illustrative concepts.',
    altText:
      'AURANA social media post slide displaying a frosted cream pump bottle on a wooden slab with rolled towel and icon callouts.',
    product: 'Haircare Concept',
    type: 'Social Media Creative',
    chapter: '08',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-017',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.07_AM_a0e0fe56.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.07_AM_a0e0fe56.jpeg',
    contentHash: 'a0e0fe56d5ef7711975a1b2a76b4e238eac6080c528ea605c1f6dc34af5522c8',
    width: 1078,
    height: 600,
    title: 'A small surface for the mark',
    caption:
      'Sage green monogram business card staged against carved concentric timber grooves in warm directional shadow.',
    altText:
      'AURANA olive-sage business card showing the white interlocking monogram resting against a carved circular wooden tray.',
    product: 'Brand Identity',
    type: 'Stationery Mockup',
    chapter: '04',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-018',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.06_AM__2__1fde0531.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.06_AM__2__1fde0531.jpeg',
    contentHash: '1fde0531d0c749360b5d9e227cd945dedaebba65c5e4e8fd321fb42d8d7fa663',
    width: 1080,
    height: 564,
    title: 'Front and reverse',
    caption:
      'Front and reverse stationery mockup pairing the full botanical monogram with a structured reverse typographic layout over timber and sand.',
    altText:
      'Front and back views of AURANA sage business cards placed across natural wood grain and a warm sandstone surface in sunlight.',
    product: 'Brand Identity',
    type: 'Stationery Mockup',
    chapter: '04',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-019',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.07_AM__1__4d6fdbc8.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.07_AM__1__4d6fdbc8.jpeg',
    contentHash: '4d6fdbc8bc165a4e418679195b39ffe9af152378a8eddd7672545c1db50c81c7',
    width: 1078,
    height: 552,
    title: 'The corners of the card',
    caption:
      'Rounded-corner olive cards tested on woven wicker over dark wood to evaluate contrast, corner radius, and tactile paper pairings.',
    altText:
      'Two rounded-corner AURANA green business cards displayed on a woven wicker tray over dark wooden slats.',
    product: 'Brand Identity',
    type: 'Stationery Mockup',
    chapter: '04',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-020',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.07_AM__2__f0520615.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.07_AM__2__f0520615.jpeg',
    contentHash: 'f0520615165d672b69553989aef2ce1c3c4eef90ba4e2df004ca266033928d7c',
    width: 1080,
    height: 606,
    title: 'A mark in two orientations',
    caption:
      'Angled presentation exploring horizontal monogram balance alongside the vertical reverse layout next to natural woven texture.',
    altText:
      'Pair of rounded-corner AURANA business cards tilted against the rim of a woven rattan mat on a soft peach background.',
    product: 'Brand Identity',
    type: 'Stationery Mockup',
    chapter: '04',
    sourceGroup: 'batch-01-verified',
    includeInEditorialSpread: true,
  },

  // Additional verified AURANA Brand Identity, Packaging & Archive artworks (11 unique files)
  {
    id: 'AU-101',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.08_AM_f8f4e4d0.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.08_AM_f8f4e4d0.jpeg',
    contentHash: 'f8f4e4d0207e88e1d32588f2949afc2a453a01158af0931651cb26b3e8c93050',
    width: 1078,
    height: 590,
    title: 'Frosted vessel study',
    caption:
      'Frosted white candle vessel carrying the AURANA primary lockup alongside weathered driftwood and dried florals on a deep red plane.',
    altText:
      'White frosted glass candle with an AURANA label beside driftwood and dried pink blossoms on a bold red surface.',
    product: 'Brand Identity',
    type: 'Packaging Mockup',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-102',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.08_AM__1__7ce7590e.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.08_AM__1__7ce7590e.jpeg',
    contentHash: '7ce7590e4858606143f09d9c2b1f4a6570f197959a2c7735867a03e38d076f6b',
    width: 1074,
    height: 606,
    title: 'Tube and architectural brick',
    caption:
      'Identity board juxtaposing a blush cosmetic tube styled with lavender against dimensional signage mounted on painted white brick.',
    altText:
      'Two-panel brand board showing a blush AURANA tube on wood with dried lavender and a metallic AURANA wall sign on white brick.',
    product: 'Brand Identity',
    type: 'Brand Application Board',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-103',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.08_AM__2__91d5116a.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.08_AM__2__91d5116a.jpeg',
    contentHash: '91d5116aced3209e4388388e3b6e7cce56fa6b62c6c69d26c189e3e4d5fc6d2c',
    width: 1078,
    height: 584,
    title: 'Saffron ceramic mug',
    caption:
      'Lifestyle merchandise application testing white monogram clarity on a saturated warm ceramic surface beside stone and cork.',
    altText:
      'Bright amber-orange ceramic mug printed with the white AURANA logo beside a cork-lidded candle and green plant.',
    product: 'Brand Identity',
    type: 'Merchandise Mockup',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-104',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.09_AM_e77368c8.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.09_AM_e77368c8.jpeg',
    contentHash: 'e77368c8a9cceeb53d9a6f2d802e833f91c329f4d78044dc7d76d40f8f9c62f0',
    width: 904,
    height: 572,
    title: 'Window vinyl lockup',
    caption:
      'Retail storefront application rendering the white AURANA lockup and tagline across reflective glass.',
    altText:
      'Storefront glass window displaying the white AURANA monogram, wordmark, and tagline over soft outdoor reflections.',
    product: 'Brand Identity',
    type: 'Signage Mockup',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-105',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.09_AM__1__ad32699b.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.09_AM__1__ad32699b.jpeg',
    contentHash: 'ad32699bc8b54ec4605758086528dc84d25568c06992503c8911fd2284325b5a',
    width: 1026,
    height: 602,
    title: 'Hanging facade blade sign',
    caption:
      'Exterior sage-green blade sign framed in terracotta against classic red brick to check distance legibility.',
    altText:
      'Square sage-green hanging storefront sign bearing the AURANA logo in a red-orange frame on a brick building.',
    product: 'Brand Identity',
    type: 'Signage Mockup',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-106',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.09_AM__2__f4be305c.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.09_AM__2__f4be305c.jpeg',
    contentHash: 'f4be305c5fbe6d2e4a3f7ee42535ad2dac6bfadc299f6c23520d7815cf66f3f5',
    width: 1078,
    height: 598,
    title: 'Jar label pairing',
    caption:
      'Dual jar mockup comparing a cool minimalist silver-capped white jar on terrazzo with a warm tan cream jar beside golden wheat.',
    altText:
      'Two-panel packaging board showing a white-and-silver AURANA jar on stone cylinders and a tan jar beside dried wheat.',
    product: 'Brand Identity',
    type: 'Packaging Mockup',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-107',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.10_AM_337b70f9.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.10_AM_337b70f9.jpeg',
    contentHash: '337b70f96224f9bbeacaca84c3aeef3e3ce1dd93c6ca16f3984cb6279ab61e75',
    width: 1080,
    height: 740,
    title: 'Woven hangtag presentation',
    caption:
      'Logo design sheet showcasing the sage square hangtag with tonal embossed monogram texture and golden botanical shadow.',
    altText:
      'Logo design presentation featuring a square sage-green AURANA hangtag with white cord and dried yellow flowers in sunlight.',
    product: 'Brand Identity',
    type: 'Brand Application Board',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-109',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.10_AM__2__32d347d4.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.10_AM__2__32d347d4.jpeg',
    contentHash: '32d347d4ec84a98716217225848f33ccf0678375d73d74de11ec33795c367535',
    width: 934,
    height: 1600,
    title: 'Typography, construction & scaling',
    caption:
      'Original identity sheet breaking down the display typefaces (Romania and Equila), botanical icon, interlocking AA monogram, wordmark, and 25–100% scale tests.',
    altText:
      'AURANA brand guideline sheet showing Typography (Romania and Equila), Construction (Icon, Monogram, Word Mark), and logo scaling from 25% to 100%.',
    product: 'Brand Identity',
    type: 'Identity Archive',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-110',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.10_AM__3__e1776d52.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.10_AM__3__e1776d52.jpeg',
    contentHash: 'e1776d525af6dde7610d823c0424b31c6caf5445c73594670ea376ab3d3f0bcc',
    width: 945,
    height: 1600,
    title: 'Color palette & logo variations',
    caption:
      'Original brand-guide palette board documenting Eggshell White (#F5F4EA), Sage Green (#899A7E), Steel Blue (#4575B5), Light Mist Gray (#E6EAF0), Jet Black (#171716), and lockup variations.',
    altText:
      'AURANA identity sheet displaying color swatches with RGB, CMYK, and HEX codes, six logo color variations, and typography specimens.',
    product: 'Brand Identity',
    type: 'Identity Archive',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-108',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.10_AM__1__f70dbd02.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.10_AM__1__f70dbd02.jpeg',
    contentHash: 'f70dbd0202f15ddd20ba59e20cc8c3e98b5ff1ba4ade1f2c632469b1d425def6',
    width: 720,
    height: 1600,
    title: 'App icon & scaling archive view',
    caption:
      'Original Behance presentation capture documenting four rounded-square app icon treatments alongside logo scale steps and packaging mockups.',
    altText:
      'Mobile archive screenshot of the AURANA logo presentation showing scale checks, four app icon variations, the sage hangtag, and jar mockups.',
    product: 'Brand Identity',
    type: 'Identity Archive',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: false,
  },
  {
    id: 'AU-111',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.11_AM_1583eee8.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.11_AM_1583eee8.jpeg',
    contentHash: '1583eee8eb09931c7e2d472dd9c3cda04af1e74342baad42cde2394cfba4ad6b',
    width: 720,
    height: 1600,
    title: 'Brand story archive overview',
    caption:
      'Original published logo presentation opening with the AURANA brand manifesto — brightness, radiance, beauty — and foundational color swatches.',
    altText:
      'Mobile archive screenshot of the AURANA makeup brand logo overview featuring the hero banner, About the Brand statement, and color palette.',
    product: 'Brand Identity',
    type: 'Identity Archive',
    chapter: '04',
    sourceGroup: 'identity-archive',
    includeInEditorialSpread: false,
  },

  // Restored & appended campaign artworks (20 unique verified files incl. AU-021; AU-013 reused above)
  {
    id: 'AU-021',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.58_AM__2__68efcdb5.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.58_AM__2__68efcdb5.jpeg',
    contentHash: '68efcdb596b5f09fa578e730df5accfd6dae83579591d42b0cbcb73506f6aabd',
    width: 1122,
    height: 1402,
    title: 'Soft Looks Stronger on You',
    caption:
      'The handwritten line picks up the peach of the powder and the folds of fabric beside it.',
    altText:
      'An open Peach Mist blush compact sits on stone beside a rose-coloured drape, a closed compact and a powder swatch.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-022',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.58_AM_1d9965f1.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.58_AM_1d9965f1.jpeg',
    contentHash: '1d9965f142ab0b679927e6d9db5850214cfa63a91e6c712f7819c4f1c5dabbdc',
    width: 1122,
    height: 1402,
    title: 'Beauty in the Little Things',
    caption:
      'Glow Veil Blush campaign poster pairing an open botanically embossed rose compact and closed lid on travertine with a soft powder swatch and warm petal accents.',
    altText:
      'AURANA Glow Veil Blush poster titled Beauty in the Little Things featuring an open rose blush compact, closed compact behind it, white petals, and a crushed pink powder swatch on stone.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-023',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.59_AM__1__e630b2dd.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.59_AM__1__e630b2dd.jpeg',
    contentHash: 'e630b2ddc9b657b75c896860e89987cceddfc4dfccc9f7be11b794a61f1f1265',
    width: 1122,
    height: 1402,
    title: 'A Natural Flush for Every You',
    caption:
      'Dual-shade Glow Veil Blush poster presenting Peach Mist in the foreground and Rosy Aura behind on stepped travertine beside a closed compact and round gold mirror.',
    altText:
      'AURANA Glow Veil Blush poster titled A Natural Flush for Every You showing two open compacts labelled Peach Mist and Rosy Aura with a closed compact below on stone.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-024',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.59_AM__2__eb00f3b9.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.59_AM__2__eb00f3b9.jpeg',
    contentHash: 'eb00f3b9bd62ab97ea3db2067774714078b8fa4693efc91a1e154011a5744dac',
    width: 1024,
    height: 1536,
    title: 'Glow Veil Blush — Campaign contact board',
    caption:
      'Ten-panel editorial campaign board covering dual-shade posters, cheek application, brush blending, water ripple reflections, and closing on a heart drawn in pink powder.',
    altText:
      'Ten-panel AURANA Glow Veil Blush campaign contact sheet numbered 01 to 10 ending with a heart traced in loose pink blush powder.',
    product: 'Glow Veil Blush',
    type: 'Contact Sheet',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-025',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.59_AM_6efbc5ad.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.59_AM_6efbc5ad.jpeg',
    contentHash: '6efbc5ad5c095daf3c4d2dfbc0702ab8737174147ab81792387a088fce9031c2',
    width: 1122,
    height: 1402,
    title: 'Two Shades Same Magic',
    caption:
      'Overhead Glow Veil Blush composition framing open Rosy Aura and Peach Mist compacts diagonally between generous swatches of soft pink and warm peach powder.',
    altText:
      'AURANA Glow Veil Blush poster titled Two Shades Same Magic featuring open Rosy Aura and Peach Mist compacts resting between pink and peach powder swatches on stone.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-026',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.00_AM__1__ddeaff8b.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.00_AM__1__ddeaff8b.jpeg',
    contentHash: 'ddeaff8b16c762cdabc978142a3fcaa42325ba78c4ac8ca4af7ec9007ae9f736',
    width: 1122,
    height: 1402,
    title: 'Light That Lives With You',
    caption:
      'Aura Beam Highlighter poster resting an open engraved compact on travertine stone in front of a round gold mirror reflecting white baby’s breath.',
    altText:
      'AURANA Aura Beam Highlighter poster titled Light that lives with you showing an open ivory compact on travertine before a round mirror with white flowers.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-027',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.00_AM__2__3f53c3ce.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.00_AM__2__3f53c3ce.jpeg',
    contentHash: '3f53c3ce91ee8f3623c5161d986947478c90e00b7b1e55eec18f0e8d706a547a',
    width: 1122,
    height: 1402,
    title: 'Soft Light Bigger You',
    caption:
      'Aura Beam Highlighter poster placing the open ivory compact beside a fluted glass vessel, curved stone arch, sage linen, and champagne powder swatch.',
    altText:
      'AURANA Aura Beam Highlighter poster titled Soft Light Bigger You showing an open compact on travertine beside a fluted glass tumbler and shimmering champagne swatch.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-028',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.00_AM__3__9503e30f.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.00_AM__3__9503e30f.jpeg',
    contentHash: '9503e30f3b1e4c9799015901886d5df208f7db5e5241478b91817d527dabbd0c',
    width: 1229,
    height: 1536,
    title: 'Champagne swatch study',
    caption:
      'Text-free studio study highlighting the embossed pan texture of the open Aura Beam compact beside a long champagne shimmer swatch on pale stone.',
    altText:
      'Close-up product photo of the open AURANA Aura Beam Highlighter compact on the right beside a long champagne powder swatch smeared diagonally on stone.',
    product: 'Aura Beam Highlighter',
    type: 'Packaging Mockup',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-029',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.00_AM_0fdb1d94.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.00_AM_0fdb1d94.jpeg',
    contentHash: '0fdb1d948cef245f2e72778b768aa7bff538cbd47ddc725c9dfaeca7901a97a5',
    width: 1122,
    height: 1402,
    title: 'Your Natural Glow, Our Intention',
    caption:
      'Aura Beam Highlighter poster pairing stacked travertine plinths, dappled leaf shadows, and benefit icons with the handwritten note “Glow with Purpose”.',
    altText:
      'AURANA Aura Beam Highlighter poster titled Your Natural Glow Our Intention featuring an open compact on travertine blocks and handwritten Glow with Purpose script.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-002',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.01_AM__1__4ba4d17d.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.01_AM__1__4ba4d17d.jpeg',
    contentHash: '4ba4d17d304ca5cf7ee4be4fc742795b40068bee888660cb0e951e9b4963cc2b',
    width: 1229,
    height: 1536,
    title: 'The mark on the lid',
    caption:
      'Clean packaging portrait standing the closed Aura Beam Highlighter compact upright on a travertine edge against a muted sage arch and dappled floral shadows.',
    altText:
      'Closed ivory AURANA Aura Beam Highlighter compact standing upright on a travertine ledge in front of a sage green arch and soft flower shadows.',
    product: 'Aura Beam Highlighter',
    type: 'Packaging Mockup',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-001',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.01_AM_ffb51abd.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.01_AM_ffb51abd.jpeg',
    contentHash: 'ffb51abd1b957c038508254f9d09eaf7131555ecc0fabb611d8fed9181794b3b',
    width: 1229,
    height: 1536,
    title: 'Light across the pan',
    caption:
      'Minimal product photograph capturing direct afternoon sunlight across the shimmer pan of the open Aura Beam compact with sage linen behind.',
    altText:
      'Open ivory AURANA Aura Beam Highlighter compact photographed on travertine stone beside folded sage linen without a powder swatch.',
    product: 'Aura Beam Highlighter',
    type: 'Packaging Mockup',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-003',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.02_AM__1__14574ebe.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.02_AM__1__14574ebe.jpeg',
    contentHash: '14574ebe34432b55f6e3fcee611590d9cd4f003c2c1f666eb46594eb6c0d6c71',
    width: 1229,
    height: 1536,
    title: 'Closed compact flatlay',
    caption:
      'Overhead flatlay staging the matte ivory Aura Beam lid centered between woven sage fabric, a curved travertine slab, and white baby’s breath shadows.',
    altText:
      'Top-down flatlay of the closed ivory AURANA Aura Beam Highlighter compact resting on pale stone between sage woven fabric and white flowers.',
    product: 'Aura Beam Highlighter',
    type: 'Packaging Mockup',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-005',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.02_AM__2__bcec9548.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.02_AM__2__bcec9548.jpeg',
    contentHash: 'bcec95485108700d48820fdac04335c0d8c79fbbdf9d02f30fc09d9c15491316',
    width: 1122,
    height: 1402,
    title: 'Glow in your Own Light',
    caption:
      'Signature Aura Beam Highlighter poster pairing the open compact and slender swatch ledge with the headline “Glow in your Own Light” and the carved stone accent “Beauty that feels natural”.',
    altText:
      'AURANA Aura Beam Highlighter poster titled Glow in your Own Light with Same Sunshine Brighter You script, benefit icons, champagne swatch, and a Shop the Glow button.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-004',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.02_AM_6a324183.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.02_AM_6a324183.jpeg',
    contentHash: '6a3241839900061f89126d234e5d4f83a8a427c91e7b6204734b0c9bd8f4f361',
    width: 1229,
    height: 1536,
    title: 'Mirror & fluted glass study',
    caption:
      'Vanity still life framing the open Aura Beam compact beside a fluted glass vase of baby’s breath, sage cloth, and a soft reflection inside a gold-rimmed mirror.',
    altText:
      'Open AURANA Aura Beam Highlighter compact on pale marble in front of a fluted glass vase of baby’s breath and a round gold mirror reflecting the lid.',
    product: 'Aura Beam Highlighter',
    type: 'Packaging Mockup',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-009',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.03_AM__1__deb16174.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.03_AM__1__deb16174.jpeg',
    contentHash: 'deb161748bb8acabf836f2b00c9b06788eadb37c058c209cdd817cf3c0e7b187',
    width: 1122,
    height: 1402,
    title: 'How to Glow',
    caption:
      'Three-step application guide walking through Pick, Apply, and Glow alongside the open Aura Beam compact on travertine and a sage arch.',
    altText:
      'AURANA Aura Beam tutorial graphic titled How to Glow with three numbered photography steps showing brush pick-up, cheek placement, and blended radiance.',
    product: 'Aura Beam Highlighter',
    type: 'Social Media Creative',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-007',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.03_AM__2__27f2fac7.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.03_AM__2__27f2fac7.jpeg',
    contentHash: '27f2fac740243a406b7f12a3801c457684e65bc2006fa1e1a3a3dd66874434fb',
    width: 1122,
    height: 1402,
    title: 'Buildable Radiance',
    caption:
      'Campaign layout emphasizing layered finish control with a long curved champagne swatch sweeping beside the open embossed highlighter pan and “Let your glow speak” script.',
    altText:
      'AURANA Aura Beam poster titled Buildable Radiance featuring an open compact, long champagne swatch on travertine, benefit icons, and a Discover Now button.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-008',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.03_AM_9ba1c8a3.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.03_AM_9ba1c8a3.jpeg',
    contentHash: '9ba1c8a30b81be3a95d9b97f0e7d4f9e03ab1dd5207327b8fcd1f7664d774bff',
    width: 1122,
    height: 1402,
    title: 'Details That Shine',
    caption:
      'Diagonal composition showcasing the intricate pan embossing alongside a textured champagne powder swipe, paired with the handwritten line “Soft Radiance Always”.',
    altText:
      'AURANA Aura Beam poster titled Details That Shine with an open ivory compact above a wide diagonal shimmer swatch on pale stone.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-010',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.04_AM__1__e87cdcc9.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.04_AM__1__e87cdcc9.jpeg',
    contentHash: 'e87cdcc92b7bd619f85e63d1749c8a796c31d1725cc6c23212078008aeb585e4',
    width: 1024,
    height: 1536,
    title: 'Glow Veil Blush — Product study board',
    caption:
      'Ten-frame studio contact board exploring the matte blush compact upright on stone, beside a mirror reflection, with a powder brush, and closing on an open compact on travertine.',
    altText:
      'Ten-panel AURANA Glow Veil Blush studio photography board numbered 01 to 10 ending with an open blush compact resting on travertine stone.',
    product: 'Glow Veil Blush',
    type: 'Contact Sheet',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-012',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.04_AM__2__fba070f0.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.04_AM__2__fba070f0.jpeg',
    contentHash: 'fba070f0788bb899ae3771b647c9af44e186fbca6900719577f4004a8e5fad93',
    width: 1122,
    height: 1402,
    title: 'Buildable colour',
    caption:
      'Aura Tint campaign poster pairing the frosted rose glass bottle and sage green cap on travertine stone with a wet rose liquid swatch across the lower right.',
    altText:
      'AURANA Aura Tint poster titled Buildable colour showing a frosted rose bottle with sage cap on stone beside a smooth rose liquid swatch.',
    product: 'Aura Tint',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-006',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.04_AM_931779ac.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.41.04_AM_931779ac.jpeg',
    contentHash: '931779ace5f12e60740ceb06291e55dd9e50d9d5397697dd723d06a70259679b',
    width: 1122,
    height: 1402,
    title: 'A natural glow that feels like you.',
    caption:
      'Clean Aura Beam Highlighter poster resting the open compact on travertine stone before a muted sage arch with three icon callouts and soft botanical framing.',
    altText:
      'AURANA Aura Beam Highlighter poster featuring an open ivory compact on stone beside a sage arch with Luminous Finish, Lightweight Feel, and Blends Beautifully icons.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'campaign-restored',
    includeInEditorialSpread: true,
  },

  // Batch 04 — Strategy, Catalogues, UI/UX, Campaigns, Shot Boards & Presentation (19 new unique files)
  {
    id: 'AU-061',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.56_AM__1__b0c2da63.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.56_AM__1__b0c2da63.jpeg',
    contentHash: 'b0c2da63f63557b87e04a487e5b71e216114ac4056116f7bdb4cd08416da7d54',
    width: 1024,
    height: 1536,
    title: 'Brand Strategy',
    caption:
      'The moodboard connects the product colours to the planned feed, email and homepage. Website screens, ads, SEO ideas, and research notes shown on this board are illustrative concept work.',
    altText:
      'AURANA strategy board with an audience profile, moodboard, content pillars, ad concepts, SEO ideas and shoot plan.',
    product: 'Brand Identity',
    type: 'Strategy',
    chapter: '01',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-062',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.55_AM_5ea6a362.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.55_AM_5ea6a362.jpeg',
    contentHash: '5ea6a3620e943cb07c935d1200dac8460bac47944f02eb9085f62db0413ce6de',
    width: 1536,
    height: 1024,
    title: 'The Core Collection',
    caption:
      'Shade dots sit directly below each pack so the colours can be compared across a row. Concept catalogue exploring packaging consistency across core categories.',
    altText:
      'Landscape catalogue starting with Face and Cheeks, followed by eyes, lips, tools, prep and kits.',
    product: 'Brand Identity',
    type: 'Catalogue',
    chapter: '03',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-063',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.54_AM__2__e9468485.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.54_AM__2__e9468485.jpeg',
    contentHash: 'e9468485c1ce33f0f9735788e7c3f5a249fe09ae3cd7f4d3ea2fe98052ce16f7',
    width: 1536,
    height: 1024,
    title: 'The Extended Range',
    caption:
      'Horizontal category bands separate complexion products, eye makeup, lip colours and accessories. Concept catalogue mapping a broader multi-line beauty system.',
    altText:
      'Wide range board beginning with Base & Complexion and ending with Collections & Sets, including care products and tools.',
    product: 'Brand Identity',
    type: 'Catalogue',
    chapter: '03',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-064',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.54_AM_21f2c80e.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.54_AM_21f2c80e.jpeg',
    contentHash: '21f2c80e46f07d253cdd0a8155e70e485de07c1d37b7600f30a3aa1b596e1cb0',
    width: 1122,
    height: 1402,
    title: 'Aura Base in Twelve Shades',
    caption:
      'A column of swatches places the shade names and undertones beside the foundation bottle. Ingredient claims and the before-and-after panel are illustrative concept mockups, not tested product outcomes.',
    altText:
      'Aura Base Foundation concept with twelve swatches from Ivory to Ebony, ingredient illustrations, a before-and-after layout and a sage box.',
    product: 'Aura Base Foundation',
    type: 'Campaign Poster',
    chapter: '03',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-065',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.55_AM__2__587267c9.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.55_AM__2__587267c9.jpeg',
    contentHash: '587267c98a998b7552d81a79c4e15276d7603a35ea74c2b7869c3923ef7dda01',
    width: 1024,
    height: 1536,
    title: 'From Discovery to Checkout',
    caption:
      'The same product appears in a shop grid, a detail view and the cart, making the path to checkout easy to follow. UI/UX concept mockup showing a planned storefront flow; prices, ratings, and controls are illustrative.',
    altText:
      'Portrait website design board with desktop and phone mockups, a style guide and a seven-step user journey along the bottom.',
    product: 'Brand Identity',
    type: 'UI/UX',
    chapter: '04',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-066',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.55_AM__1__fe11bd44.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.55_AM__1__fe11bd44.jpeg',
    contentHash: 'fe11bd4419064391059a9a5e51c0eb74a16fe3ed81028310e7c3cdab7c06f5da',
    width: 1312,
    height: 1199,
    title: 'A Complete Beauty Experience Online',
    caption:
      'A strip of phone screens shows how browsing, checkout and account pages fit a narrow display. UI/UX mockup board — sample product pricing, technical stack icons, and store UI are illustrative concepts.',
    altText:
      'AURANA desktop and mobile store concept with a twenty-product grid, page layouts, feature icons and a row of mobile screens.',
    product: 'Brand Identity',
    type: 'UI/UX',
    chapter: '04',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-067',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.55_AM__3__282d685d.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.55_AM__3__282d685d.jpeg',
    contentHash: '282d685d184775933abbce95f04e0bdbb8971e70ca10b0b2af9745aceaca3fab',
    width: 1024,
    height: 1536,
    title: 'Digital Marketing Campaign',
    caption:
      'The campaign connects audience segments and channel choices to ad layouts and an email concept. Influencer stats, paid ad mockups, and campaign results shown on the board are illustrative mock data.',
    altText:
      'Campaign plan covering objectives, audiences, platforms, influencer concepts, paid ads, email, shoot planning and mock results.',
    product: 'Brand Identity',
    type: 'Strategy',
    chapter: '06',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-068',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.56_AM__2__a779f83a.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.56_AM__2__a779f83a.jpeg',
    contentHash: 'a779f83ab8591646eaa87b92af290eefb61d3a330f602bd36c2bfecad84de9ab',
    width: 1214,
    height: 1295,
    title: 'Social Media Campaign',
    caption:
      'The calendar connects post ideas to formats, calls to action and sample publishing days. Profile follower counts, customer quote, and Reel thumbnails are illustrative storyboard concepts.',
    altText:
      'Instagram profile mockup with nine posts, five Reel concepts, ten Story ideas and a sample thirty-day calendar.',
    product: 'Brand Identity',
    type: 'Social Media Creative',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-069',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.57_AM_7c6c607b.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.57_AM_7c6c607b.jpeg',
    contentHash: '7c6c607b354cb8b300731eb4e5717028a7dd78416a40146e93eecbc281b3838d',
    width: 1254,
    height: 1254,
    title: 'Find Your Aura',
    caption:
      'The grid gives each row a focus, moving from highlighter to blush and then tint. Complete standalone nine-post feed mockup preserved intact as its own artwork.',
    altText:
      'Square three-by-three feed featuring product posts, highlighter tips, two blush swatches, a placement diagram and a collection image.',
    product: 'Brand Identity',
    type: 'Social Media Creative',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-070',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.52_AM__2__18336344.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.52_AM__2__18336344.jpeg',
    contentHash: '183363446a7014fee26cf62cfab062076a5289dae8ccc90b8881de08b041edb5',
    width: 1312,
    height: 1199,
    title: 'Catch Light. Carry Confidence.',
    caption:
      'Seven panels move from the rose-gold compact to swatches and a brush demonstration. Shade labels (Moonlit, Rosé, Golden, Bronze) are local to this rose-gold design concept.',
    altText:
      'Aura Beam board with rose-gold packaging, a model holding the compact, four shades and application on eyes, cheeks and collarbones.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-071',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.54_AM__1__ed488c6e.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.54_AM__1__ed488c6e.jpeg',
    contentHash: 'ed488c6eee247a06d706ca7508b81e0ef3f43c2551992ab391cf198b157aaa07',
    width: 1122,
    height: 1402,
    title: 'Glow That Feels Like You',
    caption:
      'Five swatches sit between the open compact and the retail box in this ivory packaging concept. Shade labels are local to this board; the before-and-after panel is an illustrative concept comparison, not customer evidence.',
    altText:
      'Six-panel board showing an ivory highlighter compact, five shades, sage packaging, an application guide and a comparison panel.',
    product: 'Aura Beam Highlighter',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-072',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.53_AM__1__6517bb2b.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.53_AM__1__6517bb2b.jpeg',
    contentHash: '6517bb2b9f197a47294aff086e5115fd4ded2dd6c879e41489a9612a89afc840',
    width: 1214,
    height: 1295,
    title: 'A Little Color, a Lot More You',
    caption:
      'Six swatches run from soft pink to warm coral alongside portraits and a brush tutorial. Shade names are local to this six-shade Glow Veil Blush campaign concept.',
    altText:
      'Glow Veil Blush campaign board with a pink compact, six labelled shades, three application steps and an outdoor portrait.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-073',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.53_AM_f1809ce2.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.53_AM_f1809ce2.jpeg',
    contentHash: 'f1809ce2e70e7e32a39150d4a9ffbdcfc99fae5e57c7428662d1b24f5e847822',
    width: 1122,
    height: 1402,
    title: 'One Tint, Many Moods',
    caption:
      'The arm swatches and application close-ups show how the same tint can be worn on lips and cheeks. Shade names (Petal, Rosé, Coral, Cherry) are local to this concept board.',
    altText:
      'Seven-panel Aura Tint concept with a bottle and wand, Petal, Rosé, Coral and Cherry swatches, portraits and blending steps.',
    product: 'Aura Tint',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-074',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.57_AM__1__46855cd5.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.57_AM__1__46855cd5.jpeg',
    contentHash: '46855cd55791bc44d14420c4723ead667d4d1357f914fef0e0945216d041dcdb',
    width: 1122,
    height: 1402,
    title: 'Different Days, Different You',
    caption:
      'Sun, lotus and moon icons carry the idea from day to evening and night.',
    altText:
      'Peach blush compact and mirror with three time-of-day icons and a handwritten coral headline.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-075',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.57_AM__2__5c8fa1ac.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.57_AM__2__5c8fa1ac.jpeg',
    contentHash: '5c8fa1ac7584a8b6463f05a800c6af3c634671c1783a5ba3eaebecb2954a1a4f',
    width: 1122,
    height: 1402,
    title: 'Your Mood, In Colour',
    caption:
      'The coral italic lettering matches the powder swipe at the lower right.',
    altText:
      'Open blush on stone, a closed ivory compact, a round mirror and a diagonal pink swatch beside sage fabric.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-076',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.58_AM__1__f8870ebd.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.58_AM__1__f8870ebd.jpeg',
    contentHash: 'f8870ebd1199e4814f4cf17fe8af3f8cf69ac7d208a1c7b6481686bb44f7b0e8',
    width: 1122,
    height: 1402,
    title: 'Healthy Flush, Happier You',
    caption:
      'The powder on the brush repeats the pink of the embossed blush pan.',
    altText:
      'Glow Veil Blush poster with a large brush and crushed powder at the lower left, an ivory compact and three icons.',
    product: 'Glow Veil Blush',
    type: 'Campaign Poster',
    chapter: '07',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-077',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.52_AM__1__6609625c.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.52_AM__1__6609625c.jpeg',
    contentHash: '6609625c9b76935d3b06dd382f863dcfc67d09d2c86d4a85998f793a4fa5e5c6',
    width: 1145,
    height: 1374,
    title: 'Rose-Gold Compact Study',
    caption:
      'The board pairs packaging views with powder texture, four swatches and a gift-box composition. Shade labels (Moonlit, Rosé, Golden, Bronze) are local to this rose-gold concept study.',
    altText:
      'Eight views of a rose-gold compact, including an embossed powder close-up, labelled shades, rippling water and a gift box.',
    product: 'Aura Beam Highlighter',
    type: 'Shot Board',
    chapter: '08',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-078',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.52_AM_84c79fa5.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.52_AM_84c79fa5.jpeg',
    contentHash: '84c79fa583abed5a3289e3bff08c662a2352b04cebd01e4a90f54840a0ca172f',
    width: 1215,
    height: 1295,
    title: 'The Flower in the Powder',
    caption:
      'A white flower beside the compact echoes the shape pressed into the powder.',
    altText:
      'Open rose-gold AURANA highlighter on pale stone with floral embossing, a glass sphere and a white blossom.',
    product: 'Aura Beam Highlighter',
    type: 'Packaging Mockup',
    chapter: '08',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-079',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.56_AM_5b1466f4.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.56_AM_5b1466f4.jpeg',
    contentHash: '5b1466f4f960799a518e1718eafbe84b5fac8c9a1e9901e8a806cb0b4c0e7a9b',
    width: 1024,
    height: 1536,
    title: 'From Insight to Impact',
    caption:
      'This concept board brings the research assumptions, packaging, social content and illustrative results together. Market percentages, competitor comparisons, Reel storyboard tiles, website mockups, and campaign metrics are illustrative mock data.',
    altText:
      'Case study board with market research concepts, competitor comparisons, visual identity, packaging, a sample feed and mock metrics.',
    product: 'Brand Identity',
    type: 'Case Study',
    chapter: '11',
    sourceGroup: 'batch-04-verified',
    includeInEditorialSpread: true,
  },

  // Batch 05 — Tools, Base & Skin Prep, Cheeks, Eyes & Lips (20 unique verified boards)
  {
    id: 'AU-081',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.45_AM__1__360febc9.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.45_AM__1__360febc9.jpeg',
    contentHash: '360febc97e7e93e00c9839260c320321592c63cba9633fca238b4c943f7b1004',
    width: 1312,
    height: 1199,
    title: 'The Accessories Colour Guide',
    caption:
      'Three brush pots set the colour palette for the sponges and travel bags below.',
    altText:
      'Ivory, sage and blush brush sets, three sponges, three metal lash curlers and zip bags above a strip comparing colour options.',
    product: 'Tools & Accessories',
    type: 'Catalogue',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-082',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.45_AM__2__bf0c6194.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.45_AM__2__bf0c6194.jpeg',
    contentHash: 'bf0c61944ae6e1893b688cedca6968ba33e626bd6cbcacfbb60bb5c478ab7ae9',
    width: 1312,
    height: 1199,
    title: 'From Brush Handle to Zip Pull',
    caption:
      'The AURANA mark appears at three scales, from the brush pot to the small gold zip pull.',
    altText:
      'A speckled brush pot, three sponges and a rose-gold curler beside a sage bag with close-ups of the gold zip and pink lining.',
    product: 'Tools & Accessories',
    type: 'Packaging Mockup',
    chapter: '02',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-083',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.45_AM_d99247fd.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.45_AM_d99247fd.jpeg',
    contentHash: 'd99247fdabfb5df781097f20a4fccabd68e1b91d07632ef619e5ceaa48964dbf',
    width: 1312,
    height: 1199,
    title: 'Six Brush Sets',
    caption:
      'A change of background and arrangement gives each set its own place in the collection.',
    altText:
      'Six brush sets with marble, blush, sage and black handles, including brushes in a pink pot and an open travel case.',
    product: 'Brush Sets',
    type: 'Catalogue',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-084',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.44_AM_d9d43e93.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.44_AM_d9d43e93.jpeg',
    contentHash: 'd9d43e93222d03982b54b7c485101bf09d38bf822a94e416fc34764d0640c653',
    width: 1226,
    height: 1283,
    title: 'The Rose-Gold Lash Curler',
    caption:
      'The close-up of the pink cushion sits alongside the boxed curler and three handle finishes.',
    altText:
      'Rose-gold lash curler in use and in its box, with Blush Marble, Ivory Classic and Mocha Swirl handles and a close-up of the cushion.',
    product: 'Lash Curler',
    type: 'Shot Board',
    chapter: '08',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-085',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.46_AM__1__75545587.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.46_AM__1__75545587.jpeg',
    contentHash: '75545587d536d6dab26d276f2bfec244b825d2b42dce3699d5716064459a3b21',
    width: 1536,
    height: 1404,
    title: 'Aura Prime Packaging and Texture',
    caption:
      'The shell motif on the stick and carton reappears in the ice and water scenes.',
    altText:
      'Turquoise primer stick among ice and shells, a single cheek application, the retail carton, a translucent gel swatch and a starfish.',
    product: 'Aura Prime Cooling Primer Stick',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-086',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.47_AM_ba84e585.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.47_AM_ba84e585.jpeg',
    contentHash: 'ba84e585fe88285b2d1d9edd0bd7ffcf4e2c5c5aa5f071db03bcb5587e920322',
    width: 1312,
    height: 1199,
    title: 'Fresh Skin Every Season',
    caption:
      'Three portraits show how the same cool blue stick reads against different skin tones.',
    altText:
      'Three people applying Aura Prime, with a water splash, shells, an aloe illustration and a gel swatch in the lower right.',
    product: 'Aura Prime Cooling Primer Stick',
    type: 'Campaign Poster',
    chapter: '08',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-087',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.51_AM__1__1855d620.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.51_AM__1__1855d620.jpeg',
    contentHash: '1855d6209bf14358a1ce12779562833212a9d8517fae5444e234ab7f9532ca4f',
    width: 1254,
    height: 1254,
    title: 'BB Cream in Four Shades',
    caption:
      'A ribbon of cream curves behind the tube and leads into the four shade samples.',
    altText:
      'Ivory BB Cream tube, water splash, carton and cream textures with swatches labelled Ivory, Sand, Beige and Caramel.',
    product: 'BB Cream',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-088',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.50_AM__1__bb6805e0.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.50_AM__1__bb6805e0.jpeg',
    contentHash: 'bb6805e0d281d0d77ca4875b7694e9fb2ee1d72d62ce05182c3a548bb35c0348',
    width: 1145,
    height: 1374,
    title: 'Aura Conceal Applicator Study',
    caption:
      'A drop on the applicator tip shows the consistency of the liquid beside the shade guide.',
    altText:
      'Rose-gold concealer tube and wand with a hanging drop, Fair, Light, Medium and Tan swatches, carton and ingredient illustrations.',
    product: 'Aura Conceal Concealer',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-089',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.47_AM__1__2a6ba67f.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.47_AM__1__2a6ba67f.jpeg',
    contentHash: '2a6ba67fce0e18e28bfa601281d3b13333db7809e6ac63e49052a8e7bde02e3b',
    width: 1145,
    height: 1374,
    title: 'Define Aura Contour Study',
    caption:
      'The cheek and jaw close-up shows where the contour colour sits before blending.',
    altText:
      'Ivory and rose-gold sticks, contour marks on a cheek and jaw, cream texture and four swatches labelled Soft, Natural, Warm and Deep.',
    product: 'Define Aura Contour Stick',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-090',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.48_AM_bf1d29f9.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.48_AM_bf1d29f9.jpeg',
    contentHash: 'bf1d29f9d67d725a8702c7ac89f950ca4813a408744a33727d3f504ff57cacef',
    width: 1145,
    height: 1374,
    title: 'Sculpt Aura in Sunlight',
    caption:
      'The sunburst pressed into the bronzer echoes the pattern on the compact lid.',
    altText:
      'Bronzer compacts by a pool, a sunlit portrait, a brush lifting powder and swatches of Sun Kiss, Warm Tan, Toffee and Deep Bronze.',
    product: 'Sculpt Aura Bronzer',
    type: 'Shot Board',
    chapter: '08',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-091',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.51_AM__2__2493287d.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.51_AM__2__2493287d.jpeg',
    contentHash: '2493287d6d510848dc28913fe45e9a74c010212b6b1bc156e29cd3cb20ed468f',
    width: 1215,
    height: 1295,
    title: 'Where the Light Falls',
    caption:
      'Three close-ups compare how the highlighter catches light on the cheek, brow bone and nose.',
    altText:
      'Rose-gold Aura Beam compact, Moonlit, Champagne, Rosé and Golden swatches, plus placement examples on the cheek, brow bone and nose.',
    product: 'Aura Beam Highlighter',
    type: 'Social Media Creative',
    chapter: '07',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-092',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.51_AM_aa541aa1.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.51_AM_aa541aa1.jpeg',
    contentHash: 'aa541aa10032932357e1e0e8f64a531c086819afad750c8088be4af09c6efcda',
    width: 1254,
    height: 1254,
    title: 'Glow Veil Pink Compact Study',
    caption:
      'The flower pressed into the powder repeats the blossom shapes around the compact.',
    altText:
      'Pink floral compact, crushed powder, stacked cases, a Glow Veil Blush carton and four swatches labelled Petal, Rosy, Peach and Mauve.',
    product: 'Glow Veil Blush',
    type: 'Packaging Mockup',
    chapter: '02',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-093',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.50_AM_0512d548.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.50_AM_0512d548.jpeg',
    contentHash: '0512d54835d1315c9caa8210a5fba0fce6270d3bf5e1db052cba2bd4871608d8',
    width: 1145,
    height: 1374,
    title: 'One Palette, Three Looks',
    caption:
      'Three eye close-ups show how the nine-pan palette moves from a natural day look to a smoky finish.',
    altText:
      'Open and closed Eye Edit palette, an eyeshadow brush, neutral powders and three eye looks ranging from soft matte to dark shimmer.',
    product: 'Eye Edit Eyeshadow Palette',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-094',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.49_AM__1__2ece3170.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.49_AM__1__2ece3170.jpeg',
    contentHash: '2ece31704802848533d43f168e6ad12a45265ca03ca91b90a4825fc1d09161fd',
    width: 1145,
    height: 1374,
    title: 'Soft Aura Kajal Swatches',
    caption:
      'The same four pencil shades appear on a plain background and on skin.',
    altText:
      'Ivory kajal pencil with a sharpener, a lined eye and two sets of strokes in Jet Black, Dark Brown, Chocolate and Toffee.',
    product: 'Soft Aura Kajal',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-095',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.49_AM__2__d7ca247c.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.49_AM__2__d7ca247c.jpeg',
    contentHash: 'd7ca247c8acfd20f77e533a7b432c4bf5cfaf859b069ff42436075cdc1617b49',
    width: 1145,
    height: 1374,
    title: 'The Wing in Three Steps',
    caption:
      'A close-up of the felt tip leads into a three-step guide to drawing a wing.',
    altText:
      'Aura Line pen, a finished wing, seven liner shades on three arms, a floral carton and three application frames.',
    product: 'Aura Line Liquid Eyeliner Pen',
    type: 'Social Media Creative',
    chapter: '07',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-096',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.48_AM__2__1a572a77.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.48_AM__2__1a572a77.jpeg',
    contentHash: '1a572a77bda8be2fe7b3d2d74b47c40a4e19a7af0144bdc9d9454be1a6c7143b',
    width: 1024,
    height: 1536,
    title: 'Define Lash Portrait Campaign',
    caption:
      'The tall layout closes with a portrait, a column of icons and a handwritten line on stone.',
    altText:
      'Portrait mascara concept with a wand, application photo, illustrative before-and-after eyes, four shades and a floral stone panel.',
    product: 'Define Lash Mascara',
    type: 'Campaign Poster',
    chapter: '08',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-097',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.49_AM_02ffd72a.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.49_AM_02ffd72a.jpeg',
    contentHash: '02ffd72a6a2b80f62d473c71b4bf68c3d13d1bc8cfc11aa45d9838aeed32cd39',
    width: 1312,
    height: 1199,
    title: 'Define Lash Wide Layout',
    caption:
      'A compact second row brings the brush stroke, portrait, three application steps and four shades together.',
    altText:
      'Wide mascara concept with an illustrative eye comparison, black brush stroke, portrait, Jet Black, Brown, Plum and Navy wands and an icon footer.',
    product: 'Define Lash Mascara',
    type: 'Social Media Creative',
    chapter: '07',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-098',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.48_AM__1__062f758c.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.48_AM__1__062f758c.jpeg',
    contentHash: '062f758c206a3f74c2c9711d94e7ae7785b10c5b16fdde02111d41759e50c7f2',
    width: 1145,
    height: 1374,
    title: 'Six Lip Colour Families',
    caption:
      'The shade guide pairs each colour family with a lip close-up, from beige nudes to deep browns.',
    altText:
      'Gold lipstick tubes, a model and lip swatches grouped into nude, pink, red, berry and wine, peach and coral, and brown.',
    product: 'Aura Lip Colour',
    type: 'Catalogue',
    chapter: '03',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-099',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.46_AM_01b6ab8e.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.46_AM_01b6ab8e.jpeg',
    contentHash: '01b6ab8eb60a433b258968a5ddd8bbabdf467a4994e8d2e43f9498fe4c84669f',
    width: 1312,
    height: 1199,
    title: 'Lip Gloss in Close-Up',
    caption:
      'The gloss appears on the wand, across the lips and in five curved swatches.',
    altText:
      'Pink gloss on lips, a model applying it, a wand in dark shimmer and five swatches labelled Crystal, Rosy, Peach, Berry and Mocha.',
    product: 'Lip Gloss',
    type: 'Shot Board',
    chapter: '08',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },
  {
    id: 'AU-100',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.50_AM__2__6a2cbc3a.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.50_AM__2__6a2cbc3a.jpeg',
    contentHash: '6a2cbc3a3f9d3ea70ff95aac65aa64a4f74ad00952500a698c39e499db2b3eb8',
    width: 1145,
    height: 1374,
    title: 'Lip Veil and Rose Petals',
    caption:
      'A drop of colour on the wand opens the sequence. Rose petals and a handwritten note close it.',
    altText:
      'Rose lipstick tube and applicator, Nude Dream, Pink Hush, Peach Blush and Berry Bold swatches, petals on water, carton, hoops and a handwritten note.',
    product: 'Lip Veil Liquid Lipstick',
    type: 'Shot Board',
    chapter: '08',
    sourceGroup: 'batch-05-verified',
    includeInEditorialSpread: true,
  },

  // Batch 06 — Beauty Sponge Collection (requested AU-101 was occupied by Frosted vessel study; assigned AU-112)
  {
    id: 'AU-112',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.40.44_AM__1__987e7a0a.jpeg',
    sourceFile: 'WhatsApp_Image_2026-12-26_at_10.40.44_AM__1__987e7a0a.jpeg',
    contentHash: '987e7a0a8be5ef6d82637a5bd47688cbc64a7fc02994b4dadce6e1b1770d9dc6',
    width: 1312,
    height: 1199,
    title: 'Beauty Sponge Collection',
    caption:
      'Four sponge shapes appear beside their packaging, a close-up of the wet sponge and four foundation swatches.',
    altText:
      'Six-panel AURANA board with pink, beige, brown and marbled sponges, a water splash, a clear set container and four makeup swatches.',
    product: 'Beauty Sponge',
    parentCategory: 'Tools & Accessories',
    type: 'Packaging Mockup',
    chapter: '03',
    sourceGroup: 'batch-06-verified',
    includeInEditorialSpread: true,
  },
];

/** Rollback snapshot of the original 80-item ordering before the 62 + 18 split. */
export const AURANA_PREVIOUS_80_ORDER_IDS: readonly string[] = AURANA_ALL_ARTWORKS.map(
  (item) => item.id,
);

/**
 * Exact 62-item main gallery ordering (01–62).
 * Existing site IDs are preserved untouched:
 * - AU-112 is the six-panel Beauty Sponge Collection (requested AU-101 was occupied).
 */
export const AURANA_MAIN_GALLERY_ORDER_IDS: readonly string[] = [
  // THE CAMPAIGN OPENS (01–06)
  'AU-005', // 01  Glow in your Own Light
  'AU-021', // 02  Soft Looks Stronger on You
  'AU-011', // 03  A little colour. Your natural aura.
  'AU-069', // 04  Find Your Aura · nine posts
  'AU-062', // 05  The core collection
  'AU-063', // 06  The extended range
  // FROM PRIMER TO BRONZER (07–13)
  'AU-085', // 07  Aura Prime · ice and packaging
  'AU-086', // 08  Aura Prime · three portraits
  'AU-087', // 09  BB Cream · four shades
  'AU-064', // 10  Aura Base · twelve shades
  'AU-088', // 11  Aura Conceal · applicator
  'AU-089', // 12  Define Aura · contour stick
  'AU-090', // 13  Sculpt Aura · bronzer
  // AURA BEAM IN DETAIL (14–21)
  'AU-002', // 14  Upright ivory compact
  'AU-003', // 15  The lid from above
  'AU-001', // 16  Open compact on sage fabric
  'AU-004', // 17  The mirror reflection
  'AU-028', // 18  Champagne powder swatch
  'AU-078', // 19  Floral powder embossing
  'AU-077', // 20  Rose-gold compact study
  'AU-091', // 21  Cheek, brow bone and nose
  // THE HIGHLIGHTER CAMPAIGN (22–30)
  'AU-006', // 22  Meet Aura Beam
  'AU-007', // 23  Buildable Radiance
  'AU-008', // 24  Details That Shine
  'AU-009', // 25  How to Glow
  'AU-026', // 26  Light That Lives With You
  'AU-027', // 27  Soft Light Bigger You
  'AU-029', // 28  Your Natural Glow, Our Intention
  'AU-071', // 29  Ivory compact · five shades
  'AU-070', // 30  Rose gold · four shades
  // GLOW VEIL POSTERS (31–36)
  'AU-023', // 31  A Natural Flush for Every You
  'AU-022', // 32  Beauty in the Little Things
  'AU-025', // 33  Two Shades Same Magic
  'AU-074', // 34  Different Days, Different You
  'AU-075', // 35  Your Mood, In Colour
  'AU-076', // 36  Healthy Flush, Happier You
  // BLUSH AND APPLICATION (37–40)
  'AU-010', // 37  Glow Veil · compact studies
  'AU-024', // 38  Glow Veil · powder heart
  'AU-092', // 39  Pink compact · four swatches
  'AU-072', // 40  Glow Veil · six shades
  // TINT AND LIP COLOUR (41–46)
  'AU-012', // 41  Aura Tint · Buildable Colour
  'AU-013', // 42  Aura Tint · ten frames
  'AU-073', // 43  One Tint, Many Moods
  'AU-098', // 44  Aura Lip Colour · six families
  'AU-100', // 45  Lip Veil · rose petals
  'AU-099', // 46  Lip Gloss · five swatches
  // EYES, STEP BY STEP (47–51)
  'AU-093', // 47  Eye Edit · nine-pan palette
  'AU-094', // 48  Soft Aura Kajal
  'AU-095', // 49  Aura Line · liquid eyeliner
  'AU-096', // 50  Define Lash · portrait
  'AU-097', // 51  Define Lash · wide
  // TOOLS AND ACCESSORIES (52–56)
  'AU-081', // 52  Accessories · colour options
  'AU-082', // 53  Accessories · zip and lining
  'AU-083', // 54  Six brush sets
  'AU-112', // 55  Beauty Sponge Collection (existing site ID preserved)
  'AU-084', // 56  Rose-gold lash curler
  // THE DIGITAL CAMPAIGN (57–62)
  'AU-061', // 57  Brand strategy
  'AU-067', // 58  Digital marketing campaign
  'AU-068', // 59  Social campaign and calendar
  'AU-065', // 60  From Discovery to Checkout
  'AU-066', // 61  Desktop and mobile shopping
  'AU-079', // 62  From Insight to Impact
];

export interface AuranaConceptItem {
  id: string;
  anchorSlug: string;
  groupId: string;
  title: string;
  caption: string;
  altText: string;
  imageUrl: string;
  sourceFile: string;
  contentHash: string;
  width: number;
  height: number;
  product: AuranaProductLine;
  type: AuranaArtworkType;
  layout: 'vertical-pair' | 'hang-tag' | 'card-grid' | 'editorial-row';
}

export interface AuranaConceptGroup {
  id: string;
  number: string;
  heading: string;
  intro: string;
  layout: 'vertical-pairs' | 'tag-and-cards' | 'editorial-rows';
  items: AuranaConceptItem[];
}

interface ConceptItemSpec {
  id: string;
  anchorSlug: string;
  title: string;
  caption: string;
  altText: string;
  layout: AuranaConceptItem['layout'];
}

interface ConceptGroupSpec {
  id: string;
  number: string;
  heading: string;
  intro: string;
  layout: AuranaConceptGroup['layout'];
  items: ConceptItemSpec[];
}

const CONCEPT_GROUP_SPECS: readonly ConceptGroupSpec[] = [
  {
    id: 'concept-mark',
    number: '1',
    heading: 'The idea behind the mark',
    intro:
      'I wanted the AURANA name to suggest light. The two A shapes hold a small flower between them, giving me a symbol I can use even when the full name won’t fit.',
    layout: 'vertical-pairs',
    items: [
      {
        id: 'AU-111',
        anchorSlug: 'the-starting-point',
        title: 'The starting point',
        caption:
          'I placed the white wordmark over a sunlit portrait to introduce the three words behind the concept, brightness, radiance and beauty.',
        altText:
          'AURANA brand introduction with a sunlit portrait, the brand story and the start of the palette.',
        layout: 'vertical-pair',
      },
      {
        id: 'AU-110',
        anchorSlug: 'colour-and-contrast',
        title: 'Colour and contrast',
        caption:
          'Sage green carries the softer version of the identity. Steel blue gives me a stronger accent, while the black and white versions test how the mark reads on different backgrounds.',
        altText: 'Five brand colours, six logo variations and two lettering samples.',
        layout: 'vertical-pair',
      },
      {
        id: 'AU-109',
        anchorSlug: 'how-the-logo-is-built',
        title: 'How the logo is built',
        caption:
          'I separated the flower, paired A shapes and wordmark so I could compare the symbol on its own with the full signature.',
        altText: 'Lettering samples above the flower, monogram, wordmark and four logo sizes.',
        layout: 'vertical-pair',
      },
      {
        id: 'AU-108',
        anchorSlug: 'a-mark-small-enough-for-an-icon',
        title: 'A mark small enough for an icon',
        caption:
          'At the smallest size, the gap between the two letters matters. I kept that space open and used the monogram on its own for the app icon studies.',
        altText:
          'Logo sizes, four square app icons and a hanging tag mockup in a vertical presentation capture.',
        layout: 'vertical-pair',
      },
    ],
  },
  {
    id: 'concept-stationery',
    number: '2',
    heading: 'From tag to business card',
    intro:
      'A tag is seen at an angle. A card can be turned over. I used those differences to decide where the name, monogram and smaller details belonged.',
    layout: 'tag-and-cards',
    items: [
      {
        id: 'AU-107',
        anchorSlug: 'the-hanging-tag',
        title: 'The hanging tag',
        caption:
          'The white mark sits below the string hole, with enough space around it to stay clear of the knot and the shadow.',
        altText: 'Sage AURANA hang tag beside dried flowers in pink sunlight.',
        layout: 'hang-tag',
      },
      {
        // Visually verified: AU-020 (1080×606) depicts the single card beside the ridged wooden display
        id: 'AU-020',
        anchorSlug: 'the-front-of-the-card',
        title: 'The front of the card',
        caption:
          'The monogram gets the whole front of the card. Its thin white curves stand out against the muted green stock.',
        altText: 'One green business card beside a round, ridged wooden display.',
        layout: 'card-grid',
      },
      {
        id: 'AU-018',
        anchorSlug: 'front-and-reverse',
        title: 'Front and reverse',
        caption:
          'Turning the card over reveals the name and a small column of contact details. The shared green background connects both sides.',
        altText: 'Two green business cards on a split stone and peach background.',
        layout: 'card-grid',
      },
      {
        id: 'AU-019',
        anchorSlug: 'the-detail-at-the-corners',
        title: 'The detail at the corners',
        caption:
          'A larger, quieter version of the floral motif reaches into the corners. It leaves the centre open for the information people need to read.',
        altText: 'Two overlapping cards at an angle beside a round woven mat.',
        layout: 'card-grid',
      },
      {
        // Visually verified: AU-017 (1078×600) depicts two cards at right angles inside a woven tray
        id: 'AU-017',
        anchorSlug: 'two-orientations',
        title: 'Two orientations',
        caption:
          'I turned the reverse upright and kept the front horizontal to compare the spacing around the mark and the lines of type.',
        altText: 'A pair of green cards at right angles inside a woven tray.',
        layout: 'card-grid',
      },
    ],
  },
  {
    id: 'concept-objects',
    number: '3',
    heading: 'Packaging and everyday objects',
    intro:
      'I tried the identity on curved objects, where the name has less space than it does on a flat card.',
    layout: 'editorial-rows',
    items: [
      {
        id: 'AU-106',
        anchorSlug: 'two-settings-for-a-jar',
        title: 'Two settings for a jar',
        caption:
          'The white jar sits in clean side light. The warmer jar picks up the gold of the dried stems. The same label arrangement keeps the pair connected.',
        altText: 'Two cosmetic jars, one beside pink stems and one against golden grasses.',
        layout: 'editorial-row',
      },
      {
        id: 'AU-101',
        anchorSlug: 'a-candle-label',
        title: 'A candle label',
        caption:
          'A small white label gives the dark lettering a steady background against frosted glass, red fabric and a rough piece of wood.',
        altText: 'Frosted AURANA candle with a white label, dried pink flowers and wood on red.',
        layout: 'editorial-row',
      },
      {
        id: 'AU-103',
        anchorSlug: 'the-mug-as-a-colour-test',
        title: 'The mug as a colour test',
        caption:
          'The orange mug let me test the white signature on a bold colour. I kept the name on the broadest visible part of the curve.',
        altText: 'Orange AURANA mug on a dark stand next to a plant and a candle.',
        layout: 'editorial-row',
      },
    ],
  },
  {
    id: 'concept-storefront',
    number: '4',
    heading: 'From a tube to a storefront',
    intro:
      'The same signature has to work at arm’s length and across the street. I compared the space around it on three very different surfaces.',
    layout: 'editorial-rows',
    items: [
      {
        id: 'AU-102',
        anchorSlug: 'a-change-of-scale',
        title: 'A change of scale',
        caption:
          'On the narrow tube, the lettering follows the length of the pack. On the brick wall, the full logo has room to spread out.',
        altText: 'A pink tube on a wooden plate paired with a metal AURANA wall sign between plants.',
        layout: 'editorial-row',
      },
      {
        id: 'AU-105',
        anchorSlug: 'the-projecting-sign',
        title: 'The projecting sign',
        caption:
          'The sage sign stands out against red brick. I kept the white name centred so it can be read from the approach to the doorway.',
        altText: 'Square green AURANA sign projecting from a red-brick building.',
        layout: 'editorial-row',
      },
      {
        id: 'AU-104',
        anchorSlug: 'the-window-mark',
        title: 'The window mark',
        caption:
          'On glass, the background changes with every reflection. The white lettering gives the shopfront a clear point of focus.',
        altText: 'White AURANA wordmark on a reflective glass storefront.',
        layout: 'editorial-row',
      },
    ],
  },
  {
    id: 'concept-social',
    number: '5',
    heading: 'The identity in a social feed',
    intro:
      'For these concept posts, I varied what a viewer sees first. One layout introduces a product, another sets a mood and the last draws attention to an offer.',
    layout: 'editorial-rows',
    items: [
      {
        id: 'AU-016',
        anchorSlug: 'one-product-one-focal-point',
        title: 'One product, one focal point',
        caption:
          'I centred the pump bottle on a wooden stand and arranged the small icons around it so the label stays visible.',
        altText:
          'A single pump bottle with white callouts on a warm wood background under a social media heading.',
        layout: 'editorial-row',
      },
      {
        id: 'AU-015',
        anchorSlug: 'two-moods-for-skincare',
        title: 'Two moods for skincare',
        caption:
          'The berry jar sits in a cool landscape. The yellow jar sits among wheat and soft fabric. The product remains the focal point as the mood changes.',
        altText:
          'Pink and gold skincare promotion concepts side by side, with a lake and dried wheat.',
        layout: 'editorial-row',
      },
      {
        id: 'AU-014',
        anchorSlug: 'an-offer-and-an-explainer',
        title: 'An offer and an explainer',
        caption:
          'The winter layout leads with a round offer badge. The orange tube uses lines to guide the eye from the pack to each detail.',
        altText:
          'A winter gift offer with pink products next to an orange tube with diagram labels.',
        layout: 'editorial-row',
      },
    ],
  },
];

const ALL_BY_ID = new Map<string, AuranaArtworkItem>(
  AURANA_ALL_ARTWORKS.map((item) => [item.id, item]),
);

/** Main gallery collection: strictly 62 ordered items (01–62). */
export const AURANA_ARTWORKS: AuranaArtworkItem[] = AURANA_MAIN_GALLERY_ORDER_IDS.map((id) => {
  const item = ALL_BY_ID.get(id);
  if (!item) {
    throw new Error(`Missing AURANA main gallery artwork record for ID: ${id}`);
  }
  return item;
});

/** Five concept-story groups containing strictly the 18 moved items (4, 5, 3, 3, 3). */
export const AURANA_CONCEPT_GROUPS: AuranaConceptGroup[] = CONCEPT_GROUP_SPECS.map((group) => ({
  id: group.id,
  number: group.number,
  heading: group.heading,
  intro: group.intro,
  layout: group.layout,
  items: group.items.map((spec) => {
    const base = ALL_BY_ID.get(spec.id);
    if (!base) {
      throw new Error(`Missing AURANA concept story record for ID: ${spec.id}`);
    }
    return {
      id: base.id,
      anchorSlug: spec.anchorSlug,
      groupId: group.id,
      title: spec.title,
      caption: spec.caption,
      altText: spec.altText,
      imageUrl: base.imageUrl,
      sourceFile: base.sourceFile,
      contentHash: base.contentHash,
      width: base.width,
      height: base.height,
      product: base.product,
      type: base.type,
      layout: spec.layout,
    };
  }),
}));

/** Flat list of the 18 concept-story items (excluded from the main 62-item gallery). */
export const AURANA_CONCEPT_ITEMS: AuranaConceptItem[] = AURANA_CONCEPT_GROUPS.flatMap(
  (group) => group.items,
);

export const AURANA_CONCEPT_STORY_INTRO = {
  heading: 'Behind the AURANA identity',
  openingCopy:
    'AURANA began with a question. Could the same flower and two letters feel at home on a tiny app icon, a product label and a sign above a shop? I explored that question through colour, lettering, packaging and a series of social posts.',
  disclaimer:
    'Self-initiated design concept. Contact details, promotional offers and product claims visible inside the original mockups remain part of the artwork for layout demonstration only.',
} as const;

export const AURANA_FINDER_RESULTS: Record<string, AuranaFinderResult> = {
  'soft-daily:packaging': {
    key: 'soft-daily:packaging',
    headline: 'Aura Tint — Soft Everyday Ritual',
    summary:
      'A matte sage cap balanced against frosted rose glass keeps the silhouette restrained, tactile, and calm for everyday vanity placement.',
    recommendationNote: 'Previewed with the verified Aura Tint key poster and sage hangtag identity.',
    artworkIds: ['AU-011', 'AU-107'],
  },
  'soft-daily:texture': {
    key: 'soft-daily:texture',
    headline: 'Aura Tint — Sheer Wash & Swatch',
    summary:
      'Follow the ten-frame sequence to inspect how the liquid pigment shears out across stone and blends naturally on the cheek.',
    recommendationNote: 'Previewed with the verified Aura Tint contact sheet and campaign poster.',
    artworkIds: ['AU-013', 'AU-011'],
  },
  'warm-editorial:packaging': {
    key: 'warm-editorial:packaging',
    headline: 'Warm Neutral & Botanical Packaging',
    summary:
      'Earthy wheat tones, frosted candle glass, and soft blush tubes anchor AURANA in sunlit apothecary stillness rather than loud gloss.',
    recommendationNote: 'Previewed with verified jar, tube, and frosted vessel studies.',
    artworkIds: ['AU-106', 'AU-101', 'AU-102'],
  },
  'warm-editorial:texture': {
    key: 'warm-editorial:texture',
    headline: 'Campaign Copy & Routine Creatives',
    summary:
      'Concept skincare and haircare posts demonstrate how ingredient callouts, warm lighting, and gentle offers sit inside the same visual world.',
    recommendationNote: 'Illustrative concept creatives — offers are placeholders for layout review.',
    artworkIds: ['AU-014', 'AU-015', 'AU-016'],
  },
  'brand-world:packaging': {
    key: 'brand-world:packaging',
    headline: 'Print, Signage & Merchandise System',
    summary:
      'From rounded sage business cards to terracotta-framed blade signs and storefront glass vinyl, the monogram adapts cleanly across scales.',
    recommendationNote: 'Previewed with verified stationery and signage applications.',
    artworkIds: ['AU-018', 'AU-105', 'AU-104'],
  },
  'brand-world:texture': {
    key: 'brand-world:texture',
    headline: 'Identity Construction & Palette',
    summary:
      'Inspect the original type pairings (Romania and Equila), botanical lotus icon, interlocking AA monogram, and official color swatches.',
    recommendationNote: 'Previewed with original brand guideline archive sheets.',
    artworkIds: ['AU-109', 'AU-110', 'AU-017'],
  },
};

const MAIN_BY_ID = new Map<string, AuranaArtworkItem>(
  AURANA_ARTWORKS.map((item) => [item.id, item]),
);
const CONCEPT_BY_ID = new Map<string, AuranaConceptItem>(
  AURANA_CONCEPT_ITEMS.map((item) => [item.id, item]),
);

/** Lookup strictly inside the 62-item main gallery. */
export function getAuranaArtworkById(id: string): AuranaArtworkItem | undefined {
  return MAIN_BY_ID.get(id);
}

/** Lookup strictly inside the 18-item concept story. */
export function getAuranaConceptById(id: string): AuranaConceptItem | undefined {
  return CONCEPT_BY_ID.get(id);
}

/** Lookup across all 80 original records (for chapters & deep-link routing). */
export function getAuranaAnyRecordById(id: string): AuranaArtworkItem | undefined {
  return ALL_BY_ID.get(id);
}

/** True when an ID belongs to one of the 18 moved concept-story figures. */
export function isAuranaConceptId(id: string): boolean {
  return CONCEPT_BY_ID.has(id);
}

export function getAuranaArtworksByChapter(chapter: AuranaChapterKey): AuranaArtworkItem[] {
  return AURANA_ARTWORKS.filter((item) => item.chapter === chapter);
}

export function filterAuranaArtworks(
  items: readonly AuranaArtworkItem[],
  options: { product: AuranaProductLine | 'All'; type: AuranaArtworkType | 'All' },
): AuranaArtworkItem[] {
  return items.filter((item) => {
    const matchesProduct =
      options.product === 'All' ||
      item.product === options.product ||
      item.parentCategory === options.product;
    const matchesType = options.type === 'All' || item.type === options.type;
    return matchesProduct && matchesType;
  });
}

export function getAuranaStats(items: readonly AuranaArtworkItem[] = AURANA_ARTWORKS) {
  const byProduct: Record<AuranaProductLine, number> = {
    'Glow Veil Blush': 0,
    'Aura Beam Highlighter': 0,
    'Aura Tint': 0,
    'Aura Base Foundation': 0,
    'Tools & Accessories': 0,
    'Beauty Sponge': 0,
    'Brush Sets': 0,
    'Lash Curler': 0,
    'Aura Prime Cooling Primer Stick': 0,
    'BB Cream': 0,
    'Aura Conceal Concealer': 0,
    'Define Aura Contour Stick': 0,
    'Sculpt Aura Bronzer': 0,
    'Eye Edit Eyeshadow Palette': 0,
    'Soft Aura Kajal': 0,
    'Aura Line Liquid Eyeliner Pen': 0,
    'Define Lash Mascara': 0,
    'Aura Lip Colour': 0,
    'Lip Gloss': 0,
    'Lip Veil Liquid Lipstick': 0,
    'Brand Identity': 0,
    'Skincare Concepts': 0,
    'Haircare Concept': 0,
  };
  const byType: Partial<Record<AuranaArtworkType, number>> = {};

  for (const item of items) {
    byProduct[item.product] += 1;
    byType[item.type] = (byType[item.type] ?? 0) + 1;
  }

  return {
    total: items.length,
    byProduct,
    byType,
    products: (Object.keys(byProduct) as AuranaProductLine[]).filter((k) => byProduct[k] > 0),
    types: Object.keys(byType) as AuranaArtworkType[],
  };
}

export interface AuranaFinderEntry {
  item: AuranaArtworkItem;
  isConcept: boolean;
  conceptItem?: AuranaConceptItem;
}

export function resolveAuranaFinderResult(
  mood: AuranaFinderMood,
  focus: AuranaFinderFocus,
): {
  result: AuranaFinderResult;
  artworks: AuranaArtworkItem[];
  entries: AuranaFinderEntry[];
} {
  const key = `${mood}:${focus}`;
  const result = AURANA_FINDER_RESULTS[key] ?? AURANA_FINDER_RESULTS['soft-daily:packaging'];
  const entries: AuranaFinderEntry[] = [];
  for (const id of result.artworkIds) {
    const record = ALL_BY_ID.get(id);
    if (!record) continue;
    const conceptItem = CONCEPT_BY_ID.get(id);
    entries.push({
      item: record,
      isConcept: Boolean(conceptItem),
      conceptItem,
    });
  }
  return {
    result,
    artworks: entries.map((e) => e.item),
    entries,
  };
}
