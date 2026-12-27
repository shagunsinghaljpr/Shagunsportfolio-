export interface ResolvedUploadAsset {
  fileName: string;
  url: string | null;
  available: boolean;
}

function loadGlobUrls(loader: () => Record<string, string>): Record<string, string> {
  try {
    return loader();
  } catch {
    return {};
  }
}

const UPLOADED_FILE_URLS: Record<string, string> = loadGlobUrls(() =>
  import.meta.glob('/src/assets/uploads/**/*.{webp,png,jpg,jpeg,mp4,pdf}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);

const BUNDLED_IMAGE_URLS: Record<string, string> = loadGlobUrls(() =>
  import.meta.glob('/src/assets/images/**/*.{webp,png,jpg,jpeg}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);

function normalizeFileName(name: string): string {
  return name.trim().toLowerCase();
}

/**
 * Resolves a project media asset or certificate file (image, MP4 video, or PDF deck)
 * from `src/assets/uploads/` or `src/assets/images/` by exact or normalized filename,
 * without triggering broken 404 requests when files are not yet supplied.
 */
export function resolveUploadedAsset(fileName: string | null | undefined): ResolvedUploadAsset {
  if (!fileName || fileName.trim().length === 0) {
    return { fileName: '', url: null, available: false };
  }

  const target = normalizeFileName(fileName).replace(/^\/+/, '');
  const matchByPath = target.includes('/');
  const pools = [UPLOADED_FILE_URLS, BUNDLED_IMAGE_URLS];
  for (const pool of pools) {
    for (const [fullPath, resolvedUrl] of Object.entries(pool)) {
      const normalizedFull = normalizeFileName(fullPath);
      if (matchByPath) {
        if (normalizedFull.endsWith(`/${target}`)) {
          return { fileName, url: resolvedUrl, available: true };
        }
      } else {
        const base = normalizeFileName(normalizedFull.split('/').pop() ?? '');
        if (base === target) {
          return { fileName, url: resolvedUrl, available: true };
        }
      }
    }
  }

  return { fileName, url: null, available: false };
}

export function resolveFirstAvailableAsset(
  candidates: Array<string | null | undefined>,
): ResolvedUploadAsset {
  for (const candidate of candidates) {
    const resolved = resolveUploadedAsset(candidate);
    if (resolved.available) {
      return resolved;
    }
  }
  const primary = candidates.find((c) => Boolean(c && c.trim().length > 0)) ?? '';
  return { fileName: primary, url: null, available: false };
}

export function listAvailableUploadNames(): string[] {
  return Object.keys(UPLOADED_FILE_URLS).map((fullPath) => fullPath.split('/').pop() ?? fullPath);
}

export function listBundledImageNames(): string[] {
  return Object.keys(BUNDLED_IMAGE_URLS).map((fullPath) => fullPath.split('/').pop() ?? fullPath);
}
