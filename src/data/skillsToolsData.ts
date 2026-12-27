import type { ProjectCaseStudy } from './projectTemplates';

export type SkillDisciplineId =
  | 'graphic-design'
  | 'digital-marketing'
  | 'ui-ux-design'
  | 'development'
  | 'productivity-ai';

export interface DisciplineSkillItem {
  id: string;
  label: string;
  proficiencyStage: 'Confident Core' | 'Exploring & Applying';
  note: string;
  searchKeywords: string[];
}

export interface DisciplineSkillGroup {
  id: SkillDisciplineId;
  title: string;
  subtitle: string;
  skills: DisciplineSkillItem[];
}

export interface EducationRecord {
  id: string;
  degree: string;
  status: 'Completed' | 'Currently Pursuing';
  focus: string;
  location: string;
}

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: 'mca-mern',
    degree: 'Master of Computer Applications (MCA)',
    status: 'Currently Pursuing',
    focus: 'Specialisation in MERN Stack Development (MongoDB, Express.js, React.js, Node.js)',
    location: 'Jaipur, Rajasthan',
  },
  {
    id: 'diploma-gddm',
    degree: 'Diploma in Graphic Design and Digital Marketing',
    status: 'Completed',
    focus: 'Brand identity systems, print & social visual design, SEO fundamentals, and social campaign strategy',
    location: 'Jaipur, Rajasthan',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    status: 'Completed',
    focus: 'Foundational computing, programming logic, relational databases, and web application principles',
    location: 'Jaipur, Rajasthan',
  },
];

/**
 * Editable Skills & Tools organized by discipline per Section 14 (zero fake percentages).
 * Clearly separates confident practical tools from AI/automation workflows being explored.
 */
