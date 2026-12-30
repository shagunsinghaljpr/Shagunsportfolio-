import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createWebProjectTemplate,
  PROJECT_CATEGORIES,
} from '../data/projectTemplates';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import {
  addProjectRecord,
  collectProjectAssetFilenames,
  filterAndSearchProjects,
  getAvailableCategories,
  getCategoryCounts,
  getProjectNeighbors,
  getPublishedProjects,
  paginateProjects,
  removeProjectRecord,
  reorderProjects,
  setProjectStatus,
  toggleFeaturedProject,
} from './projectRegistry';

test('getPublishedProjects hides draft entries and prioritizes top 3 featured works', () => {
  const draft = {
    ...createWebProjectTemplate({
      slug: 'draft-experiment',
      title: 'Draft Experiment',
      shortDescription: 'Hidden until published.',
      overview: 'Internal draft.',
    }),
    id: 'draft-experiment',
    order: 0,
    publishStatus: 'draft' as const,
  };

  const published = getPublishedProjects([...PROJECTS_REGISTRY, draft]);
  assert.equal(published.some((p) => p.slug === 'draft-experiment'), false);
  assert.equal(published.some((p) => p.slug === 'elite-hospitality'), false);
  assert.equal(published.some((p) => p.slug === 'six-brands-six-stories'), false);
  assert.equal(published.some((p) => p.slug === 'hangrr-india'), true);
  assert.equal(published.some((p) => p.slug === 'lyef-meta-rebalance'), true);
  assert.equal(published.some((p) => p.slug === 'multilingual-diwali-creative'), false);
  assert.deepEqual(
    published.map((p) => p.slug),
    [
      'mobile-photography',
      'image-editing',
      'the-beige-edit-2025-aesthetic-shift',
      'hangrr-india',
      'the-elites',
      'hair-masters-salon',
      'vilasa-jaipur',
      'zero-wood-homes',
      'at-the-pass',
      'campus-pulse-ai',
      'after-hours',
      'aurana-luxury-beauty',
      'the-velvet-booth',
      'meeoow-club',
      'pranmaya',
      'revora',
      'product-advertising',
      'snackezy',
      'veda-treat',
      'house-of-aks',
      'tell-a-tale-food',
      'lyef-meta-rebalance',
      'interiors-social-designs',
      'campus-jecrc-motion',
      'the-world-speaks-more-than-english',
      'spa-and-wellness-trifold-brochure',
      'frosted-edge-march-2025',
      'maaza-mango-in-motion',
      'adobe-illustrator-portfolio',
      'nugget-jewels-coreldraw-portfolio',
      'adobe-photoshop-portfolio',
      'dinner-light',
      'the-roast-room',
      'home-craves-menu',
      'the-s-lounge-dining',
      'the-colony-and-co-cocktails',
      'omasra-wellness-centre',
      'sonatura',
      'sana-barreja',
      'shanti',
      'koashee-by-shubhitaa',
      'amit-aggarwal',
      'hunky-dory',
      'the-kurki-heritage',
      'darbar',
      'swarn-mahal',
    ],
  );

  const restored = setProjectStatus(
    PROJECTS_REGISTRY,
    'multilingual-diwali-creative',
    'published',
  );
  const restoredPublished = getPublishedProjects(restored);
  assert.deepEqual(
    restoredPublished.filter((p) => p.featured).map((p) => p.slug),
    ['mobile-photography', 'image-editing', 'hangrr-india', 'meeoow-club', 'pranmaya'],
  );
});

test('all preserved assets remain mapped in raw registry while unpublished assets stay excluded from published output', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const allRegistryFiles = collectProjectAssetFilenames(PROJECTS_REGISTRY);
  const publishedFiles = collectProjectAssetFilenames(published);

  const preservedAssets = [
    // 5 Elite static images + 5 Elite videos + 1 PDF
    '1(1).webp',
    '2.webp',
    '3.webp',
    '4.webp',
    '5.webp',
    '1.mp4',
    '2.mp4',
    '3.mp4',
    '4.mp4',
    '5.mp4',
    'kurki-heritage-presentation.pdf',
    // Pav Bhaji draft + Diwali + Moodboards + Reels + Concept Suite
    'ChatGPT Image Jul 14, 2025, 01_11_29 PM.webp',
    'Frohes Diwali.webp',
    '1.webp',
    'Cinematic Style & Mood.webp',
    'COVE FOOD PHOTO para STUD Recoleta.webp',
    'klickpin-home-craves.mp4',
    'klickpin-s-lounge.mp4',
    'brew_bite_cafe_1798264031020.jpg',
    'nexora_ecommerce_web_1798264029873.jpg',
    'aurelle_fashion_editorial_1798264028891.jpg',
  ];

  assert.equal(published.length, 46);
  assert.equal(PROJECTS_REGISTRY.length, 55);

  for (const preservedFile of preservedAssets) {
    assert.ok(
      allRegistryFiles.includes(preservedFile),
      `Expected draft registry to preserve ${preservedFile}`,
    );
    assert.equal(
      publishedFiles.includes(preservedFile),
      false,
      `Expected published assets to exclude ${preservedFile}`,
    );
  }
});

