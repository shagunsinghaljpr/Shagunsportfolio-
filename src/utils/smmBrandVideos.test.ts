import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  SMM_BRAND_VIDEOS_ITEMS,
  SMM_BRAND_VIDEOS_SERIES,
  SMM_SERIES_BRAND_PROJECTS,
  getSmmBrandProjectVideos,
  resolveSmmBrandVideo,
} from '../data/smmBrandVideosSeries';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import {
  SMM_BATCH2_SAMPLE_DISCLOSURE,
  SMM_SAMPLE_BADGE_LABEL,
  SMM_SAMPLE_DISCLOSURE,
  computeSmmActionRate,
  computeSmmEngagementRate,
  computeSmmPer1000Rate,
  computeSmmSaveRate,
  deriveSmmSampleMetrics,
  getSeriesProgressSummary,
  resolveUniqueSeriesVideos,
  validateSmmSampleCounts,
} from './smmBrandVideos';

test('Shagun · SMM Brand Videos · 12 series tracks ten unique verified videos (7 previous + 3 new) with byte-identical hashes on disk', () => {
  const summary = getSeriesProgressSummary(SMM_BRAND_VIDEOS_SERIES);
  assert.equal(summary.seriesTitle, 'Shagun · SMM Brand Videos · 12');
  assert.equal(summary.plannedTotal, 12);
  assert.equal(summary.previouslyTrackedInRepo, 7);
  assert.equal(summary.previousBatchesCount, 7);
  assert.equal(summary.newlyAddedCount, 3);
  assert.equal(summary.uniquePlayableCount, 10);
  assert.equal(summary.remainingToTwelve, 2);

  const hashes = new Set<string>();
  for (const item of SMM_BRAND_VIDEOS_ITEMS) {
    const absFile = path.join(process.cwd(), 'public', item.assetPath.replace(/^\/+/, ''));
    assert.equal(fs.existsSync(absFile), true, `Expected video asset to exist at ${absFile}`);
    const fileHash = crypto.createHash('sha256').update(fs.readFileSync(absFile)).digest('hex');
    assert.equal(fileHash, item.contentHash, `SHA-256 mismatch for ${item.slug}`);
    assert.equal(hashes.has(fileHash), false, `Duplicate content hash found across ${item.slug}`);
    hashes.add(fileHash);
  }
  assert.equal(hashes.size, 10);
});

test('deduplication rejects duplicate content hashes (including repeat uploads) and duplicate slugs cleanly', () => {
  const duplicateHashEntry = {
    ...SMM_BRAND_VIDEOS_ITEMS[9],
    slug: 'room-for-a-turn-1',
    assetPath: '/assets/aistudio/Video-570_b815ec76.mp4',
  };
  const duplicateSlugEntry = {
    ...SMM_BRAND_VIDEOS_ITEMS[0],
    contentHash: 'ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
  };

  const resolved = resolveUniqueSeriesVideos([
    ...SMM_BRAND_VIDEOS_ITEMS,
    duplicateHashEntry,
    duplicateSlugEntry,
  ]);
  assert.equal(resolved.uniqueVideos.length, 10);
  assert.deepEqual(resolved.skippedDuplicates, [
    { slug: 'room-for-a-turn-1', reason: 'duplicate_hash' },
    { slug: 'a-shade-in-the-dark', reason: 'duplicate_slug' },
  ]);
});

test('unresolved brand videos (Video-461 & Video-791) have zero placeholder records in registry or series', () => {
  const combinedSeries = JSON.stringify(SMM_BRAND_VIDEOS_ITEMS).toLowerCase();
  const combinedProjects = JSON.stringify(PROJECTS_REGISTRY).toLowerCase();

  for (const forbidden of [
    'stripes or sunshine',
    'stripes-or-sunshine',
    'saree brand',
    '693ee88e',
    'video-461',
    'plus-one',
    'the plus-one vote',
    'brand for 791',
    '01abaf2c',
    'video-791',
    'room for a turn (1)',
  ]) {
    assert.equal(combinedSeries.includes(forbidden), false, `Unexpected unresolved/forbidden text ${forbidden}`);
    assert.equal(combinedProjects.includes(forbidden), false, `Unexpected unresolved/forbidden text ${forbidden}`);
  }
});

