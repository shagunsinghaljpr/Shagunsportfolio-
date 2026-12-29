import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { getPublishedProjects } from './projectRegistry';
import {
  REVORA_COLORS,
  REVORA_DESIGN_NOTES,
  REVORA_POSTER_ALT,
  REVORA_POSTER_SRC,
} from '../components/RevoraCaseStudy';

test('REVORA project is registered, published, and matches exact card & poster requirements', () => {
  const revora = PROJECTS_REGISTRY.find((p) => p.slug === 'revora');
  assert.ok(revora, 'Expected revora project in PROJECTS_REGISTRY');
  assert.equal(revora.publishStatus, 'published');
  assert.equal(revora.title, 'REVORA');
  assert.equal(revora.subtitle, 'Brand Introduction Poster');
  assert.equal(revora.primaryCategoryLabel, 'Graphic Design · Editorial Typography');
  assert.equal(revora.credit, 'Poster design by Shagun Singhal');
  assert.equal(revora.shortDescription, 'A single letter frames the story of a luxury branding agency.');
  assert.equal(revora.ctaLabel, 'View Poster');
  assert.equal(revora.coverImageUrl, REVORA_POSTER_SRC);
  assert.equal(revora.coverAssetFileName, 'revora-poster.webp');
  assert.equal(revora.coverAlt, REVORA_POSTER_ALT);
  assert.equal(revora.aspectRatioHint, '4:5');
  assert.deepEqual(revora.tools, []);
  assert.ok(revora.categories.includes('Graphic Design'));
  assert.ok(revora.categories.includes('Branding & Art Direction'));
});

test('REVORA appears in published projects list without duplicating PRANMAYA or HANGRR INDIA', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const revoraCount = published.filter((p) => p.slug === 'revora').length;
  assert.equal(revoraCount, 1);
  assert.ok(published.some((p) => p.slug === 'pranmaya'));
  assert.ok(published.some((p) => p.slug === 'hangrr-india'));
});

test('REVORA design notes and sampled colours match specification without touching lettering', () => {
  assert.equal(REVORA_DESIGN_NOTES.length, 3);
  assert.deepEqual(
    REVORA_DESIGN_NOTES.map((n) => [n.number, n.label]),
    [
      ['01', 'The R'],
      ['02', 'The reading space'],
      ['03', 'The signature'],
    ],
  );
  assert.deepEqual(REVORA_COLORS, [
    { name: 'Deep Burgundy', hex: '#430103', needsBorder: false },
    { name: 'White', hex: '#FFFFFF', needsBorder: true },
  ]);
});
