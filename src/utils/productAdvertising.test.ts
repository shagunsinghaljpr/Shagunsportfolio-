import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { getPublishedProjects } from './projectRegistry';
import { PRODUCT_ADS, PRODUCT_ADS_INTRO } from '../components/ProductAdvertisingCaseStudy';

test('Product Advertising project is registered once, published, and matches card specification', () => {
  const matches = PROJECTS_REGISTRY.filter((p) => p.slug === 'product-advertising');
  assert.equal(matches.length, 1, 'Expected exactly one product-advertising entry');

  const entry = matches[0];
  assert.equal(entry.publishStatus, 'published');
  assert.equal(entry.featured, false);
  assert.equal(entry.title, 'Product Advertising');
  assert.equal(entry.subtitle, 'Colour, Light & Texture');
  assert.equal(entry.credit, 'Social media ad design by Shagun Singhal');
  assert.equal(entry.format, 'Three square ads · 1080 × 1080 px each');
  assert.equal(entry.shortDescription, PRODUCT_ADS_INTRO);
  assert.equal(entry.ctaLabel, 'View designs');
  assert.equal(entry.coverImageUrl, '/assets/product-ads/01-craft-vatika-holi.webp');
  assert.equal(entry.coverAssetFileName, '01-craft-vatika-holi.webp');
  assert.equal(
    entry.coverAlt,
    'Red Craft Vatika gulal box between bowls of coloured powder on a street during Holi.',
  );
  assert.equal(entry.aspectRatioHint, '1:1');
  assert.deepEqual(entry.tools, []);
  assert.ok(entry.categories.includes('Graphic Design'));
  assert.ok(entry.categories.includes('Instagram Creatives'));
  assert.ok(entry.categories.includes('Digital Marketing'));
  assert.ok(entry.categories.includes('Social Media Management'));
});

test('Product Advertising preserves existing Graphic Design entries and lists all three independent ads cleanly', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  assert.ok(published.some((p) => p.slug === 'revora'));
  assert.ok(published.some((p) => p.slug === 'pranmaya'));
  assert.ok(published.some((p) => p.slug === 'hangrr-india'));

  assert.equal(PRODUCT_ADS.length, 3);
  assert.deepEqual(
    PRODUCT_ADS.map((a) => [a.id, a.approach, a.title, a.category]),
    [
      ['colour', 'Colour', '01 Colour — Craft Vatika Holi Gulal', 'Festive gifting'],
      [
        'light',
        'Light',
        '02 Light — Devi Ayurveda Black Moroccan Beldi Soap',
        'Personal care',
      ],
      ['texture', 'Texture', '03 Texture — Premium Leather Bags', 'Fashion accessories'],
    ],
  );

  // Confirm palettes & hex accuracy
  assert.deepEqual(PRODUCT_ADS[0].swatches, [
    { name: 'Vermilion', hex: '#D72917' },
    { name: 'Marigold', hex: '#F3971B' },
    { name: 'Deep teal', hex: '#125B5A' },
  ]);
  assert.deepEqual(PRODUCT_ADS[1].swatches, [
    { name: 'Olive', hex: '#42531C' },
    { name: 'Honey gold', hex: '#DBA308' },
    { name: 'Warm ivory', hex: '#FDFCF3', needsBorder: true },
  ]);
  assert.deepEqual(PRODUCT_ADS[2].swatches, [
    { name: 'Oxblood', hex: '#562921' },
    { name: 'Espresso', hex: '#241C19' },
    { name: 'Soft white', hex: '#F6F9F0', needsBorder: true },
  ]);
});
