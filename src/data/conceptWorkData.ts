import type { ResolvedUploadAsset } from '../utils/uploadedAssets';

export interface ConceptWorkEntry {
  slug: string;
  title: string;
  category: string;
  mediaType?: 'image' | 'video';
  imageUrl?: string;
  videoUrl?: string;
  videoWidth?: number;
  videoHeight?: number;
  videoDurationLabel?: string;
  contentHash?: string;
  assetCandidates: [string, string, string];
  imageAlt: string;
  skills: [string, string, string];
  creativeHeadline: string;
  hook: string;
  theGoal: string;
  theIdea: string;
  roleHeading?: 'My role' | 'My approach' | 'My Approach';
  myRole: [string, string, string];
  toolsHeading?: 'Tool in context' | 'Tools and process';
  toolInContext: string;
  whatILearnt: string;
  sourceCredit?: string;
  subtitleLabel?: string;
  entryLabelOverride?: string;
  backLabelOverride?: string;
  isOmasraBrandEntry?: boolean;
  videoNumberLabel?: string;
  roleSubtitle?: string;
  layoutMode?: 'side-by-side' | 'widescreen-feature';
  editorialStrategy?: {
    strategicObjectives?: string[];
    visualSectionHeading?: string;
    targetAudienceIntro: string;
    targetAudienceSegments: Array<{
      audience: string;
      connection: string;
    }>;
    audienceInsightQuote?: string;
    audienceDistinctionNote?: string;
    visualElementsReasoning: Array<{
      element: string;
      explanation: string;
    }>;
    creditClarification: {
      intro: string;
      notCreditedFor: string[];
      brandCreditPreserved: string;
    };
    socialContentStrategy: {
      disclaimerLabel: string;
      pillars: string[];
      proposedFormats: Array<{
        format: string;
        idea: string;
      }>;
      captionSectionHeading?: string;
      sampleCaption: string;
      sampleCta: string;
      alternativeHooks?: string[];
      sampleStoryPoll: {
        question: string;
        options: [string, string];
      };
    };
  };
}

export interface ResolvedConceptWorkEntry extends ConceptWorkEntry {
  mediaType: 'image' | 'video';
  imageUrl: string;
  resolvedFileName: string;
}

export const CONCEPT_WORK_META = {
  heading: 'Concept Work',
  introduction:
    'Before I plan a post, I picture the person scrolling. Are they deciding what to order, who to invite or where to sit? Each idea here starts with one of those little decisions.',
  byline: 'Shagun Singhal · Social media concepts & copy',
  entryLabel: 'Self-initiated concept',
  actionLabel: 'View concept',
  backLabel: 'Back to Concept Work',
} as const;

