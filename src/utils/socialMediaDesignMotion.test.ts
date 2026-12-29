import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPUS_STATIC_PIECES,
  CAMPUS_VIDEO_PIECES,
  FOOD_GROUP_PIECES,
  INTERIORS_GROUP_PIECES,
  PAV_BHAJI_LAYOUT_COMPARISON_NOTE,
  SOCIAL_MOTION_COLLECTION_TITLE,
  SOCIAL_MOTION_COLORS,
  SOCIAL_MOTION_GROUPS,
  WELLNESS_GROUP_PIECES,
  resolveAvailableFoodGroupPieces,
  resolveGroupForProjectSlug,
  resolvePavBhajiLayoutPairing,
} from '../data/socialMediaDesignMotionData';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { filterAndSearchProjects, getPublishedProjects } from './projectRegistry';

const PUBLIC_SOCIAL_MOTION_DIR = path.resolve('public/assets/social-motion');
const UPLOAD_SOCIAL_MOTION_DIR = path.resolve('src/assets/uploads/social-motion');

test('Social Media Design & Motion assets exist on disk for every active group while keeping missing square Pav Bhaji omitted', () => {
  const expectedFiles = [
    'tell-a-tale-kebabs.webp',
    'tell-a-tale-thali.webp',
    'pav-bhaji-cover.webp',
    'tell-a-tale-lyef.webp',
    'modern-furniture-sale.webp',
    'goodhomes-mockup.webp',
    'maker-x-bootcamp.webp',
    'gandhi-jayanti.mp4',
    'gandhi-jayanti-poster.webp',
    'dussehra.mp4',
    'dussehra-poster.webp',
  ];

  for (const file of expectedFiles) {
    assert.equal(
      fs.existsSync(path.join(PUBLIC_SOCIAL_MOTION_DIR, file)),
      true,
      `Expected public asset ${file} to exist`,
    );
    assert.equal(
      fs.existsSync(path.join(UPLOAD_SOCIAL_MOTION_DIR, file)),
      true,
      `Expected upload mirror ${file} to exist`,
    );
  }

  assert.equal(
    fs.existsSync(path.join(PUBLIC_SOCIAL_MOTION_DIR, 'tell-a-tale-pav-bhaji.webp')),
    false,
    'Missing source artwork tell-a-tale-pav-bhaji.webp must never be fabricated',
  );
});

test('Food group dynamic resolver handles both missing and available square Pav Bhaji cleanly', () => {
  const diskCheck = (fileName: string) =>
    fs.existsSync(path.join(PUBLIC_SOCIAL_MOTION_DIR, fileName));

  const currentPieces = resolveAvailableFoodGroupPieces(diskCheck);
  assert.deepEqual(
    currentPieces.map((p) => p.id),
    ['tell-a-tale-kebabs', 'tell-a-tale-thali', 'pav-bhaji-cover'],
  );

  const currentPairing = resolvePavBhajiLayoutPairing(diskCheck);
  assert.deepEqual(
    currentPairing.map((p) => p.id),
    ['pav-bhaji-cover'],
  );

  const withAllFood = resolveAvailableFoodGroupPieces((fileName) =>
    FOOD_GROUP_PIECES.some((p) => p.assetFileName === fileName),
  );
  assert.deepEqual(
    withAllFood.map((p) => p.id),
    ['tell-a-tale-kebabs', 'tell-a-tale-pav-bhaji', 'tell-a-tale-thali', 'pav-bhaji-cover'],
  );

  const fullPairing = resolvePavBhajiLayoutPairing(() => true);
  assert.deepEqual(
    fullPairing.map((p) => p.formatLabel),
    ['Square feed post', 'Portrait carousel cover, 2×3'],
  );
});

