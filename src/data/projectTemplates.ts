export const PROJECT_CATEGORIES = [
  'All Projects',
  'Social Media Management',
  'Image Editing',
  'Mobile Photography',
  'Graphic Design',
  'Digital Marketing',
  'Instagram Creatives',
  'Reels & Video Content',
  'Branding & Art Direction',
  'Moodboards',
  'AI-Assisted Creativity',
  'UI/UX Design',
  'Web Development',
  'Full Stack Development',
  'Artificial Intelligence',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type SelectableCategory = Exclude<ProjectCategory, 'All Projects'>;

export type ProjectPublishStatus = 'published' | 'draft';

export type ProjectConceptStatus =
  | 'Live Interactive Build'
  | 'Client & Brand Portfolio'
  | 'Collaborative Agency Work'
  | 'Visual Research & Moodboard'
  | 'Self-Initiated Concept'
  | 'Creative Concept / Pending Credit Verification';

export type CreditOrigin =
  | 'Original Work'
  | 'Collaborative Agency Work'
  | 'Creative Reference'
  | 'Pending Verification';

export interface ProjectColorSwatch {
  name: string;
  hex: string;
  usage: string;
}

export interface ProjectTypographySpec {
  role: string;
  family: string;
  sample: string;
  styleNote: string;
}

export type ProjectArtworkKey =
  | 'elite-swarn-mahal'
  | 'elite-kurki'
  | 'elite-darbar'
  | 'elite-hunky-dory'
  | 'elite-jhotwara'
  | 'hangrr-suit'
  | 'lyef-wellness'
  | 'pav-bhaji-cover'
  | 'frohes-diwali'
  | 'mood-dark-luxury'
  | 'mood-cinematic-fb'
  | 'mood-editorial-restaurant'
  | 'reel-home-craves'
  | 'reel-s-lounge'
  | 'portfolio-hero'
  | 'portfolio-folio'
  | 'aurana-luxury'
  | 'brew-bite-cafe'
  | 'nexora-ecommerce'
  | 'aurelle-fashion'
  | 'campus-pulse-ai'
  | 'zero-wood-homes';

export interface ProjectGalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string;
  assetFileName?: string;
  artworkKey?: ProjectArtworkKey;
  aspectRatio?: '16:9' | '16:10' | '4:3' | '4:5' | '3:4' | '9:16' | '1:1' | '2:3';
  focusNotes?: string[];
  attribution?: string;
}

export interface HospitalityVenueItem {
  code: string;
  name: string;
  subtitle: string;
  highlights: string[];
  staticAssetFile: string;
  videoAssetFile: string;
  artworkKey: ProjectArtworkKey;
  variationNote?: string;
}

export interface PdfPresentationPage {
  pageNumber: number;
  title: string;
  headline: string;
  highlights: string[];
  artworkKey: ProjectArtworkKey;
  variationNote?: string;
}

export interface HospitalityCollectionData {
  collectionNote: string;
  reviewFlag: string;
  venues: HospitalityVenueItem[];
  pdfPresentation: {
    title: string;
    openingQuote: string;
    pdfFileName: string;
    pages: PdfPresentationPage[];
  };
}

export interface InstagramFocusView {
  id: 'post' | 'grid' | 'explore';
  label: string;
  caption: string;
  focusDescription: string;
  zoomScale: number;
  focalOrigin: string;
}

export interface InstagramShowcaseData {
  assetFileName: string;
  artworkKey: ProjectArtworkKey;
  highlights: string[];
  views: InstagramFocusView[];
  metricsNote: string;
}

export interface ProductZoomZone {
  id: string;
  label: string;
  detail: string;
  origin: string;
  scale: number;
}

export interface ProductShowcaseData {
  assetFileName: string;
  artworkKey: ProjectArtworkKey;
  mode: 'magnifier' | 'carousel-cover';
  badgeCredit?: string;
  enableCarouselNavigation?: boolean;
  carouselSlideCount?: number;
  zoomZones: ProductZoomZone[];
  designElements: string[];
  disclaimer: string;
}

export interface MoodboardThemeItem {
  indexLabel: string;
  title: string;
  assetFileName: string;
  artworkKey: ProjectArtworkKey;
  traits: string[];
  extractedPalette: Array<{ name: string; hex: string }>;
  visualObservation: string;
  contentDirection: string;
  attributionNote: string;
}

export interface MoodboardCollectionData {
  attributionPolicy: string;
  themes: MoodboardThemeItem[];
}

export interface VerticalReelItem {
  id: string;
  code: string;
  title: string;
  brand: string;
  assetFileName: string;
  artworkKey: ProjectArtworkKey;
  creditStatus: CreditOrigin;
  reviewFlag: string;
  description: string;
  storyboardBeats: string[];
  aspectLabel: string;
}

