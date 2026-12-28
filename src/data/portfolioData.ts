import type { CarouselMetricEntry, ContactConfig } from '../utils/analytics';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: 'plan' | 'create' | 'engage' | 'measure';
  title: string;
  summary: string;
  competencies: string[];
  targetLabel: string;
  targetHref: string;
}

export interface WorkingHabit {
  trait: string;
  habit: string;
}

export interface ToolItem {
  name: string;
  category: string;
  practicalUse: string;
}

export interface ThinkingBreakdown {
  audienceQuestion: string;
  hook: string;
  formatChoice: string;
  callToAction: string;
  successMetric: string;
  authorshipNote: string;
}

export interface SamplePiece {
  id: string;
  anchorId: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  caption: string;
  thinking: ThinkingBreakdown;
  deepLinkLabel: string;
  deepLinkHref: string;
}

export interface CarouselSlide {
  slideNumber: number;
  beatLabel: string;
  headline: string;
  subline: string;
  sceneType: 'cover' | 'office' | 'coffee' | 'dinner' | 'save';
  visualCaption: string;
}

export interface CompanionPost {
  id: string;
  anchorId: string;
  type: string;
  title: string;
  caption: string;
  altText: string;
  designReason: string;
  variant: 'print-detail' | 'styling-question';
}

export interface ReelBeat {
  step: number;
  timing: string;
  label: string;
  shotDirection: string;
  overlayOptionA: string;
  overlayOptionB?: string;
  sceneType: 'hook' | 'office' | 'coffee' | 'dinner' | 'cta';
}

