import {
  SMM_BATCH2_SAMPLE_DISCLOSURE,
  SMM_SAMPLE_BADGE_LABEL,
  SMM_SAMPLE_DISCLOSURE,
  findBrandSeriesVideo,
  getBrandSeriesVideos,
  type SmmBrandProjectMeta,
  type SmmBrandSlug,
  type SmmBrandVideoEntry,
  type SmmVideoSeriesRegistry,
} from '../utils/smmBrandVideos';

export const SMM_SERIES_BRAND_PROJECTS: Record<SmmBrandSlug, SmmBrandProjectMeta> = {
  sonatura: {
    brandSlug: 'sonatura',
    brandName: 'SONATURA',
    subtitle: 'Beauty · Lipstick Collection · Social Media Manager',
    industry: 'Beauty & Cosmetics',
    shortDescription:
      'Professional Social Media Management portfolio work for SONATURA — spotlighting product storytelling, hook writing, and reveal-based audience engagement.',
    overview:
      'Professional Social Media Management work for SONATURA lipstick collection, pairing light-reveal product motion with two-step shade-guessing and daylight Story follow-ups.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'Social media strategy, hook framing, and post copy by Shagun Singhal. Original video filmed, edited, produced, and directed by SONATURA / its production team; original credits preserved.',
    aspectRatioHint: '9:16',
    skills: ['Product Storytelling', 'Hook Writing', 'Audience Engagement'],
  },
  'sana-barreja': {
    brandSlug: 'sana-barreja',
    brandName: 'Sana Barreja',
    subtitle: 'Festive Fashion · Artisanal Couture · Social Media Manager',
    industry: 'Luxury Festive Fashion',
    shortDescription:
      'Professional Social Media Management portfolio work for Sana Barreja — highlighting hand-embroidered details, tassel craft, and save-worthy festive planning copy.',
    overview:
      'Professional Social Media Management work for Sana Barreja (including archival reel work from the Ahalya Festive 2022 collection), built around artisan handwork before the full silhouette reveal.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'Social media strategy, behind-the-scenes framing, and follow-up planning by Shagun Singhal. Original videos filmed, edited, produced, and directed by Sana Barreja / its production team; original credits preserved.',
    aspectRatioHint: '9:16',
    skills: ['Behind-the-Scenes Storytelling', 'Content Sequencing', 'Audience Engagement'],
  },
  'koashee-by-shubhitaa': {
    brandSlug: 'koashee-by-shubhitaa',
    brandName: 'KOASHEÉ by Shubhitaa',
    subtitle: 'Festive & Occasion Wear · Social Media Manager',
    industry: 'Festive & Occasion Wear',
    shortDescription:
      'Professional Social Media Management portfolio work for KOASHEÉ by Shubhitaa — spotlighting belted drape movement, floral embroidery from hem to collar, and colour-recall storytelling.',
    overview:
      'Professional Social Media Management work for KOASHEÉ by Shubhitaa across three festive and occasion looks, framing walk movement, floral close-ups, and rapid shade transitions for online wardrobe planners.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'Social media strategy, hook writing, and community follow-up planning by Shagun Singhal. Original videos filmed, edited, produced, and directed by KOASHEÉ by Shubhitaa / its production team; original credits preserved.',
    aspectRatioHint: '9:16',
    skills: ['Product Storytelling', 'Hook Writing', 'Fashion Copywriting'],
  },
  shanti: {
    brandSlug: 'shanti',
    brandName: 'SHANTI',
    subtitle: 'Textiles · Woven Stories • Banaras · Social Media Manager',
    industry: 'Heritage Textiles & Craft',
    shortDescription:
      'Professional Social Media Management portfolio work for SHANTI (Woven Stories • Banaras) — connecting heirloom unboxing gestures with community-led textile storytelling.',
    overview:
      'Professional Social Media Management work for SHANTI (Woven Stories • Banaras), presented in its original 4:5 vertical frame with tactile box-unfolding storytelling and wardrobe-memory community prompts.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'Social media strategy, caption angle, and community prompt planning by Shagun Singhal. Original video filmed, edited, produced, and directed by SHANTI / its production team; original credits preserved.',
    aspectRatioHint: '4:5',
    skills: ['Brand Storytelling', 'Caption Writing', 'Community Engagement'],
  },
  'amit-aggarwal': {
    brandSlug: 'amit-aggarwal',
    brandName: 'AMIT AGGARWAL',
    subtitle: 'Couture · SUPERNOVA · Social Media Manager',
    industry: 'Couture & Experimental Fashion',
    shortDescription:
      'Professional Social Media Management portfolio work for AMIT AGGARWAL — highlighting SUPERNOVA metallic line movement, couture sketch-to-pleat craft, and Colaba flagship discovery.',
    overview:
      'Professional Social Media Management work for AMIT AGGARWAL (including the SUPERNOVA collection), spanning architectural rib sequences, couture sketch-to-garment storytelling, and store-focused gown movement.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'Social media strategy, hook writing, and community follow-up planning by Shagun Singhal. Original videos filmed, edited, produced, and directed by AMIT AGGARWAL / its production team; all original talent and collection credits are preserved.',
    aspectRatioHint: '9:16',
    skills: ['Visual Storytelling', 'Editorial Storytelling', 'Retail Storytelling'],
  },
};

