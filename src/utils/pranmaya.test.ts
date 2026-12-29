import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { getPublishedProjects } from './projectRegistry';

test('PRANMAYA project is registered, published, and has correct metadata', () => {
  const pranmaya = PROJECTS_REGISTRY.find((p) => p.slug === 'pranmaya');
  assert.ok(pranmaya, 'Expected PRANMAYA project in PROJECTS_REGISTRY');
  assert.equal(pranmaya.title, 'PRANMAYA — Brand Identity & Garment Hang Tag');
  assert.equal(pranmaya.brandName, 'PRANMAYA');
  assert.equal(pranmaya.subtitle, 'Brand Identity & Garment Hang Tag');
  assert.equal(pranmaya.publishStatus, 'published');
  assert.equal(pranmaya.featured, true);
  assert.equal(pranmaya.primaryCategoryLabel, 'Graphic Design');
  assert.ok(pranmaya.categories.includes('Graphic Design'));
  assert.ok(pranmaya.categories.includes('Branding & Art Direction'));

  // Card copy / description matches specification
  assert.equal(
    pranmaya.shortDescription,
    'An illustrated identity for a garment tag that carries the brand on one side and care instructions on the other.',
  );

  // Cover image and assets are present
  assert.equal(pranmaya.coverImageUrl, '/assets/pranmaya/pranmaya-logo.webp');
  assert.equal(pranmaya.coverAssetFileName, 'pranmaya-logo.webp');

  // Gallery items verify all 3 key assets
  assert.equal(pranmaya.gallery.length, 3);
  assert.equal(pranmaya.gallery[0].id, 'pranmaya-logo-art');
  assert.equal(pranmaya.gallery[1].id, 'pranmaya-tag-front-art');
  assert.equal(pranmaya.gallery[2].id, 'pranmaya-tag-back-art');
});

test('PRANMAYA project is returned in published projects list', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const found = published.find((p) => p.slug === 'pranmaya');
  assert.ok(found, 'PRANMAYA must appear in published projects');
  assert.equal(found.slug, 'pranmaya');
});
