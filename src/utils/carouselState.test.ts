import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import {
  clampSlideIndex,
  countWords,
  formatPaddedSlideCounter,
  formatSlideCounter,
  nextZoomLevel,
  resolveHorizontalSwipe,
  stepCarouselSlide,
} from './carouselState';
import {
  filterAndSearchProjects,
  getPublishedProjects,
  updateProjectRecord,
} from './projectRegistry';

test('carousel stepping, clamping, counter formatting, and swipe threshold helpers work reliably', () => {
  assert.equal(clampSlideIndex(-4, 7), 0);
  assert.equal(clampSlideIndex(12, 7), 6);
  assert.equal(stepCarouselSlide(0, 'prev', 7), 0);
  assert.equal(stepCarouselSlide(0, 'next', 7), 1);
  assert.equal(stepCarouselSlide(6, 'next', 7), 6);
  assert.equal(stepCarouselSlide(6, 'prev', 7), 5);

  assert.equal(formatSlideCounter(0, 7), '1/7');
  assert.equal(formatSlideCounter(4, 7), '5/7');
  assert.equal(formatSlideCounter(6, 7), '7/7');

  assert.equal(formatPaddedSlideCounter(0, 13), '01 / 13');
  assert.equal(formatPaddedSlideCounter(9, 13), '10 / 13');
  assert.equal(formatPaddedSlideCounter(10, 13), '11 / 13');
  assert.equal(formatPaddedSlideCounter(12, 13), '13 / 13');

  assert.equal(resolveHorizontalSwipe(-65, 10), 'next');
  assert.equal(resolveHorizontalSwipe(75, -12), 'prev');
  assert.equal(resolveHorizontalSwipe(-20, 5), null);
  assert.equal(resolveHorizontalSwipe(30, 80), null);

  assert.equal(nextZoomLevel(1), 1.75);
  assert.equal(nextZoomLevel(1.75), 2.25);
  assert.equal(nextZoomLevel(2.25), 1);
});

test('The Beige Edit stays published alongside the six independent projects and Vilasa Jaipur with 7 sequenced slides and zero fake analytics', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  assert.equal(published.length, 23);

  const beigeEdit = published.find((p) => p.slug === 'the-beige-edit-2025-aesthetic-shift');
  assert.ok(beigeEdit, 'Expected The Beige Edit published project');
  assert.equal(beigeEdit.title, 'The Beige Edit — The 2025 Aesthetic Shift Explained');
  assert.ok(beigeEdit.categories.includes('Social Media Management'));
  assert.equal(beigeEdit.coverImageUrl, '/assets/aistudio/1_279454f6.png');

  const cs = beigeEdit.carouselCaseStudy;
  assert.ok(cs, 'Expected carouselCaseStudy data payload');
  assert.equal(cs.slides.length, 7);
  assert.deepEqual(
    cs.slides.map((s) => s.slideNumber),
    [1, 2, 3, 4, 5, 6, 7],
  );
  assert.deepEqual(
    cs.slides.map((s) => s.imageUrl),
    [
      '/assets/aistudio/1_279454f6.png',
      '/assets/aistudio/2_70c527ef.png',
      '/assets/aistudio/3_781fb3b5.png',
      '/assets/aistudio/4_8f67a37e.png',
      '/assets/aistudio/5_39be45fa.png',
      '/assets/aistudio/6_28f2dd04.png',
      '/assets/aistudio/7_23978858.png',
    ],
  );

  // Confirm palette hex swatches match specification
  assert.deepEqual(
    cs.creativeDirectionSpec.paletteSwatches.map((p) => p.hex),
    ['#5B0F1A', '#3B2A24', '#D8C3A5', '#C6A56D', '#F7F3EE'],
  );

  // Confirm caption + 10 hashtags
  assert.ok(cs.captionHashtagSpec.captionText.includes('Swipe to Page 05'));
  assert.equal(cs.captionHashtagSpec.hashtags.length, 10);

  // Confirm strictly truthful measurement wording and zero exposed technical filenames in visible text
  assert.equal(cs.performanceMeasurementSpec.sectionHeading, 'Performance Measurement Strategy');
  const visibleCopyDump = JSON.stringify({
    title: beigeEdit.title,
    shortDescription: beigeEdit.shortDescription,
    overview: cs.projectOverviewSpec,
    creative: cs.creativeDirectionSpec,
    strategy: cs.socialStrategySpec,
    caption: cs.captionHashtagSpec,
    perf: cs.performanceMeasurementSpec,
    final: cs.finalStorySpec,
    slides: cs.slides.map(({ imageUrl: _ignored, ...rest }) => rest),
  }).toLowerCase();

  assert.equal(visibleCopyDump.includes('.webp'), false);
  assert.equal(visibleCopyDump.includes('.png'), false);
  assert.equal(visibleCopyDump.includes('279454f6'), false);
});