export const SMM_BRAND_VIDEOS_ITEMS: SmmBrandVideoEntry[] = [
  {
    id: 'sonatura-a-shade-in-the-dark',
    slug: 'a-shade-in-the-dark',
    brandSlug: 'sonatura',
    brandName: 'SONATURA',
    brandTagline: 'Beauty · Lipstick collection',
    industry: 'Beauty & Cosmetics',
    batchLabel: 'Batch 01 (Verified Upload)',
    contentHash: '77c2429bc80795f0a758d8885757eead5446b322c4e6ced53838d72cd8c823ac',
    assetPath: '/assets/aistudio/sonatura/a-shade-in-the-dark.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 31.16,
    title: 'A Shade in the Dark',
    hook: 'You see the case before you see the colour. Which shade did you imagine?',
    focus: ['Product Storytelling', 'Hook Writing', 'Audience Engagement'],
    socialStrategy:
      'A thin line of light traces the case before the full range comes into view. I’d give beauty shoppers a reason to watch twice by asking them to pick a shade on the reveal and see if it matches their first guess.',
    proposedFollowUp:
      'I’d run a two-shade Story poll, then ask what viewers want to see in daylight.',
    takeaway: 'A question asked before the reveal gives people something specific to look for.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not film, edit, produce or direct this video. All original SONATURA brand and production credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 4000,
        impressions: 5200,
        likes: 136,
        comments: 12,
        saves: 32,
        shares: 20,
        profileVisits: 80,
        netFollows: 12,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 3000,
        impressions: 3900,
        likes: 88,
        comments: 8,
        saves: 60,
        shares: 9,
        profileVisits: 54,
        netFollows: 7,
      },
      tradeOffSummary:
        'In this illustrative scenario, the Proposed Reel scenario reaches more accounts (4,000 vs 3,000) and generates higher profile visits (80 vs 54), whereas the Hypothetical Carousel alternative achieves a higher engagement rate (5.5% vs 5.0%) and more than double the save rate (2.0% vs 0.8%) as shoppers pause to bookmark specific shades.',
      whatIdTestNext:
        'I’d test whether opening on two lip swatches beside the engraved SONATURA tube, rather than a solo silhouette in darkness, increases early saves while keeping replay curiosity intact.',
      optimisationPlan: {
        singleVariableRule:
          'Test one variable at a time across consecutive posts—first comparing the opening silhouette hook against an immediate shade-swatch opener while holding audio and caption length steady.',
        trialSlotsIst: [
          '7:30 PM – 8:30 PM IST (weekday evening trial window)',
          '1:00 PM – 2:00 PM IST (weekend afternoon trial window)',
        ],
        hashtags: [
          '#SonaturaBeauty',
          '#LipstickShadeEdit',
          '#BeautyStorytelling',
          '#DailyLipColour',
          '#IndianBeautyBrands',
        ],
        commentApproach:
          'If viewers name a guessed shade or ask about undertone, I’d reply with helpful daylight shade notes and save common undertone requests to plan a natural-light follow-up.',
      },
    },
  },
  {
    id: 'sana-barreja-before-the-first-twirl',
    slug: 'before-the-first-twirl',
    brandSlug: 'sana-barreja',
    brandName: 'Sana Barreja',
    brandTagline: 'Ahalya · Festive 2022 Collection',
    industry: 'Festive Fashion',
    collectionContext: 'Ahalya · Festive 2022 (archival collection identifier within Sana Barreja)',
    batchLabel: 'Batch 01 (Verified Upload)',
    contentHash: '9c9e43d83e3287595c40eadaf10fd15a7e20562c3eaeef8901ecd1193c5230ab',
    assetPath: '/assets/aistudio/sana-barreja/before-the-first-twirl.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 50.92,
    title: 'Before the First Twirl',
    hook: 'How many hands does it take to finish a lehenga?',
    focus: ['Behind-the-Scenes Storytelling', 'Content Planning', 'Audience Insight'],
    socialStrategy:
      'The film follows hands working on tassels, embroidery and a purple border before pulling back to the finished lehenga. For someone saving festive looks, I’d use the caption to point out one detail they might miss in a full-length photograph.',
    proposedFollowUp:
      'I’d ask, “Which detail would you like to see up close, the tassels or the border?” The replies could guide a follow-up post.',
    takeaway: 'Showing the work first changes what the viewer notices in the finished outfit.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not film, edit, produce or direct this video. All original Sana Barreja brand and Ahalya · Festive 2022 collection credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 5000,
        impressions: 6500,
        likes: 180,
        comments: 15,
        saves: 65,
        shares: 40,
        profileVisits: 95,
        netFollows: 15,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 4000,
        impressions: 5100,
        likes: 110,
        comments: 10,
        saves: 75,
        shares: 25,
        profileVisits: 68,
        netFollows: 9,
      },
      tradeOffSummary:
        'In this illustrative scenario, the Proposed Reel scenario leads in both reach (5,000 vs 4,000) and engagement rate (6.0% vs 5.5%) plus shares (40 vs 25) through atelier motion, while the Hypothetical Carousel alternative generates a higher save rate (1.9% vs 1.3%) from shoppers zooming into static border and tassel close-ups.',
      whatIdTestNext:
        'I’d test adding a brief text overlay calling out the artisan tassel step in the first three seconds versus keeping the clean atelier montage until the final reveal.',
      optimisationPlan: {
        singleVariableRule:
          'Isolate one variable at a time—comparing a craft-detail text hook against a question-led caption prompt while keeping music and post timing consistent.',
        trialSlotsIst: [
          '8:00 PM – 9:00 PM IST (evening festive browsing trial slot)',
          '12:30 PM – 1:30 PM IST (midday inspiration trial slot)',
        ],
        hashtags: [
          '#SanaBarreja',
          '#HandcraftedCouture',
          '#IndianFestiveWear',
          '#BehindTheSeam',
          '#ArtisanEmbroidery',
        ],
        commentApproach:
          'If followers reply choosing tassels or border embroidery, I’d respond with brief craft context and group the most requested detail into a dedicated close-up follow-up post.',
      },
    },
  },
  {
    id: 'sana-barreja-pleat-by-pleat',
    slug: 'pleat-by-pleat',
    brandSlug: 'sana-barreja',
    brandName: 'Sana Barreja',
    brandTagline: 'Ahalya · Festive 2022 Collection',
    industry: 'Festive Fashion',
    collectionContext: 'Ahalya · Festive 2022 (archival collection identifier within Sana Barreja)',
    batchLabel: 'Batch 02 (Verified Upload)',
    contentHash: 'a83dd29c11794a5c5748427a5dda41384cee9cc2ee594b07258fb2888cc07063',
    assetPath: '/assets/aistudio/sana-barreja/pleat-by-pleat.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 26.33,
    title: 'Pleat by Pleat',
    hook: 'Watch how a handful of yellow folds fills the frame.',
    focus: ['Fashion Storytelling', 'Content Sequencing', 'Audience Engagement'],
    socialStrategy:
      'The film moves from a blouse being fitted on a dress form to hands lining up yellow pleats. Then a cluster of tassels lands on the fabric. I’d build this post around the finishing touches and give anyone browsing festive looks a reason to pause on the details.',
    proposedFollowUp:
      'I’d ask, “Which would you like to see up close, the pleats or the tassels?” I’d use the Story poll to choose the next workshop detail to feature.',
    takeaway:
      'A second post from the same collection earns its place when it gives viewers a different detail to follow.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not film, edit, produce or direct this video. All original Sana Barreja brand and Ahalya · Festive 2022 collection credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 4800,
        impressions: 6100,
        likes: 164,
        comments: 28,
        saves: 60,
        shares: 36,
        profileVisits: 92,
        netFollows: 14,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 4000,
        impressions: 5000,
        likes: 110,
        comments: 14,
        saves: 76,
        shares: 20,
        profileVisits: 72,
        netFollows: 10,
      },
      showGroupedRatesComparison: true,
      tradeOffSummary:
        'In this fictional comparison, the Proposed Reel scenario leads on comments per 1,000 reached (5.8 vs 3.5) and engagement by reach (6.0% vs 5.5%), whereas the Hypothetical Carousel alternative generates higher saves per 1,000 reached (19.0 vs 12.5).',
      formatAndAudienceAnalysis:
        'The Reel leads on conversation in this example (5.8 comments per 1,000 reached vs 3.5), while the carousel could draw higher saves per 1,000 reached (19.0 vs 12.5) because a close-up carousel might give shoppers a static workshop reference to revisit.',
      creativeStrengthAndGap:
        'The yellow folds give the viewer a clear detail to follow through the workshop sequence, though the stitched label and finishing steps pass quickly.',
      whatIdTestNext:
        'I’d test “Which finishing touch would you show first?” against the current hook and use replies to plan a workshop close-up.',
      exampleViewerQuestionReply:
        '“Look closely at the third beat after the dress-form fitting—the hand-aligned yellow floral pleats and cluster of floral tassels tie the blouse and skirt together.”',
      exampleFollowUpIdea:
        'Publish a workshop Story poll matching a zoomed frame of the yellow pleats against the floral tassels to decide the next close-up frame.',
      optimisationPlan: {
        singleVariableRule:
          'Keep the creative edit and caption fixed during any timing test, and test one variable at a time when comparing hook wording separately.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#SanaBarreja', '#FestiveWear'],
        commentApproach:
          'If viewers mention wanting a closer look at the pleats or the tassels, I’d thank them for noticing the handwork and collect poll preferences to plan the next detail frame.',
      },
    },
  },
  {
    id: 'koashee-blush-in-motion',
    slug: 'blush-in-motion',
    brandSlug: 'koashee-by-shubhitaa',
    brandName: 'KOASHEÉ by Shubhitaa',
    brandTagline: 'Occasion & Festive Wear',
    industry: 'Festive & Occasion Wear',
    batchLabel: 'Batch 02 (Verified Upload)',
    contentHash: 'bcf79fd46b53e9525e74fe10f38e73a5769d28fbd4c7638c1042be961def6683',
    assetPath: '/assets/aistudio/koashee-by-shubhitaa/blush-in-motion.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 14.35,
    title: 'Blush in Motion',
    hook: 'Keep your eye on the belt. Now watch what moves around it.',
    focus: ['Product Storytelling', 'Hook Writing', 'Styling Content'],
    socialStrategy:
      'As the model turns, the belt holds the jacket close while the fabric below it sweeps across the floor. I’d use that contrast to answer a practical question for someone choosing an occasion outfit online. How will it move when I walk?',
    proposedFollowUp:
      'I’d pair a full-length still with a close-up of the belt in Stories and ask, “What helps you choose a look online, the walk or the close-up?”',
    takeaway:
      'A few steps can show how an outfit falls in a way a still photograph leaves to the imagination.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not film, edit, produce or direct this video. All original KOASHEÉ by Shubhitaa brand and production credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 6000,
        impressions: 7500,
        likes: 210,
        comments: 18,
        saves: 72,
        shares: 30,
        profileVisits: 126,
        netFollows: 18,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 4000,
        impressions: 5100,
        likes: 114,
        comments: 10,
        saves: 96,
        shares: 20,
        profileVisits: 72,
        netFollows: 10,
      },
      showGroupedRatesComparison: true,
      tradeOffSummary:
        'In this fictional comparison, the Proposed Reel scenario leads in reach (6,000 vs 4,000) and profile visit rate (2.1% vs 1.8%), while the Hypothetical Carousel alternative lifts engagement by reach (6.0% vs 5.5%) and doubles save rate (2.4% vs 1.2%).',
      formatAndAudienceAnalysis:
        'The Reel achieves higher reach and profile visit rate (2.1% vs 1.8%) in this example, while the carousel reaches a higher save rate (2.4% vs 1.2%); the walk could help someone picture the drape, while stills may be easier to save for outfit planning.',
      sharedBrandObservation:
        'In the sample, Blush in Motion leads on reach (6,000 vs 5,000) and profile visits (126 vs 90), while A Second Look at the Flowers leads on engagement rate (6.2% vs 5.5%) and comments (34 vs 18). Depending on whether a post is meant to drive discovery or spark close-up styling conversation, each option serves a different objective rather than representing an actual best performer.',
      creativeStrengthAndGap:
        'The turn shows how the belted silhouette moves across the floor, though some shoppers may want a longer pause to inspect the pearl belt.',
      whatIdTestNext:
        'I’d test a movement-led caption against “Save this for your next occasion look” and compare saves per 1,000 reached.',
      exampleViewerQuestionReply:
        '“The embroidered pearl belt anchors the blush jacket at the waist so the layered skirt flows freely underneath when walking or turning.”',
      exampleFollowUpIdea:
        'Pair a full-length silhouette frame with a macro belt crop in Stories and run a poll asking whether motion or detail photos help viewers decide first.',
      optimisationPlan: {
        singleVariableRule:
          'Keep the video cut and caption identical across timing slots, and test only one caption variable at a time when comparing save prompts.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#OccasionWear', '#BlushPink'],
        commentApproach:
          'If shoppers ask about the belt structure or fabric movement while walking, I’d share practical fit context and highlight close-up embroidery notes in Stories.',
      },
    },
  },
  {
    id: 'koashee-a-second-look-at-the-flowers',
    slug: 'a-second-look-at-the-flowers',
    brandSlug: 'koashee-by-shubhitaa',
    brandName: 'KOASHEÉ by Shubhitaa',
    brandTagline: 'Occasion & Festive Wear',
    industry: 'Festive & Occasion Wear',
    batchLabel: 'Batch 02 (Verified Upload)',
    contentHash: 'ac5dc418a986e14a4d9da4d2226095a252fe3bedb904e2041b414a7b6d56e167',
    assetPath: '/assets/aistudio/koashee-by-shubhitaa/a-second-look-at-the-flowers.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 18.48,
    title: 'A Second Look at the Flowers',
    hook: 'The big pink blooms are easy to spot. Did you catch the tiny ones on the collar?',
    focus: ['Detail-Led Copywriting', 'Audience Insight', 'Community Engagement'],
    socialStrategy:
      'The embroidered hems appear first. The camera then moves close to the flowers before the whole look comes into view. I’d invite people saving outfit ideas to follow the motif from the collar to the hem and pick the detail they’d style around.',
    proposedFollowUp:
      'I’d ask, “With this neckline, would you wear statement earrings or keep it simple?” I’d turn the replies into two proposed styling options for a follow-up Story.',
    takeaway:
      'A precise question about a small detail gives viewers a reason to replay the clip and an easy way to join the conversation.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not film, edit, produce or direct this video. All original KOASHEÉ by Shubhitaa brand and production credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 5000,
        impressions: 6500,
        likes: 176,
        comments: 34,
        saves: 80,
        shares: 20,
        profileVisits: 90,
        netFollows: 13,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 4000,
        impressions: 5200,
        likes: 102,
        comments: 18,
        saves: 92,
        shares: 20,
        profileVisits: 64,
        netFollows: 9,
      },
      showGroupedRatesComparison: true,
      tradeOffSummary:
        'In this fictional comparison, the Proposed Reel scenario leads on engagement by reach (6.2% vs 5.8%) and comment rate (0.68% vs 0.45%), whereas the Hypothetical Carousel alternative lifts save rate (2.3% vs 1.6%).',
      formatAndAudienceAnalysis:
        'The Reel achieves a stronger comment rate (0.68% vs 0.45%) while the carousel records a higher save rate (2.3% vs 1.6%); the collar question might invite replies, while close-ups could make it easier to revisit embroidery.',
      sharedBrandObservation:
        'In the sample, Blush in Motion leads on reach (6,000 vs 5,000) and profile visits (126 vs 90), while A Second Look at the Flowers leads on engagement rate (6.2% vs 5.5%) and comments (34 vs 18). Depending on whether a post is meant to drive discovery or spark close-up styling conversation, each option serves a different objective rather than representing an actual best performer.',
      creativeStrengthAndGap:
        'The large pink flowers draw attention first, so the smaller blooms along the collar could go unnoticed without a specific visual cue.',
      whatIdTestNext:
        'I’d compare a “Spot the detail” question with an earrings poll in separate Story tests, then use responses to plan a styling post.',
      exampleViewerQuestionReply:
        '“Because the collar carries delicate floral beading, small pearl or geometric studs keep the focus on the neckline while letting the hem and jacket blooms shine.”',
      exampleFollowUpIdea:
        'Follow up with a two-card Story pairing statement drop earrings against minimal studs over a cropped collar frame.',
      optimisationPlan: {
        singleVariableRule:
          'Hold the video edit and caption steady when comparing 1:00 PM vs 8:00 PM IST slots, and separate the “Spot the detail” question test from the Story earrings poll.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#FloralEmbroidery', '#FestiveStyling'],
        commentApproach:
          'If followers share jewellery preferences for the collar neckline, I’d respond directly and group the two most suggested looks into a conditional follow-up Story.',
      },
    },
  },
  {
    id: 'koashee-the-colour-you-remember',
    slug: 'the-colour-you-remember',
    brandSlug: 'koashee-by-shubhitaa',
    brandName: 'KOASHEÉ by Shubhitaa',
    brandTagline: 'Occasion & Festive Wear',
    industry: 'Festive & Occasion Wear',
    batchLabel: 'Batch 04 (Verified Upload)',
    contentHash: '114279611474d172d74ec657645f824373f1a97df9065302b137da2cd772a5c3',
    assetPath: '/assets/aistudio/koashee-by-shubhitaa/the-colour-you-remember.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 13.84,
    title: 'The Colour You Remember',
    hook: 'The first dress comes back at the end. Which colour stayed with you?',
    focus: ['Fashion Copywriting', 'Audience Insight', 'Story Planning'],
    goal: 'I’d help shoppers drawn to KOASHEÉ’s colours find a look they want to see again.',
    idea: 'A pale dress with a pink floral hem frames a rush of yellow, fuchsia and purple. I’d ask viewers to name the colour they remember before they replay the clip. Their answers would help me choose a look for a closer introduction.',
    approachBullets: [
      'I’d leave the colour names out of the opening question.',
      'I’d use a Story question sticker to collect first impressions.',
      'I’d feature the most mentioned shade in a follow-up with a full look and a detail.',
    ],
    whatILearnt:
      'Asking someone to recall a colour gives me a different answer from asking them to pick a favourite.',
    socialStrategy:
      'A pale dress with a pink floral hem frames a rush of yellow, fuchsia and purple. I’d ask viewers to name the colour they remember before they replay the clip. Their answers would help me choose a look for a closer introduction.',
    proposedFollowUp:
      'I’d use a Story question sticker to collect first impressions, then feature the most mentioned shade in a follow-up with a full look and a detail.',
    takeaway:
      'Asking someone to recall a colour gives me a different answer from asking them to pick a favourite.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not shoot, edit, design, style, direct or produce this video. All original KOASHEÉ by Shubhitaa brand and closing wordmark credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 6000,
        impressions: 7800,
        likes: 198,
        comments: 42,
        saves: 72,
        shares: 48,
        profileVisits: 108,
        netFollows: 15,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 5000,
        impressions: 6200,
        likes: 146,
        comments: 14,
        saves: 100,
        shares: 20,
        profileVisits: 80,
        netFollows: 10,
      },
      showGroupedRatesComparison: true,
      primaryActionMetric: 'comments',
      tradeOffSummary:
        'The sample Reel reaches 1,000 more people and attracts 7 comments per 1,000 reached compared with 2.8 for the carousel. I’d test the Reel for conversation and read the replies to see which colours people actually mention.',
      formatAndAudienceAnalysis:
        'The sample Reel reaches 1,000 more people and attracts 7 comments per 1,000 reached compared with 2.8 for the carousel. I’d test the Reel for conversation and read the replies to see which colours people actually mention.',
      creativeStrengthAndGap:
        'Returning to the floral hem could reward a replay. The brief changes of colour could make a particular look hard to find again.',
      whatIdTestNext:
        'Try “One watch, one colour. What stayed with you?” Ask for a one-word comment. Use the most mentioned shade for a closer look in Stories. Test #Koashee and #ColourInFashion.',
      exampleViewerQuestionReply:
        '“Look out for the mustard yellow floral border and bright magenta tunic midway through before the pale pink-hem dress returns.”',
      exampleFollowUpIdea:
        'Use the most mentioned shade from Story question stickers for a dedicated full-look frame paired with a fabric close-up.',
      optimisationPlan: {
        singleVariableRule:
          'Hold the creative, caption and comparison period constant while testing 1:00 PM IST vs 8:00 PM IST as timing trials. Test hooks and tags separately as controlled experiments.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#Koashee', '#ColourInFashion'],
        commentApproach:
          'If viewers reply with the single shade they remembered first, I’d thank them and use the most mentioned colour to decide which look receives a follow-up Story.',
      },
    },
  },
  {
    id: 'shanti-inside-the-carved-box',
    slug: 'inside-the-carved-box',
    brandSlug: 'shanti',
    brandName: 'SHANTI',
    brandTagline: 'Woven Stories • Banaras',
    industry: 'Textiles & Heritage Craft',
    batchLabel: 'Batch 01 (Verified Upload)',
    contentHash: 'ee2d37ebf68ef405a35a9acc1e64cc6b3462c338a5ba352df8d971b35a3d1407',
    assetPath: '/assets/aistudio/shanti/inside-the-carved-box.mp4',
    aspectRatio: '4:5',
    width: 720,
    height: 900,
    durationSeconds: 41.24,
    title: 'Inside the Carved Box',
    hook: 'The first motif is carved in wood. The next catches the light on fabric.',
    focus: ['Brand Storytelling', 'Caption Writing', 'Community Engagement'],
    socialStrategy:
      'The camera lingers on the carved lid before the red-and-gold textile unfolds. I’d use that pause to invite people who treasure family textiles to remember the first piece someone took out of storage to show them.',
    proposedFollowUp:
      'I’d ask, “Which piece in your wardrobe has a story you still tell?” I’d seek permission before sharing any reply.',
    takeaway: 'An everyday gesture, like lifting a lid, can make a product story feel personal.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not film, edit, produce or direct this video. All original SHANTI (Woven Stories • Banaras) brand and production credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 3000,
        impressions: 3900,
        likes: 90,
        comments: 18,
        saves: 24,
        shares: 18,
        profileVisits: 60,
        netFollows: 9,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 2500,
        impressions: 3250,
        likes: 70,
        comments: 10,
        saves: 50,
        shares: 10,
        profileVisits: 40,
        netFollows: 5,
      },
      tradeOffSummary:
        'In this illustrative scenario, the Proposed Reel scenario drives broader discovery reach (3,000 vs 2,500), higher conversation comments (18 vs 10), and more shares (18 vs 10) from the sensory unboxing reveal, while the Hypothetical Carousel alternative lifts overall engagement rate (5.6% vs 5.0%) through strong motif saves (50 vs 24; 2.0% vs 0.8%).',
      whatIdTestNext:
        'I’d test leading the first line of the caption with the family-storage memory prompt versus opening with a tactile Banarasi weave observation, tracking comment depth rather than surface likes.',
      optimisationPlan: {
        singleVariableRule:
          'Change only one creative element per test—comparing two opening caption prompts while preserving the original 4:5 unboxing pacing and visual framing.',
        trialSlotsIst: [
          '6:30 PM – 7:30 PM IST (early evening cultural-reading trial slot)',
          '11:00 AM – 12:00 PM IST (late-morning weekend trial slot)',
        ],
        hashtags: [
          '#ShantiBanaras',
          '#WovenStories',
          '#BanarasiWeaves',
          '#HeirloomTextiles',
          '#HandloomCraft',
        ],
        commentApproach:
          'If community members share personal heirloom stories in comments, I’d respond thoughtfully and explicitly ask their permission before featuring any quote in Stories.',
      },
    },
  },
  {
    id: 'amit-aggarwal-follow-the-lines',
    slug: 'follow-the-lines',
    brandSlug: 'amit-aggarwal',
    brandName: 'AMIT AGGARWAL',
    brandTagline: 'SUPERNOVA',
    industry: 'Couture & Experimental Fashion',
    collectionContext: 'SUPERNOVA',
    batchLabel: 'Batch 03 (Verified Upload)',
    contentHash: 'f1a2742d1a6d0723a79f4b90c9ad3a6535dc7842a38d47d4bbbe6a47d2a4c6ff',
    assetPath: '/assets/aistudio/amit-aggarwal/follow-the-lines.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 12.67,
    title: 'Follow the Lines',
    hook: 'Start at the hand. Can you follow those pink lines through the collection?',
    focus: ['Visual Storytelling', 'Collection Positioning', 'Hook Writing'],
    goal: 'I’d give fashion followers one detail to recognise across the SUPERNOVA looks.',
    idea: 'The lines fan out over a hand, stand in silver rows and curve around bands of orange and pink. When the hand returns, I’d invite viewers to watch again and spot where the pattern changes direction.',
    approachBullets: [
      'I’d pair the opening hand with the caption “Follow one line.”',
      'I’d invite viewers to save the Reel for their next fashion moodboard.',
      'I’d share a cropped detail in Stories and ask which look it belongs to.',
    ],
    whatILearnt: 'One recurring shape can make a fast sequence of outfits easier to remember.',
    socialStrategy:
      'The lines fan out over a hand, stand in silver rows and curve around bands of orange and pink. When the hand returns, I’d invite viewers to watch again and spot where the pattern changes direction.',
    proposedFollowUp:
      'I’d share a cropped detail in Stories and ask which look it belongs to.',
    takeaway: 'One recurring shape can make a fast sequence of outfits easier to remember.',
    creditLine: 'Social Media Management — Shagun Singhal',
    productionCreditNote:
      'I did not shoot, edit, design, style, direct or produce this video. All original AMIT AGGARWAL brand and SUPERNOVA collection credits are preserved.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 7500,
        impressions: 9600,
        likes: 240,
        comments: 20,
        saves: 150,
        shares: 55,
        profileVisits: 90,
        netFollows: 16,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 5000,
        impressions: 6400,
        likes: 150,
        comments: 10,
        saves: 145,
        shares: 15,
        profileVisits: 65,
        netFollows: 11,
      },
      showGroupedRatesComparison: true,
      tradeOffSummary:
        'The sample Reel reaches 2,500 more people and gets 150 saves versus 145. The carousel has a higher save rate at 2.9% versus 2.0%. I’d test stills for a reference people can revisit.',
      formatAndAudienceAnalysis:
        'The sample Reel reaches 2,500 more people and gets 150 saves versus 145. The carousel has a higher save rate at 2.9% versus 2.0%. I’d test stills for a reference people can revisit.',
      creativeStrengthAndGap:
        'The repeated shape could reward a replay. A viewer may struggle to find a detail again at this pace.',
      whatIdTestNext:
        'I’d test “Watch where the silver lines bend.” Invite a save and ask which detail deserves a slower look, then use the most requested shape in a follow-up Story.',
      exampleViewerQuestionReply:
        '“Trace how the structured pink and metallic ribs echo the opening hand silhouette—switching direction across the silver-and-orange bands before returning full circle.”',
      exampleFollowUpIdea:
        'Post a cropped silver-rib detail frame in Stories asking viewers which SUPERNOVA look it belongs to.',
      optimisationPlan: {
        singleVariableRule:
          'Test one variable at a time, holding the video edit and caption constant when trialling 1:00 PM IST vs 8:00 PM IST.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#AmitAggarwal', '#CoutureDetails'],
        commentApproach:
          'If followers ask which look features a specific colour band or textured rib, I’d respond with detail cues and bring the most requested crop into a follow-up Story.',
      },
    },
  },
  {
    id: 'amit-aggarwal-the-sketch-inside-the-box',
    slug: 'the-sketch-inside-the-box',
    brandSlug: 'amit-aggarwal',
    brandName: 'AMIT AGGARWAL',
    brandTagline: 'SUPERNOVA',
    industry: 'Couture & Experimental Fashion',
    collectionContext: 'SUPERNOVA',
    batchLabel: 'Batch 04 (Verified Upload)',
    contentHash: '1572691431c61183531b47654d98a0cdac855d3159781e6ac515506ffcd66997',
    assetPath: '/assets/aistudio/amit-aggarwal/the-sketch-inside-the-box.mp4',
    aspectRatio: '4:5',
    width: 720,
    height: 900,
    durationSeconds: 61.04,
    title: 'The Sketch Inside the Box',
    hook: 'You’ve seen the skirt. Now look for the same gold zigzag on paper.',
    focus: ['Editorial Storytelling', 'Content Sequencing', 'Caption Writing'],
    goal: 'I’d help couture followers see how a line in an illustration becomes a pattern they can follow across a moving skirt.',
    idea: 'The film opens on the finished look. Hands untie an AMIT AGGARWAL ribbon and lift an illustration from the box. I’d invite viewers to follow a gold line from the page to the pleats as the skirt turns.',
    approachBullets: [
      'I’d use the sketch as the question in the caption and let the moving skirt answer it.',
      'I’d invite viewers to save the film as a design reference.',
      'I’d propose a Story pairing the illustration with a close-up of the same fold, subject to brand approval.',
    ],
    whatILearnt:
      'Showing the finished look first gives people a reason to study the sketch when it appears.',
    socialStrategy:
      'The film opens on the finished look. Hands untie an AMIT AGGARWAL ribbon and lift an illustration from the box. I’d invite viewers to follow a gold line from the page to the pleats as the skirt turns.',
    proposedFollowUp:
      'I’d propose a Story pairing the illustration with a close-up of the same fold, subject to brand approval.',
    takeaway:
      'Showing the finished look first gives people a reason to study the sketch when it appears.',
    creditLine: 'Social Media Management — Shagun Singhal',
    originalVideoCredit: 'TANYA KHANNA FOR AMIT AGGARWAL',
    productionCreditNote:
      'I did not shoot, edit, design, style, direct or produce this video. Preserved original credits: “TANYA KHANNA FOR AMIT AGGARWAL” and “SUPERNOVA / AMIT AGGARWAL COUTURE”.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 8000,
        impressions: 10200,
        likes: 238,
        comments: 26,
        saves: 172,
        shares: 60,
        profileVisits: 160,
        netFollows: 22,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 6000,
        impressions: 7500,
        likes: 172,
        comments: 14,
        saves: 192,
        shares: 18,
        profileVisits: 114,
        netFollows: 15,
      },
      showGroupedRatesComparison: true,
      primaryActionMetric: 'saves',
      tradeOffSummary:
        'The sample Reel reaches 2,000 more people. The carousel earns 192 saves versus 172 and a 3.2% save rate versus 2.15%. I’d test stills as a reference viewers can revisit.',
      formatAndAudienceAnalysis:
        'The sample Reel reaches 2,000 more people. The carousel earns 192 saves versus 172 and a 3.2% save rate versus 2.15%. I’d test stills as a reference viewers can revisit.',
      creativeStrengthAndGap:
        'The illustration gives the pleats a story. Viewers may want more time to compare the drawing and the finished piece.',
      whatIdTestNext:
        'Try “Pause on the sketch. Find the same fold.” Invite saves, ask which detail to explain next and propose a side-by-side reference with approved stills. Test #AmitAggarwal and #CoutureDetails.',
      exampleViewerQuestionReply:
        '“Look at the gold metallic chevron line in the boxed illustration—it maps directly onto the olive-and-gold pleated flare across the finished skirt.”',
      exampleFollowUpIdea:
        'Propose a side-by-side Story comparing the hand-signed illustration card with an approved close-up still of the metallic zigzag fold.',
      optimisationPlan: {
        singleVariableRule:
          'Hold the creative, caption and comparison period constant while testing 1:00 PM IST vs 8:00 PM IST as timing trials. Test hooks and tags separately as controlled experiments.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#AmitAggarwal', '#CoutureDetails'],
        commentApproach:
          'If followers ask which structural fold or leaf motif translates from sketch to fabric, I’d respond with detail pointers and note interest for an approved close-up reference.',
      },
    },
  },
  {
    id: 'amit-aggarwal-room-for-a-turn',
    slug: 'room-for-a-turn',
    brandSlug: 'amit-aggarwal',
    brandName: 'AMIT AGGARWAL',
    brandTagline: 'SUPERNOVA',
    industry: 'Couture & Experimental Fashion',
    collectionContext: 'SUPERNOVA',
    batchLabel: 'Batch 04 (Verified Upload)',
    contentHash: 'b815ec761a4106d49c096877fe2fc7a720b2eeec130318e49b4e8b1a3c867e4e',
    assetPath: '/assets/aistudio/amit-aggarwal/room-for-a-turn.mp4',
    aspectRatio: '9:16',
    width: 720,
    height: 1280,
    durationSeconds: 49.64,
    title: 'Room for a Turn',
    hook: 'How much room does that skirt need for one turn?',
    focus: ['Retail Storytelling', 'Local Audience Strategy', 'Call-to-Action Writing'],
    goal: 'I’d help Mumbai shoppers decide which SUPERNOVA look they’d like to try on in Colaba.',
    idea: 'A pink drape opens over an arm. Later, the red and orange chevrons sweep across the frame as the skirt spins. I’d let that turn answer the question I have when I see a gown on a hanger. How does it move when I do?',
    approachBullets: [
      'I’d open the caption with the question about the turn and give Colaba a line of its own.',
      'I’d ask, “Which would you try on first, the pink drape or the flared gown?”',
      'I’d use a follow-up Story to answer store questions using details confirmed by the brand.',
    ],
    whatILearnt:
      'A store location feels useful when it comes just as a viewer can imagine trying something on.',
    socialStrategy:
      'A pink drape opens over an arm. Later, the red and orange chevrons sweep across the frame as the skirt spins. I’d let that turn answer the question I have when I see a gown on a hanger. How does it move when I do?',
    proposedFollowUp:
      'I’d use a follow-up Story to answer store questions using details confirmed by the brand.',
    takeaway:
      'A store location feels useful when it comes just as a viewer can imagine trying something on.',
    creditLine: 'Social Media Management — Shagun Singhal',
    originalVideoCredit: 'AASHNA SHROFF FOR AMIT AGGARWAL · AT OUR COLABA FLAGSHIP, MUMBAI',
    productionCreditNote:
      'I did not shoot, edit, design, style, direct or produce this video. Preserved original credits: “AASHNA SHROFF FOR AMIT AGGARWAL”, “AT OUR COLABA FLAGSHIP, MUMBAI”, and “SUPERNOVA / AMIT AGGARWAL COUTURE”.',
    measurement: {
      badgeLabel: SMM_SAMPLE_BADGE_LABEL,
      disclosureStatement: SMM_BATCH2_SAMPLE_DISCLOSURE,
      reel: {
        formatLabel: 'Proposed Reel scenario',
        reach: 8000,
        impressions: 10400,
        likes: 300,
        comments: 24,
        saves: 92,
        shares: 64,
        profileVisits: 200,
        netFollows: 24,
      },
      carousel: {
        formatLabel: 'Hypothetical Carousel alternative',
        reach: 6000,
        impressions: 7800,
        likes: 204,
        comments: 12,
        saves: 126,
        shares: 18,
        profileVisits: 96,
        netFollows: 13,
      },
      showGroupedRatesComparison: true,
      primaryActionMetric: 'profileVisits',
      tradeOffSummary:
        'Both examples have 6% engagement by reach. For store discovery, I’d look at profile visits. The sample Reel leads at 2.5% versus 1.6%. A profile visit alone tells me nothing about footfall at Colaba.',
      formatAndAudienceAnalysis:
        'Both examples have 6% engagement by reach. For store discovery, I’d look at profile visits. The sample Reel leads at 2.5% versus 1.6%. A profile visit alone tells me nothing about footfall at Colaba.',
      creativeStrengthAndGap:
        'The sweep of the skirt helps viewers picture wearing it. Someone who leaves early could miss the location at the end.',
      whatIdTestNext:
        'Try “Which look would you take to the fitting room?” Mention Colaba early in the caption. Collect store questions and use verified details for a follow-up Story. Test #AmitAggarwal and #Colaba.',
      exampleViewerQuestionReply:
        '“Both the pink metallic drape and the full red-and-orange chevron gown are filmed at the Colaba flagship in Mumbai—confirm store hours or appointment slots directly with the brand team.”',
      exampleFollowUpIdea:
        'Follow up in Stories addressing store visit questions using only details confirmed by the brand.',
      optimisationPlan: {
        singleVariableRule:
          'Hold the creative, caption and comparison period constant while testing 1:00 PM IST vs 8:00 PM IST as timing trials. Test hooks and tags separately as controlled experiments.',
        trialSlotsIst: [
          '1:00 PM IST (trial slot only)',
          '8:00 PM IST (trial slot only)',
        ],
        hashtags: ['#AmitAggarwal', '#Colaba'],
        commentApproach:
          'If Mumbai shoppers ask about trying on the pink drape or chevron gown at the Colaba flagship, I’d answer only using verified brand store guidance and note recurring store questions.',
      },
    },
  },
];

