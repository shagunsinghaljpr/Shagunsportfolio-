import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { HANGRR_POSTS } from '../components/HangrrIndiaCaseStudy';

test('HANGRR INDIA project is published and correctly configured in PROJECTS_REGISTRY', () => {
  const hangrr = PROJECTS_REGISTRY.find((p) => p.slug === 'hangrr-india');
  assert.ok(hangrr, 'Expected hangrr-india in PROJECTS_REGISTRY');
  assert.equal(hangrr.publishStatus, 'published');
  assert.equal(hangrr.title, 'HANGRR INDIA — Menswear Social Media Design');
  assert.equal(hangrr.brandName, 'HANGRR INDIA');
  assert.equal(hangrr.subtitle, 'Menswear Social Media Design');
  assert.equal(hangrr.role, 'Social media design by Shagun Singhal');
  assert.equal(hangrr.credit, 'Social media design by Shagun Singhal');
  assert.equal(hangrr.format, '16 square creatives · 1080 × 1080 px');
  assert.equal(hangrr.coverImageUrl, '/assets/hangrr-india/hangrr-15.webp');
  assert.equal(hangrr.coverAssetFileName, 'hangrr-15.webp');
  assert.equal(hangrr.aspectRatioHint, '1:1');
  assert.equal(hangrr.ctaLabel, 'View campaign');
  assert.ok(hangrr.categories.includes('Social Media Management'));
  assert.ok(hangrr.categories.includes('Instagram Creatives'));
  assert.ok(hangrr.categories.includes('Graphic Design'));
});

test('HANGRR_POSTS contains all 16 creatives in sequential order', () => {
  assert.equal(HANGRR_POSTS.length, 16);
  HANGRR_POSTS.forEach((post, idx) => {
    assert.equal(post.number, idx + 1);
    assert.equal(post.numberStr, String(idx + 1).padStart(2, '0'));
    assert.ok(post.src.includes(`hangrr-${post.numberStr}.webp`));
    assert.ok(post.fallbackSrc.includes(`hangrr-${post.numberStr}.png`));
    assert.ok(post.alt.length > 10, `Alt text too short for post ${post.numberStr}`);
    assert.ok(post.title.length > 0);
  });
});

test('Copy-heavy posts 06 and 13 have readable text alternatives', () => {
  const post06 = HANGRR_POSTS.find((p) => p.number === 6);
  const post13 = HANGRR_POSTS.find((p) => p.number === 13);
  assert.ok(post06?.copyText && post06.copyText.includes('artisans'));
  assert.ok(post13?.copyText && post13.copyText.includes('HANGRR INDIA'));
});

test('Post 02 is designated as the brand wordmark', () => {
  const post02 = HANGRR_POSTS.find((p) => p.number === 2);
  assert.equal(post02?.isWordmark, true);
});
