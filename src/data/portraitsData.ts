import { resolveFirstAvailableAsset } from '../utils/uploadedAssets';

export type PortraitId =
  | 'P01'
  | 'P02'
  | 'P03'
  | 'P04'
  | 'P05'
  | 'P06'
  | 'P07'
  | 'P08'
  | 'P09'
  | 'P10'
  | 'P11';

export interface PortraitSpec {
  id: PortraitId;
  kitFileName: string;
  originalFileName: string;
  publicFilePath: string;
  fallbackPublicPath: string;
  secondaryPortraitId: PortraitId;
  width: number;
  height: number;
  alt: string;
  slotRole: string;
  placementNote: string;
  objectPosition?: string;
}

/**
 * Central portrait map for Shagun Singhal's supplied professional photographs.
 * Original filenames and kit filenames are never rendered in the public UI.
 * Assets resolve primarily from persisted WebP kit uploads (when present in src/assets/uploads)
 * or the verified static copies in public/shagun/portraits/ (and public/assets/aistudio/)
 * built via Vite's BASE_URL so every route resolves cleanly at runtime.
 */
export const PORTRAITS_REGISTRY: Record<PortraitId, PortraitSpec> = {
  P01: {
    id: 'P01',
    kitFileName: 'P01-shagun-home-wide.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.25 PM (1).webp',
    publicFilePath: 'shagun/portraits/P01.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.25_PM__1__9008eee7.jpeg',
    secondaryPortraitId: 'P02',
    width: 1448,
    height: 1086,
    alt: 'Shagun Singhal seated in a beige blazer beside a leafy plant.',
    slotRole: 'Homepage cover (wide)',
    placementNote: 'Homepage cover wide portrait paired with personal introduction below the folio.',
    objectPosition: '50% 18%',
  },
  P02: {
    id: 'P02',
    kitFileName: 'P02-shagun-home-narrow.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.27 PM (1).webp',
    publicFilePath: 'shagun/portraits/P02.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.27_PM__1__129c453c.jpeg',
    secondaryPortraitId: 'P01',
    width: 1169,
    height: 1280,
    alt: 'Shagun Singhal at a desk in a beige blazer with a laptop beside her.',
    slotRole: 'Homepage cover (narrow)',
    placementNote: 'Homepage cover narrow portrait rendered near her name on mobile viewports.',
    objectPosition: '50% 18%',
  },
  P03: {
    id: 'P03',
    kitFileName: 'P03-shagun-profile-standing.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.27 PM (2).webp',
    publicFilePath: 'shagun/portraits/P03.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.27_PM__2__54928644.jpeg',
    secondaryPortraitId: 'P09',
    width: 368,
    height: 853,
    alt: 'Shagun Singhal standing in a black suit with her hands in her pockets.',
    slotRole: 'Reserve (professional profile sidebar, max 240 px)',
    placementNote: 'Full-length standing reserve for professional profile; never modifies résumé PDF.',
    objectPosition: '50% 12%',
  },
  P04: {
    id: 'P04',
    kitFileName: 'P04-shagun-byline.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.27 PM (2)33.webp',
    publicFilePath: 'shagun/portraits/P04.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.27_PM__2_33_105ebaf9.jpeg',
    secondaryPortraitId: 'P09',
    width: 515,
    height: 497,
    alt: 'Shagun Singhal portrait beside author byline',
    slotRole: 'Blog article byline avatar (48 px)',
    placementNote: 'Shown in a 44–52 px circular portrait beside Shagun Singhal on every article.',
    objectPosition: '50% 22%',
  },
  P05: {
    id: 'P05',
    kitFileName: 'P05-shagun-writing.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.27 PM (2)ss.webp',
    publicFilePath: 'shagun/portraits/P05.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.27_PM__2_ss_7f6507f1.jpeg',
    secondaryPortraitId: 'P06',
    width: 352,
    height: 496,
    alt: 'Shagun Singhal in a black blazer, seated with one hand near her hair.',
    slotRole: 'Writing article inset (max 240 px)',
    placementNote: 'Inset beside the poem in “The page I didn’t turn”; kept off listing cards.',
    objectPosition: '50% 18%',
  },
  P06: {
    id: 'P06',
    kitFileName: 'P06-shagun-process.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.28 PM (2).webp',
    publicFilePath: 'shagun/portraits/P06.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.28_PM__2__e0ad74bc.jpeg',
    secondaryPortraitId: 'P01',
    width: 747,
    height: 1006,
    alt: 'Shagun Singhal in a beige blazer and round glasses against a warm neutral wall.',
    slotRole: 'Design & process article inset',
    placementNote: 'Accompanies design and process writing articles cleanly.',
    objectPosition: '50% 18%',
  },
  P07: {
    id: 'P07',
    kitFileName: 'P07-shagun-blog-wide.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.28 PM.webp',
    publicFilePath: 'shagun/portraits/P07.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.28_PM_912c761a.jpeg',
    secondaryPortraitId: 'P10',
    width: 1536,
    height: 1024,
    alt: 'Shagun Singhal at a desk in a black blazer in a glass-walled office.',
    slotRole: 'Blog introduction (wide)',
    placementNote: 'Responsive <picture> desktop source beside Notes from my desk heading.',
    objectPosition: '50% 16%',
  },
  P08: {
    id: 'P08',
    kitFileName: 'P08-shagun-contact.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.29 PM (1).webp',
    publicFilePath: 'shagun/portraits/P08.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.29_PM__1__8b0d9e73.jpeg',
    secondaryPortraitId: 'P09',
    width: 398,
    height: 502,
    alt: 'Shagun Singhal seated in an ivory blazer and rose shirt.',
    slotRole: 'Contact section (compact frame)',
    placementNote: 'Paired beside the contact invitation while keeping form and action buttons clear.',
    objectPosition: '50% 16%',
  },
  P09: {
    id: 'P09',
    kitFileName: 'P09-shagun-about.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.29 PM (1)2.webp',
    publicFilePath: 'shagun/portraits/P09.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.29_PM__1_2_8555e670.jpeg',
    secondaryPortraitId: 'P08',
    width: 711,
    height: 1024,
    alt: 'Shagun Singhal in a rose shirt and ivory blazer, wearing round glasses.',
    slotRole: 'About Me arch portrait',
    placementNote: 'Primary About arch slot; retains existing Jaipur arch silhouette cleanly.',
    objectPosition: '50% 16%',
  },
  P10: {
    id: 'P10',
    kitFileName: 'P10-shagun-blog-narrow.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.29 PM.webp',
    publicFilePath: 'shagun/portraits/P10.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.29_PM_75f7b583.jpeg',
    secondaryPortraitId: 'P07',
    width: 612,
    height: 969,
    alt: 'Shagun Singhal beside an open laptop and a coffee cup.',
    slotRole: 'Blog introduction (narrow)',
    placementNote: 'Responsive <picture> mobile source for Blog author introduction.',
    objectPosition: '50% 14%',
  },
  P11: {
    id: 'P11',
    kitFileName: 'P11-shagun-author-note.webp',
    originalFileName: 'WhatsApp Image 2026-12-25 at 1.22.29 PMh.webp',
    publicFilePath: 'shagun/portraits/P11.jpeg',
    fallbackPublicPath: 'assets/aistudio/WhatsApp_Image_2026-12-25_at_1.22.29_PMh_2528fbab.jpeg',
    secondaryPortraitId: 'P09',
    width: 435,
    height: 500,
    alt: 'Shagun Singhal wearing a rose shirt and glasses.',
    slotRole: 'Article author end note',
    placementNote: 'Accompanies the author note at the end of blog articles.',
    objectPosition: '50% 18%',
  },
};

export interface ResolvedPortrait extends PortraitSpec {
  url: string;
  secondaryUrl: string;
  available: boolean;
}

function getViteBaseUrl(): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
  const raw = envBase && envBase.trim().length > 0 ? envBase.trim() : '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

function buildPublicAssetUrl(relativePath: string): string {
  const cleanRel = relativePath.replace(/^\/+/, '');
  return `${getViteBaseUrl()}${cleanRel}`;
}

export function resolvePortrait(id: PortraitId): ResolvedPortrait {
  const spec = PORTRAITS_REGISTRY[id];
  const uploaded = resolveFirstAvailableAsset([
    spec.kitFileName,
    spec.originalFileName,
    `portraits/${spec.kitFileName}`,
    `portraits/${spec.originalFileName}`,
  ]);

  const primaryUrl =
    uploaded.available && uploaded.url
      ? uploaded.url
      : buildPublicAssetUrl(spec.publicFilePath);

  const secondarySpec = PORTRAITS_REGISTRY[spec.secondaryPortraitId];
  const secondaryUrl = buildPublicAssetUrl(
    spec.fallbackPublicPath || secondarySpec.publicFilePath,
  );

  return {
    ...spec,
    url: primaryUrl,
    secondaryUrl,
    available: true,
  };
}
