export const CERTIFICATE_CATEGORIES = [
  'All Credentials',
  'Graphic Design',
  'Digital Marketing',
  'Social Media',
  'UI/UX Design',
  'Web Development',
  'AI & Technology',
  'Professional Development',
  'SEO',
  'Lead Generation',
  'Other Achievements',
] as const;

export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];
export type SelectableCertificateCategory = Exclude<CertificateCategory, 'All Credentials'>;

export type CertificateRecordStatus = 'verified' | 'awaiting-upload' | 'expired';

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
  isPast?: boolean;
  group?: string;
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
  {
    id: 'social-media-certified-hubspot',
    featuredRank: 10,
    title: 'Social Media Certified',
    issuer: 'HubSpot Academy',
    completionDate: 'Valid from 2024-08-22 · Expired 2026-09-21',
    category: 'Social Media',
    skills: ['Content Strategy', 'Social Listening', 'Community Engagement'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'social_media_certified_fd2c7165.png',
    summary: 'Certified professional mastery in social media strategy, channel listening, and community building by HubSpot Academy.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'social-media-marketing-ii-certified',
    featuredRank: 11,
    title: 'Social Media Marketing II Certified',
    issuer: 'HubSpot Academy',
    completionDate: 'Valid from 2024-08-22 · Expired 2026-09-21',
    category: 'Social Media',
    skills: ['Storytelling', 'Social Commerce', 'Short-form Video'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'social_media_marketing_part_2_55a3fc92.png',
    summary: 'Advanced credential covering social storytelling frameworks, social commerce conversion, and short-form video engagement.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'digital-marketing-certified-hubspot',
    featuredRank: 12,
    title: 'Digital Marketing Certified',
    issuer: 'HubSpot Academy',
    completionDate: 'Valid from 2024-08-21 · Expired 2025-09-20',
    category: 'Digital Marketing',
    skills: ['Inbound Marketing', 'Website Optimisation', 'Campaign Measurement'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'digital_marketing_certificate_from_hub_spot_96fdb776.png',
    summary: 'Comprehensive digital marketing accreditation spanning inbound funnels, SEO website optimisation, and analytics tracking.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'email-marketing-certified-hubspot',
    featuredRank: 13,
    title: 'Email Marketing Certified',
    issuer: 'HubSpot Academy',
    completionDate: 'Valid from 2024-08-24 · Expired 2026-09-23',
    category: 'Digital Marketing',
    skills: ['Segmentation', 'Email Design', 'Deliverability'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'Email_market_certificate_b1dd2d57.png',
    summary: 'Professional certification in email list segmentation, conversion design, sender reputation, and deliverability optimization.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'mastering-youtube-search-semrush',
    featuredRank: 14,
    title: 'Mastering YouTube Search Trends and SEO Strategies',
    issuer: 'Semrush Academy',
    completionDate: 'Expired 2025-08-20',
    category: 'SEO',
    skills: ['YouTube SEO', 'Search Trends'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'Youtube_search_trends_and_seo_strategies_7dc42b25.pdf',
    summary: 'Advanced video search engine optimisation course focusing on keyword trends, watch-time optimization, and metadata strategy.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'crafting-winning-seo-semrush',
    featuredRank: 15,
    title: 'Crafting a Winning SEO Strategy: A Guide for In-House Marketers',
    issuer: 'Semrush Academy',
    completionDate: 'Expired 2025-08-20',
    category: 'SEO',
    skills: ['SEO Strategy', 'In-House Marketing'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'Crafting_a_Winning_SEO_Strategy_A_Guide_for_In-House_3947576b.pdf',
    summary: 'Specialized training on building, scaling, and communicating enterprise SEO strategies for in-house marketing teams.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'seo-principles-semrush',
    featuredRank: 16,
    title: 'SEO Principles: An Essential Guide for Beginners',
    issuer: 'Semrush Academy',
    completionDate: 'Expired 2025-08-20',
    category: 'SEO',
    skills: ['Search Optimisation', 'SEO Fundamentals'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'SEO_Principles_An_Essential_Guide_for_Beginners_70f844cd.pdf',
    summary: 'Foundational Semrush Academy certification covering technical search engine optimisation, crawling, and indexing principles.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'lead-generation-accelerator-semrush',
    featuredRank: 17,
    title: 'Lead Generation Accelerator: Master the Art of Attracting Your Ideal Customers',
    issuer: 'Semrush Academy',
    completionDate: 'Expired 2025-08-20',
    category: 'Lead Generation',
    skills: ['Lead Generation', 'Audience Targeting'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'Lead_Generation_Accelerator_Master_the_Art_of_Attracting_729daf50.pdf',
    summary: 'Conversion-focused masterclass on identifying target buyer personas, optimizing landing pages, and accelerating pipeline growth.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'boost-lead-generation-seo-semrush',
    featuredRank: 18,
    title: 'How to Boost Lead Generation with SEO',
    issuer: 'Semrush Academy',
    completionDate: 'Expired 2025-08-20',
    category: 'Lead Generation',
    skills: ['Organic Search', 'Lead Generation'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: 'how_to_boost_lead_generation_with_seo_323b2946.pdf',
    summary: 'Tactical playbook on aligning keyword intent and organic search traffic with high-conversion lead magnets and funnels.',
    status: 'expired',
    isPast: true,
    group: 'Past certifications',
  },
  {
    id: 'tgc-graphic-pro-digital-marketing',
    featuredRank: 4,
    title: 'Advanced Diploma in Graphic Pro & Digital Marketing',
    issuer: 'TGC Animation and Multimedia, Jaipur',
    completionDate: '23 Jun 2023 – 30 Jul 2024',
    category: 'Graphic Design',
    skills: ['Graphic Pro', 'Digital Marketing', 'Digital Illustrations', 'Typography', 'Brand Identity'],
    credentialId: '03-002319',
    verificationUrl: null,
    assetFileName: '10-ekta-shrinkhala.webp',
    summary: 'Advanced Diploma in Graphic Pro & Digital Marketing covering digital illustrations, advanced digital imaging, photo corrections, color management, and social media advertising. Supporting record: GK Education Board of Vocational Training Centre · Grade A+ · Issued 24 Jul 2024.',
    status: 'verified',
    group: 'Professional Learning',
  },
  {
    id: 'business-analytics-excel-simplilearn',
    featuredRank: 5,
    title: 'Business Analytics with Excel',
    issuer: 'SkillUp by Simplilearn',
    completionDate: '19 Dec 2021',
    category: 'Professional Development',
    skills: ['Business Analytics', 'Excel', 'Data Analysis'],
    credentialId: '3110143',
    verificationUrl: null,
    assetFileName: null,
    summary: 'Online course completion certificate in Business Analytics with Excel demonstrating analytical initiative and data proficiency.',
    status: 'verified',
    group: 'Professional Learning',
  },
  {
    id: 'under-the-moonlight-anthology',
    featuredRank: 6,
    title: 'Under The Moonlight',
    issuer: 'Writer’s Pocket',
    completionDate: '3 Jan 2024',
    category: 'Other Achievements',
    skills: ['Creative Writing', 'Anthology Contributor', 'Publishing'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '03-under-the-moonlight.webp',
    summary: 'Certificate of Publication recognizing Shagun Singhal as a contributing writer with work published in the anthology Under The Moonlight.',
    status: 'verified',
    group: 'Publications',
  },
  {
    id: '11-11-wishes-anthology',
    featuredRank: 7,
    title: '11:11 Wishes',
    issuer: 'Writer’s Pocket',
    completionDate: '26 Oct 2023',
    category: 'Other Achievements',
    skills: ['Creative Writing', 'Anthology Contributor', 'Publishing'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '04-11-11-wishes.webp',
    summary: 'Certificate of Publication recognizing Shagun Singhal as a contributing writer with work published in the anthology 11:11 Wishes.',
    status: 'verified',
    group: 'Publications',
  },
  {
    id: 'humor-house-open-mic',
    featuredRank: 8,
    title: 'Humor House Open Mic',
    issuer: 'Humor House',
    completionDate: '23 Jul 2023',
    category: 'Other Achievements',
    skills: ['Public Speaking', 'Open Mic', 'Performance'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '05-humor-house-open-mic.jpeg',
    summary: 'Certificate of Participation awarded to Shagun Singhal for participating in the Humor House Open Mic event.',
    status: 'verified',
    group: 'Open Mic',
  },
  {
    id: 'poetiyapa-open-mic',
    featuredRank: 9,
    title: 'POETIYAPA Open Mic',
    issuer: 'POETIYAPA',
    completionDate: '2 Jul 2023',
    category: 'Other Achievements',
    skills: ['Poetry', 'Performance', 'Open Mic', 'Stage Presence'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '06-poetiyapa-open-mic.webp',
    summary: 'Certificate of Appreciation presented to Shagun Singhal for an outstanding performance in the POETIYAPA open mic event.',
    status: 'verified',
    group: 'Open Mic',
  },
  {
    id: 'azadi-ka-amrit-mahotsav-quiz',
    featuredRank: 19,
    title: 'Azadi Ka Amrit Mahotsav Quiz',
    issuer: 'Humanities Association, Kanoria PG Mahila Mahavidyalaya, Jaipur',
    completionDate: '23 Mar 2022',
    category: 'Professional Development',
    skills: ['History', 'Cultural Heritage', 'Quiz Participation'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '07-azadi-quiz.webp',
    summary: 'Certificate of Participation in the Quiz organized by Humanities Association to celebrate Azadi ka Amrit Mahotsav initiative by the Government of India.',
    status: 'verified',
    group: 'Academic Quizzes',
  },
  {
    id: 'hindi-diwas-2021-quiz',
    featuredRank: 20,
    title: 'Hindi Diwas 2021 – Hindi Language and Literature Quiz',
    issuer: 'Hindi Department, Kanoria PG Mahila Mahavidyalaya, Jaipur',
    completionDate: '14 Sep 2021',
    category: 'Professional Development',
    skills: ['Hindi Language', 'Literature', 'Quiz Participation'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '08-hindi-diwas-quiz.webp',
    summary: 'Certificate of Participation in Hindi Language and Literature Quiz organized by the Hindi Department on Hindi Diwas 2021.',
    status: 'verified',
    group: 'Academic Quizzes',
  },
  {
    id: 'cyber-security-quiz-2020',
    featuredRank: 21,
    title: 'Cyber Security Awareness Month – National Online Quiz 2020',
    issuer: 'Department of Computer Science',
    completionDate: '30–31 Oct 2020',
    category: 'Professional Development',
    skills: ['Cyber Security', 'Online Safety', 'Quiz Participation'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '09-cyber-security-quiz.webp',
    summary: 'Certificate of Participation in the National Online Quiz 2020 organized by Department of Computer Science during Cyber Security Awareness Month.',
    status: 'verified',
    group: 'Academic Quizzes',
  },
  {
    id: 'ekta-shrinkhala-campaign',
    featuredRank: 22,
    title: 'Ekta Shrinkhala Campaign',
    issuer: 'Ministry of Culture, Government of India',
    completionDate: 'National Initiative',
    category: 'Professional Development',
    skills: ['National Initiative', 'Cultural Heritage', 'Civic Engagement'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '10-ekta-shrinkhala.webp',
    summary: 'Certificate of Participation in the national Ekta Shrinkhala campaign initiative by the Ministry of Culture, Government of India.',
    status: 'verified',
    group: 'National Initiatives',
  },
  {
    id: 'har-ghar-tiranga-campaign',
    featuredRank: 23,
    title: 'Har Ghar Tiranga – Azadi Ka Amrit Mahotsav',
    issuer: 'Ministry of Culture, Government of India',
    completionDate: 'National Initiative',
    category: 'Professional Development',
    skills: ['National Initiative', 'Patriotism', 'Civic Engagement'],
    credentialId: null,
    verificationUrl: null,
    assetFileName: '11-har-ghar-tiranga.webp',
    summary: 'Certificate of Appreciation for active participation in the Har Ghar Tiranga selfie initiative under Azadi Ka Amrit Mahotsav by the Ministry of Culture, Government of India.',
    status: 'verified',
    group: 'National Initiatives',
  },
];

/**
 * Audit map explaining why specific preserved records are excluded from the
 * unified public "Certifications" grid. All 23 source records remain intact
 * in CERTIFICATES_REGISTRY above.
 */
export const HIDDEN_CERTIFICATE_REASONS: Record<string, string> = {
  'diploma-graphic-digital-marketing':
    'Duplicate of verified Advanced Diploma in Graphic Pro & Digital Marketing (TGC, ID 03-002319); lacks scan and date.',
  'social-media-certified-hubspot': 'Expired 2026-09-21 without a current renewal on file.',
  'social-media-marketing-ii-certified': 'Expired 2026-09-21 without a current renewal on file.',
  'digital-marketing-certified-hubspot': 'Expired 2025-09-20 without a current renewal on file.',
  'email-marketing-certified-hubspot': 'Expired 2026-09-23 without a current renewal on file.',
  'mastering-youtube-search-semrush': 'Expired 2025-08-20 without a current renewal on file.',
  'crafting-winning-seo-semrush': 'Expired 2025-08-20 without a current renewal on file.',
  'seo-principles-semrush': 'Expired 2025-08-20 without a current renewal on file.',
  'lead-generation-accelerator-semrush': 'Expired 2025-08-20 without a current renewal on file.',
  'boost-lead-generation-seo-semrush': 'Expired 2025-08-20 without a current renewal on file.',
  'under-the-moonlight-anthology':
    'Creative writing anthology publication (not a certification); preserved in source records.',
  '11-11-wishes-anthology':
    'Creative writing anthology publication (not a certification); preserved in source records.',
  'humor-house-open-mic': 'Open-mic event participation (not a certification).',
  'poetiyapa-open-mic': 'Open-mic performance participation (not a certification).',
  'azadi-ka-amrit-mahotsav-quiz': 'Unrelated heritage quiz participation.',
  'hindi-diwas-2021-quiz': 'Unrelated language/literature quiz participation.',
  'cyber-security-quiz-2020': 'Online awareness quiz participation rather than a credential.',
  'ekta-shrinkhala-campaign': 'Generic national campaign participation record.',
  'har-ghar-tiranga-campaign': 'Selfie/campaign participation record.',
};

/**
 * Returns only relevant, non-expired, non-duplicate credentials for the
 * unified "Certifications" grid, ordered with verified credentials first.
 */
export function getActiveCertifications(
  items: readonly CertificateEntry[],
): CertificateEntry[] {
  return items
    .filter((item) => !item.isPast && item.status !== 'expired' && !(item.id in HIDDEN_CERTIFICATE_REASONS))
    .slice()
    .sort((a, b) => {
      const aVerified = a.status === 'verified' ? 0 : 1;
      const bVerified = b.status === 'verified' ? 0 : 1;
      if (aVerified !== bVerified) return aVerified - bVerified;
      return (a.featuredRank ?? 99) - (b.featuredRank ?? 99);
    });
}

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
