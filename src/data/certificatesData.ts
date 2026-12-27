export const CERTIFICATE_CATEGORIES = [
  'All Credentials',
  'Graphic Design',
  'Digital Marketing',
  'Social Media',
  'UI/UX Design',
  'Web Development',
  'AI & Technology',
  'Professional Development',
  'Other Achievements',
] as const;

export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];
export type SelectableCertificateCategory = Exclude<CertificateCategory, 'All Credentials'>;

export type CertificateRecordStatus = 'verified' | 'awaiting-upload';

export interface CertificateEntry {
  id: string;
  featuredRank?: number;
  title: string;
  issuer: string;
  completionDate: string;
  category: SelectableCertificateCategory;
  skills: string[];
  credentialId?: string | null;
  verificationUrl?: string | null;
  assetFileName?: string | null;
  summary: string;
  status: CertificateRecordStatus;
}

/**
 * CENTRAL EDITABLE CERTIFICATES & CREDENTIALS REGISTRY (Section 15 & Section 19)
 * -----------------------------------------------------------------------------
 * Automatically displays uploaded certificate images/PDFs when placed inside
 * `src/assets/uploads/`. Never invents fake credential IDs or unverified certificates.
 */
export const CERTIFICATES_REGISTRY: CertificateEntry[] = [
  {
    id: 'diploma-graphic-digital-marketing',
    featuredRank: 1,
    title: 'Diploma in Graphic Design and Digital Marketing',
    issuer: 'Academic & Design Vocational Program · Jaipur',
    completionDate: 'Completed (Verified in Portfolio Profile)',
    category: 'Digital Marketing',
    skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Brand Identity', 'Social Media Strategy', 'SEO'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'diploma-graphic-design-digital-marketing.pdf',
    summary:
      'Foundational formal diploma bridging visual branding composition, typography, advertising creatives, and digital marketing planning.',
    status: 'awaiting-upload',
  },
  {
    id: 'bachelor-computer-applications',
    featuredRank: 2,
    title: 'Bachelor of Computer Applications (BCA)',
    issuer: 'Undergraduate Degree · Jaipur, Rajasthan',
    completionDate: 'Completed (Verified in Portfolio Profile)',
    category: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'Programming Logic', 'Databases'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'bca-degree-certificate.pdf',
    summary:
      'Completed undergraduate degree in computer applications building the engineering foundation behind UI architecture and web development.',
    status: 'awaiting-upload',
  },
  {
    id: 'mca-mern-specialization',
    featuredRank: 3,
    title: 'Master of Computer Applications (MCA) — MERN Stack Focus',
    issuer: 'Postgraduate Studies · In Progress',
    completionDate: 'Ongoing',
    category: 'Professional Development',
    skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Full-Stack Architecture'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: null,
    summary:
      'Ongoing postgraduate program specializing in full-stack MERN architecture paired with AI-assisted creative engineering.',
    status: 'awaiting-upload',
  },
];

export function filterCertificatesByCategory(
  items: readonly CertificateEntry[],
  category: CertificateCategory,
): CertificateEntry[] {
  const sorted = items
    .slice()
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
  if (category === 'All Credentials') return sorted;
  return sorted.filter((item) => item.category === category);
}

export function getAvailableCertificateCategories(
  items: readonly CertificateEntry[],
): CertificateCategory[] {
  const nonEmpty = new Set<CertificateCategory>(['All Credentials']);
  for (const item of items) {
    nonEmpty.add(item.category);
  }
  return CERTIFICATE_CATEGORIES.filter((cat) => nonEmpty.has(cat));
}
