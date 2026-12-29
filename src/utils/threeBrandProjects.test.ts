import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import {
  SNACKEZY_BRIEF_QUESTION,
  SNACKEZY_DESIGN_NOTE,
  SNACKEZY_PACK_FORMATS,
  SNACKEZY_YOGURT_VIEWS,
} from '../components/SnackezyCaseStudy';
import {
  VEDATREAT_ATTRIBUTION,
  VEDATREAT_CAROUSEL_SLIDES,
  VEDATREAT_DESIGN_NOTE,
  VEDATREAT_LAUNCH_PDF,
  VEDATREAT_MOCKUP_SCENES,
} from '../components/VedaTreatCaseStudy';
import {
  HOUSE_OF_AKS_DESIGN_NOTE,
  HOUSE_OF_AKS_TREATMENTS,
} from '../components/HouseOfAksCaseStudy';

test('SNACKEZY, VEDA TREAT, and HOUSE OF AKS are independent published entries in Graphic Design', () => {
  for (const slug of ['snackezy', 'veda-treat', 'house-of-aks']) {
    const matches = PROJECTS_REGISTRY.filter((p) => p.slug === slug);
    assert.equal(matches.length, 1, `Expected exactly one ${slug} entry`);
    assert.equal(matches[0].publishStatus, 'published');
    assert.equal(matches[0].featured, false);
    assert.ok(matches[0].categories.includes('Graphic Design'));
    assert.deepEqual(matches[0].tools, []);
  }

  const snackezy = PROJECTS_REGISTRY.find((p) => p.slug === 'snackezy')!;
  assert.equal(snackezy.coverAssetFileName, 'snackezy-yogurt-angled.webp');
  assert.equal(
    snackezy.shortDescription,
    'One bite-shaped mark across a yogurt cup, two snack pouches and a biscuit wrapper.',
  );

  const vedatreat = PROJECTS_REGISTRY.find((p) => p.slug === 'veda-treat')!;
  assert.equal(vedatreat.coverAssetFileName, 'vedatreat-steps.webp');
  assert.equal(
    vedatreat.shortDescription,
    'A website launch told through three laptop mockups and a five-slide social carousel.',
  );

  const aks = PROJECTS_REGISTRY.find((p) => p.slug === 'house-of-aks')!;
  assert.equal(aks.coverAssetFileName, 'aks-lustrous-legacy.webp');
  assert.equal(
    aks.shortDescription,
    'Two treatments of a Banarasi silk banner, with and without campaign copy.',
  );
  assert.equal(aks.aspectRatioHint, '16:10');
});

test('SNACKEZY copy, three yogurt views, pack formats, and mounted image files match specification', () => {
  assert.equal(
    SNACKEZY_BRIEF_QUESTION,
    'How can a snack brand stay recognisable when the shape of the pack changes?',
  );
  assert.ok(SNACKEZY_DESIGN_NOTE.includes('pink circle carries the bite motif'));
  assert.deepEqual(
    SNACKEZY_YOGURT_VIEWS.map((v) => v.label),
    ['Front', 'Lid', 'Angled'],
  );
  assert.deepEqual(
    SNACKEZY_PACK_FORMATS.map((p) => p.label),
    ['Chips', 'Namkeen', 'Biscuit'],
  );

  const publicRoot = path.resolve(process.cwd(), 'public');
  for (const rel of [
    'assets/snackezy/snackezy-logo.webp',
    'assets/snackezy/snackezy-yogurt-front.webp',
    'assets/snackezy/snackezy-yogurt-lid.webp',
    'assets/snackezy/snackezy-yogurt-angled.webp',
    'assets/snackezy/snackezy-chips.webp',
  ]) {
    assert.ok(fs.existsSync(path.join(publicRoot, rel)), `Expected file on disk: ${rel}`);
  }
});

test('VEDA TREAT attribution, 3 mockups, 5 distinct carousel slides, and launch PDF exist cleanly', () => {
  assert.equal(
    VEDATREAT_ATTRIBUTION,
    'Website by Unixo Digital. Portfolio contribution shown here — launch graphics and mockup presentation.',
  );
  assert.ok(VEDATREAT_DESIGN_NOTE.includes('Sunlit steps bring out the laptop silhouette'));
  assert.deepEqual(
    VEDATREAT_MOCKUP_SCENES.map((s) => s.label),
    ['Sunlit steps', 'Living room', 'Floating laptops'],
  );
  assert.equal(VEDATREAT_CAROUSEL_SLIDES.length, 5);
  assert.deepEqual(
    VEDATREAT_CAROUSEL_SLIDES.map((s) => s.slideNumber),
    [1, 2, 3, 4, 5],
  );
  assert.equal(VEDATREAT_LAUNCH_PDF.label, 'Open launch PDF · 5 pages');

  const publicRoot = path.resolve(process.cwd(), 'public');
  for (const rel of [
    'assets/vedatreat/vedatreat-steps.webp',
    'assets/vedatreat/vedatreat-living-room.webp',
    'assets/vedatreat/vedatreat-floating.webp',
    'assets/vedatreat/vedatreat-slide-01.webp',
    'assets/vedatreat/vedatreat-slide-02.webp',
    'assets/vedatreat/vedatreat-slide-03.webp',
    'assets/vedatreat/vedatreat-slide-04.webp',
    'assets/vedatreat/vedatreat-slide-05.webp',
    'assets/vedatreat/vedatreat-launch.pdf',
  ]) {
    assert.ok(fs.existsSync(path.join(publicRoot, rel)), `Expected file on disk: ${rel}`);
  }
});

test('HOUSE OF AKS defaults to With copy, preserves Image only, and keeps assets on disk', () => {
  assert.ok(HOUSE_OF_AKS_DESIGN_NOTE.includes('rose lettering picks up the colour of the sarees'));
  assert.deepEqual(
    HOUSE_OF_AKS_TREATMENTS.map((t) => [t.id, t.label]),
    [
      ['with-copy', 'With copy'],
      ['image-only', 'Image only'],
    ],
  );

  const publicRoot = path.resolve(process.cwd(), 'public');
  for (const rel of [
    'assets/house-of-aks/aks-lustrous-legacy.webp',
    'assets/house-of-aks/aks-image-led.webp',
  ]) {
    assert.ok(fs.existsSync(path.join(publicRoot, rel)), `Expected file on disk: ${rel}`);
  }
});
