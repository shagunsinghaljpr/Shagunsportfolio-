import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDITORIAL_FOUR_SLUGS,
  FROSTED_EDGE_DATA,
  LANGUAGES_CAROUSEL_DATA,
  MAAZA_VIDEO_DATA,
  SPA_BROCHURE_DATA,
  clampPageIndex,
  formatSimpleCounter,
  formatVideoTime,
  stepPageIndex,
} from '../data/editorialFourProjectsData';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { filterAndSearchProjects, getPublishedProjects } from './projectRegistry';

const PUBLIC_ROOT = path.resolve('public');

test('all 4 original files, 20 PDF preview images, and Maaza poster exist on disk under public/assets/media/', () => {
  const originals = [
    LANGUAGES_CAROUSEL_DATA.sourceFile,
    SPA_BROCHURE_DATA.sourceFile,
    FROSTED_EDGE_DATA.sourceFile,
    MAAZA_VIDEO_DATA.sourceFile,
  ];
  for (const rel of originals) {
    assert.equal(fs.existsSync(path.join(PUBLIC_ROOT, rel)), true, `Missing source file ${rel}`);
  }

  assert.equal(LANGUAGES_CAROUSEL_DATA.slides.length, 6);
  for (const slide of LANGUAGES_CAROUSEL_DATA.slides) {
    assert.equal(fs.existsSync(path.join(PUBLIC_ROOT, slide.previewFile)), true, `Missing ${slide.previewFile}`);
  }

  assert.equal(SPA_BROCHURE_DATA.sheets.length, 2);
  for (const sheet of SPA_BROCHURE_DATA.sheets) {
    assert.equal(fs.existsSync(path.join(PUBLIC_ROOT, sheet.previewFile)), true, `Missing ${sheet.previewFile}`);
  }

  assert.equal(FROSTED_EDGE_DATA.views.length, 12);
  for (const view of FROSTED_EDGE_DATA.views) {
    assert.equal(fs.existsSync(path.join(PUBLIC_ROOT, view.previewFile)), true, `Missing ${view.previewFile}`);
  }

  assert.equal(fs.existsSync(path.join(PUBLIC_ROOT, MAAZA_VIDEO_DATA.posterFile)), true, 'Missing Maaza poster');
});

test('pure pagination, counter, and time helpers work accurately', () => {
  assert.equal(clampPageIndex(-2, 6), 0);
  assert.equal(clampPageIndex(9, 6), 5);
  assert.equal(stepPageIndex(0, 'prev', 6), 0);
  assert.equal(stepPageIndex(0, 'next', 6), 1);
  assert.equal(stepPageIndex(5, 'next', 6), 5);
  assert.equal(formatSimpleCounter(0, 6), '1 of 6');
  assert.equal(formatSimpleCounter(5, 6), '6 of 6');
  assert.equal(formatSimpleCounter(0, 12, 'View'), 'View 1 of 12');
  assert.equal(formatSimpleCounter(11, 12, 'View'), 'View 12 of 12');
  assert.equal(formatVideoTime(0), '0:00');
  assert.equal(formatVideoTime(7.1), '0:07');
  assert.equal(formatVideoTime(8.06), '0:08');
});

test('exact copy, neutral titles, spread geometry, quick jumps, and zero private review leaks', () => {
  assert.equal(LANGUAGES_CAROUSEL_DATA.title, 'The World Speaks More Than English');
  assert.equal(LANGUAGES_CAROUSEL_DATA.buttonLabel, 'View carousel');
  assert.equal(
    LANGUAGES_CAROUSEL_DATA.cardCopy,
    'What can one word express that takes a whole sentence to explain? This six-slide carousel uses numbered cards, a soft lilac gradient and bold serif headings to introduce expressions from three languages.',
  );

  assert.equal(SPA_BROCHURE_DATA.title, 'Spa & Wellness');
  assert.equal(SPA_BROCHURE_DATA.buttonLabel, 'Explore brochure');
  assert.deepEqual(SPA_BROCHURE_DATA.sheets.map((s) => s.side), ['Outside', 'Inside']);

  assert.equal(FROSTED_EDGE_DATA.title, 'Frosted Edge | March 2025');
  assert.equal(FROSTED_EDGE_DATA.buttonLabel, 'Browse magazine');
  assert.deepEqual(FROSTED_EDGE_DATA.quickJumps, [
    { label: 'Contents', pageNumber: 2 },
    { label: 'Coffee & Walnut Cake', pageNumber: 4 },
    { label: 'Back cover', pageNumber: 12 },
  ]);
  assert.equal(FROSTED_EDGE_DATA.views[0].isSpread, false);
  assert.equal(FROSTED_EDGE_DATA.views[11].isSpread, false);
  for (let i = 1; i <= 10; i++) {
    assert.equal(FROSTED_EDGE_DATA.views[i].isSpread, true);
  }

  assert.equal(MAAZA_VIDEO_DATA.title, 'Maaza | Mango in Motion');
  assert.equal(MAAZA_VIDEO_DATA.buttonLabel, 'Play ad');
  assert.equal(MAAZA_VIDEO_DATA.width, 1080);
  assert.equal(MAAZA_VIDEO_DATA.height, 1920);
  assert.equal(MAAZA_VIDEO_DATA.hasAudio, true);
  assert.equal(MAAZA_VIDEO_DATA.posterTimestampSeconds, 7.1);

  // Confirm private review notes stay strictly out of public project copy
  const publicCorpus = JSON.stringify([
    LANGUAGES_CAROUSEL_DATA,
    SPA_BROCHURE_DATA,
    FROSTED_EDGE_DATA,
    MAAZA_VIDEO_DATA,
  ]).toLowerCase();
  assert.equal(publicCorpus.includes('unread books'), false);
  assert.equal(publicCorpus.includes('omsara'), false);
  assert.equal(publicCorpus.includes('omasra'), false);
});

test('all four entries are registered once, published, discoverable in expected categories, and free of unverified tools', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  for (const slug of EDITORIAL_FOUR_SLUGS) {
    const matches = published.filter((p) => p.slug === slug);
    assert.equal(matches.length, 1, `Expected single published entry for ${slug}`);
    assert.equal(matches[0].featured, false);
    assert.deepEqual(matches[0].tools, []);
    assert.equal(matches[0].links.liveUrl, null);
  }

  const smm = filterAndSearchProjects(published, { category: 'Social Media Management', query: '' });
  const graphic = filterAndSearchProjects(published, { category: 'Graphic Design', query: '' });
  const reels = filterAndSearchProjects(published, { category: 'Reels & Video Content', query: '' });

  assert.equal(smm.some((p) => p.slug === 'the-world-speaks-more-than-english'), true);
  assert.equal(graphic.some((p) => p.slug === 'spa-and-wellness-trifold-brochure'), true);
  assert.equal(graphic.some((p) => p.slug === 'frosted-edge-march-2025'), true);
  assert.equal(reels.some((p) => p.slug === 'maaza-mango-in-motion'), true);
});
