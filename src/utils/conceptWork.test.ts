import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONCEPT_WORK_ENTRIES,
  CONCEPT_WORK_META,
  resolveConceptWorkEntries,
} from '../data/conceptWorkData';

test('ten independent entries (8 dining concepts + 2 OMASRA videos) have unique slugs, hashes, copy structure, three skills, three role bullets, and no internal labels', () => {
  assert.equal(CONCEPT_WORK_ENTRIES.length, 10);
  assert.deepEqual(
    CONCEPT_WORK_ENTRIES.map((e) => e.slug),
    [
      'at-the-pass',
      'after-hours',
      'the-velvet-booth',
      'dinner-light',
      'the-roast-room',
      'home-craves-menu',
      'the-s-lounge-dining',
      'the-colony-and-co-cocktails',
      'omasra-at-the-waterline',
      'omasra-a-page-of-quiet',
    ],
  );
  assert.equal(CONCEPT_WORK_META.entryLabel, 'Self-initiated concept');
  assert.equal(CONCEPT_WORK_META.backLabel, 'Back to Concept Work');

  const uniqueLearnings = new Set<string>();
  const uniquePrimaryFiles = new Set<string>();
  const uniqueHashes = new Set<string>();

  for (const entry of CONCEPT_WORK_ENTRIES) {
    assert.equal(entry.skills.length, 3);
    assert.equal(entry.myRole.length, 3);
    assert.ok(entry.imageAlt.length > 20);
    assert.ok(entry.creativeHeadline.length > 0);
    assert.ok(entry.hook.length > 0);
    assert.ok(entry.theGoal.length > 0);
    assert.ok(entry.theIdea.length > 0);
    assert.ok(entry.toolInContext.length > 0);
    assert.ok(entry.whatILearnt.length > 0);
    assert.equal(uniqueLearnings.has(entry.whatILearnt), false);
    uniqueLearnings.add(entry.whatILearnt);

    assert.equal(uniquePrimaryFiles.has(entry.assetCandidates[0]), false);
    uniquePrimaryFiles.add(entry.assetCandidates[0]);

    if (entry.mediaType === 'video') {
      assert.ok(entry.videoUrl?.startsWith('/assets/aistudio/concepts/'));
      assert.ok(entry.videoWidth && entry.videoWidth > 0);
      assert.ok(entry.videoHeight && entry.videoHeight > 0);
      assert.ok(entry.contentHash && entry.contentHash.length === 64);
      assert.equal(uniqueHashes.has(entry.contentHash), false);
      uniqueHashes.add(entry.contentHash);
      if (entry.slug === 'omasra-at-the-waterline') {
        assert.equal(entry.layoutMode, 'widescreen-feature');
        assert.equal(entry.entryLabelOverride, 'Professional Brand Work');
        assert.equal(entry.isOmasraBrandEntry, true);
        assert.equal(entry.videoNumberLabel, 'Video 01 of 02');
        assert.equal(entry.videoWidth, 1920);
        assert.equal(entry.videoHeight, 818);
        assert.ok(entry.sourceCredit?.includes('Style ’n’ Scissors'));
        assert.equal(entry.editorialStrategy?.targetAudienceSegments.length, 5);
        assert.equal(entry.editorialStrategy?.visualElementsReasoning.length, 10);
        assert.equal(entry.editorialStrategy?.creditClarification.notCreditedFor.length, 6);
        assert.equal(entry.editorialStrategy?.socialContentStrategy.proposedFormats.length, 7);
      } else if (entry.slug === 'omasra-a-page-of-quiet') {
        assert.equal(entry.layoutMode, 'widescreen-feature');
        assert.equal(entry.entryLabelOverride, 'Professional Brand Work');
        assert.equal(entry.isOmasraBrandEntry, true);
        assert.equal(entry.videoNumberLabel, 'Video 02 of 02');
        assert.equal(entry.videoWidth, 1920);
        assert.equal(entry.videoHeight, 818);
        assert.equal(entry.editorialStrategy?.strategicObjectives?.length, 6);
        assert.equal(entry.editorialStrategy?.targetAudienceSegments.length, 6);
        assert.equal(entry.editorialStrategy?.visualElementsReasoning.length, 5);
        assert.equal(entry.editorialStrategy?.creditClarification.notCreditedFor.length, 7);
        assert.equal(entry.editorialStrategy?.socialContentStrategy.proposedFormats.length, 5);
        assert.equal(entry.editorialStrategy?.socialContentStrategy.alternativeHooks?.length, 4);
        assert.deepEqual(entry.editorialStrategy?.socialContentStrategy.sampleStoryPoll?.options, [
          'Reading a book',
          'Enjoying the silence',
        ]);
      } else {
        assert.ok(entry.sourceCredit?.includes('Source credit retained'));
      }
    } else {
      assert.ok(entry.toolInContext.includes('ChatGPT'));
    }

    const visibleText = JSON.stringify({
      title: entry.title,
      category: entry.category,
      skills: entry.skills,
      creativeHeadline: entry.creativeHeadline,
      hook: entry.hook,
      theGoal: entry.theGoal,
      theIdea: entry.theIdea,
      myRole: entry.myRole,
      toolInContext: entry.toolInContext,
      whatILearnt: entry.whatILearnt,
      sourceCredit: entry.sourceCredit ?? '',
      entryLabelOverride: entry.entryLabelOverride ?? '',
    }).toLowerCase();

    assert.equal(visibleText.includes('dummy work'), false);
    assert.equal(visibleText.includes('.webp'), false);
    assert.equal(visibleText.includes('.mp4'), false);
    assert.equal(visibleText.includes('whatsapp image'), false);
    assert.equal(visibleText.includes('whatsapp_video'), false);

    if (entry.isOmasraBrandEntry) {
      for (const forbidden of [
        'self-initiated',
        'mock project',
        'dummy work',
        'practice project',
        'fictional brand',
        'case study',
      ]) {
        assert.equal(
          visibleText.includes(forbidden),
          false,
          `Did not expect "${forbidden}" in ${entry.slug}`,
        );
      }
      if (entry.slug === 'omasra-a-page-of-quiet') {
        for (const medicalClaim of ['cures', 'heals', 'treats', 'asthma', 'allergy', 'respiratory cure']) {
          assert.equal(
            visibleText.includes(medicalClaim),
            false,
            `Did not expect medical claim "${medicalClaim}" in Salt Therapy copy`,
          );
        }
      }
    }
  }
});