test('brand folder organization, ordered multi-video structure, exact copy, preserved credits, and forbidden text checks pass', () => {
  const sonatura = resolveSmmBrandVideo('sonatura', 'a-shade-in-the-dark');
  assert.ok(sonatura);
  assert.equal(sonatura.aspectRatio, '9:16');
  assert.equal(sonatura.width, 720);
  assert.equal(sonatura.height, 1280);

  const sanaVideos = getSmmBrandProjectVideos('sana-barreja');
  assert.deepEqual(
    sanaVideos.map((v) => v.slug),
    ['before-the-first-twirl', 'pleat-by-pleat'],
  );
  assert.equal(getSmmBrandProjectVideos('ahalya').length, 0);

  const koasheeVideos = getSmmBrandProjectVideos('koashee-by-shubhitaa');
  assert.deepEqual(
    koasheeVideos.map((v) => v.slug),
    ['blush-in-motion', 'a-second-look-at-the-flowers', 'the-colour-you-remember'],
  );

  const colourRemember = resolveSmmBrandVideo('koashee-by-shubhitaa', 'the-colour-you-remember');
  assert.ok(colourRemember);
  assert.equal(colourRemember.title, 'The Colour You Remember');
  assert.equal(
    colourRemember.hook,
    'The first dress comes back at the end. Which colour stayed with you?',
  );
  assert.deepEqual(colourRemember.focus, [
    'Fashion Copywriting',
    'Audience Insight',
    'Story Planning',
  ]);
  assert.equal(colourRemember.aspectRatio, '9:16');
  assert.equal(colourRemember.width, 720);
  assert.equal(colourRemember.height, 1280);
  assert.ok(colourRemember.assetPath.startsWith('/assets/aistudio/koashee-by-shubhitaa/'));

  const shanti = resolveSmmBrandVideo('shanti', 'inside-the-carved-box');
  assert.ok(shanti);
  assert.equal(shanti.aspectRatio, '4:5');

  const amitVideos = getSmmBrandProjectVideos('amit-aggarwal');
  assert.deepEqual(
    amitVideos.map((v) => v.slug),
    ['follow-the-lines', 'the-sketch-inside-the-box', 'room-for-a-turn'],
  );
  assert.equal(getSmmBrandProjectVideos('supernova').length, 0);

  const sketch = resolveSmmBrandVideo('amit-aggarwal', 'the-sketch-inside-the-box');
  assert.ok(sketch);
  assert.equal(sketch.brandName, 'AMIT AGGARWAL');
  assert.equal(sketch.collectionContext, 'SUPERNOVA');
  assert.equal(sketch.title, 'The Sketch Inside the Box');
  assert.equal(sketch.aspectRatio, '4:5');
  assert.equal(sketch.width, 720);
  assert.equal(sketch.height, 900);
  assert.equal(sketch.originalVideoCredit, 'TANYA KHANNA FOR AMIT AGGARWAL');
  assert.ok(sketch.productionCreditNote.includes('SUPERNOVA / AMIT AGGARWAL COUTURE'));
  assert.deepEqual(sketch.focus, [
    'Editorial Storytelling',
    'Content Sequencing',
    'Caption Writing',
  ]);
  assert.ok(sketch.assetPath.startsWith('/assets/aistudio/amit-aggarwal/'));

  const room = resolveSmmBrandVideo('amit-aggarwal', 'room-for-a-turn');
  assert.ok(room);
  assert.equal(room.brandName, 'AMIT AGGARWAL');
  assert.equal(room.collectionContext, 'SUPERNOVA');
  assert.equal(room.title, 'Room for a Turn');
  assert.equal(room.aspectRatio, '9:16');
  assert.equal(room.width, 720);
  assert.equal(room.height, 1280);
  assert.ok(room.productionCreditNote.includes('SUPERNOVA / AMIT AGGARWAL COUTURE'));
  assert.deepEqual(room.focus, [
    'Retail Storytelling',
    'Local Audience Strategy',
    'Call-to-Action Writing',
  ]);
  assert.ok(room.assetPath.startsWith('/assets/aistudio/amit-aggarwal/'));

  for (const item of SMM_BRAND_VIDEOS_ITEMS) {
    assert.equal(item.creditLine, 'Social Media Management — Shagun Singhal');
    assert.equal(item.focus.length, 3);
    const visibleCopy = [
      item.title,
      item.hook,
      item.focus.join(' '),
      item.socialStrategy,
      item.proposedFollowUp,
      item.takeaway,
      item.goal ?? '',
      item.idea ?? '',
      (item.approachBullets ?? []).join(' '),
      item.whatILearnt ?? '',
    ]
      .join(' ')
      .toLowerCase();

    for (const forbidden of [
      'concept work',
      'dummy',
      'mock project',
      'self-initiated concept',
      'practice project',
      'fictional brand',
      'case study',
      '.mp4',
      '720',
      '1280',
      'video-115',
      'video-135',
      'video-394',
      'video-248',
      'video-255',
      'video-441',
      'video-461',
      'video-570',
      'video-598',
      'video-680',
      'video-791',
      'video-40',
      'b815ec76',
      '15726914',
      '11427961',
      '01abaf2c',
    ]) {
      assert.equal(
        visibleCopy.includes(forbidden),
        false,
        `Did not expect "${forbidden}" in visible copy of ${item.slug}`,
      );
    }
  }

  for (const meta of Object.values(SMM_SERIES_BRAND_PROJECTS)) {
    const metaText = `${meta.brandName} ${meta.subtitle} ${meta.shortDescription} ${meta.overview}`.toLowerCase();
    for (const forbidden of [
      'dummy',
      'mock project',
      'self-initiated',
      'practice project',
      'fictional brand',
      'concept work',
      'case study',
    ]) {
      assert.equal(metaText.includes(forbidden), false, `Forbidden label ${forbidden} in ${meta.brandSlug}`);
    }
  }
});