test('Six independent Social Media Management projects hold 2+2+2+2+2+3 isolated assets, independent calendars, and zero cross-brand metric bleed', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  assert.equal(published.some((p) => p.slug === 'six-brands-six-stories'), false);

  const expectedSpecs = [
    {
      slug: 'hunky-dory',
      title: 'Hunky Dory',
      sector: 'Resort & Travel Marketing',
      cover: '/assets/aistudio/4_cf8a72e6.jpg',
      srcs: ['/assets/aistudio/4_cf8a72e6.jpg', '/assets/aistudio/5_f39da9d6.mp4'],
      hasSinglePostObs: false,
    },
    {
      slug: 'the-kurki-heritage',
      title: 'The Kurki Heritage',
      sector: 'Heritage Hospitality',
      cover: '/assets/aistudio/1_81a9a595.jpg',
      srcs: ['/assets/aistudio/1_81a9a595.jpg', '/assets/aistudio/3_b1f543e0.mp4'],
      hasSinglePostObs: false,
    },
    {
      slug: 'the-elites',
      title: 'The Elite’s',
      sector: 'Hotel & Banquet Marketing',
      cover: '/assets/aistudio/5_7ccc9e44.jpg',
      srcs: ['/assets/aistudio/5_7ccc9e44.jpg', '/assets/aistudio/4_ca82458b.mp4'],
      hasSinglePostObs: false,
    },
    {
      slug: 'darbar',
      title: 'Darbar',
      sector: 'Rooftop Dining',
      cover: '/assets/aistudio/2_1bad1d09.jpg',
      srcs: ['/assets/aistudio/2_1bad1d09.jpg', '/assets/aistudio/2_9864ca59.mp4'],
      hasSinglePostObs: false,
    },
    {
      slug: 'swarn-mahal',
      title: 'Swarn Mahal',
      sector: 'Luxury Lounge',
      cover: '/assets/aistudio/3_f6d4c1a9.jpg',
      srcs: ['/assets/aistudio/3_f6d4c1a9.jpg', '/assets/aistudio/1_52f3cb1c.mp4'],
      hasSinglePostObs: false,
    },
    {
      slug: 'hair-masters-salon',
      title: 'Hair Masters Salon',
      sector: 'Beauty & Instagram Feed Management',
      cover: '/assets/aistudio/WhatsApp_Image_2026-11-11_at__2859e547.jpeg',
      srcs: [
        '/assets/aistudio/WhatsApp_Image_2026-11-11_at__2859e547.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-11-11_at_8.54.41__d0f29047.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-11-11_at_8.54.41_PM_e78a3b82.jpeg',
      ],
      hasSinglePostObs: true,
    },
  ];

  const allUsedAssets = new Set<string>();

  for (const spec of expectedSpecs) {
    const project = published.find((p) => p.slug === spec.slug);
    assert.ok(project, `Expected published project ${spec.slug}`);
    assert.equal(project.title, spec.title);
    assert.equal(project.industry, spec.sector);
    assert.equal(project.coverImageUrl, spec.cover);
    assert.equal(project.ctaLabel, 'View work');
    assert.equal(project.secondaryCtaLabel, 'View Carousel');
    assert.ok(project.categories.includes('Social Media Management'));

    const cs = project.singleBrandCaseStudy;
    assert.ok(cs, `Expected singleBrandCaseStudy payload for ${spec.slug}`);
    assert.equal(cs.myRole, undefined);
    assert.equal(cs.projectDuration, undefined);
    assert.equal(cs.strategy.proposedPlanLabel, 'Proposed content plan');
    assert.deepEqual(
      cs.strategy.calendarPlan.map((d) => d.dayLabel),
      ['Monday', 'Wednesday', 'Friday'],
    );
    assert.equal(cs.performance.whatIdMeasureHeading, 'What I’d measure');
    assert.equal(cs.finalCaseStudy.closingCtaLabel, 'Discuss a Social Media Project');
    assert.deepEqual(
      cs.slides.map((s) => s.src),
      spec.srcs,
    );
    for (const src of cs.slides.map((s) => s.src)) {
      assert.equal(allUsedAssets.has(src), false, `Asset reused across brands: ${src}`);
      allUsedAssets.add(src);
    }

    if (spec.hasSinglePostObs) {
      assert.equal(cs.performance.singlePostObservation?.slideNumber, 3);
      assert.equal(cs.performance.singlePostObservation?.observedLikes, 14);
      assert.equal(cs.performance.singlePostObservation?.postDate, '11 March 2025');
    } else {
      assert.equal(cs.performance.singlePostObservation, undefined);
    }

    for (const slide of cs.slides) {
      assert.ok(countWords(slide.editorialNote) > 0);
    }

    const visibleCopyDump = JSON.stringify({
      title: project.title,
      subtitle: project.subtitle,
      shortDescription: project.shortDescription,
      ...cs,
      slides: cs.slides.map(({ src: _ignored, ...rest }) => rest),
    }).toLowerCase();

    for (const forbidden of ['.webp', '.mp4', '.jpg', '.jpeg', 'whatsapp image', 'cf8a72e6', 'f39da9d6']) {
      assert.equal(
        visibleCopyDump.includes(forbidden),
        false,
        `Unexpected filename fragment exposed in ${spec.slug}: ${forbidden}`,
      );
    }
  }

  assert.equal(allUsedAssets.size, 13);
});