test('getAvailableCategories omits all empty categories automatically', () => {
  const activeCats = getAvailableCategories(getPublishedProjects(PROJECTS_REGISTRY), PROJECT_CATEGORIES);
  assert.ok(activeCats.includes('All Projects'));
  assert.ok(activeCats.includes('Social Media Management'));
  assert.ok(activeCats.includes('Web Development'));
  assert.ok(activeCats.includes('Full Stack Development'));
  assert.ok(activeCats.includes('Artificial Intelligence'));
  assert.equal(activeCats.includes('Moodboards'), false);

  const hospitalityOnly = PROJECTS_REGISTRY.filter((p) => p.slug === 'elite-hospitality');
  const available = getAvailableCategories(hospitalityOnly, PROJECT_CATEGORIES);

  assert.ok(available.includes('All Projects'));
  assert.ok(available.includes('Social Media Management'));
  assert.equal(available.includes('Moodboards'), false);
  assert.equal(available.includes('Web Development'), false);
});

test('multi-category filter returns unique cards without duplicates and search works when restored', () => {
  const restored = setProjectStatus(
    setProjectStatus(PROJECTS_REGISTRY, 'hangrr-india', 'published'),
    'lyef-meta-rebalance',
    'published',
  );
  const published = getPublishedProjects(restored);

  const graphic = filterAndSearchProjects(published, {
    category: 'Graphic Design',
    query: '',
  });
  const uniqueIds = new Set(graphic.map((p) => p.id));
  assert.equal(uniqueIds.size, graphic.length);
  assert.ok(graphic.some((p) => p.slug === 'hangrr-india'));
  assert.ok(graphic.some((p) => p.slug === 'lyef-meta-rebalance'));

  const wellnessSearch = filterAndSearchProjects(published, {
    category: 'Digital Marketing',
    query: 'lyef',
  });
  assert.equal(wellnessSearch.length, 1);
  assert.equal(wellnessSearch[0].slug, 'lyef-meta-rebalance');
});

test('paginateProjects slices cleanly across the published projects', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const pageOne = paginateProjects(published, 46);
  assert.equal(pageOne.visibleItems.length, 46);
  assert.deepEqual(
    pageOne.visibleItems.map((p) => p.slug),
    [
      'mobile-photography',
      'image-editing',
      'the-beige-edit-2025-aesthetic-shift',
      'hangrr-india',
      'the-elites',
      'hair-masters-salon',
      'vilasa-jaipur',
      'zero-wood-homes',
      'at-the-pass',
      'campus-pulse-ai',
      'after-hours',
      'aurana-luxury-beauty',
      'the-velvet-booth',
      'meeoow-club',
      'pranmaya',
      'revora',
      'product-advertising',
      'snackezy',
      'veda-treat',
      'house-of-aks',
      'tell-a-tale-food',
      'lyef-meta-rebalance',
      'interiors-social-designs',
      'campus-jecrc-motion',
      'the-world-speaks-more-than-english',
      'spa-and-wellness-trifold-brochure',
      'frosted-edge-march-2025',
      'maaza-mango-in-motion',
      'adobe-illustrator-portfolio',
      'nugget-jewels-coreldraw-portfolio',
      'adobe-photoshop-portfolio',
      'dinner-light',
      'the-roast-room',
      'home-craves-menu',
      'the-s-lounge-dining',
      'the-colony-and-co-cocktails',
      'omasra-wellness-centre',
      'sonatura',
      'sana-barreja',
      'shanti',
      'koashee-by-shubhitaa',
      'amit-aggarwal',
      'hunky-dory',
      'the-kurki-heritage',
      'darbar',
      'swarn-mahal',
    ],
  );
  assert.equal(pageOne.hasMore, false);
  assert.equal(pageOne.remainingCount, 0);

  // Confirm pagination before the end holds trailing four off page 1
  const truncated = paginateProjects(published, 12);
  assert.equal(truncated.visibleItems.some((p) => p.slug === 'swarn-mahal'), false);
  assert.equal(truncated.visibleItems.some((p) => p.slug === 'hunky-dory'), false);

  // Confirm filtered lists keep matching trailing items last in exact order
  const smm = filterAndSearchProjects(published, {
    category: 'Social Media Management',
    query: '',
  });
  const smmTrailing = smm
    .map((p) => p.slug)
    .filter((slug) =>
      ['hunky-dory', 'the-kurki-heritage', 'darbar', 'swarn-mahal'].includes(slug),
    );
  assert.deepEqual(smmTrailing, ['hunky-dory', 'the-kurki-heritage', 'darbar', 'swarn-mahal']);
  assert.deepEqual(smm.slice(-smmTrailing.length).map((p) => p.slug), smmTrailing);
});

