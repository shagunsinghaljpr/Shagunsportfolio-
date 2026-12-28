import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  AURANA_ALL_ARTWORKS,
  AURANA_ARTWORKS,
  AURANA_BRAND_PRESENTATION_PDF,
  AURANA_CONCEPT_GROUPS,
  AURANA_CONCEPT_ITEMS,
  AURANA_COVER_ARTWORK_ID,
  AURANA_MAIN_GALLERY_ORDER_IDS,
  AURANA_PREVIOUS_80_ORDER_IDS,
  filterAuranaArtworks,
  getAuranaAnyRecordById,
  getAuranaArtworkById,
  getAuranaConceptById,
  getAuranaStats,
  isAuranaConceptId,
  resolveAuranaFinderResult,
  type AuranaFinderFocus,
  type AuranaFinderMood,
} from '../data/auranaData';

const EXPECTED_MAIN_62_ORDER = [
  'AU-005', 'AU-021', 'AU-011', 'AU-069', 'AU-062', 'AU-063',
  'AU-085', 'AU-086', 'AU-087', 'AU-064', 'AU-088', 'AU-089', 'AU-090',
  'AU-002', 'AU-003', 'AU-001', 'AU-004', 'AU-028', 'AU-078', 'AU-077', 'AU-091',
  'AU-006', 'AU-007', 'AU-008', 'AU-009', 'AU-026', 'AU-027', 'AU-029', 'AU-071', 'AU-070',
  'AU-023', 'AU-022', 'AU-025', 'AU-074', 'AU-075', 'AU-076',
  'AU-010', 'AU-024', 'AU-092', 'AU-072',
  'AU-012', 'AU-013', 'AU-073', 'AU-098', 'AU-100', 'AU-099',
  'AU-093', 'AU-094', 'AU-095', 'AU-096', 'AU-097',
  'AU-081', 'AU-082', 'AU-083', 'AU-112', 'AU-084',
  'AU-061', 'AU-067', 'AU-068', 'AU-065', 'AU-066', 'AU-079',
];

const EXPECTED_CONCEPT_18_BY_GROUP = [
  ['AU-111', 'AU-110', 'AU-109', 'AU-108'],
  ['AU-107', 'AU-020', 'AU-018', 'AU-019', 'AU-017'],
  ['AU-106', 'AU-101', 'AU-103'],
  ['AU-102', 'AU-105', 'AU-104'],
  ['AU-016', 'AU-015', 'AU-014'],
];

