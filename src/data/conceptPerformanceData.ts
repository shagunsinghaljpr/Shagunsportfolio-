import {
  SCENARIO_ASSUMPTIONS,
  type ConceptPerformanceScenario,
} from '../utils/conceptPerformance';

/**
 * Single source of truth for hypothetical, self-initiated concept scenarios.
 * All figures are invented for portfolio practice (1 organic post, 7 days,
 * zero paid spend, 2,000 starting followers per scenario).
 * Reel and Carousel are mutually exclusive illustrative alternatives — never summed.
 */
export const CONCEPT_PERFORMANCE_SCENARIOS: Record<string, ConceptPerformanceScenario> = {
  'at-the-pass': {
    slug: 'at-the-pass',
    conceptTitle: 'At the Pass',
    goalLabel: 'Discovery · accounts reached',
    primaryMetric: 'reach',
    primaryMetricLabel: 'Accounts reached',
    contentCategoryToTest: 'Food in motion',
    reelDescription: 'Fork lift and a cut to the steam',
    carouselDescription: 'From the pan to the plate in three stills',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4800,
      impressions: 6240,
      likes: 192,
      comments: 12,
      saves: 36,
      shares: 48,
      profileVisits: 96,
      follows: 17,
      unfollows: 3,
    },
    carousel: {
      reach: 3500,
      impressions: 4550,
      likes: 135,
      comments: 10,
      saves: 56,
      shares: 23,
      profileVisits: 76,
      follows: 12,
      unfollows: 2,
    },
    insights: {
      audienceHypothesis:
        'Hungry scrollers may pause slightly longer on a noodle strand mid-lift because suspended motion hints at heat and texture before the viewer reads a word.',
      categoryReason:
        'Food in motion creates instant sensory curiosity during lunch and dinner decision windows without asking the viewer to learn a recipe first.',
      creativeStrength:
        'The fork lift against the dark backdrop creates a clear focal point and a natural sense of movement in a single frame.',
      creativeWeakness:
        'A tight crop with heavy steam can momentarily hide what the finished dish actually looks like on the plate.',
      contentGap:
        'There is no quick wide shot connecting the pan, the noodle lift and the plated dish for viewers seeing the restaurant for the first time.',
    },
    experiments: {
      improvement:
        'Open on the fork lift while adding one brief beat showing the full bowl so the dish is immediately recognisable.',
      controlHook: 'Can you taste a dish before the fork reaches your mouth?',
      alternativeHook: 'How long can that last strand hold on?',
      cta: 'Send this to the person who always orders noodles.',
      nextTest:
        'Open with the lift or the finished plate. Keep the remaining sequence identical and compare reach.',
      variableTested: 'Opening frame (fork lift vs finished plate)',
      metricToWatch: 'Accounts reached',
      postingTimes: '12:30 pm vs 7:00 pm IST',
      hashtags: ['#NoodleLovers', '#KitchenStories'],
      conversationPrompt: 'Ask viewers which detail they noticed first.',
      followUpPost: 'Use their replies to plan a kitchen close-up.',
    },
    variantAssumptions: {
      reelAssumption:
        'Motion-first noodle lift receives stronger non-follower discovery when the first second stops fast scrolling.',
      carouselAssumption:
        'A three-still pan-to-plate sequence encourages viewers to bookmark the dish for their next meal out.',
    },
  },
  'after-hours': {
    slug: 'after-hours',
    conceptTitle: 'After Hours',
    goalLabel: 'Group planning · shares per 1,000 reached',
    primaryMetric: 'shares_per_1000',
    primaryMetricLabel: 'Shares per 1,000 reached',
    contentCategoryToTest: 'Interactive dining choices',
    reelDescription: 'Three glasses appear in quick succession',
    carouselDescription: 'A swipe-through choice of three drinks',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4200,
      impressions: 5670,
      likes: 156,
      comments: 32,
      saves: 26,
      shares: 80,
      profileVisits: 88,
      follows: 15,
      unfollows: 3,
    },
    carousel: {
      reach: 3600,
      impressions: 4860,
      likes: 150,
      comments: 36,
      saves: 44,
      shares: 40,
      profileVisits: 83,
      follows: 13,
      unfollows: 3,
    },
    insights: {
      audienceHypothesis:
        'A planner organising a night out may forward three distinct glasses into a group chat because choosing one drink is faster than choosing an entire venue.',
      categoryReason:
        'Interactive dining choices turn a passive scroll into a lightweight social prompt that invites friends to reply.',
      creativeStrength:
        'Three visibly contrasting drinks framed under warm amber bar light make the comparison effortless to scan.',
      creativeWeakness:
        'Drink colours alone communicate mood, yet say very little about flavour notes such as citrus, bitter or sweet.',
      contentGap:
        'A concise tasting cue next to each glass is missing, which could help hesitant guests pick confidently.',
    },
    experiments: {
      improvement:
        'Add a two-word flavour cue for each glass so viewers can make the choice without guessing from colour alone.',
      controlHook:
        'Three glasses land on the table. Which one would your best friend reach for?',
      alternativeHook: 'You know your order. Can you guess theirs?',
      cta: 'Send this to a friend and see if you guessed right.',
      nextTest:
        'Compare a friend-focused prompt with a simple vote. Track shares per 1,000 reached.',
      variableTested: 'Prompt framing (friend-guess vs simple vote)',
      metricToWatch: 'Shares per 1,000 reached',
      postingTimes: '5:30 pm vs 8:00 pm IST',
      hashtags: ['#DinnerWithFriends', '#DrinksMenu'],
      conversationPrompt: 'Ask which flavour is missing from the three glasses.',
      followUpPost: 'Build the next Story poll around the top reply.',
    },
    variantAssumptions: {
      reelAssumption:
        'Quick succession cuts create an upbeat group-chat moment that is easy to forward on sight.',
      carouselAssumption:
        'Swiping individually through each drink invites closer comparison and more thoughtful comments or saves.',
    },
  },
  'the-velvet-booth': {
    slug: 'the-velvet-booth',
    conceptTitle: 'The Velvet Booth',
    goalLabel: 'Venue shortlisting · saves per 1,000 reached',
    primaryMetric: 'saves_per_1000',
    primaryMetricLabel: 'Saves per 1,000 reached',
    contentCategoryToTest: 'Date-night seating ideas',
    reelDescription: 'A guest’s view as the second fork arrives',
    carouselDescription: 'A closer look at the booth, table and lighting',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 3800,
      impressions: 4750,
      likes: 133,
      comments: 12,
      saves: 38,
      shares: 26,
      profileVisits: 76,
      follows: 12,
      unfollows: 3,
    },
    carousel: {
      reach: 3100,
      impressions: 4185,
      likes: 119,
      comments: 14,
      saves: 62,
      shares: 22,
      profileVisits: 84,
      follows: 13,
      unfollows: 2,
    },
    insights: {
      audienceHypothesis:
        'Couples shortlisting a quiet dinner spot may save a carousel that reveals seating layout, lighting and table spacing they can revisit before booking.',
      categoryReason:
        'Date-night seating ideas answer a practical pre-booking question — where we would actually sit — not just what is plated.',
      creativeStrength:
        'The red velvet booth paired with crisp white plates creates an unmistakable visual signature that stands out in a crowded feed.',
      creativeWeakness:
        'Tight close-ups of plates and decor conceal how the seats face each other and how intimate the corner truly feels.',
      contentGap:
        'One wider eye-level frame of the full booth is missing for diners judging comfort and privacy.',
    },
    experiments: {
      improvement:
        'Introduce a wider view of the booth so guests can picture sitting opposite each other before checking the menu.',
      controlHook: 'Would you choose this table before you’d even seen the menu?',
      alternativeHook: 'Would you pick the booth before you picked the dish?',
      cta: 'Save this corner for dinner for two.',
      nextTest:
        'Change only the opening frame from a plate detail to the whole booth. Compare saves per 1,000 reached.',
      variableTested: 'Opening frame (plate detail vs whole booth)',
      metricToWatch: 'Saves per 1,000 reached',
      postingTimes: '4:00 pm vs 7:30 pm IST',
      hashtags: ['#DinnerForTwo', '#RestaurantInteriors'],
      conversationPrompt: 'Ask “Booth or window seat?”',
      followUpPost: 'Plan a follow-up showing both seating angles side by side.',
    },
    variantAssumptions: {
      reelAssumption:
        'The second fork entering the frame sells atmosphere and romance quickly to new viewers.',
      carouselAssumption:
        'Static seating and lighting frames act like a reference card worth bookmarking for future dinner plans.',
    },
  },
  'dinner-light': {
    slug: 'dinner-light',
    conceptTitle: 'Dinner Light',
    goalLabel: 'Visit planning · profile visits per 1,000 reached',
    primaryMetric: 'profile_visits_per_1000',
    primaryMetricLabel: 'Profile visits per 1,000 reached',
    contentCategoryToTest: 'Time-specific invitations',
    reelDescription: 'The dining room as the light changes',
    carouselDescription: 'An invitation followed by practical visit details',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4500,
      impressions: 5850,
      likes: 158,
      comments: 14,
      saves: 45,
      shares: 35,
      profileVisits: 90,
      follows: 17,
      unfollows: 4,
    },
    carousel: {
      reach: 3600,
      impressions: 4680,
      likes: 126,
      comments: 18,
      saves: 72,
      shares: 36,
      profileVisits: 126,
      follows: 22,
      unfollows: 4,
    },
    insights: {
      audienceHypothesis:
        'Guests planning an evening meal are more likely to tap through to the profile when practical details — hours, seating mood and invitation — follow cleanly in order.',
      categoryReason:
        'Time-specific invitations give undecided diners a concrete reason to visit at a particular hour rather than “sometime soon”.',
      creativeStrength:
        'The central Golden Hour headline sets a clear mood and links timing directly to the dining experience.',
      creativeWeakness:
        'When invitation copy, menu notes and booking cues share the same visual grid, the primary next step can lose focus.',
      contentGap:
        'A dedicated, uncluttered slide or beat directing guests to check evening hours on the profile is missing.',
    },
    experiments: {
      improvement:
        'Give the invitation one clear action rather than stacking booking prompts alongside menu and hours in the same frame.',
      controlHook: 'If the light is part of dinner, what time should you book?',
      alternativeHook: 'What if the best seat depended on the time?',
      cta: 'Check the profile for the evening details.',
      nextTest:
        'Compare the profile prompt on the opening frame with the same line at the end. Track profile visits per 1,000 reached.',
      variableTested: 'Prompt placement (opening frame vs closing frame)',
      metricToWatch: 'Profile visits per 1,000 reached',
      postingTimes: '11:30 am vs 4:30 pm IST',
      hashtags: ['#GoldenHourDining', '#DinnerPlans'],
      conversationPrompt: 'Collect guest timing questions about sunset and late seating.',
      followUpPost: 'Turn the most asked questions into a short evening planning post.',
    },
    variantAssumptions: {
      reelAssumption:
        'Shifting daylight in the dining room earns broader passive reach as an atmospheric teaser.',
      carouselAssumption:
        'Pairing an invitation with clean visit details sends higher-intent diners straight to the profile.',
    },
  },
  'the-roast-room': {
    slug: 'the-roast-room',
    conceptTitle: 'The Roast Room',
    goalLabel: 'Solo visits · saves per 1,000 reached',
    primaryMetric: 'saves_per_1000',
    primaryMetricLabel: 'Saves per 1,000 reached',
    contentCategoryToTest: 'Café seating guides',
    reelDescription: 'A chair, a coffee pour and a page turning',
    carouselDescription: 'A solo visitor’s guide to choosing a seat',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4000,
      impressions: 5200,
      likes: 160,
      comments: 16,
      saves: 48,
      shares: 32,
      profileVisits: 92,
      follows: 17,
      unfollows: 3,
    },
    carousel: {
      reach: 3200,
      impressions: 4480,
      likes: 120,
      comments: 16,
      saves: 96,
      shares: 24,
      profileVisits: 96,
      follows: 21,
      unfollows: 5,
    },
    insights: {
      audienceHypothesis:
        'Solo visitors often save café seating guides they can check again before choosing where to read, journal or spend a quiet hour.',
      categoryReason:
        'Café seating guides remove the small hesitation of walking into an unfamiliar room alone without knowing where to sit.',
      creativeStrength:
        'Pairing round highlight icons with the quiet bookshelf corner and window table makes the café feel organised and welcoming.',
      creativeWeakness:
        'A close-up espresso pour looks appealing, yet leaves the practical seating question unanswered for a first-time guest.',
      contentGap:
        'Short cues on quiet corners, reading light and solo table comfort would bridge coffee mood and visit confidence.',
    },
    experiments: {
      improvement:
        'Lead with the empty chair beside the shelves so a solo visitor immediately sees where they belong.',
      controlHook:
        'Ever walked past a café because you couldn’t see where you’d sit alone?',
      alternativeHook: 'A table for one. Which corner would you choose?',
      cta: 'Save this spot for your next reading break.',
      nextTest:
        'Try the chair and the espresso pour as alternative covers. Compare saves per 1,000 reached.',
      variableTested: 'Cover visual (empty chair vs espresso pour)',
      metricToWatch: 'Saves per 1,000 reached',
      postingTimes: '8:30 am vs 3:00 pm IST',
      hashtags: ['#SoloCafeDate', '#CoffeeAndBooks'],
      conversationPrompt: 'Ask readers what makes a café seat comfortable for staying solo.',
      followUpPost: 'Turn their answers into a simple solo café checklist.',
    },
    variantAssumptions: {
      reelAssumption:
        'Sound and pacing of a pour and turning page earn broader casual reach on coffee feeds.',
      carouselAssumption:
        'A seat-by-seat guide rewards bookmarking by people actively planning their next quiet break.',
    },
  },
  'the-beige-edit-2025-aesthetic-shift': {
    slug: 'the-beige-edit-2025-aesthetic-shift',
    conceptTitle: 'The Beige Edit — The 2025 Aesthetic Shift Explained',
    goalLabel: 'Editorial saveability · saves per 1,000 reached',
    primaryMetric: 'saves_per_1000',
    primaryMetricLabel: 'Saves per 1,000 reached',
    contentCategoryToTest: 'Design & aesthetic trend breakdowns',
    reelDescription: 'Rapid visual contrast from beige neutrals to warm burgundy accents',
    carouselDescription: 'Seven-slide editorial breakdown of the 2025 aesthetic shift',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 5200,
      impressions: 6760,
      likes: 187,
      comments: 15,
      saves: 62,
      shares: 47,
      profileVisits: 109,
      follows: 20,
      unfollows: 4,
    },
    carousel: {
      reach: 3900,
      impressions: 5460,
      likes: 152,
      comments: 21,
      saves: 117,
      shares: 43,
      profileVisits: 121,
      follows: 24,
      unfollows: 4,
    },
    insights: {
      audienceHypothesis:
        'Design-curious readers and marketers may bookmark a structured carousel breakdown so they can reference the colour palette and shift points when briefing future campaigns.',
      categoryReason:
        'Trend explainers with clear visual contrasts give readers language and palette cues they can immediately reuse.',
      creativeStrength:
        'Restrained burgundy, espresso, sand and muted gold typography gives the seven-slide editorial system cohesive visual authority.',
      creativeWeakness:
        'Dense editorial pages can lose skimmers mid-swipe if the headline hierarchy feels too uniform from slide to slide.',
      contentGap:
        'A single side-by-side summary slide recapping “out vs in” colour swatches could strengthen quick-reference saves.',
    },
    experiments: {
      improvement:
        'Test a tighter opening slide that names the shift in five words while keeping the seven-slide argument intact.',
      controlHook: 'The 2025 Aesthetic Shift Explained',
      alternativeHook: 'Why safe beige is making room for warmer contrast.',
      cta: 'Save these palette notes for your next moodboard.',
      nextTest:
        'Compare a question-led cover headline against the current editorial title on identical slides and track saves per 1,000 reached.',
      variableTested: 'Cover headline framing (statement vs question)',
      metricToWatch: 'Saves per 1,000 reached',
      postingTimes: '10:00 am vs 6:30 pm IST',
      hashtags: ['#VisualDirection', '#BrandAesthetics'],
      conversationPrompt: 'Ask readers which swatch combination they would test first.',
      followUpPost: 'Build a one-slide palette swap using the top audience pick.',
    },
    variantAssumptions: {
      reelAssumption:
        'Fast palette-wipe pacing introduces the aesthetic shift to a wider pool of non-followers.',
      carouselAssumption:
        'Self-paced reading and swatch inspection make the seven-slide carousel more bookmark-worthy.',
    },
  },
  'home-craves-menu': {
    slug: 'home-craves-menu',
    conceptTitle: 'Home Craves',
    goalLabel: 'Menu engagement · comments per 1,000 reached',
    primaryMetric: 'comments_per_1000',
    primaryMetricLabel: 'Comments per 1,000 reached',
    contentCategoryToTest: 'Interactive menu browsing',
    reelDescription: 'Cursor clicks down the printed menu before the logo cut',
    carouselDescription: 'Three snack close-ups paired with a swipeable menu card',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4400,
      impressions: 5720,
      likes: 142,
      comments: 55,
      saves: 34,
      shares: 41,
      profileVisits: 88,
      follows: 16,
      unfollows: 3,
    },
    carousel: {
      reach: 3300,
      impressions: 4290,
      likes: 112,
      comments: 26,
      saves: 58,
      shares: 21,
      profileVisits: 79,
      follows: 12,
      unfollows: 2,
    },
    insights: {
      audienceHypothesis:
        'Viewers may leave a quick comment naming their favourite snack when the cursor physically ticks past numbered items and prices like a rapid poll.',
      categoryReason:
        'Interactive menu browsing turns a plain price list into a playful game of choosing one bite under seven seconds.',
      creativeStrength:
        'The crisp cursor-click audio paired with the sunlit plate of cutlets keeps eyes anchored on both food and menu at once.',
      creativeWeakness:
        'With twelve numbered rows flashing in roughly five seconds, specific names like Carrot Fusion Roll can blur past quickly.',
      contentGap:
        'There is no pause frame or bold pick callout highlighting one best-seller to anchor the viewer’s first order.',
    },
    experiments: {
      improvement:
        'Hold the cursor briefly on one featured snack row before cutting to the bold purple Home Craves end card.',
      controlHook: 'What happens when a printed menu starts clicking like a cursor?',
      alternativeHook: 'Pause the video. Whatever the cursor hits is your evening snack.',
      cta: 'Comment the number you’d order first.',
      nextTest:
        'Compare the steady click-through against a brief pause-to-pick beat and track comments per 1,000 reached.',
      variableTested: 'Pacing of the cursor click sequence (steady vs pause-to-pick)',
      metricToWatch: 'Comments per 1,000 reached',
      postingTimes: '4:00 pm vs 7:00 pm IST',
      hashtags: ['#SnackMenu', '#EveningCravings'],
      conversationPrompt: 'Ask “Item #1, #6 or #12 — which plate hits your table first?”',
      followUpPost: 'Film a close-up dipping moment for the most-commented menu number.',
    },
    variantAssumptions: {
      reelAssumption:
        'Rhythmic clicking audio and cursor motion invite playful “which one did you land on?” replies.',
      carouselAssumption:
        'Static readable rows allow slower browsing and higher bookmarking for future orders.',
    },
  },
  'the-s-lounge-dining': {
    slug: 'the-s-lounge-dining',
    conceptTitle: 'The S Lounge by Swagath',
    goalLabel: 'Weekday discovery · accounts reached',
    primaryMetric: 'reach',
    primaryMetricLabel: 'Accounts reached',
    contentCategoryToTest: 'Aspirational yet casual dining',
    reelDescription: 'Cocktail opener, sushi arrival and upbeat text cuts',
    carouselDescription: 'Table spread, signature drink detail and address card',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 5100,
      impressions: 6885,
      likes: 204,
      comments: 19,
      saves: 46,
      shares: 56,
      profileVisits: 112,
      follows: 21,
      unfollows: 4,
    },
    carousel: {
      reach: 3600,
      impressions: 4860,
      likes: 148,
      comments: 16,
      saves: 79,
      shares: 32,
      profileVisits: 108,
      follows: 17,
      unfollows: 3,
    },
    insights: {
      audienceHypothesis:
        'Young diners scrolling mid-week may respond faster to an upbeat human moment with bright layered drinks and sushi than a formal interior still.',
      categoryReason:
        'Aspirational yet casual dining lowers the mental barrier to booking a lounge table on an ordinary weeknight.',
      creativeStrength:
        'Breaking “You Don’t Need An Occasion To Dine With Us” across lively music cuts gives the 18-second reel clear momentum.',
      creativeWeakness:
        'High-contrast yellow kinetic words over patterned ceilings briefly compete with the drink garnish and facial expression.',
      contentGap:
        'Dish names and price cues are absent, leaving curious Sector 18 diners without a clear sense of spend or ordering options.',
    },
    experiments: {
      improvement:
        'Keep the kinetic headline slightly higher or add soft contrast shading so every word reads cleanly against the lounge ceiling.',
      controlHook: 'Who says a table full of sushi and a tall cocktail needs a special date?',
      alternativeHook: 'No birthday. No anniversary. Just Tuesday sushi and a tall glass.',
      cta: 'Share this with your weekday dinner person.',
      nextTest:
        'Test opening directly on the sushi plate arrival versus the cocktail sip while keeping the remaining music edits identical.',
      variableTested: 'Opening frame (cocktail sip vs sushi arrival)',
      metricToWatch: 'Accounts reached',
      postingTimes: '12:00 pm vs 6:30 pm IST',
      hashtags: ['#NoidaDining', '#WeekdayPlans'],
      conversationPrompt: 'Ask whether they’d start with the layered cocktail or the sushi platter.',
      followUpPost: 'Create a quick two-frame carousel pairing one signature roll with the house drink.',
    },
    variantAssumptions: {
      reelAssumption:
        'Upbeat music, human eye contact and chopstick movement help reach more new local viewers.',
      carouselAssumption:
        'A still table spread plus the clean cream address card earns higher saves for actual visits.',
    },
  },
  'the-colony-and-co-cocktails': {
    slug: 'the-colony-and-co-cocktails',
    conceptTitle: 'The Colony & Co.',
    goalLabel: 'Menu shortlisting · saves per 1,000 reached',
    primaryMetric: 'saves_per_1000',
    primaryMetricLabel: 'Saves per 1,000 reached',
    contentCategoryToTest: 'Visual menu showcases',
    reelDescription: 'Floating filmstrip stepping through seven drinks to the reservation card',
    carouselDescription: 'Seven individual pour cards with mood word and address slide',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4300,
      impressions: 5805,
      likes: 168,
      comments: 14,
      saves: 52,
      shares: 39,
      profileVisits: 99,
      follows: 18,
      unfollows: 3,
    },
    carousel: {
      reach: 3400,
      impressions: 4760,
      likes: 132,
      comments: 15,
      saves: 85,
      shares: 28,
      profileVisits: 105,
      follows: 16,
      unfollows: 3,
    },
    insights: {
      audienceHypothesis:
        'Cocktail browsers deciding where to meet in Amar Colony may bookmark individual pour cards so they can compare moods and pull up the address right before booking.',
      categoryReason:
        'Visual menu showcases act like a portable drink list when each glass carries a distinct mood word and visual texture.',
      creativeStrength:
        'The floating horizontal filmstrip visually signals progress across ATMOSPHERE, DISCOVERY, CHARACTER, LINGER, ALCHEMY, CRAFT and REVERIE.',
      creativeWeakness:
        'One-word mood labels evoke vibe nicely, but omit ingredients or mocktail/cocktail clarity for guests checking dietary preferences.',
      contentGap:
        'Short tasting notes (e.g., smoky, citrus, espresso) and a clearer note on reservation timing are missing from the final card.',
    },
    experiments: {
      improvement:
        'Add a two-word flavour tag beneath each mood word so guests can shortlist by taste, not colour alone.',
      controlHook: 'Which glass in the strip catches your eye first — discovery, craft or reverie?',
      alternativeHook: 'Seven pours in thirteen seconds. Which one gets saved first?',
      cta: 'Save this visual menu before your next Lajpat Nagar plan.',
      nextTest:
        'Compare mood words alone versus mood words paired with flavour tags and track saves per 1,000 reached.',
      variableTested: 'Text overlay (mood word alone vs mood word + flavour tag)',
      metricToWatch: 'Saves per 1,000 reached',
      postingTimes: '5:00 pm vs 8:30 pm IST',
      hashtags: ['#CocktailMenu', '#DelhiCafes'],
      conversationPrompt: 'Ask which frame they’d order first from the filmstrip.',
      followUpPost: 'Spotlight the most-mentioned glass with an ingredients breakdown.',
    },
    variantAssumptions: {
      reelAssumption:
        'The shutter-click filmstrip progress bar lifts full-clip viewing and wider discovery.',
      carouselAssumption:
        'Dedicated pour slides let guests study each glass at their own pace and save the Amar Colony address card.',
    },
  },
  'omasra-at-the-waterline': {
    slug: 'omasra-at-the-waterline',
    conceptTitle: 'At the Waterline',
    goalLabel: 'Calm discovery & service awareness · estimated reach',
    primaryMetric: 'reach',
    primaryMetricLabel: 'Estimated Reach',
    contentCategoryToTest: 'Sensory wellness storytelling & service education',
    reelDescription: 'Cinematic Wellness Reel opening at the waterline before flowing through Sound Healing, Aqua Yoga, Salt Therapy, Ayurvedic rituals and Turkish Hammam',
    carouselDescription: 'Sound Healing Educational Carousel introducing the bowl gesture, session rhythm and first-visit etiquette',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 5000,
      impressions: 6500,
      likes: 180,
      comments: 15,
      saves: 35,
      shares: 20,
      profileVisits: 100,
      follows: 15,
      unfollows: 3,
    },
    carousel: {
      reach: 3400,
      impressions: 4590,
      likes: 118,
      comments: 14,
      saves: 54,
      shares: 18,
      profileVisits: 88,
      follows: 11,
      unfollows: 2,
    },
    insights: {
      audienceHypothesis:
        'Cinematic visuals — beginning with a calm face at the waterline and moving into warm golden interiors — could attract initial attention from busy Jaipur professionals, while interactive Stories and educational follow-ups help gauge service curiosity.',
      categoryReason:
        'Sensory wellness storytelling lowers intimidation around unfamiliar experiences like Sound Healing or Turkish Hammam before asking for an enquiry.',
      creativeStrength:
        'Warm golden lighting, natural textures, slow visual transitions and clear title cards create an unmistakably calm luxury mood and strong brand recall.',
      creativeWeakness:
        'Because the 55.5-second film moves smoothly across several distinct rituals without detailing session duration or booking context, first-time viewers may admire the mood without knowing what to ask.',
      contentGap:
        'Limited service information (what happens during a first visit, what to expect in Sound Healing or Aqua Yoga, and how to book in Vaishali Nagar) leaves first-time visitors with unanswered questions that dedicated educational posts can bridge.',
    },
    experiments: {
      improvement:
        'Pair the atmospheric opening waterline hook with a concise context caption and pinned Q&A prompt so viewers intrigued by Sound Healing or Aqua Yoga know how to take the next step.',
      controlHook: 'A face at the waterline. Did you hold your breath, too?',
      alternativeHook: 'What does slowing down actually look like?',
      cta: 'Save this for your next self-care day.',
      nextTest:
        'Compare an atmospheric Reel-first introduction against an Aqua Yoga question hook to measure 3-second hold and profile visits.',
      variableTested: 'Opening line & first-visit framing (sensory pause vs Aqua Yoga curiosity hook)',
      metricToWatch: 'Estimated Reach, Saves & Profile Visits',
      postingTimes: 'Test weekday evening wind-down slots vs Sunday morning hours using Instagram Insights audience activity data once available (no guaranteed best posting time claimed).',
      hashtags: [
        '#Omasra',
        '#JaipurWellness',
        '#WellnessJaipur',
        '#SelfCareRituals',
        '#AquaYoga',
        '#MindfulLiving',
        '#LuxuryWellness',
      ],
      conversationPrompt: 'Reply to first-visit curiosity questions in comments and Story Q&As to guide follow-up educational posts.',
      followUpPost: 'Publish a short, clearly framed Sound Healing first-visit explainer answering top Story poll responses.',
    },
    variantAssumptions: {
      reelAssumption:
        'Widescreen atmospheric motion and water reflection encourage initial discovery across non-followers in Jaipur.',
      carouselAssumption:
        'A slower Sound Healing educational carousel gives cautious first-time visitors clear explanations they are more likely to bookmark for later.',
    },
    extendedReport: {
      headerLabel: 'Sample Analytics · Hypothetical Performance Data',
      customDisclaimer:
        'These projections are illustrative examples created to demonstrate my understanding of social media analytics, audience behaviour and content optimisation. They do not represent actual OMASRA campaign results.',
      bestPerformingExpected: {
        formatName: 'Cinematic Wellness Reel',
        summary:
          'In a seven-day organic illustration, the Cinematic Wellness Reel is projected to lead on top-of-funnel discovery (5,000 estimated reach; 6,500 impressions; 100 profile visits) while the Sound Healing Educational Carousel is hypothesised to earn deeper bookmarking (54 saves across 3,400 reach).',
      },
      contentWiseIntro:
        'All five formats below are proposed social media concepts illustrating strategic hypotheses across discovery, saves, shares, audience interaction, profile visits and service enquiries — none were produced or published.',
      audienceEngagementAnalysis:
        'Total sample interactions for the flagship Reel reach 250 (180 likes + 15 comments + 35 saves + 20 shares), equating to an exact 5.00% engagement rate by reach (250 ÷ 5,000 × 100). Shares (20) and saves (35) carry stronger intent than passive likes because planning a spa day or Sound Healing session in Jaipur often starts with bookmarking or sending the post to a friend or partner.',
      contentReachAnalysis:
        'Projected reach spreads highest on atmospheric short-form Reels (5,000 for Cinematic Wellness Reel; 4,200 for Aqua Yoga Awareness Reel) because movement at the waterline and pool imagery invite broader local discovery, whereas educational carousels and photography posts concentrate more tightly on warmer profile audiences.',
      reelVsCarouselAnalysis:
        'As mutually exclusive alternatives, the Sample Reel wins on broad discovery (5,000 vs 3,400 reach) and profile curiosity (100 vs 88 profile visits), while the Sample Carousel delivers a higher engagement rate by reach (6.00% vs 5.00%) and stronger save concentration (54 vs 35 saves) for guests actively shortlisting rituals.',
      formatComparisons: [
        {
          formatName: '1. Cinematic Wellness Reel',
          estimatedReach: 5000,
          estimatedImpressions: 6500,
          engagementRatePercent: 5.0,
          saves: 35,
          shares: 20,
          profileVisits: 100,
          primaryStrength: 'Higher discovery & profile visits',
          outcomeFocus:
            'Strongest top-of-funnel reach (5,000) and profile visits (100) driven by the waterline hook and golden sanctuary pacing.',
        },
        {
          formatName: '2. Sound Healing Educational Carousel',
          estimatedReach: 3400,
          estimatedImpressions: 4590,
          engagementRatePercent: 6.0,
          saves: 54,
          shares: 18,
          profileVisits: 88,
          primaryStrength: 'More saves & informed service enquiries',
          outcomeFocus:
            'Highest saves (54) and 6.00% rate as structured slides demystify what happens inside a Sound Healing session.',
        },
        {
          formatName: '3. Aqua Yoga Awareness Reel',
          estimatedReach: 4200,
          estimatedImpressions: 5460,
          engagementRatePercent: 5.24,
          saves: 42,
          shares: 28,
          profileVisits: 78,
          primaryStrength: 'More shares & curiosity discovery',
          outcomeFocus:
            'Novelty of water-based yoga triggers friend-to-friend sharing (28 shares) around Jaipur weekend self-care ideas.',
        },
        {
          formatName: '4. Interactive Instagram Stories',
          estimatedReach: 1650,
          estimatedImpressions: 2150,
          engagementRatePercent: 7.27,
          saves: 8,
          shares: 6,
          profileVisits: 62,
          primaryStrength: 'Direct audience interaction & polls',
          outcomeFocus:
            'Warm follower polls (“Sound Healing” vs “Aqua Yoga”) reveal real preferences and seed DM service enquiries.',
        },
        {
          formatName: '5. Luxury Wellness Photography Post',
          estimatedReach: 2800,
          estimatedImpressions: 3500,
          engagementRatePercent: 4.46,
          saves: 26,
          shares: 11,
          profileVisits: 54,
          primaryStrength: 'Brand positioning & aesthetic trust',
          outcomeFocus:
            'Reinforces calm architectural luxury and anchors feed cohesion beside higher-reach Reels and educational carousels.',
        },
      ],
      extraObservations: {
        expectedAudienceBehaviour:
          'Jaipur working professionals and luxury wellness browsers often watch atmospheric Reels silently or late at night, saving posts privately and scanning bio/location cues before messaging about bookings.',
        potentiallyEngagingCategories:
          'Behind-the-ritual explainers (how Sound Healing bowls or Himalayan Salt rooms work), water/sensory ASMR teasers, and calm weekend self-care prompts.',
        audienceInterests:
          'Unfamiliar boutique rituals (Aqua Yoga, Sound Healing, Turkish Hammam), soothing architectural spaces, and credible local Vaishali Nagar destination details.',
        opportunitiesForImprovement:
          'Bridge atmospheric awareness with low-friction Story polls and clear first-visit FAQs so curious scrollers feel confident transitioning from inspiration to an informed enquiry.',
      },
      additionalHooks: [
        'What does slowing down actually look like?',
        'Would you try yoga in water?',
        'Your next quiet escape could be closer than you think.',
      ],
      localAudienceTargeting:
        'Anchor captions, Stories and geo-tags around Vaishali Nagar and Jaipur wellness seekers — framing OMASRA as a peaceful sanctuary right within the city rather than an out-of-town retreat.',
      futureContentRecommendations:
        'Follow the introductory film with bite-sized, single-ritual explainers covering Sound Healing expectations, Aqua Yoga comfort notes, Turkish Hammam ritual steps, and frequently asked first-visit questions.',
    },
  },
  'omasra-a-page-of-quiet': {
    slug: 'omasra-a-page-of-quiet',
    conceptTitle: 'A Page of Quiet',
    goalLabel: 'Service awareness & saveable calm · estimated reach & saves',
    primaryMetric: 'reach',
    primaryMetricLabel: 'Estimated Reach',
    contentCategoryToTest: 'Single-service sensory storytelling (Salt Therapy)',
    reelDescription:
      'Salt Therapy Sensory Reel opening on bare footprints in golden salt before flowing through balanced stones and calm reading in warm amber light',
    carouselDescription:
      'Salt Room Educational Carousel walking first-time Jaipur guests through seating, reading atmosphere and non-clinical calm',
    startingFollowers: SCENARIO_ASSUMPTIONS.startingFollowers,
    periodLabel: SCENARIO_ASSUMPTIONS.periodLabel,
    reel: {
      reach: 4000,
      impressions: 5200,
      likes: 136,
      comments: 12,
      saves: 32,
      shares: 20,
      profileVisits: 80,
      follows: 15,
      unfollows: 3,
    },
    carousel: {
      reach: 2500,
      impressions: 3200,
      likes: 72,
      comments: 8,
      saves: 60,
      shares: 10,
      profileVisits: 65,
      follows: 10,
      unfollows: 2,
    },
    insights: {
      audienceHypothesis:
        'Jaipur professionals and quiet-luxury readers may pause longest on bare footprints in warm salt crystals and someone turning a book page, as everyday gestures turn an unfamiliar salt room into approachable rest.',
      categoryReason:
        'Single-service sensory storytelling answers “what would I actually do inside?” before asking anyone to book, lowering first-visit uncertainty.',
      creativeStrength:
        'Golden backlit salt textures, balanced dark stones and calm book-reading frames establish unmistakable tranquility without noisy editing or unsupported medical promises.',
      creativeWeakness:
        'Because ambient scenes flow without spoken narration or on-screen session details, busy scrollers still need caption context explaining duration, clothing comfort and Vaishali Nagar booking info.',
      contentGap:
        'Practical first-visit logistics — whether guests may bring their own book, comfortable attire guidelines and shared vs solo sessions — need dedicated educational slides.',
    },
    experiments: {
      improvement:
        'Pair the sensory footprint opener with a clear Vaishali Nagar context line in the first caption fold plus an approachable two-option Story poll.',
      controlHook:
        'What would you do with a room full of quiet? Turn a page, close your eyes, or simply stay still?',
      alternativeHook:
        'What would you bring to forty minutes of uninterrupted quiet?',
      cta: 'Save this for your next quiet day in Jaipur.',
      nextTest:
        'Test opening directly on the bare footprint in salt grains versus the guest turning a book page while keeping audio and caption identical.',
      variableTested: 'Opening frame (bare footprint in salt vs book page turn)',
      metricToWatch: '3-Second Hold, Reach & Saves',
      postingTimes:
        'No guaranteed best posting hour is claimed; schedule tests should compare evening decompression windows against calm weekend mornings using verified Instagram Insights audience activity data once live.',
      hashtags: [
        '#OMASRA',
        '#SaltTherapy',
        '#JaipurWellness',
        '#WellnessJaipur',
        '#LuxuryWellness',
        '#QuietLuxury',
        '#VaishaliNagar',
        '#RestorativeSpace',
        '#MindfulLiving',
      ],
      conversationPrompt:
        'Run a simple Story poll (“Reading a book” vs “Enjoying the silence”) and convert replies into FAQ tiles.',
      followUpPost:
        'Publish the recommended five-slide Salt Room Educational Carousel addressing common first-time questions.',
    },
    variantAssumptions: {
      reelAssumption:
        'Atmospheric movement in salt crystals, balanced stones and warm golden light drives broader non-follower discovery (4,000 reach) and 80 profile visits.',
      carouselAssumption:
        'A structured educational deck concentrates higher save intent (60 saves; 6.00% ER by reach) among viewers planning their visit.',
    },
    extendedReport: {
      panelTitleOverride: 'Performance Analysis & Strategic Forecast',
      headerLabel: 'SAMPLE ANALYTICS — HYPOTHETICAL DATA',
      customDisclaimer:
        'The following performance projections are illustrative examples created to demonstrate my understanding of social media reporting, audience behaviour and content optimisation. They do not represent actual OMASRA Instagram Insights or verified campaign results.',
      bestPerformingExpected: {
        formatName: 'Salt Therapy Sensory Reel (Reach) · Salt Room Educational Carousel (Saves & ER)',
        summary:
          'In this illustrative 7-day scenario, the Sample Reel leads overall top-of-funnel reach (4,000 accounts reached; 5,200 impressions; 80 profile visits; +12 net followers at +0.60%) while the Sample Educational Carousel demonstrates deeper save concentration (60 saves; 6.00% ER across 2,500 reach).',
      },
      contentWiseIntro:
        'Recommended supporting formats below illustrate strategic hypotheses only across awareness, saveability, sharing and profile discovery — they do not represent published client campaigns.',
      audienceEngagementAnalysis:
        'Total Reel sample interactions equal 200 (136 likes + 12 comments + 32 saves + 20 shares), representing an exact 5.00% Engagement Rate by Reach (200 ÷ 4,000 × 100). Noticeably, high-intent Saves (32) and Shares (20) account for 26% of all interactions — reflecting thoughtful planning behaviour rather than passive double-taps.',
      contentReachAnalysis:
        'Warm golden salt imagery and gentle sound pacing extend the Reel cleanly beyond existing followers (4,000 reach / 5,200 impressions, 1.30 frequency), whereas supporting Carousels and FAQ cards capture high-intent mid-funnel exploration.',
      reelVsCarouselAnalysis:
        'Comparing both formats side by side (never summed): Sample Reel leads Discovery (4,000 vs 2,500 reach; 5,200 vs 3,200 impressions; 80 vs 65 profile visits; +12 vs +8 net follows), while Sample Educational Carousel leads Engagement Rate (6.00% vs 5.00%) and Saves (60 vs 32) for pre-visit planning.',
      formatComparisons: [
        {
          formatName: '1. Salt Therapy Sensory Reel',
          estimatedReach: 4000,
          estimatedImpressions: 5200,
          engagementRatePercent: 5.0,
          saves: 32,
          shares: 20,
          profileVisits: 80,
          primaryStrength: 'Broad sensory discovery & profile traffic',
          outcomeFocus:
            'Introduces the Vaishali Nagar salt room atmosphere to new local audiences (4,000 reach; 200 total interactions).',
        },
        {
          formatName: '2. Salt Room Educational Carousel',
          estimatedReach: 2500,
          estimatedImpressions: 3200,
          engagementRatePercent: 6.0,
          saves: 60,
          shares: 10,
          profileVisits: 65,
          primaryStrength: 'Highest saves & 6.00% ER',
          outcomeFocus:
            'Answers practical first-visit expectations slide by slide, rewarding bookmarking (60 saves) ahead of booking.',
        },
        {
          formatName: '3. Quiet Reading Lifestyle Post',
          estimatedReach: 2100,
          estimatedImpressions: 2700,
          engagementRatePercent: 4.76,
          saves: 24,
          shares: 11,
          profileVisits: 42,
          primaryStrength: 'Emotional lifestyle alignment',
          outcomeFocus:
            'Resonates with book readers and offline-rest advocates seeking mid-week sanctuary inspiration.',
        },
        {
          formatName: '4. Interactive Salt Room Story Poll',
          estimatedReach: 1400,
          estimatedImpressions: 1850,
          engagementRatePercent: 7.14,
          saves: 6,
          shares: 5,
          profileVisits: 54,
          primaryStrength: 'Two-way audience curiosity',
          outcomeFocus:
            'Warm followers respond quickly to low-friction “Reading a book vs Enjoying the silence” Story prompts.',
        },
        {
          formatName: '5. First-Visit FAQ Highlight Card',
          estimatedReach: 1850,
          estimatedImpressions: 2380,
          engagementRatePercent: 5.41,
          saves: 38,
          shares: 9,
          profileVisits: 58,
          primaryStrength: 'Practical enquiry conversion support',
          outcomeFocus:
            'Clears everyday attire and etiquette questions so interested guests feel comfortable messaging the studio.',
        },
      ],
      extraObservations: {
        expectedAudienceBehaviour:
          'Viewers often save serene sanctuary Reels late in the evening or share them quietly in 1-to-1 DMs when coordinating a restorative weekend break in Jaipur.',
        potentiallyEngagingCategories:
          'Tactile sensory loops (tracing salt crystals, balanced stones), unplugged reading-hour invitations and honest non-clinical walkthroughs.',
        audienceInterests:
          'Architectural wellness spaces, screen-free downtime, Vaishali Nagar luxury escapes and calm shared rituals for two.',
        opportunitiesForImprovement:
          'Reduce abstractness by pairing cinematic Salt Therapy atmosphere with clear practical cues (session flow, reading option and location) without exaggerating health outcomes.',
        strategicObservationQuote:
          '“When calming imagery is paired with honest everyday context — such as sitting with a book in warm amber light — curiosity transforms quietly into saved intent.”',
      },
      additionalHooks: [
        'What would you bring to forty minutes of uninterrupted quiet?',
        'Footprints in warm salt, zero phone notifications for an hour.',
        'Would you read a chapter or simply close your eyes inside a salt room?',
        'Sometimes self-care is nothing louder than golden light and turning a page.',
      ],
      localAudienceTargeting:
        'Use concise Vaishali Nagar / Jaipur geographical context in captions and Story location stickers so local wellness seekers recognise OMASRA as an accessible in-city pause.',
      futureContentRecommendations:
        'Informational Strategy Recommendations (not additional portfolio projects): expand Salt Therapy awareness through seven focused supporting topics listed below.',
      engagementStrategyList: [
        'Pin a calming first-visit FAQ comment answering attire, timing and reading-material questions.',
        'Follow every Reel launch within 24 hours with a two-option Story poll (“Reading a book” vs “Enjoying the silence”).',
        'Acknowledge early DMs and comments with warm, non-clinical hospitality tone inviting Vaishali Nagar visits.',
        'Tag Vaishali Nagar, Jaipur location cues consistently across Reels, Stories and Highlight covers.',
        'Encourage guest-friendly Shares by highlighting quiet seating for two in natural wooden loungers.',
        'Review actual Save-to-Reach and Profile-Visit ratios in live Instagram Insights before adjusting cadence.',
      ],
      futureContentList: [
        'What a calm forty-minute Salt Room session looks like (sensory walkthrough, zero medical claims).',
        'Book-friendly quiet corner spotlight designed for slow afternoon readers in Jaipur.',
        'How Video 01 (full sanctuary) and Video 02 (Salt Therapy) fit together across a monthly feed grid.',
        'Gentle ASMR micro-clip showcasing fine salt texture and balanced dark stones.',
        'Weekend Reset for Two narrative pairing loungers and warm golden interior shots.',
        'First-Visit Etiquette carousel covering arrival, comfort clothing and digital-detox mindset.',
        'Seasonal Vaishali Nagar self-care checklist prompt inviting saves ahead of holiday stress.',
      ],
      useDonutBreakdown: true,
      dailySeries: [
        { dayLabel: 'Day 1', reach: 950, impressions: 1240, profileVisits: 20, netFollows: 3 },
        { dayLabel: 'Day 2', reach: 1050, impressions: 1360, profileVisits: 22, netFollows: 4 },
        { dayLabel: 'Day 3', reach: 700, impressions: 910, profileVisits: 14, netFollows: 2 },
        { dayLabel: 'Day 4', reach: 500, impressions: 650, profileVisits: 10, netFollows: 1 },
        { dayLabel: 'Day 5', reach: 350, impressions: 455, profileVisits: 6, netFollows: 1 },
        { dayLabel: 'Day 6', reach: 250, impressions: 325, profileVisits: 5, netFollows: 1 },
        { dayLabel: 'Day 7', reach: 200, impressions: 260, profileVisits: 3, netFollows: 0 },
      ],
    },
  },
};

export function getConceptPerformanceScenario(
  slug: string,
): ConceptPerformanceScenario | null {
  return CONCEPT_PERFORMANCE_SCENARIOS[slug] ?? null;
}