export const SMM_BRAND_VIDEOS_SERIES: SmmVideoSeriesRegistry = {
  seriesTitle: 'Shagun · SMM Brand Videos · 12',
  plannedTotal: 12,
  previouslyTrackedInRepo: 7,
  batches: [
    {
      batchId: 'batch-1-three-videos',
      label: 'SONATURA, Sana Barreja & SHANTI verified uploads',
      addedSlugs: [
        'sonatura/a-shade-in-the-dark',
        'sana-barreja/before-the-first-twirl',
        'shanti/inside-the-carved-box',
      ],
    },
    {
      batchId: 'batch-2-three-videos',
      label: 'Sana Barreja (Pleat by Pleat) & KOASHEÉ by Shubhitaa verified uploads',
      addedSlugs: [
        'sana-barreja/pleat-by-pleat',
        'koashee-by-shubhitaa/blush-in-motion',
        'koashee-by-shubhitaa/a-second-look-at-the-flowers',
      ],
    },
    {
      batchId: 'batch-3-restore-and-add',
      label: 'AMIT AGGARWAL (Follow the Lines) verified upload',
      addedSlugs: ['amit-aggarwal/follow-the-lines'],
    },
    {
      batchId: 'batch-4-three-new-and-pending-791',
      label: 'KOASHEÉ (The Colour You Remember) & AMIT AGGARWAL (The Sketch Inside the Box, Room for a Turn)',
      addedSlugs: [
        'koashee-by-shubhitaa/the-colour-you-remember',
        'amit-aggarwal/the-sketch-inside-the-box',
        'amit-aggarwal/room-for-a-turn',
      ],
    },
  ],
  videos: SMM_BRAND_VIDEOS_ITEMS,
};

export function getSmmBrandProjectVideos(brandSlug: string): SmmBrandVideoEntry[] {
  return getBrandSeriesVideos(SMM_BRAND_VIDEOS_SERIES.videos, brandSlug);
}

export function resolveSmmBrandVideo(
  brandSlug: string,
  videoSlug: string | null | undefined,
): SmmBrandVideoEntry | null {
  return findBrandSeriesVideo(SMM_BRAND_VIDEOS_SERIES.videos, brandSlug, videoSlug);
}

export function isSmmSeriesBrandSlug(slug: string): slug is SmmBrandSlug {
  return (
    slug === 'sonatura' ||
    slug === 'sana-barreja' ||
    slug === 'koashee-by-shubhitaa' ||
    slug === 'shanti' ||
    slug === 'amit-aggarwal'
  );
}