test('all 80 original AURANA records and disk assets remain intact with valid SHA-256 hashes', () => {
  assert.equal(AURANA_ALL_ARTWORKS.length, 80);
  assert.equal(AURANA_PREVIOUS_80_ORDER_IDS.length, 80);

  const seenIds = new Set<string>();
  const seenHashes = new Set<string>();
  const seenUrls = new Set<string>();

  for (const item of AURANA_ALL_ARTWORKS) {
    assert.equal(seenIds.has(item.id), false, `Duplicate ID: ${item.id}`);
    seenIds.add(item.id);

    assert.equal(seenHashes.has(item.contentHash), false, `Duplicate hash: ${item.contentHash}`);
    seenHashes.add(item.contentHash);

    assert.equal(seenUrls.has(item.imageUrl), false, `Duplicate URL: ${item.imageUrl}`);
    seenUrls.add(item.imageUrl);

    const relativeDiskPath = path.join('public', item.imageUrl.replace(/^\//, ''));
    assert.equal(fs.existsSync(relativeDiskPath), true, `Missing file on disk: ${relativeDiskPath}`);

    const buffer = fs.readFileSync(relativeDiskPath);
    const actualHash = crypto.createHash('sha256').update(buffer).digest('hex');
    assert.equal(actualHash, item.contentHash, `SHA-256 mismatch for ${item.id}`);
  }
});

test('62 + 18 = 80 partition is exact, disjoint, ordered, and idempotent', () => {
  assert.equal(AURANA_ARTWORKS.length, 62);
  assert.equal(AURANA_MAIN_GALLERY_ORDER_IDS.length, 62);
  assert.deepEqual(
    AURANA_ARTWORKS.map((item) => item.id),
    EXPECTED_MAIN_62_ORDER,
  );

  // Concept groups have exact counts 4, 5, 3, 3, 3 = 18
  assert.deepEqual(
    AURANA_CONCEPT_GROUPS.map((g) => g.items.length),
    [4, 5, 3, 3, 3],
  );
  assert.equal(AURANA_CONCEPT_ITEMS.length, 18);
  assert.deepEqual(
    AURANA_CONCEPT_GROUPS.map((g) => g.items.map((item) => item.id)),
    EXPECTED_CONCEPT_18_BY_GROUP,
  );

  const mainIds = new Set(AURANA_ARTWORKS.map((item) => item.id));
  const conceptIds = new Set(AURANA_CONCEPT_ITEMS.map((item) => item.id));
  const allIds = new Set(AURANA_ALL_ARTWORKS.map((item) => item.id));

  assert.equal(mainIds.size, 62);
  assert.equal(conceptIds.size, 18);

  // Zero overlap
  for (const id of conceptIds) {
    assert.equal(mainIds.has(id), false, `Overlap found for ${id}`);
  }

  // Exact union === original 80
  const union = new Set([...mainIds, ...conceptIds]);
  assert.equal(union.size, 80);
  for (const id of allIds) {
    assert.equal(union.has(id), true, `Lost original ID ${id}`);
  }

  // Earlier AU-014..AU-020 are all inside the 18 concept items (not extra removals)
  for (const id of ['AU-014', 'AU-015', 'AU-016', 'AU-017', 'AU-018', 'AU-019', 'AU-020']) {
    assert.equal(isAuranaConceptId(id), true, `Expected ${id} in concept story`);
    assert.equal(getAuranaArtworkById(id), undefined, `Expected ${id} absent from main 62`);
  }

  // Visually verified stationery assignments
  assert.equal(getAuranaConceptById('AU-020')?.title, 'The front of the card');
  assert.equal(getAuranaConceptById('AU-017')?.title, 'Two orientations');

  // Key anchor positions in main 62
  assert.equal(AURANA_ARTWORKS[0].id, 'AU-005'); // 01
  assert.equal(AURANA_ARTWORKS[1].id, 'AU-021'); // 02
  assert.equal(AURANA_ARTWORKS[2].id, AURANA_COVER_ARTWORK_ID); // 03 (AU-011)
  assert.equal(AURANA_ARTWORKS[6].id, 'AU-085'); // 07 (primer 1)
  assert.equal(AURANA_ARTWORKS[7].id, 'AU-086'); // 08 (primer 2)
  assert.equal(AURANA_ARTWORKS[49].id, 'AU-096'); // 50 (mascara 1)
  assert.equal(AURANA_ARTWORKS[50].id, 'AU-097'); // 51 (mascara 2)
  assert.equal(AURANA_ARTWORKS[54].id, 'AU-112'); // 55 (Beauty Sponge Collection)
  assert.equal(AURANA_ARTWORKS[55].id, 'AU-084'); // 56 (lash curler)
  assert.equal(AURANA_ARTWORKS[61].id, 'AU-079'); // 62

  // AU-101 remains Frosted vessel study in concept story group 3
  assert.equal(getAuranaConceptById('AU-101')?.title, 'A candle label');
  assert.equal(getAuranaAnyRecordById('AU-101')?.title, 'Frosted vessel study');

  // Idempotency: subtracting the 18 concept IDs from the already-split 62 yields the exact same 62
  const secondPass = AURANA_ARTWORKS.filter((item) => !conceptIds.has(item.id));
  assert.equal(secondPass.length, 62);
  assert.deepEqual(
    secondPass.map((item) => item.id),
    EXPECTED_MAIN_62_ORDER,
  );
});

test('main gallery stats and filters sum to 62, exclude concept items, and preserve relative order', () => {
  const stats = getAuranaStats(AURANA_ARTWORKS);
  assert.equal(stats.total, 62);

  const productSum = Object.values(stats.byProduct).reduce((sum, n) => sum + n, 0);
  assert.equal(productSum, 62);

  // Moved-only categories must not remain in main gallery filter chips
  assert.equal(stats.byProduct['Skincare Concepts'], 0);
  assert.equal(stats.byProduct['Haircare Concept'], 0);
  assert.equal(stats.byType['Stationery Mockup'] ?? 0, 0);

  // Tools & Accessories includes AU-081, AU-082, and AU-112 (parentCategory)
  const tools = filterAuranaArtworks(AURANA_ARTWORKS, {
    product: 'Tools & Accessories',
    type: 'All',
  });
  assert.deepEqual(
    tools.map((item) => item.id),
    ['AU-081', 'AU-082', 'AU-112'],
  );

  // Beauty Sponge filter returns AU-112 once
  assert.deepEqual(
    filterAuranaArtworks(AURANA_ARTWORKS, { product: 'Beauty Sponge', type: 'All' }).map(
      (i) => i.id,
    ),
    ['AU-112'],
  );

  // Aura Prime and Define Lash both retain 2 designs in exact order
  assert.deepEqual(
    filterAuranaArtworks(AURANA_ARTWORKS, {
      product: 'Aura Prime Cooling Primer Stick',
      type: 'All',
    }).map((i) => i.id),
    ['AU-085', 'AU-086'],
  );
  assert.deepEqual(
    filterAuranaArtworks(AURANA_ARTWORKS, { product: 'Define Lash Mascara', type: 'All' }).map(
      (i) => i.id,
    ),
    ['AU-096', 'AU-097'],
  );

  // Resetting to All returns exact 01–62 order
  assert.deepEqual(
    filterAuranaArtworks(AURANA_ARTWORKS, { product: 'All', type: 'All' }).map((i) => i.id),
    EXPECTED_MAIN_62_ORDER,
  );
});

test('all 6 Find Your Finish combinations resolve and tag concept items cleanly', () => {
  const moods: AuranaFinderMood[] = ['soft-daily', 'warm-editorial', 'brand-world'];
  const focuses: AuranaFinderFocus[] = ['packaging', 'texture'];

  for (const mood of moods) {
    for (const focus of focuses) {
      const { result, entries } = resolveAuranaFinderResult(mood, focus);
      assert.ok(result.headline.length > 0);
      assert.ok(entries.length > 0, `Expected entries for ${mood}:${focus}`);
      for (const entry of entries) {
        assert.equal(entry.isConcept, isAuranaConceptId(entry.item.id));
        if (entry.isConcept) {
          assert.ok(entry.conceptItem);
        }
      }
    }
  }
});

test('AURANA Brand Identity Presentation PDF exists with verified hash, size, and 26 pages outside both counts', () => {
  const diskPath = path.join('public', AURANA_BRAND_PRESENTATION_PDF.url.replace(/^\//, ''));
  assert.equal(fs.existsSync(diskPath), true, `Missing PDF on disk: ${diskPath}`);

  const buffer = fs.readFileSync(diskPath);
  assert.equal(buffer.length, AURANA_BRAND_PRESENTATION_PDF.fileSizeBytes);
  const actualHash = crypto.createHash('sha256').update(buffer).digest('hex');
  assert.equal(actualHash, AURANA_BRAND_PRESENTATION_PDF.contentHash);

  const pageMatches = buffer.toString('latin1').match(/\/Type\s*\/Page(?!\w)/g) ?? [];
  assert.equal(pageMatches.length, 26);

  assert.equal(
    AURANA_ARTWORKS.some((item) => item.imageUrl.toLowerCase().endsWith('.pdf')),
    false,
  );
  assert.equal(
    AURANA_CONCEPT_ITEMS.some((item) => item.imageUrl.toLowerCase().endsWith('.pdf')),
    false,
  );
});