export interface ReelsCollectionData {
  reviewNote: string;
  reels: VerticalReelItem[];
}

export interface ProjectPdfDocument {
  title: string;
  summary: string;
  assetFileName?: string;
  url: string | null;
}

export interface ProjectVideoPreview {
  title: string;
  duration: string;
  format: string;
  videoUrl: string | null;
  assetFileName?: string;
  storyboardSummary: string;
  frames: string[];
}

export interface ProjectBeforeAfter {
  title: string;
  beforeLabel: string;
  beforeSummary: string;
  beforeVariant: 'wireframe' | 'ai-draft' | 'sketch';
  afterLabel: string;
  afterSummary: string;
  afterVariant: 'final-ui' | 'refined-output' | 'identity';
}

export interface WebDevModuleData {
  techStack: string[];
  features: string[];
  frontendBackend: string;
  databaseApi: string;
  challenges: string;
  mockupUrlLabel: string;
  desktopSummary: string;
  tabletSummary: string;
  mobileSummary: string;
}

export interface GraphicDesignModuleData {
  logoConstruction: string;
  brandGuidelines: string;
  mockupApplications: string[];
}

export interface UiUxModuleData {
  userResearch: string;
  userPersona: string;
  userJourney: string[];
  wireframes: string;
  designSystem: string;
  finalUiScreens: string;
  designDecisions: string;
}

export interface MarketingModuleData {
  brandResearch: string;
  competitorAnalysis: string;
  contentPillars: string[];
  instagramCreatives: string;
  reelsApproach: string;
  contentCalendar: string;
  campaignPlanning: string;
  analyticsReporting: string;
  communityManagement: string;
}

export type ProjectPerspectiveId =
  | 'designer'
  | 'marketer'
  | 'social-media'
  | 'uiux'
  | 'developer'
  | 'ai-workflow';

export interface ProjectPerspectiveItem {
  id: ProjectPerspectiveId;
  tabLabel: string;
  headline: string;
  summary: string;
  decisions: string[];
  deliverables: string[];
}

export interface MarketingFunnelData {
  personaName: string;
  personaSummary: string;
  awareness: string;
  consideration: string;
  conversion: string;
  retention: string;
}

export interface AiModuleData {
  problemStatement: string;
  whyAi?: string;
  toolSelection: string;
  promptEngineering: string;
  promptText?: string;
  workflowSteps: string[];
  initialOutput: string;
  humanRefinement: string;
  finalResult: string;
  limitationsLearnings: string;
}

export interface ProjectLinks {
  liveUrl: string | null;
  githubUrl: string | null;
  behanceUrl: string | null;
  figmaUrl: string | null;
  inPageAnchor?: string | null;
}

export interface EditorialCarouselSlide {
  slideNumber: number;
  slideLabel: string;
  slideTitle: string;
  printedHeadline: string;
  imageUrl: string;
  alt: string;
  purpose: string;
  creativeObjective: string;
  contentConcept: string;
  designReasoning: string;
  audiencePsychology: string;
  intendedAction: string;
  marketingBenefit: string;
  relevantKpi: string;
}

export interface EditorialCarouselCaseStudyData {
  instagramHandleLabel: string;
  aspectRatioLabel: string;
  slides: EditorialCarouselSlide[];
  projectOverviewSpec: {
    projectName: string;
    category: string;
    projectType: string;
    industry: string;
    platform: string;
    contentFormat: string;
    role: string;
    projectObjectiveSummary: string;
    objectiveGoals: string[];
    targetAudienceSummary: string;
    creativeConcept: string;
    contentStrategySummary: string;
    marketingChallenge: string;
    proposedSolution: string;
    editorialDisclaimer: string;
  };
  creativeDirectionSpec: {
    manifestoQuote: string;
    leadNarrative: string;
    brandBalanceNarrative: string;
    showcasePillars: Array<{ title: string; detail: string }>;
    paletteSwatches: Array<{ name: string; hex: string; purpose: string }>;
    typographyNotes: Array<{ element: string; sample: string; reasoning: string }>;
    artworkPreservationNote: string;
  };
  socialStrategySpec: {
    targetAudiences: string[];
    contentPillars: Array<{ title: string; focus: string }>;
    strategyLevers: Array<{ title: string; description: string }>;
    publishingPlan: Array<{
      dayLabel: string;
      title: string;
      format: string;
      isProposedSupporting: boolean;
      pollQuestion?: string;
      pollOptions?: [string, string];
      description: string;
      focusSignals: string[];
    }>;
  };
  captionHashtagSpec: {
    captionText: string;
    hashtags: string[];
    strategyBreakdown: Array<{ element: string; role: string }>;
  };
  performanceMeasurementSpec: {
    sectionHeading: string;
    statusBanner: string;
    distinctionNote: string;
    coreIndicators: Array<{
      metric: string;
      signalLabel: string;
      evaluationExplanation: string;
    }>;
    supportingInsightsMetrics: Array<{
      metric: string;
      role: string;
    }>;
  };
  finalStorySpec: {
    challenge: string;
    strategy: string;
    execution: string;
    outcome: string;
    learnings: Array<{ title: string; insight: string }>;
  };
}