test('How I’d measure this post figures compute exact rates, per-1000 metrics, disclosures, and sample math across all 10 verified clips', () => {
  assert.equal(
    computeSmmEngagementRate({ likes: 10, comments: 5, saves: 5, shares: 5, reach: 0 }),
    null,
  );
  assert.equal(computeSmmSaveRate({ saves: 5, reach: 0 }), null);
  assert.equal(computeSmmActionRate(10, 0), null);
  assert.equal(computeSmmPer1000Rate(10, 0), null);

  const expected = [
    {
      slug: 'a-shade-in-the-dark',
      disclosure: SMM_SAMPLE_DISCLOSURE,
      showGroupedRates: false,
      reelEr: 5.0,
      reelSr: 0.8,
      carEr: 5.5,
      carSr: 2.0,
    },
    {
      slug: 'before-the-first-twirl',
      disclosure: SMM_SAMPLE_DISCLOSURE,
      showGroupedRates: false,
      reelEr: 6.0,
      reelSr: 1.3,
      carEr: 5.5,
      carSr: 1.875,
    },
    {
      slug: 'pleat-by-pleat',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      reelEr: 6.0,
      reelSr: 1.25,
      reelCommentsPer1k: 5.83,
      reelSavesPer1k: 12.5,
      reelVisitRate: 1.92,
      carEr: 5.5,
      carSr: 1.9,
      carCommentsPer1k: 3.5,
      carSavesPer1k: 19.0,
      carVisitRate: 1.8,
      hashtags: ['#SanaBarreja', '#FestiveWear'],
    },
    {
      slug: 'blush-in-motion',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      reelEr: 5.5,
      reelSr: 1.2,
      reelCommentsPer1k: 3.0,
      reelSavesPer1k: 12.0,
      reelVisitRate: 2.1,
      carEr: 6.0,
      carSr: 2.4,
      carCommentsPer1k: 2.5,
      carSavesPer1k: 24.0,
      carVisitRate: 1.8,
      hashtags: ['#OccasionWear', '#BlushPink'],
      expectSharedObs: true,
    },
    {
      slug: 'a-second-look-at-the-flowers',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      reelEr: 6.2,
      reelSr: 1.6,
      reelCommentsPer1k: 6.8,
      reelSavesPer1k: 16.0,
      reelVisitRate: 1.8,
      carEr: 5.8,
      carSr: 2.3,
      carCommentsPer1k: 4.5,
      carSavesPer1k: 23.0,
      carVisitRate: 1.6,
      hashtags: ['#FloralEmbroidery', '#FestiveStyling'],
      expectSharedObs: true,
    },
    {
      slug: 'the-colour-you-remember',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      primaryActionMetric: 'comments' as const,
      reelEr: 6.0,
      reelSr: 1.2,
      reelCommentsPer1k: 7.0,
      reelSavesPer1k: 12.0,
      reelVisitRate: 1.8,
      carEr: 5.6,
      carSr: 2.0,
      carCommentsPer1k: 2.8,
      carSavesPer1k: 20.0,
      carVisitRate: 1.6,
      hashtags: ['#Koashee', '#ColourInFashion'],
    },
    {
      slug: 'inside-the-carved-box',
      disclosure: SMM_SAMPLE_DISCLOSURE,
      showGroupedRates: false,
      reelEr: 5.0,
      reelSr: 0.8,
      carEr: 5.6,
      carSr: 2.0,
    },
    {
      slug: 'follow-the-lines',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      reelEr: 6.2,
      reelSr: 2.0,
      reelCommentsPer1k: 2.67,
      reelSavesPer1k: 20.0,
      reelVisitRate: 1.2,
      carEr: 6.4,
      carSr: 2.9,
      carCommentsPer1k: 2.0,
      carSavesPer1k: 29.0,
      carVisitRate: 1.3,
      hashtags: ['#AmitAggarwal', '#CoutureDetails'],
    },
    {
      slug: 'the-sketch-inside-the-box',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      primaryActionMetric: 'saves' as const,
      reelEr: 6.2,
      reelSr: 2.15,
      reelCommentsPer1k: 3.25,
      reelSavesPer1k: 21.5,
      reelVisitRate: 2.0,
      carEr: 6.6,
      carSr: 3.2,
      carCommentsPer1k: 2.33,
      carSavesPer1k: 32.0,
      carVisitRate: 1.9,
      hashtags: ['#AmitAggarwal', '#CoutureDetails'],
    },
    {
      slug: 'room-for-a-turn',
      disclosure: SMM_BATCH2_SAMPLE_DISCLOSURE,
      showGroupedRates: true,
      primaryActionMetric: 'profileVisits' as const,
      reelEr: 6.0,
      reelSr: 1.15,
      reelCommentsPer1k: 3.0,
      reelSavesPer1k: 11.5,
      reelVisitRate: 2.5,
      carEr: 6.0,
      carSr: 2.1,
      carCommentsPer1k: 2.0,
      carSavesPer1k: 21.0,
      carVisitRate: 1.6,
      hashtags: ['#AmitAggarwal', '#Colaba'],
    },
  ];

  for (const exp of expected) {
    const video = SMM_BRAND_VIDEOS_ITEMS.find((v) => v.slug === exp.slug);
    assert.ok(video);
    assert.equal(video.measurement.badgeLabel, SMM_SAMPLE_BADGE_LABEL);
    assert.equal(video.measurement.disclosureStatement, exp.disclosure);
    assert.equal(Boolean(video.measurement.showGroupedRatesComparison), exp.showGroupedRates);
    if ('primaryActionMetric' in exp && exp.primaryActionMetric) {
      assert.equal(video.measurement.primaryActionMetric, exp.primaryActionMetric);
    }
    assert.deepEqual(validateSmmSampleCounts(video.measurement.reel), []);
    assert.deepEqual(validateSmmSampleCounts(video.measurement.carousel), []);

    const reelDerived = deriveSmmSampleMetrics(video.measurement.reel);
    const carouselDerived = deriveSmmSampleMetrics(video.measurement.carousel);
    assert.equal(Number(reelDerived.engagementRatePct?.toFixed(2)), exp.reelEr);
    assert.equal(Number(reelDerived.saveRatePct?.toFixed(2)), exp.reelSr);
    assert.equal(Number(carouselDerived.engagementRatePct?.toFixed(2)), exp.carEr);
    assert.equal(Number(carouselDerived.saveRatePct?.toFixed(3)), exp.carSr);

    if (exp.showGroupedRates) {
      assert.equal(Number(reelDerived.commentsPer1k?.toFixed(2)), exp.reelCommentsPer1k);
      assert.equal(Number(reelDerived.savesPer1k?.toFixed(2)), exp.reelSavesPer1k);
      assert.equal(Number(reelDerived.profileVisitRatePct?.toFixed(2)), exp.reelVisitRate);
      assert.equal(Number(carouselDerived.commentsPer1k?.toFixed(2)), exp.carCommentsPer1k);
      assert.equal(Number(carouselDerived.savesPer1k?.toFixed(2)), exp.carSavesPer1k);
      assert.equal(Number(carouselDerived.profileVisitRatePct?.toFixed(2)), exp.carVisitRate);
      assert.deepEqual(video.measurement.optimisationPlan.trialSlotsIst, [
        '1:00 PM IST (trial slot only)',
        '8:00 PM IST (trial slot only)',
      ]);
      assert.deepEqual(video.measurement.optimisationPlan.hashtags, exp.hashtags);
      assert.ok(video.measurement.formatAndAudienceAnalysis);
      assert.ok(video.measurement.creativeStrengthAndGap);
      assert.ok(video.measurement.exampleViewerQuestionReply);
      assert.ok(video.measurement.exampleFollowUpIdea);
    }

    if (exp.expectSharedObs) {
      const obs = video.measurement.sharedBrandObservation ?? '';
      assert.ok(obs.includes('Blush in Motion'));
      assert.ok(obs.includes('A Second Look at the Flowers'));
      assert.ok(!obs.toLowerCase().includes('actual best performer') || obs.includes('rather than representing an actual best performer'));
    }

    const optText = [
      video.measurement.whatIdTestNext,
      video.measurement.optimisationPlan.singleVariableRule,
      video.measurement.optimisationPlan.trialSlotsIst.join(' '),
      video.measurement.optimisationPlan.commentApproach,
    ]
      .join(' ')
      .toLowerCase();
    assert.equal(optText.includes('optimal'), false, `Must not call slots optimal in ${exp.slug}`);
    assert.equal(optText.includes('best time'), false, `Must not claim best time in ${exp.slug}`);
    assert.ok(optText.includes('ist'));
  }
});
