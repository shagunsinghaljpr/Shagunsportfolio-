import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSaveRate,
  clampPointerTilt,
  computeComparisonSummary,
  formatMetricCount,
  getVisibleContactLinks,
} from './analytics';

test('calculateSaveRate matches saves / accountsReached * 100', () => {
  assert.equal(calculateSaveRate(100, 5000), 2);
  assert.equal(calculateSaveRate(320, 8000), 4);
  assert.equal(calculateSaveRate(0, 0), 0);
  assert.equal(calculateSaveRate(-5, 1000), 0);
});

test('computeComparisonSummary identifies Styling Guide leader and formats narrative', () => {
  const result = computeComparisonSummary([
    {
      id: 'print-detail',
      label: 'Print Detail Carousel',
      accountsReached: 5000,
      saves: 100,
      views: 6400,
      note: 'Craft-focused post',
    },
    {
      id: 'styling-guide',
      label: 'Styling Guide Carousel',
      accountsReached: 8000,
      saves: 320,
      views: 11200,
      note: 'Utility-focused post',
    },
  ]);

  assert.equal(result.leaderId, 'styling-guide');
  assert.equal(result.rates[0].saveRate, 2);
  assert.equal(result.rates[1].saveRate, 4);
  assert.match(result.summaryText, /4% save rate/);
  assert.match(result.summaryText, /320 saves/);
  assert.match(result.summaryText, /8,000 accounts reached/);
});

test('getVisibleContactLinks hides unconfigured destinations and renders official channels cleanly', () => {
  const visible = getVisibleContactLinks({
    location: 'Jaipur, Rajasthan, India',
    availability: 'Creative Technologist & Social Media Manager',
    linkedinUrl: 'https://www.linkedin.com/in/shagunsinghal13',
    behanceUrl: 'https://www.behance.net/shagunsinghal3',
    githubUrl: 'https://github.com/shagunsinghaljpr',
    whatsappUrl: 'https://wa.me/919119133675',
    email: 'shagunsinghal131103.jpr@gmail.com',
    instagramUrl: '   ',
    resumeUrl: null,
  });

  assert.equal(visible.length, 5);
  assert.deepEqual(
    visible.map((v) => v.id),
    ['behance', 'github', 'linkedin', 'whatsapp', 'email'],
  );
  assert.equal(visible.find((v) => v.id === 'whatsapp')?.href, 'https://wa.me/919119133675');
  assert.equal(
    visible.find((v) => v.id === 'email')?.href,
    'mailto:shagunsinghal131103.jpr@gmail.com',
  );
});

test('clampPointerTilt respects 4-degree maximum in radians', () => {
  const maxRad = (4 * Math.PI) / 180;
  const extreme = clampPointerTilt(5, -5, 4);
  assert.ok(Math.abs(extreme.rotY - maxRad) < 1e-9);
  assert.ok(Math.abs(extreme.rotX - maxRad) < 1e-9);
});

test('formatMetricCount formats integers cleanly', () => {
  assert.equal(formatMetricCount(8000), '8,000');
  assert.equal(formatMetricCount(320.4), '320');
});