export const SKILLS_BY_DISCIPLINE: DisciplineSkillGroup[] = [
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    subtitle: 'Visual identity, typography, social creatives & packaging composition.',
    skills: [
      {
        id: 'photoshop',
        label: 'Adobe Photoshop',
        proficiencyStage: 'Confident Core',
        note: 'Key visual compositing, colour grading & hospitality/product creatives',
        searchKeywords: ['photoshop', 'retouching', 'product lighting'],
      },
      {
        id: 'illustrator',
        label: 'Adobe Illustrator',
        proficiencyStage: 'Confident Core',
        note: 'Vector motifs, monogram crests, festive geometry & brand systems',
        searchKeywords: ['illustrator', 'brand identity', 'typography'],
      },
      {
        id: 'canva',
        label: 'Canva',
        proficiencyStage: 'Confident Core',
        note: 'Rapid carousel pacing, Story templates & hospitality Story layouts',
        searchKeywords: ['canva', 'carousel', 'instagram'],
      },
      {
        id: 'figma-gd',
        label: 'Figma',
        proficiencyStage: 'Confident Core',
        note: 'Feed grid planning, editorial compositions & layout alignment',
        searchKeywords: ['figma', 'grid', 'moodboard'],
      },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    subtitle: 'Audience psychology, content pillars, funnel mapping & social analytics.',
    skills: [
      {
        id: 'meta-suite',
        label: 'Meta Business Suite',
        proficiencyStage: 'Confident Core',
        note: 'Multi-account publishing rhythm & Instagram/Facebook coordination',
        searchKeywords: ['meta', 'social media', 'hospitality'],
      },
      {
        id: 'instagram-insights',
        label: 'Instagram Insights',
        proficiencyStage: 'Confident Core',
        note: 'Save-rate tracking, reach vs. views literacy & retention signals',
        searchKeywords: ['instagram', 'analytics', 'reels'],
      },
      {
        id: 'seo-basics',
        label: 'SEO',
        proficiencyStage: 'Confident Core',
        note: 'Semantic HTML, meta architecture, searchable naming & discoverability',
        searchKeywords: ['seo', 'search', 'digital marketing'],
      },
      {
        id: 'content-strategy',
        label: 'Content Strategy',
        proficiencyStage: 'Confident Core',
        note: 'Pillar balance, hook testing & audience objection storytelling',
        searchKeywords: ['strategy', 'storytelling', 'campaign'],
      },
      {
        id: 'marketing-analytics',
        label: 'Marketing Analytics',
        proficiencyStage: 'Confident Core',
        note: 'Interpreting saves, completion rate & next-test hypotheses honestly',
        searchKeywords: ['analytics', 'conversion', 'positioning'],
      },
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    subtitle: 'Structured flows, wireframing, design tokens & responsive layouts.',
    skills: [
      {
        id: 'figma-ui',
        label: 'Figma',
        proficiencyStage: 'Confident Core',
        note: 'Component systems, multi-screen UX flows & responsive spacing',
        searchKeywords: ['figma', 'ui/ux', 'wireframe'],
      },
      {
        id: 'wireframing',
        label: 'Wireframing',
        proficiencyStage: 'Confident Core',
        note: 'Low-fidelity layout structuring before visual polish',
        searchKeywords: ['wireframe', 'user flow', 'ui/ux'],
      },
      {
        id: 'prototyping',
        label: 'Prototyping',
        proficiencyStage: 'Confident Core',
        note: 'Clickable multi-view flows, modal transitions & micro-states',
        searchKeywords: ['prototype', 'interactive', 'ui/ux'],
      },
      {
        id: 'design-systems',
        label: 'Design Systems',
        proficiencyStage: 'Confident Core',
        note: 'Unified colour swatches, typographic scales & reusable card rules',
        searchKeywords: ['design system', 'tokens', 'palette'],
      },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Front-end craftsmanship & MERN stack MCA specialisation.',
    skills: [
      {
        id: 'html-css-js',
        label: 'HTML / CSS / JavaScript',
        proficiencyStage: 'Confident Core',
        note: 'Semantic markup, responsive CSS Grid/Flexbox & ES6+ logic',
        searchKeywords: ['html', 'css', 'javascript', 'web development'],
      },
      {
        id: 'react',
        label: 'React',
        proficiencyStage: 'Confident Core',
        note: 'Component architecture, hooks, accessible UI states & Three.js',
        searchKeywords: ['react', 'three.js', 'web development'],
      },
      {
        id: 'node-express-mongo',
        label: 'Node.js / Express / MongoDB',
        proficiencyStage: 'Exploring & Applying',
        note: 'MERN stack backend routes, REST APIs & data schema modeling',
        searchKeywords: ['node', 'express', 'mongodb', 'mern', 'e-commerce'],
      },
      {
        id: 'github-vscode',
        label: 'GitHub / VS Code',
        proficiencyStage: 'Confident Core',
        note: 'Version-controlled web repositories & daily TypeScript workflows',
        searchKeywords: ['github', 'typescript', 'web development'],
      },
    ],
  },
  {
    id: 'productivity-ai',
    title: 'Productivity & AI',
    subtitle: 'Transparent AI ideation, prompt engineering & human editorial curation.',
    skills: [
      {
        id: 'microsoft-office',
        label: 'Microsoft Office',
        proficiencyStage: 'Confident Core',
        note: 'Editorial calendars, campaign trackers & structured presentations',
        searchKeywords: ['calendar', 'presentation', 'pdf'],
      },
      {
        id: 'chatgpt-gemini',
        label: 'ChatGPT & Gemini',
        proficiencyStage: 'Confident Core',
        note: 'Hook variation stress-testing, visual concepting & structured research',
        searchKeywords: ['chatgpt', 'ai-assisted', 'prompt'],
      },
      {
        id: 'ai-automation-tools',
        label: 'AI & Automation Workflows',
        proficiencyStage: 'Exploring & Applying',
        note: 'Evaluating structured prompt pipelines, vibe coding & workflow automation (human-verified output)',
        searchKeywords: ['ai-assisted', 'ai tools', 'campus pulse'],
      },
    ],
  },
];

/**
 * Pure helper matching a visitor-selected skill against published projects.
 */
export function findProjectsForSkill(
  projects: readonly ProjectCaseStudy[],
  skill: DisciplineSkillItem,
): ProjectCaseStudy[] {
  const needles = [skill.label.toLowerCase(), ...skill.searchKeywords.map((k) => k.toLowerCase())];
  return projects.filter((project) => {
    const haystack = [
      project.title,
      project.shortDescription,
      project.primaryCategoryLabel,
      ...project.tools,
      ...project.skills,
      ...project.categories,
      project.webDevModule?.techStack.join(' ') ?? '',
      project.aiModule?.toolSelection ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return needles.some((needle) => haystack.includes(needle));
  });
}
