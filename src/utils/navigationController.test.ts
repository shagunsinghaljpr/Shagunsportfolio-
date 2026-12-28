import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBlogUrl,
  buildHomeSectionUrl,
  buildProjectUrl,
  computeActiveNavKey,
  mapHashToNavKey,
  parseAppRoute,
  PRIMARY_NAV_ITEMS,
  type SectionPosition,
} from './navigationController.ts';

test('PRIMARY_NAV_ITEMS preserves exact 7-item order with Blog between Reporting and Contact', () => {
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.label),
    ['Projects', 'Work', 'About', 'Strategy', 'Reporting', 'Blog', 'Contact'],
  );
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.href),
    [
      '/#section-projects',
      '/#section-05-work',
      '/#section-02-about',
      '/#section-09-strategy',
      '/#section-11-reporting',
      '/blog',
      '/#section-12-contact',
    ],
  );
});

test('parseAppRoute resolves home, section hashes, project deep links, concepts, and blog routes', () => {
  const home = parseAppRoute('/', '', '');
  assert.equal(home.kind, 'home');
  assert.equal(home.hashSection, null);

  const strategyHash = parseAppRoute('/', '', '#section-09-strategy');
  assert.equal(strategyHash.kind, 'home');
  assert.equal(strategyHash.hashSection, 'section-09-strategy');

  const aurana = parseAppRoute('/', '?project=aurana-luxury-beauty', '#find-your-finish-section');
  assert.equal(aurana.kind, 'project');
  assert.equal(aurana.slug, 'aurana-luxury-beauty');
  assert.equal(aurana.hashSection, 'find-your-finish-section');

  const mobilePhoto = parseAppRoute('/', '?project=mobile-photography&photo=mp-rajasthan-backwards', '');
  assert.equal(mobilePhoto.kind, 'project');
  assert.equal(mobilePhoto.slug, 'mobile-photography');
  assert.equal(mobilePhoto.photoId, 'mp-rajasthan-backwards');

  const omasraLegacy = parseAppRoute('/', '?project=omasra-wellness-centre&video=02', '');
  assert.equal(omasraLegacy.kind, 'concept');
  assert.equal(omasraLegacy.conceptSlug, 'omasra-a-page-of-quiet');

  const blogIndex = parseAppRoute('/blog', '', '');
  assert.equal(blogIndex.kind, 'blog');

  const blogArticle = parseAppRoute('/blog/the-empty-chair', '', '');
  assert.equal(blogArticle.kind, 'blog-article');
  assert.equal(blogArticle.slug, 'the-empty-chair');

  const blogQuery = parseAppRoute('/', '?blog=1', '');
  assert.equal(blogQuery.kind, 'blog');
});

test('buildHomeSectionUrl and buildBlogUrl strip stale query strings cleanly', () => {
  assert.equal(buildHomeSectionUrl('section-01-cover'), '/');
  assert.equal(buildHomeSectionUrl(null), '/');
  assert.equal(buildHomeSectionUrl('#section-05-work'), '/#section-05-work');
  assert.equal(buildBlogUrl(), '/blog');
  assert.equal(buildBlogUrl('the-page-i-didnt-turn'), '/blog/the-page-i-didnt-turn');
  assert.equal(
    buildProjectUrl('aurana-luxury-beauty', { hash: 'find-your-finish-section' }),
    '/?project=aurana-luxury-beauty#find-your-finish-section',
  );
});

test('computeActiveNavKey keeps cover unhighlighted at y=0 and switches accurately across sections', () => {
  const sampleSections: SectionPosition[] = [
    { key: 'about', top: 700, bottom: 3200 },
    { key: 'projects', top: 5300, bottom: 15400 },
    { key: 'work', top: 15400, bottom: 20300 },
    { key: 'strategy', top: 20300, bottom: 22900 },
    { key: 'reporting', top: 22900, bottom: 24100 },
    { key: 'blog', top: 24100, bottom: 24700 },
    { key: 'contact', top: 24700, bottom: 25600 },
  ];

  // Top of homepage cover -> 'cover' (no underline stuck on Projects!)
  assert.equal(computeActiveNavKey(sampleSections, 900, 61, 0, 25600), 'cover');

  // Scrolled into Work section
  const atWork = sampleSections.map((s) => ({ ...s, top: s.top - 15300, bottom: s.bottom - 15300 }));
  assert.equal(computeActiveNavKey(atWork, 900, 61, 15300, 25600), 'work');

  // At bottom of page -> 'contact'
  assert.equal(computeActiveNavKey(sampleSections, 900, 61, 24700, 25600), 'contact');
  assert.equal(mapHashToNavKey('#section-09-strategy'), 'strategy');
  assert.equal(mapHashToNavKey('#section-11-reporting'), 'reporting');
});
