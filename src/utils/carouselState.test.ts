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
import { getPublishedProjects } from './projectRegistry';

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

test('The Beige Edit stays published alongside the six independent projects with 7 sequenced slides and zero fake analytics', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  assert.equal(published.length, 7);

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
    assert.equal(project.ctaLabel, 'Explore Case Study');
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