export const CONCEPT_WORK_ENTRIES: ConceptWorkEntry[] = [
  {
    slug: 'at-the-pass',
    title: 'At the Pass',
    category: 'Chef-led dining',
    imageUrl: '/assets/aistudio/1_bd55addd.jpeg',
    assetCandidates: [
      '01-at-the-pass.webp',
      '1(8).webp',
      '01-at-the-pass/visual-reference.webp',
    ],
    imageAlt:
      'Dark restaurant feed with a fork lifting noodles in the centre, a chef under amber light and steam rising in the kitchen.',
    skills: ['Food storytelling', 'Visual hierarchy', 'Hook writing'],
    creativeHeadline: 'The Last Ten Seconds',
    hook: 'Can you taste a dish before the fork reaches your mouth?',
    theGoal: 'Help a diner imagine the texture of a dish from a single still image.',
    theIdea:
      'I’d open on a fork lifting noodles against a dark background. A few strands still trail back to the pan. A cut to the chef and a cloud of steam tells you just how hot that first bite might be.',
    myRole: [
      'Chose the fork lift as the opening frame.',
      'Planned a Reel around the lift, the chef and the steam.',
      'Wrote a hook that asks the viewer to imagine tasting the dish.',
    ],
    toolInContext:
      'I used ChatGPT to explore how to describe texture through movement. The fork lift gave the copy its starting point.',
    whatILearnt:
      'I learnt to look for the second before a bite, when a still image can suggest movement.',
  },
  {
    slug: 'after-hours',
    title: 'After Hours',
    category: 'Bar & shared dining',
    imageUrl: '/assets/aistudio/Cinematic_Style___Mood_ee6161a0.jpg',
    assetCandidates: [
      '02-after-hours.webp',
      'Cinematic Style & Mood(5).webp',
      '02-after-hours/visual-reference.webp',
    ],
    imageAlt:
      'Warm bar interiors with a bartender, shared plates, three differently coloured drinks and hands reaching across a table.',
    skills: ['Audience insight', 'Social copywriting', 'Feed planning'],
    creativeHeadline: 'One Table, Three Tastes',
    hook: 'Three glasses land on the table. Which one would your best friend reach for?',
    theGoal:
      'Give the person planning a group dinner a post their friends can easily reply to.',
    theIdea:
      'I’d start with three glasses in different colours and ask everyone to pick one. Then I’d pull back to the table they could share. The group gets a small decision to make together before anyone has to settle the whole evening.',
    myRole: [
      'Picked three contrasting drinks for a group poll.',
      'Planned the cut from individual glasses to shared plates.',
      'Drafted the prompt “Citrus, berry or a surprise?”',
    ],
    toolInContext:
      'I used ChatGPT to draft group-chat prompts and turn the three glasses into a simple choice.',
    whatILearnt:
      'I learnt that a specific question gives someone a clearer reason to share a post.',
  },
  {
    slug: 'the-velvet-booth',
    title: 'The Velvet Booth',
    category: 'Intimate bistro',
    imageUrl: '/assets/aistudio/COVE_FOOD_PHOTO_para_STUD_Recoleta_27a1df95.jpg',
    assetCandidates: [
      '03-the-velvet-booth.webp',
      'COVE FOOD PHOTO para STUD Recoleta(5).webp',
      '03-the-velvet-booth/visual-reference.webp',
    ],
    imageAlt:
      'Bistro feed with a burgundy booth, white plates, a green upholstered seat and equestrian details on the wall.',
    skills: ['Visual direction', 'Audience insight', 'Composition'],
    creativeHeadline: 'A Booth for Two',
    hook: 'Would you choose this table before you’d even seen the menu?',
    theGoal: 'Help a couple picture where they would sit for a quiet dinner.',
    theIdea:
      'I’d set the camera at a seated guest’s eye level and frame the white plate against red velvet. Just as the sauce hits the plate, a second fork would enter from across the table. One small gesture puts someone in the opposite seat.',
    myRole: [
      'Selected the red booth as the setting for the concept.',
      'Planned a seated camera angle and a second-fork detail.',
      'Used the contrast between white plates and red velvet to guide the framing.',
    ],
    toolInContext:
      'I used ChatGPT to turn the idea of an intimate dinner into a shot list built around a guest’s point of view.',
    whatILearnt:
      'I learnt how much the camera’s height changes whether a viewer feels like a guest or an observer.',
  },
  {
    slug: 'dinner-light',
    title: 'Dinner Light',
    category: 'Evening dining',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.27_PM_66680722.jpeg',
    assetCandidates: [
      '04-dinner-light.webp',
      'WhatsApp Image 2026-11-11 at 11.50.27 PM(3).webp',
      '04-dinner-light/visual-reference.webp',
    ],
    imageAlt:
      'Dinner Light feed with a central Golden Hour invitation, four text-led corners, blue seating, plated dishes and drinks.',
    skills: ['Feed planning', 'Typography', 'Call-to-action writing'],
    creativeHeadline: 'The Golden Hour',
    hook: 'If the light is part of dinner, what time should you book?',
    theGoal:
      'Help someone planning an evening out spot the invitation and know what to ask when booking.',
    theIdea:
      'I’d keep the invitation in the centre and use the corners for opening hours, drinks and food. Between the headlines, the blue seats and softly lit table give guests a glimpse of where they could spend the evening.',
    myRole: [
      'Mapped the central invitation and four supporting text posts.',
      'Identified where room photographs could break up the copy.',
      'Drafted the invitation “Ask us for a table at sunset.”',
    ],
    toolInContext:
      'I used ChatGPT to separate the invitation from the booking question and keep each line focused on one decision.',
    whatILearnt:
      'I learnt to give each headline one job so a guest can find the next step at a glance.',
  },
  {
    slug: 'the-roast-room',
    title: 'The Roast Room',
    category: 'Neighbourhood café',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.45_PM_02bf50ca.jpeg',
    assetCandidates: [
      '05-the-roast-room.webp',
      'WhatsApp Image 2026-11-11 at 11.50.45 PM(3).webp',
      '05-the-roast-room/visual-reference.webp',
    ],
    imageAlt:
      'Café board with six round Highlight icons, an espresso pour, a person sipping coffee, bookshelves and a quiet window table.',
    skills: ['Audience empathy', 'Café storytelling', 'Visual direction'],
    creativeHeadline: 'A Table for One',
    hook: 'Ever walked past a café because you couldn’t see where you’d sit alone?',
    theGoal:
      'Help a first-time solo visitor picture a comfortable place to sit before they walk in.',
    theIdea:
      'I’d begin with the empty chair beside the bookshelves. A cup landing on the table and the sound of a page turning would follow. For someone stepping into a café alone, that small ritual can make the room feel familiar.',
    myRole: [
      'Chose the empty chair as the opening visual.',
      'Planned a short sequence from finding a seat to the first sip.',
      'Wrote the opening line around a solo visitor’s hesitation.',
    ],
    toolInContext:
      'I used ChatGPT to shape the opening question around arriving alone and the small details a new visitor might look for.',
    whatILearnt:
      'I learnt that an empty chair can give someone a place to picture themselves.',
  },
  {
    slug: 'home-craves-menu',
    title: 'Home Craves',
    category: 'Snack menu & quick dining',
    mediaType: 'video',
    videoUrl: '/assets/aistudio/concepts/home-craves-menu.mp4',
    videoWidth: 720,
    videoHeight: 1290,
    videoDurationLabel: '7s vertical clip · Audio included',
    contentHash: 'bf85ae13d9f66ae94e6610ac27b8a931d3a2085a5fe2ebb3383d9eb97e6b1e01',
    assetCandidates: [
      'home-craves-menu.mp4',
      'From_Klickpin.com-_Style_these_dreamy_content_strategy_ideas_that_make_everything_look_instantly_polished_with_aesthetic_touches_that_photograph_b_bf85ae13.mp4',
      'concepts/home-craves-menu.mp4',
    ],
    imageAlt:
      'Sunlit café table with golden cutlets, ketchup and a printed Home Craves menu as a cursor clicks down numbered snack items before cutting to the purple brand mark.',
    skills: ['Hook writing', 'Sound-led pacing', 'Menu storytelling'],
    creativeHeadline: 'The Menu You Can Hear',
    hook: 'What happens when a printed menu starts clicking like a cursor?',
    theGoal:
      'Help a hungry scroller spot the snack lineup and choose one item to crave in seven seconds.',
    theIdea:
      'I’d keep the camera locked on the sunlit table and let the cursor move straight down the printed Home Craves menu while crisp clicking sounds punctuate each row. Keeping the golden cutlets and dipping sauce visible beside the board connects the choice directly to the food, before cutting to the bold purple brand mark. For a snack brand, turning a static price list into a rhythmic moment makes browsing feel playful instead of flat.',
    roleHeading: 'My approach',
    myRole: [
      'Anchor the opening second on the cursor sound and headline together.',
      'Hold the plate of cutlets beside the menu so viewers pair prices with texture.',
      'Close cleanly on the purple Home Craves end card for instant recall.',
    ],
    toolsHeading: 'Tools and process',
    toolInContext:
      'No confirmed editing tools are listed for this clip. As a proposed process, I’d pair a locked-off tabletop shot with rhythmic UI click audio and time the purple end-card cut to the final click so the brand mark lands on the beat.',
    whatILearnt:
      'A familiar sound effect can turn a plain list of menu items into a scroll-stopping beat.',
    sourceCredit:
      'Source credit retained: Home Craves branding and footage as supplied in the uploaded clip. Self-initiated creative analysis; filming, editing and account management are not claimed.',
  },
  {
    slug: 'the-s-lounge-dining',
    title: 'The S Lounge by Swagath',
    category: 'Lounge & casual dining',
    mediaType: 'video',
    videoUrl: '/assets/aistudio/concepts/the-s-lounge-dining.mp4',
    videoWidth: 720,
    videoHeight: 1280,
    videoDurationLabel: '18s vertical clip · Audio included',
    contentHash: '0d6c05970cbe498b549beb6c2233cdcf6496deb6ce654de55400f70ff035e98c',
    assetCandidates: [
      'the-s-lounge-dining.mp4',
      'From_Klickpin.com-_Unique_meal_prep_lunch_ideas_that_help_you_create_a_polished_look_with_very_simple_and_affordable_details_for_people_who_want_s_0d6c0597.mp4',
      'concepts/the-s-lounge-dining.mp4',
    ],
    imageAlt:
      'Guest at a lounge table sipping a layered cocktail while sushi arrives under upbeat music and text reading “You Don’t Need An Occasion To Dine With Us”, ending on The S Lounge by Swagath Noida card.',
    skills: ['Visual storytelling', 'Kinetic typography', 'Pacing & music'],
    creativeHeadline: 'No Occasion Needed',
    hook: 'Who says a table full of sushi and a tall cocktail needs a special date?',
    theGoal:
      'Help a weekday diner picture turning an ordinary evening into a relaxed table for one or two.',
    theIdea:
      'Opening on a guest sipping a layered red-to-green drink under bright amber lounge light sets an approachable mood straight away, underscored by upbeat music. As sushi plates glide onto the marble table, bold serif-and-yellow type reads “You Don’t Need An Occasion To Dine With Us”, then tight chopstick cuts lead to a natural smile and wave before the cream Sector 18 Noida end card. That shift from invitation to lived moment makes the venue feel easy to visit on any weeknight.',
    roleHeading: 'My approach',
    myRole: [
      'Open on the eye-level cocktail frame before revealing the plates.',
      'Break the core line into three timed beats across the music drops.',
      'End with the warm cream venue card and Noida address for easy saving.',
    ],
    toolsHeading: 'Tools and process',
    toolInContext:
      'No confirmed editing tools are listed for this clip. As a proposed process, I’d sync the three text phrases to the upbeat audio transitions, keep the chopstick lift close enough to read texture, and hold the end card long enough to screenshot the Sector 18 address.',
    whatILearnt:
      'Splitting one simple promise across three motion beats lets viewers feel the vibe before they read the address.',
    sourceCredit:
      'Source credit retained: The S Lounge by Swagath (Block-3, Sector 18, Noida) branding and footage as supplied in the uploaded clip. Self-initiated creative analysis; filming, editing and account management are not claimed.',
  },
  {
    slug: 'the-colony-and-co-cocktails',
    title: 'The Colony & Co.',
    category: 'Cocktail bar & café',
    mediaType: 'video',
    videoUrl: '/assets/aistudio/concepts/the-colony-and-co-cocktails.mp4',
    videoWidth: 720,
    videoHeight: 1280,
    videoDurationLabel: '13s vertical clip · Audio included',
    contentHash: 'ef1905755510e1f9b73c75e7a34b5a014677f94a0f6cf187149e243dc50c1f2c',
    assetCandidates: [
      'the-colony-and-co-cocktails.mp4',
      'WhatsApp_Video_2026-11-12_at_12.12.33_AM_ef190575.mp4',
      'concepts/the-colony-and-co-cocktails.mp4',
    ],
    imageAlt:
      'Seven signature drinks stepped through a floating horizontal thumbnail bar with mood words from ATMOSPHERE to REVERIE and shutter-click transitions, ending on The Colony & Co. Lajpat Nagar reservation card.',
    skills: ['Visual direction', 'Format design', 'Mood sequencing'],
    creativeHeadline: 'Pick Your Pour',
    hook: 'Which glass in the strip catches your eye first — discovery, craft or reverie?',
    theGoal:
      'Help a cocktail-bar browser preview the full drink lineup and save their favourites before visiting Lajpat Nagar.',
    theIdea:
      'The clip floats a sleek horizontal thumbnail strip over each full-frame cocktail, lighting up words like ATMOSPHERE, DISCOVERY, CHARACTER, LINGER, ALCHEMY, CRAFT and REVERIE as soft shutter clicks advance the highlight box. Pairing smoke, bright citrus yellows, deep greens and an amber pour over ice with a live preview bar lets viewers sense the whole menu in thirteen seconds before settling on the gold emblem and reservation number. It works like a visual tasting flight that rewards a quick save.',
    roleHeading: 'My approach',
    myRole: [
      'Use the floating thumbnail strip so viewers always know how many pours remain.',
      'Pair each mood word with a distinct drink colour and smoke or pour texture.',
      'Close on the gold medallion logo and Amar Colony reservation details.',
    ],
    toolsHeading: 'Tools and process',
    toolInContext:
      'No confirmed editing tools are listed for this clip. As a proposed process, I’d align the thumbnail-strip step highlight to soft camera-shutter audio cues, vary light and dark backdrops between consecutive drinks, and keep the reservation callout steady over the final espresso-style glass.',
    whatILearnt:
      'A visible progress strip turns a montage of drinks into an experience viewers instinctively want to finish.',
    sourceCredit:
      'Source credit retained: The Colony & Co. (C-31, Main Market Amar Colony, Lajpat Nagar-04, New Delhi) branding and footage as supplied in the uploaded clip. Self-initiated creative analysis; filming, editing and account management are not claimed.',
  },
  {
    slug: 'omasra-at-the-waterline',
    title: 'At the Waterline',
    subtitleLabel: 'The Art of Slowing Down',
    entryLabelOverride: 'Professional Brand Work',
    backLabelOverride: 'Back to Social Media Management',
    isOmasraBrandEntry: true,
    videoNumberLabel: 'Video 01 of 02',
    roleSubtitle: 'Social Media Manager · Brand Experience & Wellness Storytelling',
    category: 'OMASRA Wellness Centre · Jaipur · Luxury Wellness, Spa & Lifestyle',
    mediaType: 'video',
    layoutMode: 'widescreen-feature',
    videoUrl: '/assets/aistudio/concepts/omasra-at-the-waterline.mp4',
    videoWidth: 1920,
    videoHeight: 818,
    videoDurationLabel: '55.5s widescreen cinema clip (2.35:1) · Audio included',
    contentHash: 'b2c152233a8b294d2ae05c191bce8ec2470f49540f11d463370847e03a9e8a91',
    assetCandidates: [
      'omasra-at-the-waterline.mp4',
      'omasra-main-video_q7STKE2x-no-watermark_b2c15223.mp4',
      'concepts/omasra-at-the-waterline.mp4',
    ],
    imageAlt:
      'Widescreen brand film for OMASRA Wellness Centre opening on a guest resting at the pool waterline before moving through Sound Healing, Aqua Yoga, Salt Therapy, Ayurvedic rituals and Turkish Hammam, ending on the OMASRA — A Venture from Style ’n’ Scissors card.',
    skills: ['Social Media Strategy', 'Visual Storytelling', 'Audience Psychology'],
    creativeHeadline: 'The Art of Slowing Down',
    hook: '“A face at the waterline. Did you hold your breath, too?”',
    theGoal:
      'I wanted to explore how a wellness brand could introduce its experience to people in Jaipur who are looking for a moment away from their everyday routine, helping them imagine their first visit before they even step inside.',
    theIdea:
      'The film begins with a face resting at the waterline before moving into warm golden interiors, gentle movements and intimate wellness rituals.\n\nWhat interests me is how these small sensory details can communicate the feeling of a place.\n\nMy social media approach would use this atmosphere to build curiosity, introduce unfamiliar wellness experiences and encourage potential visitors to imagine themselves taking a quiet moment at OMASRA.',
    roleHeading: 'My Approach',
    myRole: [
      'I would use the opening waterline shot as the visual hook to encourage viewers to pause.',
      'I would introduce individual wellness experiences through educational posts, Stories and interactive audience polls.',
      'I would use audience questions and responses to plan follow-up content addressing first-visit curiosity and service awareness.',
    ],
    toolsHeading: 'Tools and process',
    toolInContext:
      'This entry focuses strictly on Social Media Management, visual storytelling interpretation, audience communication and proposed Instagram content planning around the brand film — without claiming filming, video editing or camera production.',
    whatILearnt:
      'This project helped me understand how sensory storytelling can make an unfamiliar service feel more approachable.\n\nI learnt that pairing a service name with one clear visual gesture, such as a practitioner guiding a mallet around a bowl, can help audiences understand an experience more easily.\n\nIt also helped me explore how emotional communication can support the positioning of a premium wellness brand on social media.',
    sourceCredit:
      'Original brand credits preserved: OMASRA Wellness Centre (Queens Road, Vaishali Nagar, Jaipur) — A Venture from Style ’n’ Scissors. Professional Brand Work (Social Media Manager perspective); filming, video editing, colour grading and camera operation are not claimed.',
    editorialStrategy: {
      targetAudienceIntro:
        'Social media communication built around calm sensory pacing speaks to emotional fatigue rather than hard sales — inviting each audience segment in Jaipur to picture stillness, unhurried hospitality and tactile care before booking.',
      targetAudienceSegments: [
        {
          audience: 'Working professionals',
          connection:
            'Responds to visual cues of nervous-system quiet after screen-heavy weeks — the opening breath at the waterline signals immediate mental decompression inside Jaipur without out-of-city travel.',
        },
        {
          audience: 'Wellness-conscious individuals',
          connection:
            'Drawn to purposeful modalities shown clearly by name (Sound Healing, Aqua Yoga, Salt Therapy, Ayurvedic rituals), especially when paired with educational context rather than vague spa clichés.',
        },
        {
          audience: 'Luxury lifestyle audiences',
          connection:
            'Appreciates unhurried editorial restraint: brass vessels, arched white-stone corridors, warm recessed light and the refined “A Venture from Style ’n’ Scissors” signature.',
        },
        {
          audience: 'People exploring premium self-care experiences',
          connection:
            'Feels reassured when intimidating rituals are broken down into human-scale details, helping curious first-timers overcome “what happens once I walk in?” hesitation.',
        },
        {
          audience: 'Individuals interested in relaxation and wellness',
          connection:
            'Finds an approachable emotional invitation (“Did you hold your breath, too?”) that turns passive scrolling into imagining an unhurried afternoon of rest.',
        },
      ],
      visualElementsReasoning: [
        {
          element: 'Water and reflection',
          explanation:
            'Communicates weightlessness and an immediate sensory reset, attracting stressed urban scrollers and anchoring OMASRA as a tranquil urban sanctuary.',
        },
        {
          element: 'Warm golden lighting',
          explanation:
            'Signals sanctuary warmth and unhurried luxury instead of sterile clinical brightness, building immediate aesthetic trust with discerning guests.',
        },
        {
          element: 'Slow visual transitions',
          explanation:
            'Mirrors an exhale in pacing itself — breaking the frantic rhythm of fast-cut feeds and positioning the brand around unhurried hospitality.',
        },
        {
          element: 'Natural textures',
          explanation:
            'Rough stone arches, crystal salt crystals, hammered brass bowls and linen towels ground luxury in tactile authenticity.',
        },
        {
          element: 'Wellness rituals',
          explanation:
            'Handing over brass bowls, oil dripping gently in Shirodhara and herbal potli compresses communicate attentive one-to-one care.',
        },
        {
          element: 'Human expressions',
          explanation:
            'Calm, eyes-closed expressions at the waterline and resting loungers allow viewers to mirror the emotional relief of the guest.',
        },
        {
          element: 'Sound Healing',
          explanation:
            'Visualising practitioners guiding a mallet around the singing bowl demystifies an unfamiliar practice through one unforgettable gesture.',
        },
        {
          element: 'Aqua Yoga',
          explanation:
            'Showing mindful poses supported by turquoise water introduces movement-in-water as approachable and restorative rather than intimidating.',
        },
        {
          element: 'Turkish Hammam',
          explanation:
            'Pillow-like foam billows beside mosaic tile and brass lanterns signal traditional bathing heritage and restorative indulgence.',
        },
        {
          element: 'Premium brand presentation',
          explanation:
            'Restrained title cards and the closing burgundy monogram with “A Venture from Style ’n’ Scissors” consolidate credibility and luxury positioning.',
        },
      ],
      creditClarification: {
        intro:
          'I did not shoot this video and I did not edit this video. This portfolio entry presents my work strictly through social media strategy, content interpretation, audience communication and proposed content planning.',
        notCreditedFor: [
          'Videography',
          'Cinematography',
          'Video editing',
          'Camera operation',
          'Colour grading',
          'Video production',
        ],
        brandCreditPreserved:
          'All original brand credits are preserved cleanly, including OMASRA Wellness Centre (Queens Road, Vaishali Nagar, Jaipur) and “A Venture from Style ’n’ Scissors”. Neither brand account management nor published campaign results are claimed.',
      },
      socialContentStrategy: {
        disclaimerLabel: 'Proposed Social Media Ideas — Not Published or Managed Account Content',
        pillars: [
          'Luxury Wellness Experiences',
          'Mindful Living',
          'Service Awareness',
          'Sensory Storytelling',
          'Self-Care Education',
          'Audience Engagement',
        ],
        proposedFormats: [
          {
            format: 'Instagram Reels',
            idea: 'Cut an atmospheric opener around the first three seconds at the waterline followed by brief named glimpses of Sound Healing, Aqua Yoga and Turkish Hammam.',
          },
          {
            format: 'Educational Carousels',
            idea: 'Build a slide-by-slide “What happens during your first Sound Healing session?” guide translating sensory imagery into practical comfort.',
          },
          {
            format: 'Instagram Stories',
            idea: 'Share quiet hallway frames and incense close-ups with tap-through ritual spotlights and subtle Vaishali Nagar location cues.',
          },
          {
            format: 'Interactive Polls',
            idea: 'Run two-option Story polls asking followers which ritual they feel most curious to try first (e.g., Sound Healing vs Aqua Yoga).',
          },
          {
            format: 'Service Introduction Posts',
            idea: 'Dedicate individual posts to Salt Therapy, Ayurvedic rituals and Turkish Hammam so each experience earns clear naming and context.',
          },
          {
            format: 'Frequently Asked Questions',
            idea: 'Compile recurring Story/DM questions around first-visit expectations, comfort and preparation into clean, saveable Q&A cards.',
          },
          {
            format: 'Lifestyle-Based Content',
            idea: 'Frame mid-week decompression and weekend self-care pauses in Jaipur around unhurried mental rest rather than special occasions.',
          },
        ],
        sampleCaption:
          'When was the last time you gave yourself permission to slow down?\n\nFrom the stillness of water to the gentle rhythm of wellness rituals, discover a quieter side of Jaipur.\n\nWhich experience would you explore first?',
        sampleCta: 'Save this for your next self-care day.',
        sampleStoryPoll: {
          question: 'Which experience would you try first?',
          options: ['Sound Healing', 'Aqua Yoga'],
        },
      },
    },
  },
  {
    slug: 'omasra-a-page-of-quiet',
    title: 'A Page of Quiet',
    subtitleLabel: 'The Salt Therapy Experience',
    entryLabelOverride: 'Professional Brand Work',
    backLabelOverride: 'Back to Social Media Management',
    isOmasraBrandEntry: true,
    videoNumberLabel: 'Video 02 of 02',
    roleSubtitle: 'Social Media Manager · Service Awareness & Sensory Storytelling',
    category: 'OMASRA Wellness Centre · Jaipur · Salt Therapy · Luxury Wellness, Spa & Lifestyle',
    mediaType: 'video',
    layoutMode: 'widescreen-feature',
    videoUrl: '/assets/aistudio/concepts/omasra-a-page-of-quiet.mp4',
    videoWidth: 1920,
    videoHeight: 818,
    videoDurationLabel: '33.83s widescreen cinema clip (2.35:1) · Audio included',
    contentHash: 'e6eda7b79809b3aca9c201c1c2a96208a2bcc4a227f04ee7de2beec11dfb8e50',
    assetCandidates: [
      'omasra-a-page-of-quiet.mp4',
      'salt-therapyo-mp4_yP9GXYnb-no-watermark_e6eda7b7.mp4',
      'concepts/omasra-a-page-of-quiet.mp4',
    ],
    imageAlt:
      'Widescreen Salt Therapy film for OMASRA Wellness Centre opening on a bare footprint pressed into golden salt crystals with the SALT THERAPY title before showing fingers tracing salt grains, stacked dark balancing stones, crystal marble placement, glowing backlit salt brick walls, and guests reading a book and resting in warm amber light.',
    skills: ['Social Media Strategy', 'Emotional Storytelling', 'Audience Understanding'],
    creativeHeadline: 'A Page of Quiet',
    hook: '“What would you do with a room full of quiet? Turn a page, close your eyes, or simply stay still?”',
    theGoal:
      'Introduce the Salt Therapy room at OMASRA Wellness Centre in Jaipur as an inviting, unhurried sensory sanctuary rather than an intimidating spa appointment — helping prospective guests picture forty quiet minutes inside the space without making medical claims or guaranteed health promises.',
    theIdea:
      'Titled “A Page of Quiet,” this direction builds service awareness around an everyday human gesture: resting in warm amber light with a book or simply closing your eyes.\n\nOpening on bare footprints in warm salt crystals, stacked dark stones and a guest turning pages of a burgundy hardcover book makes an unfamiliar salt room immediately understandable and emotionally approachable.\n\nInstead of clinical explanations or rushed cuts, slow visual pacing invites busy Jaipur residents to imagine unhurried stillness right inside Vaishali Nagar.',
    roleHeading: 'My Approach',
    myRole: [
      'Lead with tactile sensory details (footprints in warm salt, fingers tracing crystals and stone balance) so viewers pause before reading explanatory text.',
      'Demystify Salt Therapy through calm everyday habits — reading, resting in amber light and unplugged breathing — strictly avoiding unsupported medical promises.',
      'Extend the film into saveable educational carousels, Story preference polls and Vaishali Nagar first-visit FAQs that answer practical guest hesitation.',
    ],
    toolsHeading: 'Tools and process',
    toolInContext:
      'This portfolio entry focuses strictly on Social Media Management, strategic positioning, sensory copywriting, Instagram planning and hypothetical analytics forecasting around the original Salt Therapy film.',
    whatILearnt:
      'Working across a second video for OMASRA showed me how a specific service film works alongside an overarching brand introduction: Video 01 invites viewers into the sanctuary as a whole, while Video 02 lets them linger inside one distinct room.\n\nI learnt how relatable human gestures — stepping barefoot into soft salt crystals, placing a translucent marble atop dark stones or turning a book page — build instant emotional trust without relying on inflated spa clichés.\n\nEqually important was maintaining ethical wellness messaging by communicating warmth, atmosphere and rest without making clinical promises or unverified health claims.',
    sourceCredit:
      'Original brand credits preserved: OMASRA Wellness Centre (Queens Road, Vaishali Nagar, Jaipur) — Luxury Wellness, Spa & Lifestyle. Professional Brand Work (Social Media Manager); filming, shooting, cinematography, editing, colour grading, camera handling and video production are not claimed.',
    editorialStrategy: {
      strategicObjectives: [
        'Build clear service awareness for OMASRA’s Salt Therapy room across Jaipur luxury and mindful-living audiences.',
        'Capture immediate 3-second scroll stops through warm golden salt lighting and bare footprints in sand-like crystals.',
        'Demystify what happens inside a Salt Therapy session through calm reading, lounging and meditative stillness cues.',
        'Maintain credible ethical copy focused on sensory relaxation with zero medical claims or guaranteed health outcomes.',
        'Encourage high-intent guest actions — Saves, friend Shares, Story poll votes and profile visits for Vaishali Nagar enquiries.',
        'Maintain unified visual identity and emotional tone alongside Video 01 (At the Waterline).',
      ],
      visualSectionHeading: 'Visual and Strategic Understanding',
      targetAudienceIntro:
        'Positioning Salt Therapy around quiet emotional relief speaks directly to people seeking calm refuge from constant notifications — focusing on atmosphere and comfort rather than clinical claims.',
      targetAudienceSegments: [
        {
          audience: 'Stressed Working Professionals',
          connection:
            'Needs an accessible mental reset inside Jaipur after screen-heavy weeks — golden amber stillness signals an instant break from hurry without weekend travel.',
        },
        {
          audience: 'Quiet Readers & Mindful Rest Seekers',
          connection:
            'Connects directly with the guest turning pages of a book inside the warm salt room — turning a wellness treatment into quiet uninterrupted personal time.',
        },
        {
          audience: 'Curious First-Time Spa Visitors',
          connection:
            'Often hesitates because salt rooms sound unfamiliar; seeing wooden loungers and calm seated posture makes the first visit feel simple and welcoming.',
        },
        {
          audience: 'Couples & Close Friends',
          connection:
            'Shown through two guests resting side by side in wooden chairs, encouraging shared weekend self-care bookings and friend-to-friend Shares.',
        },
        {
          audience: 'Overstimulated Urban Audiences',
          connection:
            'Draws immediate relief from soft amber light and silent tactile progression that deliberately breaks away from hyper-edited feed noise.',
        },
        {
          audience: 'Vaishali Nagar & Jaipur Luxury Seekers',
          connection:
            'Appreciates refined architectural salt walls, warm wood textures and elevated Style ’n’ Scissors hospitality close to home in Jaipur.',
        },
      ],
      audienceInsightQuote:
        '“People rarely ignore wellness experiences because they do not need rest — they hesitate when they cannot picture how natural and comfortable their first forty minutes inside the room will feel.”',
      audienceDistinctionNote:
        'Assumptions vs Verified Research: The six audience segments and psychological triggers above reflect strategic communication hypotheses developed for Jaipur luxury wellness audiences, distinct from verified OMASRA customer surveys or CRM records.',
      visualElementsReasoning: [
        {
          element: 'Golden Lighting',
          explanation:
            'Warm amber illumination glowing softly behind salt walls conveys emotional safety, evening warmth and unhurried luxury instead of cold clinical light.',
        },
        {
          element: 'Natural Textures',
          explanation:
            'Fine crystalline salt underfoot, backlit mineral blocks and natural timber loungers engage touch and warmth directly through a small mobile screen.',
        },
        {
          element: 'Human Interaction',
          explanation:
            'Bare footprints pressing into salt, fingertips brushing crystals, placing a translucent marble and turning book pages translate an unfamiliar service into relatable human moments.',
        },
        {
          element: 'Slow Visual Progression',
          explanation:
            'Measured shot pacing slows viewer breathing and visual scanning, reinforcing the sensory rhythm of uninterrupted quiet time.',
        },
        {
          element: 'Balanced Stones',
          explanation:
            'Smooth dark balancing stones crowned with a single crystal sphere anchor emotional equilibrium and stillness visually without making unsupported health claims.',
        },
      ],
      creditClarification: {
        intro:
          'This portfolio entry documents my work strictly as Social Media Manager — spanning brand strategy, visual communication analysis, audience planning, caption direction and illustrative forecasting. I am not credited for any video production duties.',
        notCreditedFor: [
          'Shooting',
          'Filming',
          'Cinematography',
          'Video editing',
          'Colour grading',
          'Camera handling',
          'Video production',
        ],
        brandCreditPreserved:
          'Original brand identity and film assets belong to OMASRA Wellness Centre (Queens Road, Vaishali Nagar, Jaipur). Performance projections in the analytics panel represent hypothetical illustrative examples only.',
      },
      socialContentStrategy: {
        disclaimerLabel:
          'Recommended Supporting Content — Proposed Social Media Ideas (Not Published Feed Posts)',
        pillars: [
          'Sensory Storytelling',
          'Service Awareness (Non-Clinical)',
          'Slow Reading & Offline Rest',
          'First-Visit Clarity',
          'Jaipur Quiet Luxury',
          'Interactive Story Engagement',
        ],
        proposedFormats: [
          {
            format: 'Instagram Reel (Primary Film Showcase)',
            idea: 'Lead with bare footprints pressing into glowing salt crystals and the “A Page of Quiet” hook to pause Jaipur wellness browsers and invite Saves.',
          },
          {
            format: 'Educational Carousel (Recommended Supporting Content)',
            idea: 'Design a calm five-slide “What Does Forty Minutes Inside Our Salt Room Feel Like?” walkthrough covering seating comfort, reading time and quiet etiquette.',
          },
          {
            format: 'Instagram Stories (Recommended Supporting Content)',
            idea: 'Pair glowing backlit salt-wall details with an effortless two-choice poll asking followers how they spend uninterrupted quiet time.',
          },
          {
            format: 'First-Visit FAQ Tile (Recommended Supporting Content)',
            idea: 'Answer everyday guest questions clearly — what to wear, bringing a favourite book and booking solo or with a friend in Vaishali Nagar.',
          },
          {
            format: 'Sensory Lifestyle Post (Recommended Supporting Content)',
            idea: 'Spotlight the quiet book-reading frame alongside calm mid-week copy inviting overwhelmed professionals to reclaim one screen-free hour.',
          },
        ],
        captionSectionHeading: 'Caption & Communication Direction',
        sampleCaption:
          'What would you do with a room full of quiet?\n\nTurn a page of a forgotten book, listen only to your own breathing, or let golden amber light replace an afternoon of notifications.\n\nExperience calm sensory stillness inside OMASRA’s Salt Therapy sanctuary in Vaishali Nagar, Jaipur — designed for unhurried rest.',
        sampleCta: 'Save this for your next quiet day in Jaipur.',
        alternativeHooks: [
          'What would you bring to forty minutes of uninterrupted quiet?',
          'Footprints in warm salt, zero phone notifications for an hour.',
          'Would you read a chapter or simply close your eyes inside a salt room?',
          'Sometimes self-care is nothing louder than golden light and turning a page.',
        ],
        sampleStoryPoll: {
          question: 'How would you spend your time in a salt room?',
          options: ['Reading a book', 'Enjoying the silence'],
        },
      },
    },
  },
];

