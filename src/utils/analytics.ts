export interface CarouselMetricEntry {
  id: string;
  label: string;
  accountsReached: number;
  saves: number;
  views: number;
  note: string;
}

export interface ContactConfig {
  location: string;
  heading?: string;
  supportingCopy?: string;
  availability: string;
  linkedinUrl: string | null;
  githubUrl?: string | null;
  behanceUrl?: string | null;
  whatsappUrl?: string | null;
  email: string | null;
  instagramUrl: string | null;
  resumeUrl: string | null;
}

export interface VisibleContactLink {
  id: 'linkedin' | 'behance' | 'github' | 'whatsapp' | 'email' | 'instagram' | 'resume';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

/**
 * Calculates save rate percentage: (saves / accountsReached) * 100.
 * Returns 0 when accountsReached <= 0 or inputs are non-finite.
 */
export function calculateSaveRate(saves: number, accountsReached: number): number {
  if (!Number.isFinite(saves) || !Number.isFinite(accountsReached) || accountsReached <= 0 || saves < 0) {
    return 0;
  }
  return Number(((saves / accountsReached) * 100).toFixed(2));
}

/**
 * Formats integer counts with standard comma grouping.
 */
export function formatMetricCount(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return Math.max(0, Math.round(value)).toLocaleString('en-US');
}

/**
 * Builds an accessible comparison summary across two illustrative carousels.
 */
export function computeComparisonSummary(entries: CarouselMetricEntry[]): {
  rates: Array<CarouselMetricEntry & { saveRate: number }>;
  leaderId: string | null;
  summaryText: string;
} {
  const rates = entries.map((entry) => ({
    ...entry,
    saveRate: calculateSaveRate(entry.saves, entry.accountsReached),
  }));

  if (rates.length === 0) {
    return {
      rates: [],
      leaderId: null,
      summaryText: 'No illustrative carousel data configured.',
    };
  }

  const sorted = [...rates].sort((a, b) => b.saveRate - a.saveRate);
  const leader = sorted[0];
  const second = sorted[1];

  const summaryText = second
    ? `${leader.label} achieves a ${leader.saveRate}% save rate (${formatMetricCount(leader.saves)} saves across ${formatMetricCount(leader.accountsReached)} accounts reached), outperforming ${second.label} at ${second.saveRate}% (${formatMetricCount(second.saves)} saves across ${formatMetricCount(second.accountsReached)} accounts reached).`
    : `${leader.label} shows a ${leader.saveRate}% save rate (${formatMetricCount(leader.saves)} saves across ${formatMetricCount(leader.accountsReached)} accounts reached).`;

  return {
    rates,
    leaderId: leader.id,
    summaryText,
  };
}

/**
 * Filters configurable contact fields so unconfigured destinations are completely omitted.
 */
export function getVisibleContactLinks(config: ContactConfig): VisibleContactLink[] {
  const links: VisibleContactLink[] = [];

  if (config.behanceUrl && config.behanceUrl.trim().length > 0) {
    links.push({
      id: 'behance',
      label: 'Behance',
      value: 'behance.net/shagunsinghal3',
      href: config.behanceUrl.trim(),
      external: true,
    });
  }

  if (config.githubUrl && config.githubUrl.trim().length > 0) {
    links.push({
      id: 'github',
      label: 'GitHub',
      value: 'github.com/shagunsinghaljpr',
      href: config.githubUrl.trim(),
      external: true,
    });
  }

  if (config.linkedinUrl && config.linkedinUrl.trim().length > 0) {
    links.push({
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/shagunsinghal13',
      href: config.linkedinUrl.trim(),
      external: true,
    });
  }

  if (config.whatsappUrl && config.whatsappUrl.trim().length > 0) {
    links.push({
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '+91 91191 33675',
      href: config.whatsappUrl.trim(),
      external: true,
    });
  }

  if (config.email && config.email.trim().length > 0) {
    const email = config.email.trim();
    links.push({
      id: 'email',
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
      external: false,
    });
  }

  if (config.instagramUrl && config.instagramUrl.trim().length > 0) {
    links.push({
      id: 'instagram',
      label: 'Instagram',
      value: config.instagramUrl.trim(),
      href: config.instagramUrl.trim(),
      external: true,
    });
  }

  if (config.resumeUrl && config.resumeUrl.trim().length > 0) {
    links.push({
      id: 'resume',
      label: 'Résumé',
      value: 'Download PDF',
      href: config.resumeUrl.trim(),
      external: true,
    });
  }

  return links;
}

/**
 * Clamps normalized pointer coordinates [-1, 1] into radians bounded by maxDegrees (default 4°).
 */
export function clampPointerTilt(
  normX: number,
  normY: number,
  maxDegrees = 4,
): { rotX: number; rotY: number } {
  const clampedX = Math.max(-1, Math.min(1, Number.isFinite(normX) ? normX : 0));
  const clampedY = Math.max(-1, Math.min(1, Number.isFinite(normY) ? normY : 0));
  const maxRad = (maxDegrees * Math.PI) / 180;
  return {
    rotX: -clampedY * maxRad,
    rotY: clampedX * maxRad,
  };
}