test('getProjectNeighbors computes circular previous/next and overlapping related items safely', () => {
  assert.deepEqual(getProjectNeighbors(getPublishedProjects(PROJECTS_REGISTRY), 'multilingual-diwali-creative'), {
    current: null,
    previous: null,
    next: null,
    related: [],
  });

  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const firstSlug = published[0].slug;
  const neighbors = getProjectNeighbors(published, firstSlug, 3);

  assert.equal(firstSlug, 'mobile-photography');
  assert.equal(neighbors.current?.slug, firstSlug);
  assert.equal(neighbors.previous?.slug, 'swarn-mahal');
  assert.equal(neighbors.next?.slug, 'image-editing');
  assert.equal(neighbors.related.length, 3);
});

test('registry management operations add, publish/draft, feature, reorder, and remove safely', () => {
  const added = addProjectRecord(
    PROJECTS_REGISTRY,
    createWebProjectTemplate({
      slug: 'studio-concept-test',
      title: 'Studio Concept Test',
      shortDescription: 'Test template record.',
      overview: 'Overview note.',
    }),
  );
  assert.equal(added.length, PROJECTS_REGISTRY.length + 1);

  assert.throws(() =>
    addProjectRecord(
      added,
      createWebProjectTemplate({
        slug: 'studio-concept-test',
        title: 'Duplicate',
        shortDescription: 'Dup',
        overview: 'Dup',
      }),
    ),
  );

  const publishedNow = setProjectStatus(added, 'studio-concept-test', 'published');
  assert.equal(
    publishedNow.find((p) => p.slug === 'studio-concept-test')?.publishStatus,
    'published',
  );

  const featuredToggled = toggleFeaturedProject(publishedNow, 'studio-concept-test');
  assert.equal(
    featuredToggled.find((p) => p.slug === 'studio-concept-test')?.featured,
    true,
  );

  const reordered = reorderProjects(featuredToggled, ['studio-concept-test']);
  assert.equal(reordered[0].slug, 'studio-concept-test');

  const removed = removeProjectRecord(reordered, 'studio-concept-test');
  assert.equal(removed.length, PROJECTS_REGISTRY.length);
});

test('getCategoryCounts dynamically reflects published counts and hides empty categories', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const counts = getCategoryCounts(published, PROJECT_CATEGORIES);
  assert.equal(counts['All Projects'], 46);
  assert.equal(counts['Social Media Management'], 32);
  assert.equal(counts['Image Editing'], 1);
  assert.equal(counts['Mobile Photography'], 1);
  assert.equal(counts['Instagram Creatives'], 25);
  assert.equal(counts['Digital Marketing'], 13);
  assert.equal(counts['Reels & Video Content'], 18);
  assert.equal(counts['Graphic Design'], 23);
  assert.equal(counts['Branding & Art Direction'], 10);
  assert.equal(counts['Web Development'], 1);
  assert.equal(counts['Full Stack Development'], 1);
  assert.equal(counts['Artificial Intelligence'], 1);
  assert.equal(counts['Moodboards'], 0);
});