test('text-only copy updates preserve all covers and slides, and empty optional fields keep all 6 SMM cards visible', () => {
  const smmSlugs = [
    'hunky-dory',
    'the-kurki-heritage',
    'the-elites',
    'darbar',
    'swarn-mahal',
    'hair-masters-salon',
  ];

  // Work strictly on a cloned copy so real registry data is untouched
  let cloned = structuredClone(PROJECTS_REGISTRY);

  for (const slug of smmSlugs) {
    const before = cloned.find((p) => p.slug === slug);
    assert.ok(before);
    const beforeCover = before.coverImageUrl;
    const beforeSlides = before.singleBrandCaseStudy?.slides.map((s) => s.src);
    const beforeGallery = before.gallery.map((g) => g.imageUrl);

    cloned = updateProjectRecord(cloned, slug, {
      shortDescription: '',
      subtitle: '',
      yearLabel: '',
      resultsOutcomes: '',
      overview: 'Updated text-only draft note for verification.',
    });

    const after = cloned.find((p) => p.slug === slug);
    assert.ok(after);
    assert.equal(after.coverImageUrl, beforeCover);
    assert.deepEqual(
      after.singleBrandCaseStudy?.slides.map((s) => s.src),
      beforeSlides,
    );
    assert.deepEqual(
      after.gallery.map((g) => g.imageUrl),
      beforeGallery,
    );
    assert.equal(after.overview, 'Updated text-only draft note for verification.');
  }

  const publishedAfter = getPublishedProjects(cloned);
  const smmAfter = filterAndSearchProjects(publishedAfter, {
    category: 'Social Media Management',
    query: '',
  });
  assert.equal(smmAfter.length, 23);
  for (const slug of smmSlugs) {
    assert.ok(
      smmAfter.some((p) => p.slug === slug),
      `Expected ${slug} to remain visible even with empty optional text fields`,
    );
  }
});

test('Vilasa Jaipur is published as actual professional creative work with 3 unique deduplicated grids and zero raw filenames or case-study filler', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const vilasa = published.find((p) => p.slug === 'vilasa-jaipur');
  assert.ok(vilasa, 'Expected Vilasa Jaipur published project');
  assert.equal(vilasa.brandName, 'Vilasa Jaipur');
  assert.equal(vilasa.title, 'Vilasa Jaipur — Whispers of Gold');
  assert.equal(vilasa.role, 'Creative Stack');
  assert.equal(vilasa.industry, 'Luxury Bridal & Temple Jewellery');
  assert.equal(vilasa.platform, 'Instagram');
  assert.equal(vilasa.ctaLabel, 'View My Work');
  assert.equal(vilasa.secondaryCtaLabel, 'View Carousel');
  assert.equal(vilasa.singleBrandCaseStudy, undefined);
  assert.equal(vilasa.carouselCaseStudy, undefined);

  const showcase = vilasa.creativeWorkShowcase;
  assert.ok(showcase, 'Expected creativeWorkShowcase payload');
  assert.equal(showcase.projectType, 'Professional Creative Work');
  assert.equal(showcase.slides.length, 12);
  assert.equal(vilasa.coverImageUrl, showcase.slides[0].src);

  const imageSlides = showcase.slides.filter((s) => s.mediaType === 'image');
  const videoSlides = showcase.slides.filter((s) => s.mediaType === 'video');
  assert.equal(imageSlides.length, 3);
  assert.equal(videoSlides.length, 9);

  const uniqueSrcs = new Set(showcase.slides.map((s) => s.src));
  assert.equal(uniqueSrcs.size, 12);
  for (const slide of showcase.slides) {
    assert.ok(slide.src.startsWith('/assets/aistudio/vilasa-jaipur/'));
    assert.ok(countWords(slide.creativeNote) > 0);
  }
  for (const video of videoSlides) {
    assert.ok(video.posterUrl?.startsWith('/assets/aistudio/vilasa-jaipur/'));
    assert.ok(video.creativeDetails?.creativeConcept);
    assert.ok(video.creativeDetails?.visualStorytelling);
    assert.ok(video.creativeDetails?.jewelleryPresentation);
    assert.ok(video.creativeDetails?.intendedPurpose);
    assert.ok(video.creativeDetails?.intendedBrandBenefit);
  }

  const visibleDump = JSON.stringify({
    title: vilasa.title,
    subtitle: vilasa.subtitle,
    shortDescription: vilasa.shortDescription,
    ...showcase,
    slides: showcase.slides.map(({ src: _ignored, posterUrl: _posterIgnored, ...rest }) => rest),
  }).toLowerCase();

  for (const forbidden of [
    '.jpg',
    '.jpeg',
    '.webp',
    '.mp4',
    'whatsapp image',
    '3baa686a',
    'acf64832',
    '14b7f83d',
    'step_630',
    'a6650491',
    'b2f2eb42',
    'f2fe29ee',
    '27a34183',
    '49f74964',
    'a3dc17ba',
    '7567b13e',
    'content calendar',
    'performance report',
  ]) {
    assert.equal(
      visibleDump.includes(forbidden),
      false,
      `Unexpected string exposed in Vilasa Jaipur: ${forbidden}`,
    );
  }
});

