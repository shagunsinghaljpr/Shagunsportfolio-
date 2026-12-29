import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATES_REGISTRY,
  filterCertificatesByCategory,
  getActiveCertifications,
  getAvailableCertificateCategories,
  HIDDEN_CERTIFICATE_REASONS,
} from '../data/certificatesData';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import {
  EDUCATION_RECORDS,
  findProjectsForSkill,
  SKILLS_BY_DISCIPLINE,
} from '../data/skillsToolsData';
import { getPublishedProjects } from './projectRegistry';

test('EDUCATION_RECORDS and SKILLS_BY_DISCIPLINE hold accurate Section 14–15 data without fake scores', () => {
  assert.equal(EDUCATION_RECORDS.length, 3);
  assert.ok(EDUCATION_RECORDS.some((r) => r.status === 'Currently Pursuing' && r.degree.includes('MCA')));
  assert.ok(EDUCATION_RECORDS.some((r) => r.status === 'Completed' && r.degree.includes('BCA')));
  assert.ok(
    EDUCATION_RECORDS.some(
      (r) => r.status === 'Completed' && r.degree.includes('Graphic Design and Digital Marketing'),
    ),
  );

  assert.equal(SKILLS_BY_DISCIPLINE.length, 5);
  const allSkills = SKILLS_BY_DISCIPLINE.flatMap((g) => g.skills);
  assert.ok(allSkills.some((s) => s.proficiencyStage === 'Confident Core'));
  assert.ok(allSkills.some((s) => s.proficiencyStage === 'Exploring & Applying'));
});

test('findProjectsForSkill matches interactive skills to published portfolio case studies only', () => {
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const photoshopSkill = SKILLS_BY_DISCIPLINE.find((g) => g.id === 'graphic-design')?.skills.find(
    (s) => s.id === 'photoshop',
  );
  assert.ok(photoshopSkill, 'Expected Photoshop skill definition');

  const publishedMatches = findProjectsForSkill(published, photoshopSkill);
  assert.deepEqual(
    publishedMatches.map((p) => p.slug),
    [
      'image-editing',
      'the-beige-edit-2025-aesthetic-shift',
      'hangrr-india',
      'vilasa-jaipur',
      'zero-wood-homes',
      'aurana-luxury-beauty',
      'meeoow-club',
      'adobe-photoshop-portfolio',
    ],
  );

  const rawPhotoshopMatches = findProjectsForSkill(PROJECTS_REGISTRY, photoshopSkill);
  assert.ok(rawPhotoshopMatches.some((p) => p.slug === 'hangrr-india'));
  assert.ok(rawPhotoshopMatches.some((p) => p.slug === 'pav-bhaji-food-campaign'));
  assert.equal(rawPhotoshopMatches.some((p) => p.slug === 'lyef-meta-rebalance'), false);

  const reactSkill = SKILLS_BY_DISCIPLINE.find((g) => g.id === 'development')?.skills.find(
    (s) => s.id === 'react',
  );
  assert.ok(reactSkill, 'Expected React skill definition');
  assert.equal(findProjectsForSkill(published, reactSkill).length, 1);
  assert.equal(findProjectsForSkill(published, reactSkill)[0].slug, 'campus-pulse-ai');

  const rawMatches = findProjectsForSkill(PROJECTS_REGISTRY, reactSkill);
  assert.ok(rawMatches.some((p) => p.slug === 'personal-portfolio-social-edit'));
  assert.ok(rawMatches.some((p) => p.slug === 'nexora-ecommerce'));
});

test('certificates helpers omit empty categories and avoid fabricated credential IDs', () => {
  const available = getAvailableCertificateCategories(CERTIFICATES_REGISTRY);
  assert.equal(available[0], 'All Credentials');
  assert.ok(available.includes('Digital Marketing'));
  assert.ok(available.includes('Web Development'));
  assert.ok(available.includes('SEO'));
  assert.ok(available.includes('Lead Generation'));
  assert.equal(available.includes('Other Achievements'), true);

  const webCerts = filterCertificatesByCategory(CERTIFICATES_REGISTRY, 'Web Development');
  assert.equal(webCerts.length, 1);
  assert.equal(webCerts[0].id, 'bachelor-computer-applications');
  assert.equal(webCerts[0].credentialId, null);

  const pastCerts = CERTIFICATES_REGISTRY.filter((c) => c.isPast);
  assert.equal(pastCerts.length, 9);
  assert.ok(pastCerts.some((c) => c.issuer === 'HubSpot Academy'));
  assert.ok(pastCerts.some((c) => c.issuer === 'Semrush Academy'));
});

test('getActiveCertifications returns only valid non-duplicate credentials while preserving all 23 source records', () => {
  assert.equal(CERTIFICATES_REGISTRY.length, 23);
  const active = getActiveCertifications(CERTIFICATES_REGISTRY);
  assert.deepEqual(
    active.map((c) => c.id),
    [
      'tgc-graphic-pro-digital-marketing',
      'business-analytics-excel-simplilearn',
      'bachelor-computer-applications',
      'mca-mern-specialization',
    ],
  );
  assert.equal(Object.keys(HIDDEN_CERTIFICATE_REASONS).length, 19);
  assert.equal(active.length + Object.keys(HIDDEN_CERTIFICATE_REASONS).length, 23);
  for (const cert of active) {
    assert.equal(cert.isPast ?? false, false);
    assert.notEqual(cert.status, 'expired');
  }
});