/**
 * Resolves independent Concept Work entries against persistent workspace storage.
 * Deduplicates by both slug AND contentHash (detecting renamed duplicate files)
 * and omits entries whose asset file is missing or unreadable so empty records
 * or placeholder media are never published.
 */
export function resolveConceptWorkEntries(
  entries: ConceptWorkEntry[],
  resolveAsset: (candidates: Array<string | null | undefined>) => ResolvedUploadAsset,
): {
  availableEntries: ResolvedConceptWorkEntry[];
  missingEntries: ConceptWorkEntry[];
  duplicateEntries: ConceptWorkEntry[];
} {
  const seenSlugs = new Set<string>();
  const seenHashes = new Set<string>();
  const availableEntries: ResolvedConceptWorkEntry[] = [];
  const missingEntries: ConceptWorkEntry[] = [];
  const duplicateEntries: ConceptWorkEntry[] = [];

  for (const entry of entries) {
    if (seenSlugs.has(entry.slug)) {
      duplicateEntries.push(entry);
      continue;
    }
    if (entry.contentHash && seenHashes.has(entry.contentHash)) {
      duplicateEntries.push(entry);
      continue;
    }
    seenSlugs.add(entry.slug);
    if (entry.contentHash) seenHashes.add(entry.contentHash);

    if (entry.mediaType === 'video' && entry.videoUrl && entry.videoUrl.trim().length > 0) {
      availableEntries.push({
        ...entry,
        mediaType: 'video',
        imageUrl: '',
        resolvedFileName: entry.videoUrl.split('/').pop() ?? entry.assetCandidates[0],
      });
      continue;
    }

    if (entry.imageUrl && entry.imageUrl.trim().length > 0) {
      availableEntries.push({
        ...entry,
        mediaType: 'image',
        imageUrl: entry.imageUrl,
        resolvedFileName: entry.imageUrl.split('/').pop() ?? entry.assetCandidates[0],
      });
      continue;
    }

    const resolved = resolveAsset(entry.assetCandidates);
    if (resolved.available && resolved.url) {
      availableEntries.push({
        ...entry,
        mediaType: entry.mediaType ?? 'image',
        imageUrl: entry.mediaType === 'video' ? '' : resolved.url,
        videoUrl: entry.mediaType === 'video' ? resolved.url : entry.videoUrl,
        resolvedFileName: resolved.fileName,
      });
    } else {
      missingEntries.push(entry);
    }
  }

  return { availableEntries, missingEntries, duplicateEntries };
}