export interface BrandMediaSlide {
  slideNumber: number;
  mediaType: 'image' | 'video';
  formatLabel: 'Still Creative' | 'Short Video' | 'Instagram Profile Grid' | 'Instagram Post Screenshot';
  src: string;
  alt: string;
  videoDescription?: string;
  editorialNote: string;
  snapshotNote?: string;
}

export interface SingleBrandCalendarDay {
  dayLabel: 'Monday' | 'Wednesday' | 'Friday';
  title: string;
  format: string;
  purpose: string;
  callToAction: string;
  pollQuestion?: string;
  pollOptions?: [string, string];
}

export interface SingleBrandCaseStudyData {
  brandName: string;
  sector: string;
  platform: string;
  contentScope: string;
  audienceQuestion: string;
  creativeObjective: string;
  focusSummary: string;
  // Editable confirmation fields — hidden on public UI while unconfirmed
  myRole?: string;
  projectDuration?: string;
  creativeDirection: {
    paletteLabel: string;
    swatches: Array<{ label: string; hex: string }>;
    typographySample: string;
    typographyNotes: string;
    lightingAndFraming: string;
    positioningChoice: string;
  };
  strategy: {
    intendedAudience: string;
    positioning: string;
    contentPillars: string[];
    proposedPlanLabel: 'Proposed content plan';
    calendarPlan: SingleBrandCalendarDay[];
  };
  execution: {
    whatViewerShowsAndWhy: string;
    completedWorkNote: string;
    futureShootSuggestions: string;
    productionChecklist: string[];
  };
  slides: BrandMediaSlide[];
  performance: {
    singlePostObservation?: {
      label: string;
      slideNumber: number;
      postDate: string;
      observedLikes: number;
      detail: string;
      scopeNote: string;
    };
    unavailableStatement: string;
    whatIdMeasureHeading: 'What I’d measure';
    primaryMeasure: string;
    goalSignals: Array<{ signal: string; intendedGoal: string }>;
  };
  finalCaseStudy: {
    challenge: string;
    strategy: string;
    execution: string;
    outcome: string;
    learnings: string;
    closingCtaLabel: 'Discuss a Social Media Project';
  };
}

export interface CreativeWorkMediaSlide {
  slideNumber: number;
  mediaType: 'image' | 'video';
  formatLabel: 'Instagram Feed Grid' | 'Social Media Creative' | 'Instagram Reel' | 'Video Showcase';
  src: string;
  alt: string;
  title: string;
  creativeNote: string;
  highlightTags?: string[];
  posterUrl?: string;
  durationLabel?: string;
  creativeDetails?: {
    creativeConcept: string;
    visualStorytelling: string;
    jewelleryPresentation: string;
    intendedPurpose: string;
    intendedBrandBenefit: string;
  };
}

export interface CreativeWorkShowcaseData {
  brandName: string;
  creativeTitle: string;
  industry: string;
  role: string;
  platform: string;
  projectType: string;
  shortIntro: string;
  creativeConceptParagraphs: string[];
  visualDirectionSummary: string;
  paletteSwatches?: Array<{ label: string; hex: string }>;
  creativePillars?: Array<{ title: string; detail: string }>;
  slides: CreativeWorkMediaSlide[];
}

export interface ZeroWoodHomesSlide {
  slideNumber: number;
  fileName: string;
  originalFileName: string;
  imageUrl?: string;
  title: string;
  alt: string;
  creativeNote: string;
}

export interface ZeroWoodHomesDoorVariant {
  id: string;
  fileName: string;
  label: string;
  description: string;
  alt: string;
}