test('Social Media Design & Motion metadata preserves exact quotes, ratios, poster timestamps, audio flags, and neutral constraints', () => {
  assert.equal(SOCIAL_MOTION_COLLECTION_TITLE, 'Social Media Design & Motion');
  assert.equal(SOCIAL_MOTION_COLORS.burgundy, '#5B0F1A');
  assert.equal(SOCIAL_MOTION_COLORS.ivory, '#F7F3EE');
  assert.equal(
    PAV_BHAJI_LAYOUT_COMPARISON_NOTE,
    'The square post gives the dish the first word. The portrait cover starts with a headline and invites the viewer into the styling process.',
  );

  assert.deepEqual(
    SOCIAL_MOTION_GROUPS.map((g) => `${g.indexLabel} ${g.heading}`),
    ['01 Food', '02 Wellness', '03 Interiors', '04 Campus'],
  );

  const kebabs = FOOD_GROUP_PIECES.find((p) => p.id === 'tell-a-tale-kebabs');
  const thali = FOOD_GROUP_PIECES.find((p) => p.id === 'tell-a-tale-thali');
  const cover = FOOD_GROUP_PIECES.find((p) => p.id === 'pav-bhaji-cover');
  assert.equal(kebabs?.aspectRatioCss, '1 / 1');
  assert.ok(thali?.caption.includes('arrows visible in this artwork are part of the image'));
  assert.equal(cover?.aspectRatioCss, '2 / 3');
  assert.equal(cover?.brandCredit, null);

  const lyef = WELLNESS_GROUP_PIECES[0];
  assert.equal(lyef.aspectRatioCss, '4 / 5');
  assert.equal(lyef.brandCredit, 'Tell-a-Tale Studios');
  assert.equal(lyef.caption, 'An emerald pack, a gold accent and a dark stone pedestal draw the eye to the label.');

  const goodHomes = INTERIORS_GROUP_PIECES.find((p) => p.id === 'goodhomes-mockup');
  assert.equal(goodHomes?.aspectRatioCss, '1476 / 1904');
  assert.equal(goodHomes?.formatLabel, 'Instagram post mockup');

  const makerX = CAMPUS_STATIC_PIECES[0];
  assert.equal(makerX.title, 'Maker-X Bootcamp');
  assert.equal(makerX.aspectRatioCss, '1 / 1');

  const gandhi = CAMPUS_VIDEO_PIECES.find((v) => v.id === 'gandhi-jayanti');
  const dussehra = CAMPUS_VIDEO_PIECES.find((v) => v.id === 'dussehra');
  assert.equal(gandhi?.durationSeconds, 5);
  assert.equal(gandhi?.hasAudio, false);
  assert.equal(gandhi?.posterTimestampSeconds, 3.75);
  assert.equal(dussehra?.durationSeconds, 11.6);
  assert.equal(dussehra?.hasAudio, true);
  assert.equal(dussehra?.posterTimestampSeconds, 8.7);

  assert.equal(resolveGroupForProjectSlug('tell-a-tale-food'), 'food');
  assert.equal(resolveGroupForProjectSlug('lyef-meta-rebalance'), 'wellness');
  assert.equal(resolveGroupForProjectSlug('interiors-social-designs'), 'interiors');
  assert.equal(resolveGroupForProjectSlug('campus-jecrc-motion'), 'campus');
});

test('Registry reuses lyef-meta-rebalance, keeps duplicates out, links Reels to single Campus card, and keeps unrequested drafts hidden', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);

  for (const slug of [
    'tell-a-tale-food',
    'lyef-meta-rebalance',
    'interiors-social-designs',
    'campus-jecrc-motion',
  ]) {
    const matches = published.filter((p) => p.slug === slug);
    assert.equal(matches.length, 1, `Expected 1 published entry for ${slug}`);
    assert.equal(matches[0].featured, false);
    assert.deepEqual(matches[0].tools, []);
    assert.equal(matches[0].links.liveUrl, null);
  }

  // Keep draft duplicates & unrequested assets hidden
  assert.equal(published.some((p) => p.slug === 'pav-bhaji-food-campaign'), false);
  assert.equal(published.some((p) => p.slug === 'multilingual-diwali-creative'), false);

  // Verify Reels & Video Content and Graphic Design point to the same single campus-jecrc-motion entry
  const graphic = filterAndSearchProjects(published, { category: 'Graphic Design', query: '' });
  const reels = filterAndSearchProjects(published, { category: 'Reels & Video Content', query: '' });
  const smm = filterAndSearchProjects(published, { category: 'Social Media Management', query: '' });

  assert.equal(graphic.filter((p) => p.slug === 'campus-jecrc-motion').length, 1);
  assert.equal(reels.filter((p) => p.slug === 'campus-jecrc-motion').length, 1);
  assert.equal(smm.filter((p) => p.slug === 'campus-jecrc-motion').length, 1);
});