test('eight standalone dining concepts render as folder cards with unique covers and OMASRA appears as one unified Professional Brand Work card', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const expectedConceptCards = [
    { slug: 'at-the-pass', title: 'At the Pass', skill: 'Hook writing', cover: '/assets/aistudio/1_bd55addd.jpeg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'after-hours', title: 'After Hours', skill: 'Social copywriting', cover: '/assets/aistudio/Cinematic_Style___Mood_ee6161a0.jpg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'the-velvet-booth', title: 'The Velvet Booth', skill: 'Composition', cover: '/assets/aistudio/COVE_FOOD_PHOTO_para_STUD_Recoleta_27a1df95.jpg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'dinner-light', title: 'Dinner Light', skill: 'Call-to-action writing', cover: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.27_PM_66680722.jpeg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'the-roast-room', title: 'The Roast Room', skill: 'Café storytelling', cover: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.45_PM_02bf50ca.jpeg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'home-craves-menu', title: 'Home Craves', skill: 'Sound-led pacing', cover: '/assets/aistudio/concepts/home-craves-menu-poster.jpg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'the-s-lounge-dining', title: 'The S Lounge by Swagath', skill: 'Kinetic typography', cover: '/assets/aistudio/concepts/the-s-lounge-dining-poster.jpg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
    { slug: 'the-colony-and-co-cocktails', title: 'The Colony & Co.', skill: 'Mood sequencing', cover: '/assets/aistudio/concepts/the-colony-and-co-cocktails-poster.jpg', typeLabel: 'Self-initiated concept', ctaLabel: 'View concept' },
  ];

  const coverSet = new Set<string>();
  for (const item of expectedConceptCards) {
    const byTitle = filterAndSearchProjects(published, {
      category: 'Social Media Management',
      query: item.title,
    });
    assert.equal(byTitle.length, 1, `Expected 1 result searching "${item.title}"`);
    assert.equal(byTitle[0].slug, item.slug);
    assert.equal(byTitle[0].isTextOnlyConcept, false);
    assert.equal(byTitle[0].coverImageUrl, item.cover);
    assert.equal(coverSet.has(item.cover), false, `Duplicate cover ${item.cover}`);
    coverSet.add(item.cover);
    assert.equal(byTitle[0].projectTypeLabel, item.typeLabel);
    assert.equal(byTitle[0].ctaLabel, item.ctaLabel);
    assert.equal(byTitle[0].gallery.length, 1);

    const bySkill = filterAndSearchProjects(published, {
      category: 'All Projects',
      query: item.skill,
    });
    assert.ok(
      bySkill.some((p) => p.slug === item.slug),
      `Expected skill "${item.skill}" to match ${item.slug}`,
    );
  }

  assert.equal(
    published.some((p) => p.isTextOnlyConcept),
    false,
    'No published entries should remain text-only concepts',
  );

  const omasraProjects = published.filter((p) =>
    `${p.brandName ?? ''} ${p.title} ${p.subtitle}`.toLowerCase().includes('omasra'),
  );
  assert.equal(omasraProjects.length, 1, 'Expected exactly one unified OMASRA project card');
  const omasra = omasraProjects[0];
  assert.equal(omasra.slug, 'omasra-wellness-centre');
  assert.equal(omasra.isTextOnlyConcept, false);
  assert.equal(omasra.conceptStatus, 'Client & Brand Portfolio');
  assert.equal(omasra.projectTypeLabel, 'Professional Brand Work');
  assert.equal(omasra.role, 'Social Media Manager');
  assert.equal(omasra.brandName, 'OMASRA Wellness Centre');
  assert.equal(omasra.ctaLabel, 'Video 01 · At the Waterline');
  assert.equal(omasra.secondaryCtaLabel, 'Video 02 · A Page of Quiet');

  const omasraClassificationText = [
    omasra.conceptStatus,
    omasra.projectTypeLabel,
    omasra.title,
    omasra.subtitle,
    omasra.yearLabel,
    omasra.shortDescription,
    omasra.overview,
  ]
    .join(' ')
    .toLowerCase();

  for (const forbidden of [
    'dummy work',
    'mock project',
    'self-initiated concept',
    'practice project',
    'fictional brand',
    'case study',
  ]) {
    assert.equal(
      omasraClassificationText.includes(forbidden),
      false,
      `Did not expect forbidden label "${forbidden}" on OMASRA project`,
    );
  }

  for (const brandSlug of ['sonatura', 'sana-barreja', 'koashee-by-shubhitaa', 'shanti', 'amit-aggarwal'] as const) {
    const matches = published.filter((p) => p.slug === brandSlug);
    assert.equal(matches.length, 1, `Expected one brand project for ${brandSlug}`);
    const entry = matches[0];
    assert.equal(entry.isTextOnlyConcept, false);
    assert.equal(entry.smmBrandSeriesSlug, brandSlug);
    assert.equal(entry.conceptStatus, 'Client & Brand Portfolio');
    assert.equal(entry.projectTypeLabel, 'Professional Brand Work');
    assert.equal(entry.role, 'Social Media Manager');
    assert.ok(entry.categories.includes('Social Media Management'));
    const combined = [
      entry.title,
      entry.subtitle,
      entry.projectTypeLabel,
      entry.shortDescription,
      entry.overview,
      entry.ctaLabel,
      entry.secondaryCtaLabel,
    ]
      .join(' ')
      .toLowerCase();
    for (const forbidden of [
      'concept work',
      'dummy',
      'mock project',
      'self-initiated',
      'practice project',
      'fictional brand',
      'case study',
    ]) {
      assert.equal(
        combined.includes(forbidden),
        false,
        `Did not expect "${forbidden}" on ${brandSlug}`,
      );
    }
  }
});