export interface CalendarDay {
  day: string;
  shortDay: string;
  platform: string;
  format: string;
  hook: string;
  purpose: string;
  cta: string;
  metric: string;
  status: 'Planned';
  sampleLabel: string;
  sampleHref: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    name: 'Shagun Singhal',
    monogram: 'SS',
    role: 'Creative Technologist',
    supportingRoles: [
      'Digital Marketing',
      'Graphic Design',
      'Social Media Management',
      'UI/UX Design',
      'Web Development',
      'AI Tools & Automation',
      'Content Creation',
      'Creative Direction',
    ],
    location: 'Jaipur, India',
    locationFull: 'Jaipur, Rajasthan, India',
    folioTitle: 'The Social Edit',
    campaignName: 'One Scarf, Three Plans',
    campaignBadge: 'Self-initiated concept',
    campaignSubject: 'Imaginary Jaipur Hand-Block Print Label',
    heroQuoteLead: 'I bring brands to life through design, storytelling,',
    heroQuoteItalic: 'digital strategy and technology.',
    heroSupportingCopy:
      "I'm Shagun, a Creative Technologist based in Jaipur. I combine visual design, social media strategy, user experience and AI-assisted web development to create digital experiences that help brands connect with their audiences.",
  },

  navigation: [
    { label: 'Projects', href: '/#section-projects' },
    { label: 'Work', href: '/#section-05-work' },
    { label: 'About', href: '/#section-02-about' },
    { label: 'Strategy', href: '/#section-09-strategy' },
    { label: 'Reporting', href: '/#section-11-reporting' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/#section-12-contact' },
  ] as NavLinkItem[],

  about: {
    primaryBio:
      "“I'm Shagun Singhal, a Creative Technologist with a background in design, digital marketing and computer applications. My interest in creativity started with visual design and gradually expanded into social media strategy, user experience and web development.”",
    secondaryBio:
      'I enjoy understanding how people interact with brands, turning ideas into visual identities, creating engaging content and developing digital experiences.',
    goalLine:
      'With a background in BCA, a Diploma in Graphic Design and Digital Marketing, and my ongoing MCA studies focused on MERN Stack Development, I combine creative thinking with technical problem-solving—also exploring AI-assisted workflows to improve my creative process, research, productivity and development.',
    credentials: [
      {
        label: 'Completed',
        detail: 'Bachelor of Computer Applications (BCA) & Diploma in Graphic Design and Digital Marketing',
      },
      {
        label: 'Pursuing',
        detail: 'Master of Computer Applications (MCA) — Specialisation in MERN Stack Development',
      },
      {
        label: 'Location & Focus',
        detail: 'Jaipur, Rajasthan, India · Seeking Creative Technologist, Social Media Manager, UI/UX & Web Development opportunities',
      },
    ],
  },

  skills: {
    groups: [
      {
        id: 'plan',
        title: 'Plan',
        summary: 'Structuring product stories into realistic weekly publishing schedules.',
        competencies: [
          'Social media management',
          'Content planning',
          'Digital marketing',
          'Basic SEO',
        ],
        targetLabel: 'See 7-day calendar & strategy',
        targetHref: '#section-08-calendar',
      },
      {
        id: 'create',
        title: 'Create',
        summary: 'Pairing stop-the-scroll hooks with cohesive visual systems and pacing.',
        competencies: [
          'Copywriting',
          'Reels strategy',
          'Graphic design',
          'UI/UX',
        ],
        targetLabel: 'Inspect Instagram & Reel samples',
        targetHref: '#section-06-designs',
      },
      {
        id: 'engage',
        title: 'Engage',
        summary: 'Turning comment questions into helpful replies and repeatable formats.',
        competencies: [
          'Audience engagement',
          'Instagram and Facebook marketing',
          'Brand promotion',
          'Personal branding',
        ],
        targetLabel: 'View comment-to-content loop',
        targetHref: '#section-09-strategy',
      },
      {
        id: 'measure',
        title: 'Measure',
        summary: 'Reading reach, save rates and early retention to guide the next creative test.',
        competencies: [
          'Save-rate diagnostics',
          'Hook A/B test design',
          'Reach vs. views clarity',
        ],
        targetLabel: 'Review reporting sample',
        targetHref: '#section-11-reporting',
      },
    ] as SkillGroup[],
    workingHabits: [
      {
        trait: 'Creativity & Visual Judgement',
        habit: 'Pair one recurring visual motif across carousels and Reels so a feed reads as one world.',
      },
      {
        trait: 'Communication & Attention to Detail',
        habit: 'Write captions out loud, check line breaks on mobile widths, and verify alt text before scheduling.',
      },
      {
        trait: 'Leadership & Teamwork',
        habit: 'Draft clear shot lists and creative briefs so photographers, editors and founders stay aligned.',
      },
      {
        trait: 'Time Management & Consistency',
        habit: 'Batch-plan seven days around one core product insight instead of scrambling for daily posts.',
      },
      {
        trait: 'Problem-Solving & Adaptability',
        habit: 'Translate repeated DMs or comment doubts directly into the next saveable post or Story poll.',
      },
      {
        trait: 'Willingness to Learn',
        habit: 'Combine design training with MERN-stack MCA coursework to bridge creative storytelling and digital systems.',
      },
    ] as WorkingHabit[],
  },

  tools: [
    {
      name: 'Canva',
      category: 'Design',
      practicalUse: 'Rapid carousel pacing, brand-consistent templates and Story poll frames.',
    },
    {
      name: 'Adobe Photoshop',
      category: 'Imaging',
      practicalUse: 'Colour-balancing fabric swatches, clean cutouts and crisp print-detail crops.',
    },
    {
      name: 'Adobe Illustrator',
      category: 'Vector',
      practicalUse: 'Drawing repeating block-print motifs, arches and vector brand marks.',
    },
    {
      name: 'Figma',
      category: 'Systems',
      practicalUse: 'Feed grid previews, UI/UX layouts and multi-slide typography hierarchies.',
    },
    {
      name: 'Meta Business Suite',
      category: 'Publishing',
      practicalUse: 'Scheduling Instagram/Facebook posts and keeping comment replies organised.',
    },
    {
      name: 'Instagram Insights',
      category: 'Analytics',
      practicalUse: 'Checking accounts reached, saves, profile visits and 3-second Reel hold.',
    },
    {
      name: 'ChatGPT & AI Tools',
      category: 'Ideation',
      practicalUse: 'Stress-testing hook variations and structuring draft caption outlines.',
    },
    {
      name: 'Microsoft Office',
      category: 'Planning',
      practicalUse: 'Editorial calendars, campaign trackers and structured reporting decks.',
    },
    {
      name: 'VS Code',
      category: 'Web & Tech',
      practicalUse: 'Building interactive web folios and full-stack MCA study projects.',
    },
  ] as ToolItem[],

  contentSamples: {
    authorshipBanner:
      'Authorship transparency: Concept direction, visual layout system, calendar structure, and strategy belong to Shagun Singhal. Hook alternatives and draft copy variations were explored with AI-assisted ideation and refined editorially. No post has been published or commissioned by a live brand.',
    pieces: [
      {
        id: 'sample-carousel',
        anchorId: 'sample-carousel',
        badgeLabel: 'Concept Sample · Shagun Design & Strategy',
        title: 'Five-Slide Styling Carousel',
        subtitle: 'One scarf. Three plans.',
        caption:
          '9 AM at your desk. 4 PM at the café. 8 PM at dinner. The outfit stays. The scarf moves. Which look gets your vote?',
        thinking: {
          audienceQuestion: '“I love this Jaipur block print, but how often would I actually wear it on a normal week?”',
          hook: '“One scarf. Three plans.” — frames versatility as three familiar time-stamped moments.',
          formatChoice: '5-slide 4:5 swipeable carousel so readers bookmark individual knots for later outfit repeats.',
          callToAction: '“Save this for your next outfit repeat” + comment vote on favorite look.',
          successMetric: 'Save rate (Saves ÷ Accounts Reached × 100) to measure practical wardrobe utility.',
          authorshipNote: 'Visual art direction & carousel system by Shagun; copy cadence stress-tested with AI brainstorming.',
        },
        deepLinkLabel: 'Open full 5-slide carousel',
        deepLinkHref: '#section-06-designs',
      },
      {
        id: 'sample-reel',
        anchorId: 'sample-reel',
        badgeLabel: 'Concept Storyboard · AI-Assisted Hook Variant',
        title: '15-Second Transformation Reel',
        subtitle: 'Storyboard · 5 timed beats',
        caption:
          'One beige linen base, one hand-printed scarf, three transitions before midnight. Which stop fits your weekday best?',
        thinking: {
          audienceQuestion: '“Does a traditional heritage print feel too dressed-up for everyday coffee or desk hours?”',
          hook: '“Would you wear this scarf three times in one day?” (tested against “Keep the outfit. Move the scarf.”)',
          formatChoice: '15-second 9:16 storyboard paced in 2–4 second visual cuts to hold attention past the 3-second mark.',
          callToAction: '“Which look would you try first?” to prompt quick number/stop comments.',
          successMetric: '3-second retention rate alongside full 15-second completion rate.',
          authorshipNote: 'Shot pacing & storyboard direction by Shagun; alternative opening line developed during AI-assisted hook testing.',
        },
        deepLinkLabel: 'Inspect 9:16 Reel storyboard',
        deepLinkHref: '#section-07-reels',
      },
      {
        id: 'sample-story-poll',
        anchorId: 'sample-story-poll',
        badgeLabel: 'Interactive Concept · Live Story Prototype',
        title: 'Monday Interactive Story Poll',
        subtitle: 'Try tapping an option below',
        caption:
          'Before Wednesday’s styling guide drops: same neutral shirt, one Jaipur block-print scarf. Where are you wearing it first?',
        thinking: {
          audienceQuestion: '“Which everyday styling move feels easiest to try without overthinking?”',
          hook: 'Low-friction 3-choice poll anchored in familiar weekday stops (Office, Café, Dinner).',
          formatChoice: '9:16 Instagram Story poll opening the 7-day calendar so followers shape Wednesday’s focus.',
          callToAction: 'Single tap on the preferred look, priming viewers for Wednesday’s full carousel.',
          successMetric: 'Poll tap participation & DM reply starters from undecided voters.',
          authorshipNote: 'Interactive Story flow designed by Shagun as an illustrative prototype (no live audience responses recorded).',
        },
        deepLinkLabel: 'See Monday in 7-day calendar',
        deepLinkHref: '#section-08-calendar',
      },
    ] as SamplePiece[],
  },

  instagramDesigns: {
    carouselCaption:
      '9 AM at your desk. 4 PM at the café. 8 PM at dinner. The outfit stays. The scarf moves. Which look gets your vote?',
    carouselAltText:
      'Five-slide 4:5 editorial carousel on Champagne paper featuring a hand-drawn Jaipur four-petal flower inside an arch scarf illustration, demonstrating a loose neck knot for work, a tote bag tie for coffee, and a hair ribbon for dinner.',
    carouselReason:
      'Uses time-of-day anchors (9 AM, 4 PM, 8 PM) against a single neutral outfit so viewers immediately picture cost-per-wear versatility—driving saves over passive likes.',
    slides: [
      {
        slideNumber: 1,
        beatLabel: 'Slide 01 · Hook',
        headline: 'One scarf. Three plans.',
        subline: 'Same neutral linen. One Jaipur block-print piece styled from morning desk to late dinner.',
        sceneType: 'cover',
        visualCaption: 'Arch-framed block-print scarf flatlay with four-petal floral repeat.',
      },
      {
        slideNumber: 2,
        beatLabel: 'Slide 02 · 9 AM Office',
        headline: 'Loose neck knot for work',
        subline: 'Draped softly at the collar over a crisp ivory shirt—polished enough for client calls, relaxed at the desk.',
        sceneType: 'office',
        visualCaption: 'Collar-drape styling diagram with the repeating wine-and-gold arch print.',
      },
      {
        slideNumber: 3,
        beatLabel: 'Slide 03 · 4 PM Coffee',
        headline: 'Bag tie for coffee',
        subline: 'Knotted onto a tan leather tote handle when the afternoon warms up—effortless colour without changing clothes.',
        sceneType: 'coffee',
        visualCaption: 'Structured tote silhouette accented with the block-print scarf bow.',
      },
      {
        slideNumber: 4,
        beatLabel: 'Slide 04 · 8 PM Dinner',
        headline: 'Hair ribbon for dinner',
        subline: 'Woven into a low evening tie—bringing the rich wine border close to the face under warm lamps.',
        sceneType: 'dinner',
        visualCaption: 'Low ponytail ribbon illustration showcasing trailing block-print ends.',
      },
      {
        slideNumber: 5,
        beatLabel: 'Slide 05 · Save Prompt',
        headline: 'Save this for your next outfit repeat.',
        subline: 'Bookmark these three moves before your next weekday pack—and tell us which clock stop wins.',
        sceneType: 'save',
        visualCaption: 'Three-look recap grid framed inside a shared Jaipur arch border.',
      },
    ] as CarouselSlide[],
    companionPosts: [
      {
        id: 'print-detail',
        anchorId: 'post-print-detail',
        type: '4:5 Single-Frame Craft Post',
        title: 'Print-Detail Study: Four-Petal Arch Block',
        caption:
          'Every repeat begins in carved wood before it ever touches cotton. Look closely at the four-petal motif tucked inside each Jaipur arch—subtle hand-stamped weight designed to sit just as well beside denim as it does over linen.',
        altText:
          'Close-up 4:5 illustration of a repeating four-petal botanical flower framed inside a rich wine and antique gold arch on champagne cotton texture.',
        designReason:
          'Balances the utility-heavy styling carousel with craft provenance, giving detail-oriented shoppers a tactile reason to trust the fabric quality.',
        variant: 'print-detail',
      },
      {
        id: 'styling-question',
        anchorId: 'post-styling-question',
        type: '4:5 Community Conversation Post',
        title: 'Styling Question: Workday Dilemma',
        caption:
          'Honest question before we film the next styling reel: when you reach for a printed scarf on a Tuesday morning, do you wear it around your neck, tie it to your work bag, or keep it strictly for weekends? Drop your answer—your pick shapes next week’s reel.',
        altText:
          'Editorial 4:5 typographic card on wine and champagne paper asking how followers style printed scarves on weekdays, framed with a subtle arch border.',
        designReason:
          'Lowers the barrier to commenting by offering concrete options instead of a vague prompt, feeding real audience language back into future hooks.',
        variant: 'styling-question',
      },
    ] as CompanionPost[],
  },

  reelStoryboard: {
    duration: '15 seconds',
    aspectRatio: '9:16 Vertical',
    statusLabel: 'Storyboard · Concept (No video supplied)',
    openingLines: {
      optionA: {
        id: 'A',
        label: 'Opening Line A (Question Hook)',
        text: 'Would you wear this scarf three times in one day?',
        rationale: 'Invites immediate self-reflection around cost-per-wear hesitation.',
      },
      optionB: {
        id: 'B',
        label: 'Opening Line B (Action Hook)',
        text: 'Keep the outfit. Move the scarf.',
        rationale: 'Ultra-short kinetic directive aimed at lifting 3-second visual hold.',
      },
    },
    beats: [
      {
        step: 1,
        timing: '0–2s',
        label: 'Opening Hook',
        shotDirection:
          'Tight overhead flatlay: neutral ivory shirt & hand-block printed scarf snap into frame on natural wood desk.',
        overlayOptionA: 'Would you wear this scarf three times in one day?',
        overlayOptionB: 'Keep the outfit. Move the scarf.',
        sceneType: 'hook',
      },
      {
        step: 2,
        timing: '2–6s',
        label: 'Office · 9 AM',
        shotDirection:
          'Medium shot by sunlit window; hands drape a loose neck knot over crisp collar while adjusting laptop.',
        overlayOptionA: '9 AM · Loose neck knot for work',
        sceneType: 'office',
      },
      {
        step: 3,
        timing: '6–10s',
        label: 'Coffee · 4 PM',
        shotDirection:
          'Match-cut on wrist motion untying scarf and knotting it onto a leather tote handle beside iced coffee.',
        overlayOptionA: '4 PM · Bag tie for coffee',
        sceneType: 'coffee',
      },
      {
        step: 4,
        timing: '10–13s',
        label: 'Dinner · 8 PM',
        shotDirection:
          'Warm tungsten transition; scarf weaves into a low hair ribbon as evening table glassware catches light.',
        overlayOptionA: '8 PM · Hair ribbon for dinner',
        sceneType: 'dinner',
      },
      {
        step: 5,
        timing: '13–15s',
        label: 'Closing Prompt',
        shotDirection:
          'Quick 3-frame split showing all three looks side-by-side over the repeating arch motif.',
        overlayOptionA: 'Which look would you try first?',
        sceneType: 'cta',
      },
    ] as ReelBeat[],
  },

  calendar: [
    {
      day: 'Monday',
      shortDay: 'Mon',
      platform: 'Instagram Stories',
      format: 'Story Poll',
      hook: 'Same beige shirt, one scarf — pick your plan',
      purpose: 'Warm up audience curiosity and capture early preference signals',
      cta: 'Tap Office, Café or Dinner',
      metric: 'Poll tap rate & replies',
      status: 'Planned',
      sampleLabel: 'Interactive Story Poll',
      sampleHref: '#sample-story-poll',
    },
    {
      day: 'Tuesday',
      shortDay: 'Tue',
      platform: 'Instagram Reels',
      format: 'Teaser',
      hook: 'One Jaipur print. Three weekday stops.',
      purpose: 'Prime followers for Wednesday’s full styling breakdown',
      cta: 'Guess the 3rd look below',
      metric: '3-sec hold & comments',
      status: 'Planned',
      sampleLabel: 'Reel Hook Preview',
      sampleHref: '#section-07-reels',
    },
    {
      day: 'Wednesday',
      shortDay: 'Wed',
      platform: 'Instagram Feed',
      format: 'Styling Carousel (4:5)',
      hook: 'One scarf. Three plans.',
      purpose: 'Solve the “how often would I wear it?” purchase hesitation',
      cta: 'Save this for your next outfit repeat',
      metric: 'Save rate (%)',
      status: 'Planned',
      sampleLabel: '5-Slide Carousel',
      sampleHref: '#section-06-designs',
    },
    {
      day: 'Thursday',
      shortDay: 'Thu',
      platform: 'Instagram & Facebook',
      format: 'Print Detail Post',
      hook: 'Carved in wood before it touches cotton',
      purpose: 'Celebrate Jaipur hand-block craft behind the four-petal arch',
      cta: 'Zoom in & tell us your favourite detail',
      metric: 'Saves & shares',
      status: 'Planned',
      sampleLabel: 'Print-Detail Post',
      sampleHref: '#post-print-detail',
    },
    {
      day: 'Friday',
      shortDay: 'Fri',
      platform: 'Instagram Reels',
      format: 'Transformation Reel (15s)',
      hook: 'Would you wear this scarf three times in one day?',
      purpose: 'Demonstrate rapid outfit transitions in real-time motion',
      cta: 'Which look would you try first?',
      metric: '3-sec retention & completion',
      status: 'Planned',
      sampleLabel: '15s Reel Storyboard',
      sampleHref: '#section-07-reels',
    },
    {
      day: 'Saturday',
      shortDay: 'Sat',
      platform: 'Instagram & Facebook',
      format: 'Community Q&A',
      hook: '“I like it, but how would I style it for work?”',
      purpose: 'Address real objections publicly and collect next-week topics',
      cta: 'Drop your styling question',
      metric: 'Comment depth & DMs',
      status: 'Planned',
      sampleLabel: 'Comment-to-Content Loop',
      sampleHref: '#section-09-strategy',
    },
    {
      day: 'Sunday',
      shortDay: 'Sun',
      platform: 'Instagram Stories',
      format: 'Sunday Recap',
      hook: 'Your most-saved scarf look of the week',
      purpose: 'Close the weekly loop and invite profile visits for full lookbook',
      cta: 'Visit profile to save Wednesday’s guide',
      metric: 'Profile visits & Story completion',
      status: 'Planned',
      sampleLabel: 'Campaign Case Study',
      sampleHref: '#section-10-campaign',
    },
  ] as CalendarDay[],

  strategy: {
    pillars: [
      {
        title: 'Audience Hesitation',
        body: 'Young professionals genuinely admire Jaipur block prints, yet pause before buying because patterned accessories can feel tied to festive occasions rather than Monday-to-Friday wardrobes.',
      },
      {
        title: 'Campaign Objective',
        body: 'Reframe one scarf from an occasional impulse piece into a versatile, repeatable weekday essential—measured by practical saves and styling questions.',
      },
      {
        title: 'Voice & Tone',
        body: 'Warm, observant and practical. Speaks like a sharp friend helping you pack a carry-on—respecting Jaipur craft without sounding precious or overly salesy.',
      },
      {
        title: 'Content Pillars',
        body: '1. Styling Utility (60%): real-world ways to wear one piece. 2. Block-Print Craft (25%): close-up motifs & hand-carved process. 3. Community Dialogue (15%): polls, Q&As and comment replies.',
      },
      {
        title: 'Channel Roles & Rhythm',
        body: 'Instagram drives discovery, saves and quick transitions (4 feed/Reels + 3 Story days per week). Facebook extends reach to thoughtful buyers with slightly fuller narrative captions and shareable craft posts.',
      },
    ],
    commentLoop: {
      userComment: '“I like it, but how would I style it for work?”',
      shagunReply:
        '“Start with a solid ivory or sand shirt—fold the scarf into a narrow band and tie one loose, slightly off-centre knot just below the collar. Keep earrings minimal so the wine-and-gold arch print becomes the only detail you need for video calls. Check Slide 2 of Wednesday’s guide for the exact fold!”',
      nextIdeaTitle: 'Next Content Idea Triggered',
      nextIdeaBody:
        '“3 Desk-Friendly Scarf Knots Under 30 Seconds” — a follow-up Reel pairing collar-safe folds with Zoom-frame proportions, credited directly to the comment question.',
    },
    platformComparison: {
      assetLabel: 'Same Asset: Wednesday Five-Slide Styling Carousel',
      instagram: {
        channel: 'Instagram Copy',
        rationale: 'Scannable time-beats, high curiosity, zero fluff before the fold, explicit save/comment prompt.',
        copy: '9 AM at your desk. 4 PM at the café. 8 PM at dinner. The outfit stays. The scarf moves. Which look gets your vote?',
      },
      facebook: {
        channel: 'Facebook Copy',
        rationale: 'Slightly warmer storytelling opening that gives full craft context and invites thoughtful community sharing.',
        copy: 'One question we hear often about Jaipur block-print scarves: “I love the motif, but will I wear it on an ordinary weekday?” Here are three simple ways one hand-printed cotton scarf adapts without changing your base outfit—from a loose collar knot at 9 AM, to a tote tie at 4 PM, to an evening hair ribbon at 8 PM. Which of the three would you reach for first?',
      },
    },
  },

  sampleCampaign: {
    brief:
      'Self-initiated campaign blueprint for an imaginary Jaipur hand-block print label introducing its signature arch-and-flower cotton scarf to young urban professionals.',
    insight:
      'Shoppers rarely doubt whether a block print is beautiful; they doubt whether they will wear it more than twice a year.',
    creativeDecision:
      'Keep the base outfit fixed (neutral linen shirt and trousers) across every frame so the viewer’s eye tracks only the movement of the scarf across three familiar daily moments.',
    executionLinks: [
      { label: '5-Slide Styling Carousel', href: '#section-06-designs' },
      { label: '15s Transformation Reel Storyboard', href: '#section-07-reels' },
      { label: '7-Day Publishing Calendar', href: '#section-08-calendar' },
    ],
    distribution:
      'Anchored by Monday’s low-friction Story poll, mid-week saveable carousel, Thursday’s craft anchor, and Friday’s Reel execution—cross-adapted for Facebook storytelling.',
    abTest: {
      title: 'Controlled Hook Test Plan (Concept Design)',
      variantA: '“Would you wear this scarf three times in one day?”',
      variantB: '“Keep the outfit. Move the scarf.”',
      heldConstant: [
        'Identical 15-second video edit & transitions',
        'Same target audience & weekday evening slot',
        'Identical closing CTA (“Which look would you try first?”)',
        'Fixed 7-day observation window per cut',
      ],
      primarySignal: '3-second retention rate (share of viewers still watching past the opening hook).',
      guardrailSignal: 'Watch for any drop in full 15-second completion rate if a punchier hook feels abrupt.',
      decisionRule:
        'If Hook B lifts 3-second retention by >= 5 percentage points without lowering completion rate, adopt crisp action imperatives as the default Reel opener. If Hook A trails slightly at 3 seconds but delivers higher completion and comment replies, retain question-led framing because curiosity sustains watch-through.',
    },
  },

  analytics: {
    badge: 'Illustrative data · No live campaign results',
    formulaText: 'Save Rate (%) = (Saves ÷ Accounts Reached) × 100',
    datasets: [
      {
        id: 'print-detail',
        label: 'Print Detail Carousel',
        accountsReached: 5000,
        saves: 100,
        views: 6400,
        note: 'Craft & hand-carved woodblock motif focus',
      },
      {
        id: 'styling-guide',
        label: 'Styling Guide Carousel',
        accountsReached: 8000,
        saves: 320,
        views: 11200,
        note: '“One scarf. Three plans.” utility focus',
      },
    ] as CarouselMetricEntry[],
    reachVsViewsNote:
      'Reach counts unique individual accounts who saw the carousel at least once. Views (impressions/plays) count total times the post appeared on screen—including repeat views when someone revisits Slide 2 from their Saved folder. That is why save rate divides by Accounts Reached, not Views.',
    diagnosticTitle: 'Diagnostic: Strong Saves (4%), Weak Profile Visits — What to Test Next',
    diagnosticSteps: [
      'Tighten Slide 5 from a passive bookmark cue into a clear directional bridge: “Visit our profile for care notes & fabric dimensions.”',
      'Pin a direct context comment underneath the post linking the scarf name and how to browse other colourways.',
      'Ensure the first line of the bio mirrors the campaign language (“Everyday Jaipur block prints — styled 3+ ways”) so curious visitors understand the offer in under 3 seconds.',
    ],
  },

  contact: {
    location: 'Jaipur, Rajasthan, India',
    heading: "Let's create something meaningful.",
    supportingCopy:
      "Have an idea, a project or an opportunity in mind? I'd love to hear about it.",
    availability: 'Available for Creative Technologist, Social Media Manager, UI/UX & Web Development opportunities',
    linkedinUrl: 'https://www.linkedin.com/in/shagunsinghal13/',
    githubUrl: 'https://github.com/shagunsinghaljpr',
    behanceUrl: 'https://www.behance.net/shagunsinghal3',
    whatsappUrl: 'https://wa.me/919119133675',
    email: 'shagunsinghal131103.jpr@gmail.com',
    instagramUrl: null,
    resumeUrl: null,
  } as ContactConfig,
};