test('Zero Wood Homes is published under Social Media Management with 6 sequenced slides, hidden unconfirmed duration, proposed plan, and separate door variants', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const zwh = published.find((p) => p.slug === 'zero-wood-homes');
  assert.ok(zwh, 'Expected Zero Wood Homes published project');
  assert.equal(zwh.title, 'Zero Wood Homes');
  assert.equal(zwh.brandName, 'Polywood / Dhabriya Group');
  assert.equal(zwh.role, 'Creative Stack');
  assert.equal(zwh.ctaLabel, 'View case study');
  assert.equal(zwh.secondaryCtaLabel, 'View carousel');
  assert.equal(zwh.yearLabel, '');
  assert.ok(zwh.categories.includes('Social Media Management'));

  const cs = zwh.zeroWoodHomesCaseStudy;
  assert.ok(cs, 'Expected zeroWoodHomesCaseStudy payload');
  assert.equal(cs.campaignDuration, '');
  assert.equal(cs.slides.length, 6);
  assert.deepEqual(
    cs.slides.map((s) => s.fileName),
    [
      '01-cover.webp',
      '02-entryway.webp',
      '03-study.webp',
      '04-feature-wall.webp',
      '05-bedroom.webp',
      '06-kitchen.webp',
    ],
  );
  assert.deepEqual(
    cs.slides.map((s) => s.originalFileName),
    ['1(7).webp', '2(5).webp', '3(6).webp', '4(6).webp', '5(4).webp', '6(1).webp'],
  );
  assert.deepEqual(
    cs.slides.map((s) => s.imageUrl),
    [
      '/assets/aistudio/zero-wood-homes/01-cover.jpg',
      '/assets/aistudio/zero-wood-homes/02-entryway.jpg',
      '/assets/aistudio/zero-wood-homes/03-study.jpg',
      '/assets/aistudio/zero-wood-homes/04-feature-wall.jpg',
      '/assets/aistudio/zero-wood-homes/05-bedroom.jpg',
      '/assets/aistudio/zero-wood-homes/06-kitchen.jpg',
    ],
  );
  assert.equal(zwh.coverImageUrl, cs.slides[0].imageUrl);
  assert.equal(new Set(cs.slides.map((s) => s.imageUrl)).size, 6);
  assert.deepEqual(
    cs.creativeDirection.suggestedSwatches.map((s) => s.hex),
    ['#4C993F', '#106448', '#C55D1D', '#594238', '#F5EFE5', '#353434'],
  );
  assert.equal(cs.strategy.label, 'Proposed distribution plan');
  assert.equal(cs.strategy.calendar.length, 4);
  assert.equal(
    cs.strategy.calendar.find((d) => d.dayLabel === 'Wednesday')?.isPrimaryPost,
    true,
  );
  assert.equal(cs.doorCampaign.variants.length, 3);
  assert.deepEqual(
    cs.doorCampaign.variants.map((v) => v.fileName),
    ['door-composite.jpg', 'door-polywood.jpg', 'door-dhabriya.jpg'],
  );
  assert.equal(
    cs.performance.statusMessage,
    'Campaign analytics are unavailable for this project.',
  );
  assert.equal(cs.performance.whatIdMeasureHeading, 'What I’d measure');
});