export interface ZeroWoodHomesCaseStudyData {
  projectTitle: string;
  brandCredit: string;
  portfolioAuthor: string;
  role: string;
  industry: string;
  platformAndFormat: string;
  campaignDuration?: string;
  overviewIntro: string;
  creativeDirection: {
    summary: string;
    coverContrastNote: string;
    typographyNote: string;
    swatchDisclaimer: string;
    suggestedSwatches: Array<{ label: string; hex: string }>;
    preservationNote: string;
  };
  strategy: {
    label: 'Proposed distribution plan';
    primaryAudience: string;
    secondaryAudience: string;
    positioning: string;
    contentPillars: string[];
    calendar: Array<{
      dayLabel: 'Monday' | 'Wednesday' | 'Friday' | 'Sunday';
      format: string;
      topic: string;
      purpose: string;
      isPrimaryPost?: boolean;
    }>;
  };
  execution: {
    completedWorkSummary: string;
    sequenceReasoning: string;
    supportingWorkNote: string;
    suggestedCaption: string;
    proposedReel: {
      title: string;
      duration: string;
      aspectRatio: string;
      coverLine: string;
      beats: Array<{ timecode: string; direction: string }>;
    };
    shootDirection: string[];
    storyboardNotice: string;
  };
  slides: ZeroWoodHomesSlide[];
  doorCampaign: {
    heading: string;
    oneSentenceIdea: string;
    variants: ZeroWoodHomesDoorVariant[];
  };
  performance: {
    statusMessage: string;
    whatIdMeasureHeading: string;
    whatIdMeasureCopy: string;
  };
  finalCaseStudy: {
    challenge: string;
    strategy: string;
    execution: string;
    outcome: string;
    learnings: string;
  };
}

/**
 * Unified, extensible Project Case Study model supporting:
 * - Multi-category filtering without duplicate cards
 * - Draft / Published / Featured governance & ordering
 * - Uploaded images (.webp/.png), videos (.mp4), and multi-page PDF decks
 * - 01–20 adaptive case study documentation
 */
export interface ProjectCaseStudy {
  id: string;
  slug: string;
  order: number;
  publishStatus: ProjectPublishStatus;
  featured: boolean;
  featuredRank?: number;
  conceptStatus: ProjectConceptStatus;
  creditOrigin: CreditOrigin;
  reviewFlag?: string;

  // Card metadata
  title: string;
  brandName: string;
  subtitle: string;
  industry: string;
  mediaType: string;
  projectTypeLabel?: string;
  contentFormat?: string;
  platform?: string;
  ctaLabel?: string;
  secondaryCtaLabel?: string;
  credit?: string;
  format?: string;
  isTextOnlyConcept?: boolean;
  smmBrandSeriesSlug?: 'sonatura' | 'sana-barreja' | 'koashee-by-shubhitaa' | 'shanti' | 'amit-aggarwal';
  staticDetailHref?: string;
  shortDescription: string;
  primaryCategoryLabel: string;
  categories: SelectableCategory[];
  skills: string[];
  role: string;
  tools: string[];
  yearLabel: string;

  // Visual assets (auto-resolved via assetFileName when uploaded, with artworkKey presentation frame fallback)
  coverImageUrl: string | null;
  coverAssetFileName?: string;
  coverAlt: string;
  coverArtworkKey: ProjectArtworkKey;
  aspectRatioHint?: '4:5' | '4:3' | '3:4' | '1:1' | '9:16' | '16:10';
  festiveLightReveal?: boolean;
  gallery: ProjectGalleryItem[];
  videoPreview?: ProjectVideoPreview;
  pdfDocuments?: ProjectPdfDocument[];

  // Links
  links: ProjectLinks;

  // Adaptive 01–20 Case Study Narrative
  overview: string; // 01. Project Overview
  brandIntroduction?: string; // 02. Brand Introduction
  roleContribution?: string; // 03. My Role & Contribution
  projectType?: string; // 04. Project Type
  designBrief?: string; // 05. Design Brief
  marketingObjective?: string; // 06. Marketing Objective
  targetAudience?: string; // 07. Target Audience
  problemStatement?: string; // 08. Problem Identification
  creativeConcept?: string; // 09. Creative Concept
  inspirationMoodboard?: string; // 10. Inspiration & Moodboard
  moodboard?: Array<{ label: string; note: string; swatch: string }>;
  colorPalette?: ProjectColorSwatch[]; // 11. Colour Palette
  typography?: ProjectTypographySpec[]; // 12. Typography
  strategy?: string; // 13. Content Strategy
  designProcess?: string[]; // 14. Design Process
  toolsUsedDetails?: Array<{ tool: string; purpose: string }>; // 15. Tools & Technologies Used
  finalDesignsSummary?: string; // 16. Final Designs
  mockupsApplications?: string; // 17. Mockups & Applications
  videoContentSummary?: string; // 18. Video Content
  resultsOutcomes?: string; // 19. Results or Expected Outcomes (strictly truthful)
  keyLearnings?: string[]; // 20. Key Learnings

