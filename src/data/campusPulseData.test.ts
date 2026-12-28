import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PROJECTS_REGISTRY } from './projectsData';
import {
  CAMPUS_PULSE_DATABASE_GROUPS,
  CAMPUS_PULSE_LIVE_URL,
  CAMPUS_PULSE_LOGO_SYMBOLISM,
  CAMPUS_PULSE_SECTIONS_INDEX,
  CAMPUS_PULSE_TECH_STACK,
  getCampusPulseLogoUrl,
} from './campusPulseData';
import { filterAndSearchProjects, getPublishedProjects } from '../utils/projectRegistry';

test('CampusPulse AI appears exactly once in published registry with upgraded metadata and live URL', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const matches = published.filter((item) => item.slug === 'campus-pulse-ai');

  assert.equal(matches.length, 1);
  const entry = matches[0];
  assert.equal(entry.title, 'CampusPulse AI');
  assert.equal(entry.subtitle, 'AI-Powered Smart College Management System');
  assert.equal(entry.projectTypeLabel, 'Academic Project');
  assert.equal(entry.links.liveUrl, 'https://campus-pulse-ai-smart-college-manag.vercel.app/');
  assert.equal(entry.coverAssetFileName, 'campus_pulse_ai_logo_ef4af003.jpeg');
  assert.ok(entry.categories.includes('Full Stack Development'));
  assert.ok(entry.categories.includes('UI/UX Design'));
  assert.ok(entry.categories.includes('Artificial Intelligence'));

  const searchHits = filterAndSearchProjects(published, {
    category: 'Full Stack Development',
    query: 'CampusPulse',
  });
  assert.equal(searchHits.length, 1);
  assert.equal(searchHits[0].id, 'campus-pulse-ai');
});

test('CampusPulse technology stack includes all 16 documented technologies and logo resolves cleanly', () => {
  assert.equal(CAMPUS_PULSE_TECH_STACK.length, 16);
  const expectedNames = [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'JavaScript',
    'HTML5',
    'CSS3',
    'REST APIs',
    'Gemini AI integration (optional)',
    'Socket.IO',
    'Three.js',
    'Framer Motion',
    'JWT Authentication',
    'Docker',
    'Vercel',
    'Render',
  ];
  assert.deepEqual(
    CAMPUS_PULSE_TECH_STACK.map((item) => item.name),
    expectedNames,
  );
  assert.equal(getCampusPulseLogoUrl(), '/assets/aistudio/campus_pulse_ai_logo_ef4af003.jpeg');
  assert.equal(CAMPUS_PULSE_LIVE_URL, 'https://campus-pulse-ai-smart-college-manag.vercel.app/');
});

test('CampusPulse case study documents all 22 numbered sections, 42 database collections, and 4-pillar logo concept', () => {
  assert.equal(CAMPUS_PULSE_SECTIONS_INDEX.length, 22);
  assert.deepEqual(
    CAMPUS_PULSE_SECTIONS_INDEX.map((sec) => sec.number),
    [
      '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11',
      '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22',
    ],
  );
  assert.equal(CAMPUS_PULSE_LOGO_SYMBOLISM.length, 4);

  const totalCollections = CAMPUS_PULSE_DATABASE_GROUPS.reduce(
    (sum, grp) => sum + grp.collections.length,
    0,
  );
  assert.equal(totalCollections, 42);
});

test('CampusPulse data & components never leak demo credentials, secret env values, or private URIs', () => {
  const checkedPaths = [
    resolve(process.cwd(), 'src/data/campusPulseData.ts'),
    resolve(process.cwd(), 'src/components/CampusPulseShowcaseCard.tsx'),
    resolve(process.cwd(), 'src/components/CampusPulseCaseStudyView.tsx'),
    resolve(process.cwd(), 'src/components/CampusPulseDevicePreview.tsx'),
  ];
  const forbiddenSecrets = [
    'Student@123',
    'Faculty@123',
    'Admin@123',
    'mongodb+srv://',
    'AIzaSy',
  ];

  for (const filePath of checkedPaths) {
    const content = readFileSync(filePath, 'utf8');
    for (const secret of forbiddenSecrets) {
      assert.equal(
        content.includes(secret),
        false,
        `Forbidden secret/credential substring "${secret}" found in ${filePath}`,
      );
    }
  }
});