test('resolveConceptWorkEntries resolves all ten unique persistent assets, deduplicates by slug and contentHash, and skips missing entries', () => {
  const renamedVideoDuplicate = {
    ...CONCEPT_WORK_ENTRIES[7],
    slug: 'the-colony-duplicate-upload',
    title: 'The Colony Duplicate Upload',
    assetCandidates: ['duplicate-renamed.mp4', 'dup2.mp4', 'dup3.mp4'] as [string, string, string],
  };
  const withDuplicates = [
    ...CONCEPT_WORK_ENTRIES,
    CONCEPT_WORK_ENTRIES[0],
    renamedVideoDuplicate,
  ];
  const allResolved = resolveConceptWorkEntries(withDuplicates, (candidates) => ({
    fileName: candidates[0] ?? '',
    url: null,
    available: false,
  }));
  assert.equal(allResolved.availableEntries.length, 10);
  assert.equal(allResolved.missingEntries.length, 0);
  assert.equal(allResolved.duplicateEntries.length, 2);
  assert.deepEqual(
    allResolved.duplicateEntries.map((d) => d.slug),
    ['at-the-pass', 'the-colony-duplicate-upload'],
  );
  assert.equal(new Set(allResolved.availableEntries.map((e) => e.slug)).size, 10);
  assert.deepEqual(
    allResolved.availableEntries.map((e) =>
      e.mediaType === 'video' ? e.videoUrl : e.imageUrl,
    ),
    [
      '/assets/aistudio/1_bd55addd.jpeg',
      '/assets/aistudio/Cinematic_Style___Mood_ee6161a0.jpg',
      '/assets/aistudio/COVE_FOOD_PHOTO_para_STUD_Recoleta_27a1df95.jpg',
      '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.27_PM_66680722.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.45_PM_02bf50ca.jpeg',
      '/assets/aistudio/concepts/home-craves-menu.mp4',
      '/assets/aistudio/concepts/the-s-lounge-dining.mp4',
      '/assets/aistudio/concepts/the-colony-and-co-cocktails.mp4',
      '/assets/aistudio/concepts/omasra-at-the-waterline.mp4',
      '/assets/aistudio/concepts/omasra-a-page-of-quiet.mp4',
    ],
  );

  const withoutUrls = CONCEPT_WORK_ENTRIES.map(
    ({ imageUrl: _ignoredImg, videoUrl: _ignoredVid, ...rest }) => rest,
  );
  const noneAvailable = resolveConceptWorkEntries(withoutUrls, (candidates) => ({
    fileName: candidates[0] ?? '',
    url: null,
    available: false,
  }));
  assert.equal(noneAvailable.availableEntries.length, 0);
  assert.equal(noneAvailable.missingEntries.length, 10);
});