  // Legacy/extra helpful sections kept cleanly compatible
  objectives?: string[];
  responsibilities?: string[];
  aiToolsUsed?: Array<{ tool: string; contribution: string }>;
  challengesSolutions?: Array<{ challenge: string; solution: string }>;
  futureImprovements?: string[];
  beforeAfter?: ProjectBeforeAfter;

  // Bespoke interactive project-specific experiences
  carouselCaseStudy?: EditorialCarouselCaseStudyData;
  singleBrandCaseStudy?: SingleBrandCaseStudyData;
  creativeWorkShowcase?: CreativeWorkShowcaseData;
  zeroWoodHomesCaseStudy?: ZeroWoodHomesCaseStudyData;
  hospitalityCollection?: HospitalityCollectionData;
  instagramFocusShowcase?: InstagramShowcaseData;
  productMagnifierShowcase?: ProductShowcaseData;
  moodboardCollection?: MoodboardCollectionData;
  reelsCollection?: ReelsCollectionData;

  // Discipline modules & Section 17 Multi-Perspectives
  perspectives?: ProjectPerspectiveItem[];
  marketingFunnel?: MarketingFunnelData;
  webDevModule?: WebDevModuleData;
  graphicDesignModule?: GraphicDesignModuleData;
  uiuxModule?: UiUxModuleData;
  marketingModule?: MarketingModuleData;
  aiModule?: AiModuleData;
}

export type NewProjectDraft = Omit<ProjectCaseStudy, 'id' | 'order'> & {
  id?: string;
  order?: number;
};

export function createWebProjectTemplate(
  overrides: Partial<ProjectCaseStudy> & Pick<ProjectCaseStudy, 'slug' | 'title' | 'shortDescription' | 'overview'>,
): NewProjectDraft {
  return {
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',
    brandName: overrides.brandName ?? overrides.title,
    subtitle: 'Web Development & Responsive UI',
    industry: 'Digital Experience & Web',
    mediaType: 'Interactive Web Application',
    primaryCategoryLabel: 'Web Development',
    categories: ['Web Development', 'UI/UX Design'],
    skills: ['React', 'UI Architecture', 'Responsive Engineering'],
    role: 'UI/UX Designer & Web Developer',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    yearLabel: 'Current Portfolio Build',
    coverImageUrl: null,
    coverAlt: `${overrides.title} preview`,
    coverArtworkKey: 'portfolio-folio',
    gallery: [],
    links: {
      liveUrl: null,
      githubUrl: 'https://github.com/shagunsinghaljpr',
      behanceUrl: null,
      figmaUrl: null,
    },
    ...overrides,
  };
}

export function createBrandingProjectTemplate(
  overrides: Partial<ProjectCaseStudy> & Pick<ProjectCaseStudy, 'slug' | 'title' | 'shortDescription' | 'overview'>,
): NewProjectDraft {
  return {
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',
    brandName: overrides.brandName ?? overrides.title,
    subtitle: 'Visual Branding & Social Media Design',
    industry: 'Brand Identity & Design',
    mediaType: 'Visual Identity & Social Suite',
    primaryCategoryLabel: 'Branding & Art Direction',
    categories: ['Branding & Art Direction', 'Graphic Design'],
    skills: ['Art Direction', 'Visual Identity', 'Typography'],
    role: 'Graphic Designer & Art Director',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Figma'],
    yearLabel: 'Portfolio Work',
    coverImageUrl: null,
    coverAlt: `${overrides.title} showcase`,
    coverArtworkKey: 'hangrr-suit',
    gallery: [],
    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },
    ...overrides,
  };
}

export function createMarketingProjectTemplate(
  overrides: Partial<ProjectCaseStudy> & Pick<ProjectCaseStudy, 'slug' | 'title' | 'shortDescription' | 'overview'>,
): NewProjectDraft {
  return {
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',
    brandName: overrides.brandName ?? overrides.title,
    subtitle: 'Social Media Campaign & Content Creation',
    industry: 'Hospitality & Lifestyle',
    mediaType: 'Static Creatives & Motion Reels',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Digital Marketing', 'Instagram Creatives'],
    skills: ['Social Strategy', 'Visual Storytelling', 'Reels Direction'],
    role: 'Social Media Manager & Visual Designer',
    tools: ['Canva', 'Adobe Photoshop', 'Meta Business Suite'],
    yearLabel: 'Portfolio Work',
    coverImageUrl: null,
    coverAlt: `${overrides.title} campaign artwork`,
    coverArtworkKey: 'elite-swarn-mahal',
    gallery: [],
    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },
    ...overrides,
  };
}
