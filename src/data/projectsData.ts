import type { ProjectCaseStudy } from './projectTemplates';

/**
 * CENTRAL EDITABLE PROJECT REGISTRY
 * -----------------------------------------------------------------------------
 * Supports draft/published status, featured priority, multi-category assignment,
 * automatic upload binding (`src/assets/uploads/`), and adaptive 01–20 case studies.
 *
 * Truthfulness rules strictly enforced:
 * - Zero fabricated performance metrics, follower counts, likes, or client testimonials.
 * - Collaborative agency credit (Tell-a-Tale Studios) and visual research attributions
 *   are preserved explicitly.
 * - Uncertain credits and address discrepancies carry pre-publication review flags.
 */
export const PROJECTS_REGISTRY: ProjectCaseStudy[] = [
  {
    id: 'mobile-photography',
    slug: 'mobile-photography',
    order: -2,
    publishStatus: 'published',
    featured: true,
    featuredRank: 0,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Mobile Photography · The Long Way to Dusk',
    brandName: 'Mobile Photography Portfolio',
    subtitle: '75 Individual Photographs across Footprints, Camps, Camels, Dusk & Architecture',
    industry: 'Photography & Visual Art',
    mediaType: '75 Mobile Photographs',
    projectTypeLabel: 'Mobile Photography Collection',
    contentFormat: '75 Individual Photographs',
    platform: 'Mobile Camera',
    ctaLabel: 'Explore Photographs',
    shortDescription:
      'I reach for my phone when a small detail makes me stop. A red pom-pom against a pale sky. Two shadows stretching across the sand.',
    primaryCategoryLabel: 'Mobile Photography',
    categories: ['Mobile Photography', 'Graphic Design', 'Branding & Art Direction'],
    skills: ['Composition', 'Natural Light', 'Visual Storytelling'],
    role: 'Mobile Photographer',
    tools: ['Smartphone Camera'],
    yearLabel: 'Professional Portfolio Work',

    coverImageUrl: '/assets/aistudio/IMG-20241129-WA0004_93b628a1.jpg',
    coverAlt: 'Camel silhouettes frame a low sun beneath a tall sky fading from orange to muted brown.',
    coverArtworkKey: 'portfolio-hero',
    aspectRatioHint: '4:3',

    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'The Long Way to Dusk features 75 individually addressable photographs documenting natural light, camp life, footprints, silhouettes, painted architectural details, and vivid Rajasthani colour studies.',
    resultsOutcomes:
      'Professional mobile photography portfolio collection capturing honest moments, desert textures, and atmospheric natural light.',
  },
  {
    id: 'image-editing',
    slug: 'image-editing',
    order: -1,
    publishStatus: 'published',
    featured: true,
    featuredRank: 1,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Image Editing · Where the Light Falls',
    brandName: 'Image Editing Portfolio',
    subtitle: '12 Lightroom Classic Edits Across Architecture, Travel & Portraiture',
    industry: 'Photography & Visual Art',
    mediaType: '12 Lightroom Classic Edits',
    projectTypeLabel: 'Image Editing Collection',
    contentFormat: '12 Individual Before/After Edits',
    platform: 'Adobe Lightroom Classic',
    ctaLabel: 'Explore Edits',
    shortDescription:
      'I use Lightroom Classic to refine color, control contrast, and draw the eye across travel, architecture, and portrait photography.',
    primaryCategoryLabel: 'Image Editing',
    categories: ['Image Editing', 'Graphic Design', 'Branding & Art Direction'],
    skills: ['Colour Grading', 'Exposure & Contrast', 'Visual Storytelling'],
    role: 'Image Editor & Retoucher',
    tools: ['Adobe Lightroom Classic', 'Adobe Photoshop'],
    yearLabel: 'Professional Portfolio Work',

    coverImageUrl: '/assets/aistudio/Screenshot__1__97ea3148.png',
    coverAlt: 'Taj Mahal Morning Light before and after Lightroom Classic edit',
    coverArtworkKey: 'portfolio-hero',
    aspectRatioHint: '4:3',

    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '12 Lightroom Classic screenshots documenting individual edits of 11 scenes across Architecture & Travel and Couple Portraits, featuring side-by-side interactive Before/After sliders, detailed edit notes, Lightroom settings, and key learnings.',
    resultsOutcomes:
      'Professional portfolio showcase documenting individual Lightroom Classic editing techniques and visual storytelling decisions.',
  },
  {
    id: 'the-beige-edit-2025-aesthetic-shift',
    slug: 'the-beige-edit-2025-aesthetic-shift',
    order: 0,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'The Beige Edit — The 2025 Aesthetic Shift Explained',
    brandName: 'The Beige Edit (Editorial Series)',
    subtitle: 'Educational Instagram Carousel · Minimalist Aesthetic & Brand Strategy',
    industry: 'Digital Marketing, Brand Strategy and Visual Branding',
    mediaType: 'Instagram Carousel — 7 Slides',
    projectTypeLabel: 'Educational Instagram Carousel',
    contentFormat: 'Instagram Carousel — 7 Slides',
    platform: 'Instagram',
    ctaLabel: 'Explore Case Study',
    shortDescription:
      'A seven-slide educational Instagram carousel exploring the resurgence of beige and neutral aesthetics in visual branding. The project combines trend analysis, editorial design, audience psychology and strategic storytelling to explain how brands can create a cohesive and recognisable visual identity.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Digital Marketing',
      'Graphic Design',
      'Instagram Creatives',
      'Branding & Art Direction',
    ],
    skills: [
      'Social Media Strategy',
      'Content Planning',
      'Graphic Design',
      'Visual Storytelling',
      'Creative Direction',
      'Content Strategy',
    ],
    role: 'Social Media Strategist, Content Planner, Editorial Graphic Designer & Creative Director',
    tools: ['Instagram', 'Canva', 'Adobe Photoshop', 'Figma', 'Content Strategy', 'Instagram Insights'],
    yearLabel: 'Editorial Portfolio Project',

    coverImageUrl: '/assets/aistudio/1_279454f6.png',
    coverAlt:
      'Slide 01 of The Beige Edit Instagram carousel: Why is everyone suddenly using beige tones again? The 2025 Aesthetic Shift Explained over a deep burgundy architectural interior.',
    coverArtworkKey: 'aurelle-fashion',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'beige-edit-slide-01',
        title: 'Slide 01 — Attention and Curiosity',
        caption: 'Why is everyone suddenly using beige tones again? Opening hook designed to pause scrollers and invite a swipe.',
        imageUrl: '/assets/aistudio/1_279454f6.png',
        aspectRatio: '4:5',
      },
      {
        id: 'beige-edit-slide-02',
        title: 'Slide 02 — Trend Awareness',
        caption: 'Neutral & beige tones are dominating brand feeds again — calm, minimal, and timeless across fashion and digital feeds.',
        imageUrl: '/assets/aistudio/2_70c527ef.png',
        aspectRatio: '4:5',
      },
      {
        id: 'beige-edit-slide-03',
        title: 'Slide 03 — Audience Psychology',
        caption: 'When the internet got too loud... brands went beige. Exploring visual fatigue, calm trust, and slow-living aesthetics.',
        imageUrl: '/assets/aistudio/3_781fb3b5.png',
        aspectRatio: '4:5',
      },
      {
        id: 'beige-edit-slide-04',
        title: 'Slide 04 — Brand Positioning',
        caption: 'Why are brands turning to beige? Because calm, cohesive, and premium vibes sell across lifestyle, creator, and agency feeds.',
        imageUrl: '/assets/aistudio/4_8f67a37e.png',
        aspectRatio: '4:5',
      },
      {
        id: 'beige-edit-slide-05',
        title: 'Slide 05 — Practical Value',
        caption: 'How can you make your brand feel timeless? Actionable recommendations covering neutral bases, serif typography, tactile textures, and restrained accents.',
        imageUrl: '/assets/aistudio/5_39be45fa.png',
        aspectRatio: '4:5',
      },
      {
        id: 'beige-edit-slide-06',
        title: 'Slide 06 — Expected Brand Benefits',
        caption: 'What happens when your brand embraces simplicity? Everything aligns—supporting cohesion, calmer reading clarity, and intentional presence.',
        imageUrl: '/assets/aistudio/6_28f2dd04.png',
        aspectRatio: '4:5',
      },
      {
        id: 'beige-edit-slide-07',
        title: 'Slide 07 — Call to Action',
        caption: 'Which color palette are you using this year? Save-and-comment closing frame encouraging brand discussions.',
        imageUrl: '/assets/aistudio/7_23978858.png',
        aspectRatio: '4:5',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'A seven-slide educational Instagram carousel exploring the resurgence of beige and neutral aesthetics in visual branding—bridging trend analysis, editorial layout systems, audience psychology, and actionable branding takeaways without sacrificing signature colour distinction.',
    resultsOutcomes:
      'Presented transparently as a self-initiated editorial portfolio project with a proposed three-day publishing sequence and a structured Instagram Insights evaluation framework. No live reach numbers, client metrics, or campaign outcomes are claimed.',

    carouselCaseStudy: {
      instagramHandleLabel: 'The Social Edit · Instagram Carousel',
      aspectRatioLabel: '4:5 Portrait · 1080 × 1350',
      slides: [
        {
          slideNumber: 1,
          slideLabel: 'Slide 01',
          slideTitle: 'Attention and Curiosity',
          printedHeadline: 'Why is everyone suddenly using beige tones again? The 2025 Aesthetic Shift Explained.',
          imageUrl: '/assets/aistudio/1_279454f6.png',
          alt: 'Slide 01 (Page 01): Editorial architecture photograph tinted in deep burgundy with large cream serif headline asking Why is everyone suddenly using beige tones again? The 2025 Aesthetic Shift Explained.',
          purpose:
            'Capture immediate feed attention through a question-based opening paired with an unexpected deep burgundy architectural backdrop that challenges beige predictability.',
          creativeObjective:
            'Stop passive thumb-scrolling within the first second and establish editorial authority on visual branding trends.',
          contentConcept:
            'Open with an observation everyone on social feeds has noticed ("everyone is turning beige") without giving away the answer until the viewer swipes.',
          designReasoning:
            'Using an architectural burgundy reception backdrop creates rich contrast for oversized off-white serif lettering, while the Page 01 capsule marker and bottom three-star motif establish systematic series continuity.',
          audiencePsychology:
            'Triggers curiosity via pattern-interruption: viewers expect beige tones from the title, yet encounter commanding burgundy warmth—prompting cognitive engagement and a swipe.',
          intendedAction:
            'Pause mid-scroll and swipe smoothly from Slide 01 into Slide 02.',
          marketingBenefit:
            'Establishes high initial slide-to-slide retention so algorithmic feed ranking recognises meaningful dwell intent.',
          relevantKpi: 'Initial Swipe-Through & Non-Follower Reach',
        },
        {
          slideNumber: 2,
          slideLabel: 'Slide 02',
          slideTitle: 'Trend Awareness',
          printedHeadline:
            'Neutral & beige tones are dominating brand feeds again — calm, minimal, and timeless.',
          imageUrl: '/assets/aistudio/2_70c527ef.png',
          alt: 'Slide 02 (Page 02): Asymmetric fashion runway and street-style photography layered beside editorial burgundy backdrop reading Neutral & beige tones are dominating brand feeds again.',
          purpose:
            'Build shared relevance across industries and introduce the central shift from hyper-saturated graphics back to restrained editorial clarity.',
          creativeObjective:
            'Validate the trend across fashion and digital agency ecosystems before diagnosing its psychological root cause.',
          contentConcept:
            'Show how contemporary fashion and digital brands are retreating from loud visual chaos toward disciplined, calm presentation.',
          designReasoning:
            'Two overlapping fashion photographs on the left establish visual weight and motion hierarchy, balanced by oversized italic numeral 02 and clean right-aligned serif headline over solid Deep Burgundy (#5B0F1A).',
          audiencePsychology:
            'Creates instant validation ("I have seen brand feeds shifting too"), positioning the reader inside an industry-wide conversation rather than a niche opinion.',
          intendedAction:
            'Recognise the trend across familiar Instagram feeds and continue swiping to learn why it is happening.',
          marketingBenefit:
            'Frames the creator or social strategist as an observant cultural translator rather than just a graphic decorator.',
          relevantKpi: 'Slide-02-to-03 Continuation Rate',
        },
        {
          slideNumber: 3,
          slideLabel: 'Slide 03',
          slideTitle: 'Audience Psychology',
          printedHeadline: 'When the internet got too loud... brands went beige.',
          imageUrl: '/assets/aistudio/3_781fb3b5.png',
          alt: 'Slide 03 (Page 03): Layered architectural study and minimalist mirror interiors on the right paired with heading When the internet got too loud... brands went beige.',
          purpose:
            'Explore the psychological connection between digital visual overload, consumer fatigue, simplicity, and shifting aesthetic preferences.',
          creativeObjective:
            'Shift the carousel from surface-level trend observation into persuasive consumer psychology and strategic storytelling.',
          contentConcept:
            'Contrast cluttered, noisy digital feeds with calm, tactile spatial serenity—explaining why muted palettes communicate quiet confidence and trust.',
          designReasoning:
            'Reversing the grid flips text left and interior photography right, sustaining reading momentum and showcasing interior-design calm within deep burgundy architectural framing.',
          audiencePsychology:
            'Appeals directly to scroll fatigue: audiences subconsciously associate visual restraint with emotional safety, authenticity, and considered craftsmanship.',
          intendedAction:
            'Pause to reflect on feed noise and align emotionally with intentional slow-living branding.',
          marketingBenefit:
            'Demonstrates psychological depth—elevating a design post into strategic brand advisory worth bookmarking or sharing with clients.',
          relevantKpi: 'Average Slide Dwell Time & Shares',
        },
        {
          slideNumber: 4,
          slideLabel: 'Slide 04',
          slideTitle: 'Brand Positioning',
          printedHeadline:
            'Why are brands turning to beige? Because calm, cohesive, and premium vibes sell.',
          imageUrl: '/assets/aistudio/4_8f67a37e.png',
          alt: 'Slide 04 (Page 04): Dual luxury portrait fashion photographs beside serif heading Why are brands turning to beige? Because calm, cohesive, and premium vibes sell.',
          purpose:
            'Connect colour psychology and tonal restraint directly with perceived brand positioning, audience trust, and commercial appeal.',
          creativeObjective:
            'Bridge aesthetic taste to practical marketing logic across lifestyle brands, personal creators, and agencies.',
          contentConcept:
            'Break down three distinct applications—elevated lifestyle positioning, creator grid cohesion, and calm agency professionalism—using neutral feed foundations.',
          designReasoning:
            'Editorial portraiture pairing silk neutrals with deep crimson gloves and gowns visually demonstrates how neutral foundations let signature brand accents command attention.',
          audiencePsychology:
            'Links personal business identity with aspirational poise, showing small brands they can signal premium value through discipline rather than budget size.',
          intendedAction:
            'Evaluate how neutral highlights, covers, and typography discipline affect first-impression trust on their own profile.',
          marketingBenefit:
            'Positions visual consistency as a commercial asset that directly shapes buyer confidence.',
          relevantKpi: 'Carousel Completion & Profile Visits',
        },
        {
          slideNumber: 5,
          slideLabel: 'Slide 05',
          slideTitle: 'Practical Value',
          printedHeadline: 'How can you make your brand feel timeless? Start with beige.',
          imageUrl: '/assets/aistudio/5_39be45fa.png',
          alt: 'Slide 05 (Page 05): Three-image luxury product collage featuring fragrance bottle, deep burgundy Ferrari detail, and dial close-up alongside timeless branding instructions.',
          purpose:
            'Deliver concrete, save-worthy execution advice that readers can immediately apply to their next social template or rebrand brief.',
          creativeObjective:
            'Provide the concrete "how-to" payoff promised by the opening hook and referenced directly in the Instagram caption.',
          contentConcept:
            'Four actionable steps: pair warm neutral surfaces with editorial serifs (such as Recoleta or Canela styling), introduce tactile linen/paper/grain textures, and anchor with minimal accents (gold, taupe, or olive).',
          designReasoning:
            'A three-part luxury product collage (fragrance, automotive lacquer, horology dial) surrounds concise instructional copy—turning luxury material cues into concrete graphic takeaways.',
          audiencePsychology:
            'Actionable checklists trigger utilitarian bookmarking behaviour ("Save") because readers know they will need these exact texture and pairing notes later.',
          intendedAction:
            'Bookmark the post for future brand refreshes and inspect the product texture pairings.',
          marketingBenefit:
            'Transforms transient feed attention into a long-term reference asset—the strongest driver of Instagram Saves.',
          relevantKpi: 'Saves (Primary Utility & Reference Metric)',
        },
        {
          slideNumber: 6,
          slideLabel: 'Slide 06',
          slideTitle: 'Expected Brand Benefits',
          printedHeadline:
            'What happens when your brand embraces simplicity? Everything aligns.',
          imageUrl: '/assets/aistudio/6_28f2dd04.png',
          alt: 'Slide 06 (Page 06): Luxury packaging and fragrance photography on burgundy velvet paired with headline What happens when your brand embraces simplicity? Everything aligns.',
          purpose:
            'Illustrate how ongoing visual consistency can support recognition, feed clarity, and a cohesive Instagram presence without promising artificial shortcuts.',
          creativeObjective:
            'Synthesise why discipline across grid posts pays off in clearer storytelling and calmer audience perception.',
          contentConcept:
            'Frame simplicity as structural alignment across feed hierarchy, brand recall, and calmer audience experience rather than stripping away personality.',
          designReasoning:
            'Diagonal two-frame packaging collage anchors the left margin against an uninterrupted vertical column of serif momentum ("Everything aligns") and succinct summary copy.',
          audiencePsychology:
            'Reinforces resolution and aspirational clarity right before the closing interactive ask, priming the reader with a grounded sense of achievable order.',
          intendedAction:
            'Connect the technical tips from Slide 05 to the holistic brand impression they want their own feed to convey.',
          marketingBenefit:
            'Builds confidence in strategic social media design as an interconnected system rather than isolated posts.',
          relevantKpi: 'Shares & Full-Deck Retention',
        },
        {
          slideNumber: 7,
          slideLabel: 'Slide 07',
          slideTitle: 'Call to Action',
          printedHeadline:
            'Which color palette are you using this year? Tell us below. Save this post for your next rebrand idea!',
          imageUrl: '/assets/aistudio/7_23978858.png',
          alt: 'Slide 07 (Page 07): Three editorial frames showing fine jewellery, velvet packaging, and leather trench coat inviting comments and saves.',
          purpose:
            'Convert silent readers into active participants by inviting comments about their brand colour palette and prompting intentional Saves for rebrand planning.',
          creativeObjective:
            'Close the educational arc with dual low-friction actions: opinion sharing (Comments) and future reference preservation (Saves).',
          contentConcept:
            'Pair a friendly, specific question ("Which color palette are you using this year?") with an explicit memory cue ("Save this post for your next rebrand idea!").',
          designReasoning:
            'Triptych collage blending blush beige packaging with deep burgundy velvet and leather illustrates visually how warm neutrals and signature crimson coexist in practice.',
          audiencePsychology:
            'Identity-based questions ("which palette is yours?") invite effortless self-expression in comments because everyone working on a brand holds a colour preference.',
          intendedAction:
            'Comment their current or dream brand palette, tap Save for future reference, or visit the profile for more branding work.',
          marketingBenefit:
            'Drives conversation threads, sustained bookmark signals, and qualified profile discovery.',
          relevantKpi: 'Comments, Saves & Profile Visits',
        },
      ],

      projectOverviewSpec: {
        projectName: 'The Beige Edit — The 2025 Aesthetic Shift Explained',
        category: 'Social Media Management',
        projectType: 'Educational Instagram Carousel',
        industry: 'Digital Marketing, Brand Strategy and Visual Branding',
        platform: 'Instagram',
        contentFormat: 'Instagram Carousel — 7 Slides (1080 × 1350 · 4:5 Portrait)',
        role: 'Social Media Strategist, Content Planner, Editorial Designer & Creative Director',
        projectObjectiveSummary:
          'To create educational and visually engaging Instagram content that helps business owners, creators, designers and marketers understand colour trends and make more intentional branding decisions.',
        objectiveGoals: [
          'Audience education',
          'Meaningful engagement',
          'Content saves',
          'Organic sharing',
          'Brand awareness',
          'Creative discussions',
          'Profile discovery',
        ],
        targetAudienceSummary:
          'Business owners, creators, graphic designers, social media managers, startup founders, and marketing teams navigating visual direction in crowded digital feeds.',
        creativeConcept:
          '“Beige is the topic. Burgundy is the visual signature.” — Demonstrating how a brand can analyse minimalism while defending its own unmistakable visual DNA.',
        contentStrategySummary:
          'A seven-beat curiosity-to-action editorial arc supported by pre-launch audience polling (Day 01), full carousel delivery (Day 02), and community colour dialogue (Day 03).',
        marketingChallenge:
          'Beige and neutral branding education floods Instagram with identical cream templates—making it difficult for educational strategy posts to stand out visually or prove how to adopt calm aesthetics without erasing brand distinctiveness.',
        proposedSolution:
          'Author an educational 7-slide carousel framed inside a commanding Deep Burgundy (#5B0F1A) and Ivory (#F7F3EE) editorial identity, pairing consumer psychology with practical texture/typography guidance and a dual comment-and-save ending.',
        editorialDisclaimer:
          'Self-initiated editorial portfolio project authored independently to demonstrate social media strategy, visual storytelling, and carousel architecture. No external client name, campaign duration, publishing date, or commercial collaboration is implied or invented.',
      },

      creativeDirectionSpec: {
        manifestoQuote: '“Beige is the topic. Burgundy is the visual signature.”',
        leadNarrative:
          'Rather than designing an educational carousel about beige minimalism on another predictable cream background, the visual system turns the topic itself into its own best lesson: Deep Burgundy commands attention in a beige-saturated feed while conveying stillness, craft, and deliberate authority.',
        brandBalanceNarrative:
          'The creative thesis illustrates a foundational rule for growing brands: adopting minimalist visual principles (generous negative space, calmer pacing, editorial restraint) does not require abandoning your signature colour. Neutral photography, ivory typography, and structured asymmetry establish spacious calm while Burgundy preserves unmistakable identity across all seven slides.',
        showcasePillars: [
          {
            title: 'Luxury Editorial Aesthetics',
            detail:
              'Full-bleed architectural opening followed by magazine-grade spread pacing inspired by print lookbooks and high-fashion monographs.',
          },
          {
            title: 'Burgundy Colour Psychology',
            detail:
              'Deep Burgundy (#5B0F1A) communicates maturity, confidence, intentional warmth, and tactile richness—replacing loud neon hype with grounded presence.',
          },
          {
            title: 'Neutral Colour Inspiration',
            detail:
              'Warm neutrals, travertine/ivory surfaces, and soft neutral backdrops inside the editorial photographs provide breathing room without washing out the feed.',
          },
          {
            title: 'Minimalist Visual Storytelling',
            detail:
              'One central insight per slide keeps reading friction near zero—respecting mobile thumb speed while rewarding slower study.',
          },
          {
            title: 'Fashion Photography References',
            detail:
              'Monochrome burgundy tailoring, trench coats, silk eveningwear, and poised portraiture model how neutral foundations amplify bold signature accents.',
          },
          {
            title: 'Interior Design References',
            detail:
              'Quiet reception architecture, geometric mirrors, and calm reading desks link visual colour theory to spatial serenity and slow-living aesthetics.',
          },
          {
            title: 'Luxury Product Photography',
            detail:
              'Tactile fragrance glass, deep lacquered automotive contours, dials, fine jewellery, and velvet packaging translate abstract colour theory into physical craft cues.',
          },
          {
            title: 'Typography Hierarchy',
            detail:
              'Oversized high-contrast serifs command attention, expressive italic numerals anchor slide order, and clean geometric sans-serif copy safeguards mobile legibility.',
          },
          {
            title: 'Asymmetrical Compositions',
            detail:
              'Alternating left-text and right-text spreads prevent visual monotony across seven swipes, naturally guiding the eye toward the right-hand swipe edge.',
          },
          {
            title: 'Photographic Image Layering',
            detail:
              'Overlapping two-to-three rectangular editorial plates create subtle depth and collage rhythm without cluttered borders or distracting stickers.',
          },
          {
            title: 'Consistent Visual Identity',
            detail:
              'Recurring top-left rounded Page 01–07 capsule pills and anchored bottom-right three-star ornaments lock every slide into one unmistakable series.',
          },
        ],
        paletteSwatches: [
          {
            name: 'Deep Burgundy',
            hex: '#5B0F1A',
            purpose:
              'Primary signature canvas across Slides 02–07—replacing predictable beige slides with unforgettable authority and rich contrast.',
          },
          {
            name: 'Espresso Brown',
            hex: '#3B2A24',
            purpose:
              'Earthy shadow anchor connecting dark wood architectural details, leather textures, and warm neutral editorial warmth.',
          },
          {
            name: 'Warm Beige',
            hex: '#D8C3A5',
            purpose:
              'Soft neutral bridge echoed within marble veined stones, silk attire, jewellery cushions, and light-toned subject references.',
          },
          {
            name: 'Champagne Gold',
            hex: '#C6A56D',
            purpose:
              'Restrained metallic accent reflected in brass sconces, watch dials, architectural lighting seams, and fine hardware.',
          },
          {
            name: 'Ivory',
            hex: '#F7F3EE',
            purpose:
              'High-clarity typography, outlined Page 01–07 markers, italic numerals, and clean reading contrast against Deep Burgundy.',
          },
        ],
        typographyNotes: [
          {
            element: 'Large Display Serif Headlines',
            sample: '“Why is everyone suddenly using beige tones again?”',
            reasoning:
              'High-contrast editorial serif headlines carry magazine weight—stopping rapid feed scrolling and establishing timeless authority over loud trend aesthetics.',
          },
          {
            element: 'Expressive Italic Numerals (02–07)',
            sample: '02 · 03 · 04 · 05 · 06 · 07',
            reasoning:
              'Generously scaled italic numerals create instant progression landmarks, rewarding viewers with a clear visual rhythm as they swipe from insight to takeaway.',
          },
          {
            element: 'Clean Sans-Serif Body Copy',
            sample: 'Clarity on 390px Mobile & 4:5 Feed Preview',
            reasoning:
              'Unornamented sans-serif paragraphs keep psychological explanations and typography tips effortless to scan on small smartphone viewports.',
          },
          {
            element: 'Consistent Page Markers & Star Signature',
            sample: 'Page 01  ·  ✳ ✳ ✳',
            reasoning:
              'The thin-stroke oval Page indicator top-left and three-star signature bottom-right frame every single slide identically, turning seven independent compositions into one cohesive folio.',
          },
        ],
        artworkPreservationNote:
          'All seven slides are displayed intact in their original 4:5 (1080 × 1350) editorial compositions with zero cropping, zero colour filters, and zero UI overlays obscuring the artwork.',
      },

      socialStrategySpec: {
        targetAudiences: [
          'Social media managers',
          'Graphic designers',
          'Content creators',
          'Small business owners',
          'Startup founders',
          'Branding agencies',
          'Fashion and lifestyle brands',
          'Entrepreneurs',
          'Digital marketing professionals',
        ],
        contentPillars: [
          {
            title: 'Educational Content',
            focus: 'Breaking down why colour aesthetics shift and translating design theory into plain business language.',
          },
          {
            title: 'Trend Analysis',
            focus: 'Examining the 2025 pivot away from overstimulated feeds back toward composed visual simplicity.',
          },
          {
            title: 'Brand Psychology',
            focus: 'Connecting scroll fatigue, emotional trust, and understated poise directly to audience behaviour.',
          },
          {
            title: 'Visual Branding',
            focus: 'Demonstrating how signature brand colours and calm neutrals coexist coherently on social feeds.',
          },
          {
            title: 'Design Education',
            focus: 'Actionable advice on font hierarchy, paper/linen textures, and minimal accent discipline (Slide 05).',
          },
          {
            title: 'Audience Engagement',
            focus: 'Interactive polls and direct palette questions turning passive viewers into active conversation threads.',
          },
          {
            title: 'Creative Inspiration',
            focus: 'Cross-disciplinary visual mood cues spanning fashion, architecture interiors, and luxury packaging.',
          },
        ],
        strategyLevers: [
          {
            title: 'Curiosity-Driven Hooks',
            description:
              'Slide 01 opens with a relatable cultural question paired with unexpected burgundy imagery to interrupt autopilot scrolling.',
          },
          {
            title: 'Problem Identification',
            description:
              'Slide 03 names shared internet noise and visual exhaustion before introducing minimalist solutions.',
          },
          {
            title: 'Audience Psychology',
            description:
              'Connects tonal restraint to perceived reliability, buyer calm, and premium positioning across niches.',
          },
          {
            title: 'Educational Storytelling',
            description:
              'Sequences the deck logically: Hook → Observation → Cause → Positioning → How-To → Outcome → CTA.',
          },
          {
            title: 'Practical Recommendations',
            description:
              'Slide 05 delivers concrete typography, texture, and accent guidance readers can save for their next brief.',
          },
          {
            title: 'Visual Consistency',
            description:
              'Alternating asymmetrical spreads anchored by fixed Page pills and burgundy surfaces make every swipe feel authored.',
          },
          {
            title: 'Save-Worthy Information',
            description:
              'The caption explicitly points readers to Page 05 and closes on Slide 07 with a purposeful Save reminder.',
          },
          {
            title: 'Interactive Calls to Action',
            description:
              'Pre-launch polls and comment prompts turn brand identity aesthetics into low-barrier two-way dialogue.',
          },
        ],
        publishingPlan: [
          {
            dayLabel: 'Day 01 · Pre-Launch',
            title: 'Curiosity Colour Preference Poll',
            format: 'Proposed Supporting Content · Instagram Story',
            isProposedSupporting: true,
            pollQuestion: 'Which aesthetic represents your brand?',
            pollOptions: ['Option A — Soft Neutrals', 'Option B — Bold Colours'],
            description:
              'Warm up Story viewers 24 hours ahead by inviting a one-tap aesthetic preference choice—priming audiences to look out for the full breakdown.',
            focusSignals: ['Story Engagement', 'Topic Priming', 'Audience Pulse'],
          },
          {
            dayLabel: 'Day 02 · Anchor Post',
            title: 'The Beige Edit — Full 7-Slide Carousel',
            format: 'Main Instagram Carousel · 7 Slides',
            isProposedSupporting: false,
            description:
              'Publish all seven original slides together as ONE complete Instagram Carousel anchored by a hook-led educational caption targeting saves, shares, and thoughtful comments.',
            focusSignals: ['Saves', 'Organic Shares', 'Comments', 'Carousel Swipe Depth'],
          },
          {
            dayLabel: 'Day 03 · Follow-Up',
            title: 'Signature Brand Colour Dialogue',
            format: 'Proposed Supporting Content · Instagram Story',
            isProposedSupporting: true,
            description:
              'Re-share Slide 01 or Slide 05 with a reply box inviting audiences to share their signature brand colour and discuss how they keep identity intact.',
            focusSignals: ['DM Replies', 'Profile Discovery', 'Community Discussion'],
          },
        ],
      },

      captionHashtagSpec: {
        captionText: `Would you recognise your favourite brand if it switched to beige tomorrow?

A quieter colour palette can give a product room to stand out. But a brand still needs something you remember.

I kept burgundy across these seven slides to explore how brands can embrace simplicity while maintaining their own visual identity.

Swipe to Page 05 for ideas on typography, textures and accent colours.

Save this post for your next brand refresh and tell me which colour you would keep.`,
        hashtags: [
          '#SocialMediaStrategy',
          '#VisualBranding',
          '#BrandIdentity',
          '#ColourPsychology',
          '#CarouselDesign',
          '#ContentMarketing',
          '#GraphicDesign',
          '#BrandStrategy',
          '#DigitalMarketing',
          '#CreativeDirection',
        ],
        strategyBreakdown: [
          {
            element: 'Opening Curiosity Hook',
            role: '“Would you recognise your favourite brand if it switched to beige tomorrow?” mirrors Slide 01’s curiosity trigger above the caption fold.',
          },
          {
            element: 'Signature Identity Thesis',
            role: 'Explains why burgundy anchors the deck—turning a visual design choice directly into a memorable strategic insight.',
          },
          {
            element: 'Directional Swipe Teaser (Page 05)',
            role: 'Gives skimmers a concrete reason to swipe past Slide 04 right toward Slide 05’s practical typography and texture recommendations.',
          },
          {
            element: 'Dual Save + Comment CTA & Tiered Hashtags',
            role: 'Combines future utility (“Save this post...”) with personal expression (“which colour you would keep”), while 10 focused hashtags support topical Search & Explore discovery.',
          },
        ],
      },

      performanceMeasurementSpec: {
        sectionHeading: 'Performance Measurement Strategy',
        statusBanner:
          'Concept & Strategy Deliverable · No Live Campaign Results or Fabricated Analytics Displayed',
        distinctionNote:
          'Because this is an unpublished editorial portfolio project rather than a live paid or client campaign, genuine Instagram Insights metrics are not yet available. Below is the structured diagnostic methodology that would evaluate real post-launch Instagram Insights exports—strictly separating expected strategic benefits from verified live outcomes.',
        coreIndicators: [
          {
            metric: 'Saves',
            signalLabel: 'Utility Indicator',
            evaluationExplanation:
              'Measures long-term educational value—specifically whether Slide 05’s practical tips and Slide 07’s reminder compel users to bookmark the carousel for future brand refreshes.',
          },
          {
            metric: 'Shares',
            signalLabel: 'Distribution Indicator',
            evaluationExplanation:
              'Measures content relevance and organic distribution via DM or Story reshares among designers, founders, and marketing teams discussing trend direction.',
          },
          {
            metric: 'Comments',
            signalLabel: 'Dialogue Indicator',
            evaluationExplanation:
              'Captures genuine audience participation, creative opinions, and colour-palette preferences sparked by Slide 07 and the closing caption question.',
          },
          {
            metric: 'Profile Visits',
            signalLabel: 'Discovery Indicator',
            evaluationExplanation:
              'Signals deeper interest in exploring more visual strategy work, case studies, or design services after reading through the full carousel.',
          },
          {
            metric: 'Reach',
            signalLabel: 'Visibility Indicator',
            evaluationExplanation:
              'Tracks total unique accounts discovering the post across home feeds, hashtagged searches, and algorithmic suggested placements.',
          },
        ],
        supportingInsightsMetrics: [
          {
            metric: 'Impressions',
            role: 'Evaluates repeat slide exposure—for example when algorithmic carousel re-delivery surfaces Slide 02 to users who skipped Slide 01.',
          },
          {
            metric: 'Overall Engagement',
            role: 'Assessed via native Instagram Insights interactions relative to Accounts Reached, weighted toward high-intent Saves and Shares.',
          },
          {
            metric: 'Likes',
            role: 'Fast top-of-funnel sentiment signal acknowledging visual appeal of the burgundy editorial photography.',
          },
          {
            metric: 'Follower Growth',
            role: 'Observes qualified follows originating directly from the post’s Insights breakdown when visitors seek ongoing design strategy.',
          },
        ],
      },

      finalStorySpec: {
        challenge:
          'Communicating the 2025 surge of beige and neutral aesthetics without designing another generic beige template that disappears into the very trend it critiques—preserving unmistakable creative identity while teaching minimalism.',
        strategy:
          'Anchor the entire educational series around a disciplined editorial thesis (“Beige is the topic. Burgundy is the visual signature.”), supported by curiosity hooks, digital-noise psychology, actionable craft tips, and a proposed 3-day Instagram Story + Carousel loop.',
        execution:
          'Structured and sequenced seven 4:5 (1080 × 1350) editorial spreads featuring oversized serif hooks, italic slide numerals 02–07, layered fashion/interior/product photography, consistent Page markers, and targeted caption + hashtag copy.',
        outcome:
          'Delivers a complete, ready-to-publish seven-slide educational Instagram carousel backed by a three-day rollout plan and a transparent Instagram Insights measurement framework—designed to support Saves, Shares, meaningful dialogue, and profile discovery upon publication.',
        learnings: [
          {
            title: 'Importance of Visual Consistency',
            insight:
              'Anchored Burgundy grounds, capsule Page markers, and repeating star marks allow varied photography genres (interiors, fashion, products) to read as one cohesive series.',
          },
          {
            title: 'Importance of Audience Psychology',
            insight:
              'Naming digital visual fatigue before offering colour theory connects design aesthetics directly to why overwhelmed buyers crave calmer feeds.',
          },
          {
            title: 'Role of Educational Content',
            insight:
              'Framing visual choices around brand trust and perception positions social content as strategic insight rather than decorative graphics.',
          },
          {
            title: 'Effectiveness of Strong Opening Hooks',
            insight:
              'An open question paired with unexpected deep colour contrast pauses fast scrollers far more reliably than passive topic labels.',
          },
          {
            title: 'Importance of Actionable Information',
            insight:
              'Dedicated practical takeaways (typography styles, textures, restrained accents on Slide 05) give audiences a tangible reason to bookmark.',
          },
          {
            title: 'Value of Strategic Calls to Action',
            insight:
              'Pairing a reflective question with a direct Save nudge respects different engagement habits—capturing both active commenters and quiet bookmarkers.',
          },
          {
            title: 'Identity Within Trends',
            insight:
              'Brands never have to surrender their recognisable colours to feel modern; adopting calmer layout discipline preserves both relevance and recall.',
          },
        ],
      },
    },
  },
  {
    id: 'hunky-dory',
    slug: 'hunky-dory',
    order: 1,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Hunky Dory',
    brandName: 'Hunky Dory · Dalhousie Hills by Elite',
    subtitle: 'Resort & Travel Marketing',
    industry: 'Resort & Travel Marketing',
    mediaType: 'Instagram Carousel · 2 Slides',
    projectTypeLabel: 'Resort & Travel Social Case Study',
    contentFormat: '1 Still Creative · 1 Short Video · 2 Slides',
    platform: 'Instagram',
    ctaLabel: 'View work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      '“Where would I spend a quiet weekend?” An Instagram visual sequence pairing an aerial hillside resort view with a warm timber bedroom walkthrough for weekend getaway planners.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Reels & Video Content',
      'Digital Marketing',
    ],
    skills: [
      'Resort & Travel Storytelling',
      'Visual Direction',
      'Reel & Still Sequencing',
      'Instagram Strategy',
    ],
    role: 'Content strategy, visual storytelling, and media sequencing',
    tools: ['Instagram', 'Graphic Design', 'Short-Form Video'],
    yearLabel: 'Resort & Travel Marketing',

    coverImageUrl: '/assets/aistudio/4_cf8a72e6.jpg',
    coverAlt:
      'Hunky Dory, Dalhousie Hills by Elite aerial hillside vista showing red-roofed resort cottages surrounded by green slopes and an outdoor swimming pool.',
    coverArtworkKey: 'elite-hunky-dory',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'hunky-dory-slide-01',
        title: 'Hunky Dory — Aerial Hills & Pool Creative',
        caption:
          'The aerial view places the pool among the hills, giving weekend travellers a reason to save the resort.',
        imageUrl: '/assets/aistudio/4_cf8a72e6.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '“Where would I spend a quiet weekend?” Pairing an elevated poolside hillside panorama with a practical timber-interior bedroom clip moves weekend travellers from scenic daydreaming toward asking about room availability.',
    resultsOutcomes:
      'Verified Instagram Insights and room-enquiry records are unavailable. Measurement focuses on room enquiries for specific dates and getaway saves.',

    singleBrandCaseStudy: {
      brandName: 'Hunky Dory',
      sector: 'Resort & Travel Marketing',
      platform: 'Instagram',
      contentScope: '1 Still Creative · 1 Short Video (02 Slides)',
      audienceQuestion: 'Where would I spend a quiet weekend?',
      creativeObjective:
        'Convert passive scenic travel scrolling into saved stay ideas and direct room-availability enquiries for specific weekend dates.',
      focusSummary: 'Hill-resort storytelling, still-to-room pacing, and stay discovery',
      myRole: undefined,
      projectDuration: undefined,
      creativeDirection: {
        paletteLabel: 'Pool blue, forest green and warm wood',
        swatches: [
          { label: 'Pool Blue', hex: '#78A6BD' },
          { label: 'Forest Green', hex: '#4B694E' },
          { label: 'Warm Wood', hex: '#865336' },
          { label: 'Terracotta Roof', hex: '#8B2C22' },
        ],
        typographySample: 'HUNKY DORY · Escape to quiet hills and wake up outdoors',
        typographyNotes:
          'Clean display titling sits in the upper margin over natural hill depth, pairing light invitation sublines with uncluttered reading contrast so outdoor scenery stays unobstructed.',
        lightingAndFraming:
          'Slide 01 uses crisp daylight aerial framing that maps slope, pine canopy, cottages, and pool in a single glance; Slide 02 transitions indoors into warm tungsten bedside lighting around the wooden staircase.',
        positioningChoice:
          'Keeping the outdoor swimming pool anchored directly beneath terraced hill buildings turns an abstract “quiet getaway” wish into an identifiable destination property worth bookmarking.',
      },
      strategy: {
        intendedAudience:
          'Weekend travellers, couples, and urban families looking for an accessible hill-station break with comfortable rooms.',
        positioning:
          'A restorative Dalhousie Hills escape where outdoor nature and warm cabin-like interior comfort are visible side by side.',
        contentPillars: [
          'Hillside escape & poolside scenery',
          'Practical room walkthroughs & interior comfort',
          'Seasonal weekend availability prompts',
        ],
        proposedPlanLabel: 'Proposed content plan',
        calendarPlan: [
          {
            dayLabel: 'Monday',
            title: 'Scenery Poll on Stories',
            format: 'Instagram Story Poll (Proposed)',
            purpose:
              'Warm up followers at the start of the workweek by surfacing weekend travel cravings before introducing the property stay.',
            callToAction: 'Tap your ideal morning view: Poolside hills or forest balcony.',
            pollQuestion: 'Where would you spend this weekend?',
            pollOptions: ['Hillside pool view', 'Cosy timber room'],
          },
          {
            dayLabel: 'Wednesday',
            title: 'Room Walkthrough Reveal',
            format: 'Short Vertical Reel (Slide 02)',
            purpose:
              'Answer how the rooms actually look inside once the outdoor hills capture initial interest.',
            callToAction: 'Save this stay walkthrough for your upcoming hill break.',
          },
          {
            dayLabel: 'Friday',
            title: 'Weekend Availability Prompt',
            format: 'Instagram Story + Direct Message Cue (Proposed)',
            purpose:
              'Nudge warm savers who viewed Monday and Wednesday posts to ask about open rooms for specific weekend dates.',
            callToAction: 'Reply with your preferred weekend dates to check room availability.',
          },
        ],
      },
      execution: {
        whatViewerShowsAndWhy:
          'Slide 01 establishes broad geographic scale with the hills and pool so weekend travellers pause and save. Slide 02 steps immediately inside the wood-panelled bedroom, turning curiosity into a concrete answer about where guests sleep.',
        completedWorkNote:
          'Completed portfolio deliverables include the vertical hillside aerial creative and the indoor bedroom staircase clip presented in Section 05 below (without claiming authorship of raw filming or property account management).',
        futureShootSuggestions:
          'For an upcoming shoot, capture morning mist lifting over the pool deck followed by an unhurried kettle-and-balcony clip, a clean check-in guide Story, and a seasonal Packing & Views Highlight.',
        productionChecklist: [
          'Keep scenic horizons framed above caption text zones in 4:5 and 9:16 exports',
          'Maintain natural greens and warm timber colour balance without harsh saturation',
          'Pair every exterior mood post with a clear room or amenity detail',
        ],
      },
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Still Creative',
          src: '/assets/aistudio/4_cf8a72e6.jpg',
          alt: 'Hunky Dory, Dalhousie Hills vertical creative showing hillside resort buildings overlooking forested hills and an outdoor swimming pool.',
          editorialNote:
            'The aerial view places the pool among the hills, giving weekend travellers a reason to save the resort.',
        },
        {
          slideNumber: 2,
          mediaType: 'video',
          formatLabel: 'Short Video',
          src: '/assets/aistudio/5_f39da9d6.mp4',
          alt: 'Hunky Dory bedroom interior video featuring warm wood panels, a curved staircase, and soft bedside glow.',
          videoDescription:
            'Short vertical interior walkthrough revealing the warm timber-clad guest bedroom, spiral wooden stairs, and prepared bedding.',
          editorialNote:
            'The bedroom clip brings the idea of a getaway down to a practical detail. Guests can see the room they might ask about.',
        },
      ],
      performance: {
        unavailableStatement:
          'Verified Instagram Insights and campaign results for Hunky Dory are unavailable.',
        whatIdMeasureHeading: 'What I’d measure',
        primaryMeasure: 'Room enquiries for specific dates',
        goalSignals: [
          {
            signal: 'Room enquiries for specific dates',
            intendedGoal:
              'Primary conversion goal: measure how many Story replies and direct messages ask about concrete check-in dates.',
          },
          {
            signal: 'Saves on aerial getaway posts',
            intendedGoal:
              'Measure bookmark intent from weekend travellers building trip lists for future breaks.',
          },
          {
            signal: 'Video completion on bedroom walkthrough',
            intendedGoal:
              'Confirm viewers watch through the staircase and room reveal rather than dropping off after the exterior shot.',
          },
        ],
      },
      finalCaseStudy: {
        challenge:
          'Turn a broad desire for a quiet mountain weekend into concrete curiosity about an actual property stay.',
        strategy:
          'Lead with the aerial hill-and-pool escape, then answer where guests sleep through a focused room clip and scenery-poll-to-availability sequence.',
        execution:
          'Paired one daylight aerial resort creative with one timber bedroom walkthrough inside a focused two-slide experience.',
        outcome:
          'Produced a clear resort storytelling sequence ready for date-led enquiries; live bookings and Insights are omitted as unverified.',
        learnings:
          'Next, A/B test opening with the timber bedroom clip versus the aerial pool creative to see which generates more room enquiries for specific dates.',
        closingCtaLabel: 'Discuss a Social Media Project',
      },
    },
  },
  {
    id: 'the-kurki-heritage',
    slug: 'the-kurki-heritage',
    order: 2,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'The Kurki Heritage',
    brandName: 'The Kurki Heritage by Elite',
    subtitle: 'Heritage Hospitality',
    industry: 'Heritage Hospitality',
    mediaType: 'Instagram Carousel · 2 Slides',
    projectTypeLabel: 'Heritage Dining & Leisure Case Study',
    contentFormat: '1 Still Creative · 1 Short Video · 2 Slides',
    platform: 'Instagram',
    ctaLabel: 'View work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      '“What could a group do here beyond the meal?” Pairing a landmark red-arch Jaipur façade with an indoor billiards preview to encourage group dining evenings.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Reels & Video Content',
      'Digital Marketing',
    ],
    skills: [
      'Heritage Brand Direction',
      'Group Dining Strategy',
      'Visual Storytelling',
      'Short-Form Video Sequencing',
    ],
    role: 'Content strategy, visual direction, and slide pacing',
    tools: ['Instagram', 'Graphic Design', 'Short-Form Video'],
    yearLabel: 'Heritage Hospitality',

    coverImageUrl: '/assets/aistudio/1_81a9a595.jpg',
    coverAlt:
      'The Kurki Heritage architectural façade featuring red arches, white fluted column walls, striped awnings, and fine-dining typography.',
    coverArtworkKey: 'elite-kurki',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'kurki-heritage-slide-01',
        title: 'The Kurki Heritage — Arched Façade Creative',
        caption:
          'The red arches and ivory façade give Jaipur diners a landmark to recognise when they arrive.',
        imageUrl: '/assets/aistudio/1_81a9a595.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '“What could a group do here beyond the meal?” Introducing The Kurki Heritage through its unmistakable red-and-ivory exterior before stepping indoors to the billiards room gives social groups an evening reason to linger.',
    resultsOutcomes:
      'Verified Instagram Insights and table-reservation metrics are unavailable. Measurement centres on group dining enquiries and saves.',

    singleBrandCaseStudy: {
      brandName: 'The Kurki Heritage',
      sector: 'Heritage Hospitality',
      platform: 'Instagram',
      contentScope: '1 Still Creative · 1 Short Video (02 Slides)',
      audienceQuestion: 'What could a group do here beyond the meal?',
      creativeObjective:
        'Highlight unmistakable heritage arrival architecture alongside indoor group leisure so diners consider booking an extended group evening.',
      focusSummary: 'Heritage arrival landmark cues paired with indoor billiards leisure',
      myRole: undefined,
      projectDuration: undefined,
      creativeDirection: {
        paletteLabel: 'Heritage red, ivory and warm gold',
        swatches: [
          { label: 'Heritage Red', hex: '#8C1D22' },
          { label: 'Ivory Wall', hex: '#E8E0D4' },
          { label: 'Warm Gold', hex: '#C7A054' },
          { label: 'Billiards Green', hex: '#284934' },
        ],
        typographySample: 'THE KURKI HERITAGE · Experience architectural dining & leisure',
        typographyNotes:
          'Structured uppercase serif headlines anchor brand authority above crisp secondary invitation text and balanced lower contact strips.',
        lightingAndFraming:
          'Slide 01 isolates bright daylight contrast between terracotta-red scalloped arches and fluted ivory masonry; Slide 02 shifts indoors beneath focused warm pendant lights over green baize.',
        positioningChoice:
          'Framing the front archways clearly as a street-facing landmark builds instant recognition for first-time Jaipur guests before revealing leisure entertainment inside.',
      },
      strategy: {
        intendedAudience:
          'Jaipur dining groups, friends celebrating milestones, and families seeking heritage character paired with unhurried leisure.',
        positioning:
          'More than a standard dinner reservation—an architectural heritage destination designed for multi-hour group gatherings.',
        contentPillars: [
          'Architectural landmark arrival & façade heritage',
          'After-dinner indoor leisure & billiards room atmosphere',
          'Group dining table planning & group Q&A',
        ],
        proposedPlanLabel: 'Proposed content plan',
        calendarPlan: [
          {
            dayLabel: 'Monday',
            title: 'Façade Feature Post',
            format: 'Static Landmark Creative (Slide 01)',
            purpose:
              'Establish instant architectural recall so local diners recognise the red arches and ivory walls across Jaipur.',
            callToAction: 'Save this landmark entrance for your next dinner meet-up.',
          },
          {
            dayLabel: 'Wednesday',
            title: 'Inside the Billiards Room',
            format: 'Short Vertical Reel (Slide 02)',
            purpose:
              'Answer what groups can do before or after eating—moving the venue from a 60-minute meal to a full evening plan.',
            callToAction: 'Tag the friend who owes your group a rematch.',
          },
          {
            dayLabel: 'Friday',
            title: 'Group Dining Q&A Sticker',
            format: 'Instagram Story Q&A Box (Proposed)',
            purpose:
              'Make it effortless for weekend group planners to ask about table capacity, billiards availability, and arrival timings.',
            callToAction: 'Drop your weekend group size or table question right here.',
          },
        ],
      },
      execution: {
        whatViewerShowsAndWhy:
          'Slide 01 anchors physical arrival through the red arches and ivory façade. Slide 02 pivots smoothly into the pendant-lit billiards room so groups see a relaxed activity waiting beyond dinner.',
        completedWorkNote:
          'Completed portfolio materials comprise the heritage façade still creative and the indoor billiards room clip presented inside Section 05 without extrapolating external production credits.',
        futureShootSuggestions:
          'Next, film friends breaking a rack at dusk beside warm tea or starter plates, add a quick table-to-billiards walking transition Reel, and save FAQs inside a Visit & Groups Highlight.',
        productionChecklist: [
          'Keep exterior typography clear of arched doorway silhouettes and fluted columns',
          'Preserve authentic pendant glow over dark woodwork in low-light video edits',
          'Surface group-friendly seating and billiards availability in Story Prompts',
        ],
      },
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Still Creative',
          src: '/assets/aistudio/1_81a9a595.jpg',
          alt: 'The Kurki Heritage vertical façade creative showing bold red arches, fluted ivory walls, awning stripes, and dining invitation text.',
          editorialNote:
            'The red arches and ivory façade give Jaipur diners a landmark to recognise when they arrive.',
        },
        {
          slideNumber: 2,
          mediaType: 'video',
          formatLabel: 'Short Video',
          src: '/assets/aistudio/3_b1f543e0.mp4',
          alt: 'The Kurki Heritage billiards room short video featuring a green pool table beneath warm pendant lamps.',
          videoDescription:
            'Short vertical clip inside the property’s indoor billiards room lit by suspended warm pendant fixtures.',
          editorialNote:
            'A glimpse of the billiards room gives groups a reason to consider spending more of the evening at the property.',
        },
      ],
      performance: {
        unavailableStatement:
          'Verified Instagram Insights and campaign results for The Kurki Heritage are unavailable.',
        whatIdMeasureHeading: 'What I’d measure',
        primaryMeasure: 'Group dining enquiries',
        goalSignals: [
          {
            signal: 'Group dining enquiries',
            intendedGoal:
              'Track DMs and Story question submissions asking for tables of four or more alongside leisure access.',
          },
          {
            signal: 'Shares in group chats',
            intendedGoal:
              'Gauge how often friends forward the façade + billiards pairing while choosing where to spend Friday or Saturday night.',
          },
          {
            signal: 'Replays on billiards reveal clip',
            intendedGoal:
              'Test whether activity-led hospitality clips hold stronger repeat views than static exterior invitations alone.',
          },
        ],
      },
      finalCaseStudy: {
        challenge:
          'Give dining groups a clear reason to choose The Kurki Heritage for an entire evening rather than a quick meal.',
        strategy:
          'Pair an iconic red-and-ivory arrival view with indoor billiards leisure through a façade feature, clip, and group Q&A cadence.',
        execution:
          'Matched a vertical exterior landmark post with an indoor pendant-lit billiards clip in an isolated two-slide viewer.',
        outcome:
          'Created a focused architectural-to-leisure portfolio story; booking conversions remain unverified without Insights access.',
        learnings:
          'Next, test leading with the lively billiards table clip on Friday afternoons to compare group enquiry volume against the façade opening.',
        closingCtaLabel: 'Discuss a Social Media Project',
      },
    },
  },
  {
    id: 'the-elites',
    slug: 'the-elites',
    order: 3,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'The Elite’s',
    brandName: 'The Elite’s · Jhotwara',
    subtitle: 'Hotel & Banquet Marketing',
    industry: 'Hotel & Banquet Marketing',
    mediaType: 'Instagram Carousel · 2 Slides',
    projectTypeLabel: 'Hospitality & Event Venue Case Study',
    contentFormat: '1 Still Creative · 1 Short Video · 2 Slides',
    platform: 'Instagram',
    ctaLabel: 'View work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      '“Can guests stay in the same place as the celebration?” Combining a circular multi-space overview with a chandelier banquet clip for event planners and families.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Reels & Video Content',
      'Digital Marketing',
    ],
    skills: [
      'Event Venue Positioning',
      'Multi-Space Storytelling',
      'Instagram Content Planning',
      'Short-Form Video Framing',
    ],
    role: 'Content strategy, spatial storytelling, and carousel curation',
    tools: ['Instagram', 'Graphic Design', 'Short-Form Video'],
    yearLabel: 'Hotel & Banquet Marketing',

    coverImageUrl: '/assets/aistudio/5_7ccc9e44.jpg',
    coverAlt:
      'The Elite’s Jhotwara graphic over charcoal presenting circular views of a blue-accented guest bedroom, reception counter, and crystal chandelier banquet hall.',
    coverArtworkKey: 'elite-jhotwara',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'the-elites-slide-01',
        title: 'The Elite’s — Rooms, Reception & Hall Collage',
        caption:
          'Putting the guest room, reception and hall together helps families assess the property for both hosting and staying.',
        imageUrl: '/assets/aistudio/5_7ccc9e44.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '“Can guests stay in the same place as the celebration?” By uniting guest accommodation, welcome reception, and banquet scale in one frame—and walking beneath the main chandelier—The Elite’s addresses family hosting questions directly.',
    resultsOutcomes:
      'Verified Instagram Insights and venue booking numbers are unavailable. Measurement centres on event-date and venue visit requests.',

    singleBrandCaseStudy: {
      brandName: 'The Elite’s',
      sector: 'Hotel & Banquet Marketing',
      platform: 'Instagram',
      contentScope: '1 Still Creative · 1 Short Video (02 Slides)',
      audienceQuestion: 'Can guests stay in the same place as the celebration?',
      creativeObjective:
        'Reassure wedding families and event organisers that overnight stays, reception hospitality, and chandelier banquet hosting live under one roof.',
      focusSummary: 'Combined accommodation & banquet communication for family planners',
      myRole: undefined,
      projectDuration: undefined,
      creativeDirection: {
        paletteLabel: 'Charcoal, white, blue and chandelier gold',
        swatches: [
          { label: 'Charcoal', hex: '#2D2E30' },
          { label: 'Crisp White', hex: '#F6F5F0' },
          { label: 'Guestroom Blue', hex: '#1C4B7A' },
          { label: 'Chandelier Gold', hex: '#C7A34E' },
        ],
        typographySample: 'THE ELITE’S · Hosted celebrations & comfortable overnight stays',
        typographyNotes:
          'Bold centered white title typography paired with delicate script flourishes stands cleanly against deep charcoal, framing circular insets without visual crowding.',
        lightingAndFraming:
          'Slide 01 anchors bright white circular frames over matte charcoal for instant cross-room comparison; Slide 02 uses wide vertical perspective to capture warm ceiling chandeliers spanning dressed red-and-gold round tables.',
        positioningChoice:
          'Circular inset cropping puts sleeping quarters, front desk service, and celebration tables at equal visual rank—immediately solving logistical doubts before an organiser scrolls past.',
      },
      strategy: {
        intendedAudience:
          'Wedding families, birthday and anniversary hosts, and local event planners evaluating all-in-one Jaipur venues.',
        positioning:
          'A unified hotel and banquet property designed so out-of-town relatives stay comfortably right beside the celebration floor.',
        contentPillars: [
          'All-in-one stay & celebration convenience',
          'Banquet table spacing & chandelier scale',
          'Pre-visit clarity on guest reception & setup',
        ],
        proposedPlanLabel: 'Proposed content plan',
        calendarPlan: [
          {
            dayLabel: 'Monday',
            title: 'Guest Room & Property Overview',
            format: 'Multi-Circle Comparison Post (Slide 01)',
            purpose:
              'Establish fast clarity that the venue offers rooms alongside event facilities rather than hall rental alone.',
            callToAction: 'Save this venue check if you are hosting out-of-town guests.',
          },
          {
            dayLabel: 'Wednesday',
            title: 'Chandelier Banquet Walkthrough',
            format: 'Vertical Hall Clip (Slide 02)',
            purpose:
              'Let event planners judge table spacing, walkway room, chair dressings, and warm ceiling light before booking an inspection.',
            callToAction: 'Send to a co-host comparing reception hall layouts.',
          },
          {
            dayLabel: 'Friday',
            title: 'Event-Date & Walkthrough Question',
            format: 'Instagram Story Date Sticker (Proposed)',
            purpose:
              'Convert undecided families comparing halls into concrete calendar enquiries and scheduled property visits.',
            callToAction: 'Share your upcoming celebration month to ask for open dates.',
          },
        ],
      },
      execution: {
        whatViewerShowsAndWhy:
          'Slide 01 combines bedroom comfort, welcome hospitality, and event dining in parallel circles. Slide 02 follows immediately with an unobstructed walk beneath the glowing banquet chandelier and round tables.',
        completedWorkNote:
          'Completed portfolio deliverables consist of the vertical charcoal inset creative and the banquet hall clip inside Section 05, without unverified claims about external event management.',
        futureShootSuggestions:
          'For future production, capture a seamless transition walking from a guest room corridor straight onto a ceremony-ready banquet stage, paired with a Guest Capacity & Parking Story Highlight.',
        productionChecklist: [
          'Use balanced white borders or circular framing so bright rooms stay distinct on dark themes',
          'Verify table layout angles demonstrate open aisle space for family circulation',
          'Pin a recurring venue-visit CTA on every event-date Story series',
        ],
      },
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Still Creative',
          src: '/assets/aistudio/5_7ccc9e44.jpg',
          alt: 'The Elite’s Jhotwara creative showing circular photographs of a blue-accented guest room, welcome reception desk, and dressed banquet hall.',
          editorialNote:
            'Putting the guest room, reception and hall together helps families assess the property for both hosting and staying.',
        },
        {
          slideNumber: 2,
          mediaType: 'video',
          formatLabel: 'Short Video',
          src: '/assets/aistudio/4_ca82458b.mp4',
          alt: 'The Elite’s banquet hall clip featuring round red-and-gold draped tables, white covered chairs, and a glowing chandelier.',
          videoDescription:
            'Vertical walk-in video displaying banquet round tables, covered seating rows, blue carpeting, and illuminated overhead chandelier.',
          editorialNote:
            'The banquet clip gives an event planner a better sense of table spacing and the atmosphere under the chandelier.',
        },
      ],
      performance: {
        unavailableStatement:
          'Verified Instagram Insights and event booking analytics for The Elite’s are unavailable.',
        whatIdMeasureHeading: 'What I’d measure',
        primaryMeasure: 'Event-date and venue visit requests',
        goalSignals: [
          {
            signal: 'Event-date and venue visit requests',
            intendedGoal:
              'Measure qualified DMs and callback inquiries requesting specific event dates or an in-person hall inspection.',
          },
          {
            signal: 'Collage saves by family planners',
            intendedGoal:
              'Track saves as families shortlist all-in-one venues combining accommodation and banquet space.',
          },
          {
            signal: 'Banquet reel share volume',
            intendedGoal:
              'Evaluate how frequently event organisers share the table-spacing clip directly with relatives.',
          },
        ],
      },
      finalCaseStudy: {
        challenge:
          'Communicate overnight guest rooms and grand banquet hosting together without cluttering the feed.',
        strategy:
          'Answer the dual-need question upfront with a multi-space overview creative before transitioning inside under the banquet chandelier.',
        execution:
          'Paired one structured circular-collage still with one banquet hall video inside an independent two-slide viewer.',
        outcome:
          'Delivered a focused hosting-and-staying narrative tailored to planners; venue conversion totals remain unverified.',
        learnings:
          'Next, test adding estimated seated guest capacity onto Slide 01’s caption and Story frame to see if upfront sizing speeds up venue visit requests.',
        closingCtaLabel: 'Discuss a Social Media Project',
      },
    },
  },
  {
    id: 'darbar',
    slug: 'darbar',
    order: 4,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Darbar',
    brandName: 'Darbar · The Sky Lounge',
    subtitle: 'Rooftop Dining',
    industry: 'Rooftop Dining',
    mediaType: 'Instagram Carousel · 2 Slides',
    projectTypeLabel: 'Rooftop Dining Social Case Study',
    contentFormat: '1 Still Creative · 1 Short Video · 2 Slides',
    platform: 'Instagram',
    ctaLabel: 'View work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      '“What would an evening here feel like?” Setting the mood with amber rooftop lanterns and ornamental gold framing before revealing the courtyard arrival.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Reels & Video Content',
      'Digital Marketing',
    ],
    skills: [
      'Atmospheric Direction',
      'Hospitality Social Strategy',
      'Nighttime Lighting Pacing',
      'Story Funnel Design',
    ],
    role: 'Content strategy, visual direction, and evening pacing',
    tools: ['Instagram', 'Graphic Design', 'Short-Form Video'],
    yearLabel: 'Rooftop Dining',

    coverImageUrl: '/assets/aistudio/2_1bad1d09.jpg',
    coverAlt:
      'Darbar, The Sky Lounge evening dining creative depicting glowing amber rooftop lanterns, terrace seating, and delicate gold scroll corner borders.',
    coverArtworkKey: 'elite-darbar',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'darbar-slide-01',
        title: 'Darbar — Lanterns & Gold Invitation Creative',
        caption:
          'Lanterns and gold ornament frame the rooftop invitation so couples and friends can picture a dinner after dark.',
        imageUrl: '/assets/aistudio/2_1bad1d09.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '“What would an evening here feel like?” Darbar pairs warm lantern illumination and gold filigree framing with an open-air courtyard arrival clip—helping couples and dinner groups picture an evening table after dark.',
    resultsOutcomes:
      'Verified Instagram Insights and table-reservation totals are unavailable. Measurement centres on evening table enquiries.',

    singleBrandCaseStudy: {
      brandName: 'Darbar',
      sector: 'Rooftop Dining',
      platform: 'Instagram',
      contentScope: '1 Still Creative · 1 Short Video (02 Slides)',
      audienceQuestion: 'What would an evening here feel like?',
      creativeObjective:
        'Evoke unhurried post-sunset rooftop ambiance and ground it in real courtyard arrival context to encourage evening table enquiries.',
      focusSummary: 'Atmospheric after-dark invitation balanced with physical courtyard orientation',
      myRole: undefined,
      projectDuration: undefined,
      creativeDirection: {
        paletteLabel: 'Amber, deep brown and gold',
        swatches: [
          { label: 'Lantern Amber', hex: '#D68831' },
          { label: 'Deep Brown', hex: '#231A12' },
          { label: 'Filigree Gold', hex: '#C8A252' },
          { label: 'Warm Sandstone', hex: '#D8C5A8' },
        ],
        typographySample: 'DARBAR · Evening rooftop dining beneath warm lanterns',
        typographyNotes:
          'Expanded capital brand lettering above clean serif invitation text and clear address placement creates an unhurried dinner-invitation hierarchy bordered by ornate gold corners.',
        lightingAndFraming:
          'Both frames highlight nightfall warmth: Slide 01 focuses upward on silhouetted lantern rooftops against dark brown skies, while Slide 02 pulls back smoothly across the courtyard lawns and illuminated arches.',
        positioningChoice:
          'Anchoring gold scroll borders cleanly in the corners gives the rooftop photograph formal supper-club gravitas without blocking glowing lantern sightlines.',
      },
      strategy: {
        intendedAudience:
          'Couples planning date nights and local Jaipur friend groups looking for relaxed open-air dinner ambiance.',
        positioning:
          'An intimate, glowing rooftop sky lounge where ornamental charm meets accessible outdoor courtyard seating.',
        contentPillars: [
          'After-dark sky lounge atmosphere & lantern warmth',
          'Arrival courtyard spatial orientation',
          'Direct evening table enquiry prompts',
        ],
        proposedPlanLabel: 'Proposed content plan',
        calendarPlan: [
          {
            dayLabel: 'Monday',
            title: 'Evening Invitation Creative',
            format: 'Framed Still Post (Slide 01)',
            purpose:
              'Establish golden rooftop ambiance early in the week so couples bookmark the spot for upcoming dinner nights.',
            callToAction: 'Save this rooftop setting for your next dinner evening.',
          },
          {
            dayLabel: 'Wednesday',
            title: 'Courtyard & Arches Arrival Clip',
            format: 'Short Evening Reel (Slide 02)',
            purpose:
              'Give first-time visitors clear spatial context showing open lawns, illuminated arches, and upper terrace flow.',
            callToAction: 'Send to someone you want to join you here after dark.',
          },
          {
            dayLabel: 'Friday',
            title: 'Table Enquiry Story Prompt',
            format: 'Instagram Story Poll & Link Cue (Proposed)',
            purpose:
              'Capture spontaneous Friday-evening dining intent by asking followers what time suits sunset-to-dinner seating.',
            callToAction: 'Tap to message for tonight’s rooftop table timing.',
            pollQuestion: 'Ideal rooftop arrival time?',
            pollOptions: ['Golden sunset hour', 'After-dark dinner glow'],
          },
        ],
      },
      execution: {
        whatViewerShowsAndWhy:
          'Slide 01 establishes intimate after-dark mood through lanterns and gold trim. Slide 02 pans through the courtyard arches and terrace stairs so prospective diners visualise literally arriving for dinner.',
        completedWorkNote:
          'Completed portfolio deliverables include the vertical gold-bordered rooftop invitation and the courtyard evening clip showcased in Section 05, presented independently without merging sibling venue accounts.',
        futureShootSuggestions:
          'Next, shoot warm tabletop candlelight reflecting off copper or glassware, capture a slow dusk-to-night time-lapse from the upper balcony, and organise a Sunset Seating Highlight.',
        productionChecklist: [
          'Maintain generous padding between gold corner filigree and mobile UI overlays',
          'Preserve warm amber shadows cleanly rather than crushing night skies to flat black',
          'Include neighbourhood orientation clarity inside dinner-invitation captions',
        ],
      },
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Still Creative',
          src: '/assets/aistudio/2_1bad1d09.jpg',
          alt: 'Darbar rooftop creative showing warm amber lanterns illuminated at night with gold filigree corner ornaments.',
          editorialNote:
            'Lanterns and gold ornament frame the rooftop invitation so couples and friends can picture a dinner after dark.',
        },
        {
          slideNumber: 2,
          mediaType: 'video',
          formatLabel: 'Short Video',
          src: '/assets/aistudio/2_9864ca59.mp4',
          alt: 'Darbar courtyard video revealing warmly lit evening archways, open-air tables, and an upper terrace balustrade.',
          videoDescription:
            'Vertical evening exterior clip panning across glowing archways, lawn seating, and rooftop terrace stairs at night.',
          editorialNote:
            'The courtyard and arches show how the venue looks on arrival, giving the dining invitation a recognisable setting.',
        },
      ],
      performance: {
        unavailableStatement:
          'Verified Instagram Insights and table-enquiry totals for Darbar are unavailable.',
        whatIdMeasureHeading: 'What I’d measure',
        primaryMeasure: 'Evening table enquiries',
        goalSignals: [
          {
            signal: 'Evening table enquiries',
            intendedGoal:
              'Track DMs, Story replies, and reservation taps generated on Thursday and Friday evenings.',
          },
          {
            signal: 'Couple & friend shares',
            intendedGoal:
              'Monitor organic sends when diners share the invitation graphic to plan evening outings.',
          },
          {
            signal: 'Saved rooftop guides',
            intendedGoal:
              'Observe bookmark growth from local food and date-night seekers.',
          },
        ],
      },
      finalCaseStudy: {
        challenge:
          'Help dinner seekers feel the warmth of a night out on a rooftop before they ever arrive at the entrance.',
        strategy:
          'Lead with lantern atmosphere and ornamental gold framing, then prove physical arrival through an evening courtyard sequence.',
        execution:
          'Delivered one gold-bordered rooftop invitation and one courtyard arrival clip inside Darbar’s dedicated carousel.',
        outcome:
          'Framed a self-contained rooftop evening story; reservation logs and Insights are omitted because verified metrics are unavailable.',
        learnings:
          'Next, test publishing the courtyard arrival clip at 5 PM before the weekend rush versus static lantern framing to measure table enquiry timing.',
        closingCtaLabel: 'Discuss a Social Media Project',
      },
    },
  },
  {
    id: 'swarn-mahal',
    slug: 'swarn-mahal',
    order: 5,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Swarn Mahal',
    brandName: 'Swarn Mahal · The Imperial Lounge',
    subtitle: 'Luxury Lounge',
    industry: 'Luxury Lounge',
    mediaType: 'Instagram Carousel · 2 Slides',
    projectTypeLabel: 'Luxury Lounge Social Case Study',
    contentFormat: '1 Still Creative · 1 Short Video · 2 Slides',
    platform: 'Instagram',
    ctaLabel: 'View work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      '“Which details make the lounge feel special?” Moving from an ornate burgundy and gold bar ceiling reveal into an intimate ruby cocktail close-up.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Reels & Video Content',
      'Digital Marketing',
    ],
    skills: [
      'Luxury Lounge Storytelling',
      'Visual Contrast Direction',
      'Macro Beverage Pacing',
      'Celebration Positioning',
    ],
    role: 'Content strategy, luxury framing, and detail-led pacing',
    tools: ['Instagram', 'Graphic Design', 'Short-Form Video'],
    yearLabel: 'Luxury Lounge',

    coverImageUrl: '/assets/aistudio/3_f6d4c1a9.jpg',
    coverAlt:
      'Swarn Mahal, The Imperial Lounge ornate bar interior showing deep burgundy walls, antique gold ceiling motifs, carved barstools, and illuminated crest.',
    coverArtworkKey: 'elite-swarn-mahal',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'swarn-mahal-slide-01',
        title: 'Swarn Mahal — Ornate Bar & Ceiling Creative',
        caption:
          'The ornate ceiling and bar introduce the room to guests choosing a setting for a celebration.',
        imageUrl: '/assets/aistudio/3_f6d4c1a9.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '“Which details make the lounge feel special?” Swarn Mahal bridges grand imperial bar architecture and an intimate red-cocktail coupe close-up—connecting overarching room grandeur with one memorable sensory toast.',
    resultsOutcomes:
      'Verified Instagram Insights and celebration enquiry figures are unavailable. Measurement focuses on celebration enquiries and saves.',

    singleBrandCaseStudy: {
      brandName: 'Swarn Mahal',
      sector: 'Luxury Lounge',
      platform: 'Instagram',
      contentScope: '1 Still Creative · 1 Short Video (02 Slides)',
      audienceQuestion: 'Which details make the lounge feel special?',
      creativeObjective:
        'Connect grand burgundy-and-gold architectural character with a single sensory cocktail detail worthy of saving for celebration nights.',
      focusSummary: 'Wide architectural reveal paired with colour-matched cocktail close-up',
      myRole: undefined,
      projectDuration: undefined,
      creativeDirection: {
        paletteLabel: 'Burgundy and antique gold',
        swatches: [
          { label: 'Imperial Burgundy', hex: '#5B0F1A' },
          { label: 'Antique Gold', hex: '#B9924A' },
          { label: 'Ruby Coupe', hex: '#9E1F2E' },
          { label: 'Espresso Timber', hex: '#311B16' },
        ],
        typographySample: 'SWARN MAHAL · Crafted celebration interiors & signature serves',
        typographyNotes:
          'Emblem-led serif masthead aligned above crisp champagne-gold sublines preserves ceremonial prestige without overpowering the sculpted ceiling detail.',
        lightingAndFraming:
          'Slide 01 deploys symmetrical interior perspective capturing gilded floral ceiling panels and lit back-bar reflections; Slide 02 pulls right into tight shallow-depth hand-to-glass framing in front of a soft warm arch.',
        positioningChoice:
          'Matching the crimson coupe directly to the burgundy walls links the macro cocktail shot aesthetically back to the room itself, turning colour repetition into instant brand signature.',
      },
      strategy: {
        intendedAudience:
          'Guests selecting an upscale lounge atmosphere for birthdays, toasts, evening celebrations, and cocktail nights.',
        positioning:
          'An ornate imperial lounge where sculpted gold interiors meet signature colour-coordinated cocktail craft.',
        contentPillars: [
          'Gilded architectural craftsmanship & bar reveals',
          'Signature cocktail details & sensory serve close-ups',
          'Special-occasion celebration prompts',
        ],
        proposedPlanLabel: 'Proposed content plan',
        calendarPlan: [
          {
            dayLabel: 'Monday',
            title: 'Ornate Interior Reveal',
            format: 'Architectural Still Post (Slide 01)',
            purpose:
              'Establish the rich burgundy and antique gold setting upfront for guests shortlisting celebration venues.',
            callToAction: 'Save this bar backdrop for your next special toast.',
          },
          {
            dayLabel: 'Wednesday',
            title: 'Crimson Coupe Close-Up Reel',
            format: 'Short Beverage Reel (Slide 02)',
            purpose:
              'Translate wide interior luxury into a human-scale detail a guest can literally picture holding at the table.',
            callToAction: 'Share with someone who appreciates a signature glass.',
          },
          {
            dayLabel: 'Friday',
            title: 'Celebration Occasion Story Poll',
            format: 'Instagram Story Poll (Proposed)',
            purpose:
              'Spark interactive replies by inviting weekend guests to pick the occasion they would celebrate under the gilded ceiling.',
            callToAction: 'Vote below or message to check lounge seating for tonight.',
            pollQuestion: 'What are we toasting at Swarn Mahal?',
            pollOptions: ['Birthday celebration', 'Weekend date & cocktails'],
          },
        ],
      },
      execution: {
        whatViewerShowsAndWhy:
          'Slide 01 establishes unmistakable royal scale across the bar ceiling and seating. Slide 02 narrows smoothly onto a single ruby coupe garnished with citrus—proving intentional craft at table height.',
        completedWorkNote:
          'Completed portfolio deliverables contain the ornate lounge bar creative and the red-coupe video clip displayed inside Section 05, treated strictly as an independent Swarn Mahal project.',
        futureShootSuggestions:
          'Next, film a crisp ice-clink or garnet pour against backlit bar shelving, pair a signature serve menu slide with barstool lighting, and curate a Lounge Nights Highlight.',
        productionChecklist: [
          'Align vertical crest typography cleanly along mirror and ceiling symmetry axes',
          'Expose jewel-toned reds naturally without clipping warm antique gold highlights',
          'Use tight depth of field on glassware to reinforce understated luxury',
        ],
      },
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Still Creative',
          src: '/assets/aistudio/3_f6d4c1a9.jpg',
          alt: 'Swarn Mahal interior creative showcasing deep crimson lounge walls, gilded floral ceiling panels, and carved leather barstools.',
          editorialNote:
            'The ornate ceiling and bar introduce the room to guests choosing a setting for a celebration.',
        },
        {
          slideNumber: 2,
          mediaType: 'video',
          formatLabel: 'Short Video',
          src: '/assets/aistudio/1_52f3cb1c.mp4',
          alt: 'Swarn Mahal short clip featuring a ruby cocktail served in a coupe glass garnished with lime before a softly lit arched backdrop.',
          videoDescription:
            'Vertical macro clip presenting a crimson coupe cocktail held before warm arched architectural lighting.',
          editorialNote:
            'The red drink in a coupe echoes the colours of the room. The shift from a wide interior to a single glass gives the lounge a memorable detail.',
        },
      ],
      performance: {
        unavailableStatement:
          'Verified Instagram Insights and celebration enquiry counts for Swarn Mahal are unavailable.',
        whatIdMeasureHeading: 'What I’d measure',
        primaryMeasure: 'Celebration enquiries and saves',
        goalSignals: [
          {
            signal: 'Celebration enquiries and saves',
            intendedGoal:
              'Track high-intent bookmarks alongside DMs inquiring about table setups for anniversaries, birthdays, and toasts.',
          },
          {
            signal: 'Watch-through on coupe close-up',
            intendedGoal:
              'Evaluate engagement lift from macro sensory drink shots paired directly with architectural context.',
          },
          {
            signal: 'Occasion poll participation',
            intendedGoal:
              'Gather qualitative cues on which celebration occasions resonate strongest with local lounge guests.',
          },
        ],
      },
      finalCaseStudy: {
        challenge:
          'Keep an ornate luxury lounge feeling personal and memorable rather than stiff or purely architectural.',
        strategy:
          'Connect grand burgundy-and-gold room visuals directly to a signature red cocktail close-up and occasion poll.',
        execution:
          'Sequenced the bar interior creative ahead of the crimson coupe clip inside Swarn Mahal’s dedicated carousel.',
        outcome:
          'Built a cohesive two-beat luxury storytelling unit; celebration bookings and Insights are omitted as unavailable.',
        learnings:
          'Next, test pairing a named cocktail detail text overlay on the coupe clip against a clean no-text cut to see which lifts celebration enquiries and saves.',
        closingCtaLabel: 'Discuss a Social Media Project',
      },
    },
  },
  {
    id: 'hair-masters-salon',
    slug: 'hair-masters-salon',
    order: 6,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Hair Masters Salon',
    brandName: 'Hair Masters Luxury Salon · Jaipur',
    subtitle: 'Beauty & Instagram Feed Management',
    industry: 'Beauty & Instagram Feed Management',
    mediaType: 'Instagram Carousel · 3 Slides',
    projectTypeLabel: 'Beauty & Feed Strategy Case Study',
    contentFormat: '3 Instagram Screenshots · 3 Slides',
    platform: 'Instagram',
    ctaLabel: 'View work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      '“How can someone choose a look before a salon visit?” Structuring profile proof grids, stylist work, and silky-hair educational posts for Jaipur salon clients.',
    primaryCategoryLabel: 'Social Media Management',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Digital Marketing',
    ],
    skills: [
      'Instagram Feed Management',
      'Beauty & Salon Storytelling',
      'Educational Haircare Strategy',
      'Client Trust Sequencing',
    ],
    role: 'Feed curation analysis, beauty content planning, and strategy structure',
    tools: ['Instagram', 'Feed Curation', 'Educational Carousels'],
    yearLabel: 'Beauty & Instagram Feed Management',

    coverImageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at__2859e547.jpeg',
    coverAlt:
      'Hair Masters Jaipur Instagram profile grid displaying twelve salon posts spanning haircuts, colour mixing, bridal portraits, and green brand identity.',
    coverArtworkKey: 'aurelle-fashion',
    aspectRatioHint: '4:5',

    gallery: [
      {
        id: 'hair-masters-slide-01',
        title: 'Hair Masters Salon — Profile Grid Proof',
        caption:
          'The profile grid shows the range of services at a glance, helping Jaipur clients spot a style that feels relevant.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at__2859e547.jpeg',
        aspectRatio: '9:16',
      },
      {
        id: 'hair-masters-slide-02',
        title: 'Hair Masters Salon — Process & Finish Feed',
        caption:
          'Stylist clips and finished looks appear together in the second screenshot. A potential client can compare the process with the finish.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_8.54.41__d0f29047.jpeg',
        aspectRatio: '9:16',
      },
      {
        id: 'hair-masters-slide-03',
        title: 'Hair Masters Salon — Silky Hair Educational Post',
        caption:
          'The silky-hair headline pairs a familiar concern with a finished look, giving a client a specific question to bring to a consultation.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_8.54.41_PM_e78a3b82.jpeg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      '“How can someone choose a look before a salon visit?” Walking from broad Instagram profile service proof and behind-the-chair process grids down into a relatable silky-hair post helps Jaipur clients book consultations with clear look references.',
    resultsOutcomes:
      'Single-post observation (Slide 03 only): post dated 11 March 2025 displays 14 likes. Campaign-wide Insights, saves, consultation totals, and follower metrics are unavailable.',

    singleBrandCaseStudy: {
      brandName: 'Hair Masters Salon',
      sector: 'Beauty & Instagram Feed Management',
      platform: 'Instagram',
      contentScope: '3 Instagram Screenshots (03 Slides)',
      audienceQuestion: 'How can someone choose a look before a salon visit?',
      creativeObjective:
        'Connect full-feed salon credibility and behind-the-chair stylist skill with practical haircare education that turns hesitant browsers into consultation DMs.',
      focusSummary: 'Feed breadth, process-to-finish transparency, and educational consultation funnels',
      myRole: undefined,
      projectDuration: undefined,
      creativeDirection: {
        paletteLabel: 'Warm neutrals, natural hair tones and green',
        swatches: [
          { label: 'Salon Cream', hex: '#EEE5D6' },
          { label: 'Espresso Hair', hex: '#593D30' },
          { label: 'Salon Green', hex: '#2B5735' },
          { label: 'Clean Neutral', hex: '#B9A694' },
        ],
        typographySample: 'HOW TO MAKE YOUR HAIR SILKY AT HM JAIPUR',
        typographyNotes:
          'Clean white editorial cover typography overlays natural hair photography on treatment explainers, complemented by gold-on-forest-green brand identity tiles inside the profile grid.',
        lightingAndFraming:
          'Authentic warm-neutral interior salon daylight preserves natural hair gloss, chestnut undertones, and authentic skin texture across grid thumbnails—avoiding heavy artificial colour casts.',
        positioningChoice:
          'Alternating real mirror-side stylist portraits alongside polished finished looks builds human confidence in the salon team while anchored green statement tiles maintain feed polish.',
      },
      strategy: {
        intendedAudience:
          'Jaipur haircare, styling, men’s grooming, and bridal clients comparing stylists and service quality online before visiting.',
        positioning:
          'Approachable luxury beauty where real stylist results across varied hair types back up practical everyday care guidance.',
        contentPillars: [
          'Service diversity & live feed proof (cuts, colour, bridal)',
          'Stylist process beside finished results',
          'Practical problem-led haircare education & consultations',
        ],
        proposedPlanLabel: 'Proposed content plan',
        calendarPlan: [
          {
            dayLabel: 'Monday',
            title: 'Styling Poll on Stories',
            format: 'Instagram Story Poll (Proposed)',
            purpose:
              'Help hesitant visitors spot and compare subtle texture differences—like effortless layered waves vs. sleek blowout shine.',
            callToAction: 'Pick the finish you’d ask your stylist for this week.',
            pollQuestion: 'Which look matches your week?',
            pollOptions: ['Soft glossy waves', 'Sleek silky blowout'],
          },
          {
            dayLabel: 'Wednesday',
            title: 'Haircare Explainer Post',
            format: 'Educational Treatment Post (Slide 03 Pattern)',
            purpose:
              'Address a specific hair concern (“silky hair”) with realistic glossy visual proof people bookmark before appointments.',
            callToAction: 'Save this guide to discuss treatment steps with your stylist.',
          },
          {
            dayLabel: 'Friday',
            title: 'Pre-Visit Consultation Q&A',
            format: 'Instagram Story Q&A Box (Proposed)',
            purpose:
              'Turn saved educational posts into direct pre-visit consultation questions about hair texture, timing, or suitability.',
            callToAction: 'Send a photo or question for a quick consultation note.',
          },
        ],
      },
      execution: {
        whatViewerShowsAndWhy:
          'Slide 01 presents the full twelve-tile grid across haircuts, grooming, colour mixes, and bridal work to prove wide capability fast. Slide 02 compares stylists at the mirror directly alongside glossy results. Slide 03 zooms into a concrete hair-smoothing topic that gives someone an easy question to bring to a consultation.',
        completedWorkNote:
          'Completed evidence comprises the three captured Instagram interface screenshots shown intact in Section 05 below (the visible “1/8” counter in Slide 03 belongs to the original captured Instagram post). This portfolio does not claim sole ownership of photography, salon operations, or post production.',
        futureShootSuggestions:
          'Next, film matching daylight before-and-after movement clips at the styling chair with explicit client consent, pair routine haircare carousels with a stylist FAQ card, and pin Consultation Steps in Highlights.',
        productionChecklist: [
          'Keep live interface screenshots strictly uncropped with no overlaid labels or simulated play buttons',
          'Standardise warm natural chair lighting across transformation posts so shine compares fairly',
          'Tag service categories cleanly so bridal and everyday smoothing clients find relevant proof faster',
        ],
      },
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Instagram Profile Grid',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-11_at__2859e547.jpeg',
          alt: 'Instagram profile screenshot for Hair Masters Jaipur showing handle navigation and a 12-tile feed grid of haircuts, grooming, hair colour mixing, bridal look, and green quote tile.',
          editorialNote:
            'The profile grid shows the range of services at a glance, helping Jaipur clients spot a style that feels relevant.',
        },
        {
          slideNumber: 2,
          mediaType: 'image',
          formatLabel: 'Instagram Profile Grid',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_8.54.41__d0f29047.jpeg',
          alt: 'Second Hair Masters Instagram feed grid displaying stylists working behind mirror chairs, glossy brunette waves, bridal transformations, and treatment cover art.',
          editorialNote:
            'Stylist clips and finished looks appear together in the second screenshot. A potential client can compare the process with the finish.',
        },
        {
          slideNumber: 3,
          mediaType: 'image',
          formatLabel: 'Instagram Post Screenshot',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_8.54.41_PM_e78a3b82.jpeg',
          alt: 'Single Instagram post screenshot titled How to Make Your Hair Silky at HM Jaipur dated 11 March 2025 showing glossy wavy hair.',
          editorialNote:
            'The silky-hair headline pairs a familiar concern with a finished look, giving a client a specific question to bring to a consultation.',
          snapshotNote:
            'Single-post observation (Slide 03): Screenshot dated 11 March 2025 shows 14 likes on that individual post. The “1/8” indicator visible inside the artwork belongs to the original Instagram carousel capture; portfolio viewer counter stays at 03 / 03.',
        },
      ],
      performance: {
        singlePostObservation: {
          label: 'Single-post observation',
          slideNumber: 3,
          postDate: '11 March 2025',
          observedLikes: 14,
          detail:
            'The captured Instagram post shown on Slide 03 (dated 11 March 2025) displays 14 likes on that specific post.',
          scopeNote:
            'This observation applies strictly to that single post screenshot and cannot establish campaign duration, total account growth, reach, saves, or consultation enquiries.',
        },
        unavailableStatement:
          'Verified campaign-wide Instagram Insights, saves, shares, reach, and consultation booking totals are unavailable.',
        whatIdMeasureHeading: 'What I’d measure',
        primaryMeasure: 'Saves on educational posts and consultation messages',
        goalSignals: [
          {
            signal: 'Saves on educational posts',
            intendedGoal:
              'Measure how often problem-led care posts (such as silky-hair explainers) are bookmarked as pre-appointment references.',
          },
          {
            signal: 'Consultation messages',
            intendedGoal:
              'Track DMs asking about treatment suitability, bridal trials, or stylist availability triggered by educational posts.',
          },
          {
            signal: 'Profile visits per styling reel',
            intendedGoal:
              'Evaluate whether watching stylist-at-work clips prompts visitors to inspect the broader profile grid.',
          },
        ],
      },
      finalCaseStudy: {
        challenge:
          'Help prospective salon visitors choose an authentic look and stylist direction before stepping through the door.',
        strategy:
          'Bridge overall service proof on the profile grid with process transparency and a clear Monday–Wednesday–Friday educational consultation loop.',
        execution:
          'Sequenced two complete Instagram feed grids leading directly into an actionable silky-hair consultation post across three intact screenshots.',
        outcome:
          'Compiled a three-slide visual proof narrative with one single-post observation (14 likes on 11 March 2025); campaign-wide results are omitted as unavailable.',
        learnings:
          'Next, A/B test pairing educational cover headlines with a 3-step treatment Reel against glossy hair-result covers alone to measure impact on saves and consultation DMs.',
        closingCtaLabel: 'Discuss a Social Media Project',
      },
    },
  },
  {
    id: 'vilasa-jaipur',
    slug: 'vilasa-jaipur',
    order: 7,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',
    title: 'Vilasa Jaipur — Whispers of Gold',
    brandName: 'Vilasa Jaipur',
    subtitle: 'Whispers of Gold · Luxury Bridal & Temple Jewellery',
    industry: 'Luxury Bridal & Temple Jewellery',
    mediaType: 'Instagram Feed Grids & Reels',
    projectTypeLabel: 'Professional Creative Work',
    contentFormat: 'Instagram Feed Grids & Reels',
    platform: 'Instagram',
    ctaLabel: 'View My Work',
    secondaryCtaLabel: 'View Carousel',
    shortDescription:
      'Luxury bridal and temple jewellery storytelling for Vilasa Jaipur — bringing together heritage portraits, antique gold craftsmanship, editorial typography, cohesive Instagram feed compositions, and bridal reels.',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives', 'Reels & Video Content'],
    skills: [
      'Creative Stack',
      'Instagram Feed Direction',
      'Editorial Typography',
      'Visual Storytelling',
    ],
    role: 'Creative Stack',
    tools: ['Instagram', 'Adobe Photoshop', 'Canva', 'Editorial Art Direction'],
    yearLabel: 'Professional Creative Work',
    coverImageUrl: '/assets/aistudio/vilasa-jaipur/01-grid-sacred-gold-bridal.jpg',
    coverAlt:
      'Vilasa Jaipur Instagram feed grid showcasing bridal emerald chokers, antique gold portraits, and editorial typography quote posts',
    coverArtworkKey: 'elite-swarn-mahal',
    aspectRatioHint: '4:5',
    gallery: [
      {
        id: 'vilasa-slide-01',
        title: 'Bridal Emerald & Sacred Gold Feed Direction',
        caption:
          'A cohesive nine-post Instagram composition pairing dramatic emerald-and-gold bridal portraits with quiet serif quote cards.',
        imageUrl: '/assets/aistudio/vilasa-jaipur/01-grid-sacred-gold-bridal.jpg',
        aspectRatio: '3:4',
      },
      {
        id: 'vilasa-slide-02',
        title: 'Temple Jewellery Heritage & Storytelling Grid',
        caption:
          'Rich terracotta, deep bronze, and emerald tones framing heritage temple jewellery, vermilion bridal styling, and educational ornament callouts.',
        imageUrl: '/assets/aistudio/vilasa-jaipur/02-grid-whispers-of-gold-heritage.jpg',
        aspectRatio: '3:4',
      },
      {
        id: 'vilasa-slide-03',
        title: 'Craft Details, Flatlays & Bridal Styling Variety',
        caption:
          'Balancing close-up jewellery flatlays, playful illustrated transitions, bilingual editorial typography, and sunlit bridal portraits.',
        imageUrl: '/assets/aistudio/vilasa-jaipur/03-grid-editorial-craft-flatlays.jpg',
        aspectRatio: '3:4',
      },
    ],
    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },
    overview:
      'Actual professional creative work for Vilasa Jaipur exploring luxury bridal and temple jewellery storytelling on Instagram.',
    creativeWorkShowcase: {
      brandName: 'Vilasa Jaipur',
      creativeTitle: 'Whispers of Gold',
      industry: 'Luxury Bridal & Temple Jewellery',
      role: 'Creative Stack',
      platform: 'Instagram',
      projectType: 'Professional Creative Work',
      shortIntro:
        'A curated visual showcase of original Instagram feed compositions, editorial typography, and jewellery storytelling crafted for Vilasa Jaipur.',
      creativeConceptParagraphs: [
        'For Vilasa Jaipur, my creative approach focused on bringing together traditional Indian jewellery, bridal elegance, cultural heritage and contemporary visual storytelling.',
        'Through carefully selected portraits, jewellery close-ups, editorial typography, Instagram feed compositions and video content, my intention was to communicate the beauty, craftsmanship and emotional significance of each piece.',
        'The visual direction explores rich bridal colours, antique gold, emerald accents, soft lighting and luxury aesthetics to create a cohesive and recognisable brand presence.',
      ],
      visualDirectionSummary:
        'Rich bridal colours, antique gold, emerald accents, and soft lighting balanced against quiet serif typography so craftsmanship always leads the frame.',
      paletteSwatches: [
        { label: 'Sacred Espresso', hex: '#4B2814' },
        { label: 'Antique Gold', hex: '#A8894B' },
        { label: 'Temple Emerald', hex: '#144B3A' },
        { label: 'Bridal Terracotta', hex: '#8F4D2A' },
      ],
      creativePillars: [
        {
          title: 'Heritage Portraits',
          detail:
            'Intimate close-ups, veiled silhouettes, and mirror compositions that give traditional bridal jewellery emotional presence rather than looking like catalogue cutouts.',
        },
        {
          title: 'Editorial Typography',
          detail:
            'Minimal serif quote cards and crisp brand signatures create visual breathing room across the nine-grid rhythm while reinforcing a calm luxury voice.',
        },
        {
          title: 'Craft & Styling Variety',
          detail:
            'Mixing flatlay macro compositions, annotated ornament guides, silk-saree styling, and bilingual accents keeps each row visually distinct yet unmistakably Vilasa.',
        },
      ],
      slides: [
        {
          slideNumber: 1,
          mediaType: 'image',
          formatLabel: 'Instagram Feed Grid',
          src: '/assets/aistudio/vilasa-jaipur/01-grid-sacred-gold-bridal.jpg',
          alt: 'Vilasa Jaipur nine-post Instagram feed grid featuring emerald and gold bridal choker portraits, veiled golden lehenga frames, and serif typography posts reading A Whisper of Sacred Gold and An Elegance Rooted in Reverence',
          title: 'Bridal Emerald & Sacred Gold',
          creativeNote:
            'Warm ivory light and deep espresso-and-gold quote cards anchor dramatic emerald choker portraits, black Banarasi weaves, and a symmetrical mirror-reflection frame across one balanced grid.',
          highlightTags: ['Feed Composition', 'Editorial Quotes', 'Bridal Styling'],
        },
        {
          slideNumber: 2,
          mediaType: 'image',
          formatLabel: 'Instagram Feed Grid',
          src: '/assets/aistudio/vilasa-jaipur/02-grid-whispers-of-gold-heritage.jpg',
          alt: 'Vilasa Jaipur nine-post Instagram feed grid featuring Whispers of Gold dual bridal portrait, Sanctified Radiance Reborn terracotta quote post, vermilion bridal portrait, and annotated temple jewellery guide',
          title: 'Whispers of Gold & Sacred Heritage',
          creativeNote:
            'Terracotta, bronze, and teal silk palettes weave together evocative temple-jewellery quotes, intimate dual portraits, sunlit staircase framing, and an annotated guide naming traditional pieces.',
          highlightTags: ['Temple Jewellery', 'Annotated Guide', 'Heritage Colour'],
        },
        {
          slideNumber: 3,
          mediaType: 'image',
          formatLabel: 'Instagram Feed Grid',
          src: '/assets/aistudio/vilasa-jaipur/03-grid-editorial-craft-flatlays.jpg',
          alt: 'Vilasa Jaipur nine-post Instagram feed grid featuring ruby and gold necklace flatlay, tiger-painting bridal portrait, illustrated magnifying-glass necklace graphic, Vilasa flatlay, Abhushan teal necklace post, and red bridal veil portrait',
          title: 'Craft Details, Flatlays & Editorial Play',
          creativeNote:
            'Alternating luminous portraits with jewel flatlays, an illustrated magnifying-glass reel frame, bilingual script accents, and deep teal contrast expands the brand’s storytelling texture.',
          highlightTags: ['Flatlay Craft', 'Bilingual Accent', 'Visual Rhythm'],
        },
        {
          slideNumber: 4,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/04-reel-ivory-gold-bridal.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/04-reel-ivory-gold-bridal-poster.jpg',
          durationLabel: '24s',
          alt: 'Vilasa Jaipur Instagram Reel featuring an ivory-gold veiled bride wearing pearl and polki matha patti, layered choker, statement earrings, bangles, and cocktail ring in soft sunlit window frames',
          title: 'Ivory Gold & Pearl Bridal Reel',
          creativeNote:
            'A sunlit veil reveal opens into intimate macro cuts across pearl-drop chandbalis, layered polki necklaces, stacked bangles, and hair ornaments—closing softly on the Vilasa Jaipur wordmark.',
          creativeDetails: {
            creativeConcept:
              'Pair quiet royal minimalism with luminous daylight so every pearl and gold detail feels heirloom-worthy.',
            visualStorytelling:
              'A slow veiled reveal builds anticipation before alternating full bridal poise with close-up craftsmanship vignettes and split-frame movement.',
            jewelleryPresentation:
              'Highlights full-set coordination—matha patti, chandbalis, layered choker, long necklace, bangles, and statement ring—styled over ivory and champagne tissue.',
            intendedPurpose:
              'Let prospective brides see how the complete bridal suite moves, catches natural light, and frames the silhouette from every angle.',
            intendedBrandBenefit:
              'Elevates Vilasa Jaipur as a refined destination for contemporary heirloom styling and cohesive bridal looks.',
          },
          highlightTags: ['Bridal Reel', 'Pearl & Polki', 'Daylight Editorial'],
        },
        {
          slideNumber: 5,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/05-reel-black-emerald-bridal.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/05-reel-black-emerald-bridal-poster.jpg',
          durationLabel: '32s',
          alt: 'Vilasa Jaipur Instagram Reel showcasing a bride in black and silver Banarasi drape wearing an antique gold and emerald-drop bridal choker, matching chandbalis, passa, maang tikka, ruby-emerald cocktail ring, and stacked kadas',
          title: 'Banarasi Noir & Emerald Bridal Reel',
          creativeNote:
            'Set against crisp white studio walls and drifting sheer black veil frames, dramatic emerald-drop chokers, ruby-accent rings, and pearl-strand side jhoomars command every beat.',
          creativeDetails: {
            creativeConcept:
              'Contrast monochrome black-and-silver Banarasi texture with vivid emerald drops and antique gold warmth for unmistakable luxury drama.',
            visualStorytelling:
              'Blends full-length poised frames, sheer veil motion, rhythmic multi-panel splits, and crisp close-up reveals paced to a soulful soundtrack.',
            jewelleryPresentation:
              'Showcases the depth and finish of emerald-beaded polki chokers, statement chandbalis, pearl-strung ear chains, multi-stone cocktail rings, and stacked bridal kadas.',
            intendedPurpose:
              'Turn high-contrast festive and reception jewellery into scroll-stopping short-form video that invites closer inspection.',
            intendedBrandBenefit:
              'Reinforces a distinctive, editorial-grade brand identity that separates Vilasa Jaipur from routine jewellery catalogue reels.',
          },
          highlightTags: ['Emerald & Gold', 'Banarasi Contrast', 'Motion Lookbook'],
        },
        {
          slideNumber: 6,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/06-reel-crimson-veil-sacred.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/06-reel-crimson-veil-sacred-poster.jpg',
          durationLabel: '22s',
          alt: 'Vilasa Jaipur Instagram Reel filmed through flowing crimson sheer drapes highlighting antique gold temple necklace, delicate nose ring, maang tikka, sculpted hand gestures, and soft sacred lighting',
          title: 'Crimson Drape & Sacred Devotion Reel',
          creativeNote:
            'Warm crimson sheer curtains and sculptural backlit hand gestures frame antique gold temple jewellery in an atmospheric, devotional mood anchored by the Vilasa signature.',
          creativeDetails: {
            creativeConcept:
              'Express the emotional and sacred soul of traditional Indian jewellery through crimson silk light, graceful mudra-inspired hands, and meditative pacing.',
            visualStorytelling:
              'Moves intimately from soft profile silhouettes behind red drapery to poetic hand framing and a slow final shimmer across the gold necklace.',
            jewelleryPresentation:
              'Spotlights intricate gold neckline artistry, statement ring, delicate bracelet, nose ring, and maang tikka bathed in warm golden-red luminescence.',
            intendedPurpose:
              'Build emotional resonance around heritage craftsmanship and establish mood-led storytelling beyond direct product close-ups.',
            intendedBrandBenefit:
              'Deepens cultural memorability and strengthens Vilasa Jaipur’s artistic voice across festive and bridal audiences.',
          },
          highlightTags: ['Sacred Heritage', 'Crimson Drape', 'Atmospheric Film'],
        },
        {
          slideNumber: 7,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/07-reel-pastel-mint-polki.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/07-reel-pastel-mint-polki-poster.jpg',
          durationLabel: '20s',
          alt: 'Vilasa Jaipur Instagram Reel featuring a bride in pastel powder-blue embroidered attire styled with mint-emerald and pearl polki matha patti, choker, long pendant necklace, jhumkas, bajuband armband, hathphool hand harness, and bangle stack',
          title: 'Pastel Sky & Mint Polki Bridal Reel',
          creativeNote:
            'Soft interior warmth frames a contemporary pastel bridal palette—spotlighting coordinated mint-emerald and pearl polki pieces from matha patti and choker down to bajuband and hathphool.',
          creativeDetails: {
            creativeConcept:
              'Bring heritage Jaipur polki craftsmanship into a dreamy pastel bridal mood that feels fresh, youthful, and modern.',
            visualStorytelling:
              'Smooth portrait-to-hand pans glide calmly over the look so each delicate chain, pearl drop, and cabochon emerald stone lands with visual poise.',
            jewelleryPresentation:
              'Demonstrates full-body ornament harmony—headpiece, jhumkas, layered choker, pearl pendant mala, bajuband armband, cuff, and intricate hathphool.',
            intendedPurpose:
              'Help modern brides visualise how traditional mint-polki bridal sets elevate lighter pastel and daytime silhouettes.',
            intendedBrandBenefit:
              'Broadens Vilasa Jaipur’s appeal among contemporary brides seeking versatile, light-toned luxury statements.',
          },
          highlightTags: ['Pastel Bridal', 'Mint Polki', 'Full-Set Styling'],
        },
        {
          slideNumber: 8,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/08-reel-navratna-garden-editorial.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/08-reel-navratna-garden-editorial-poster.jpg',
          durationLabel: '23s',
          alt: 'Vilasa Jaipur Instagram Reel filmed outdoors beneath a white-and-green Jaipur canopy umbrella featuring a model in an ivory lace tailored blazer styled with a multicolour gemstone and polki statement necklace',
          title: 'Garden Courtyard & Multicolour Polki Reel',
          creativeNote:
            'Shot in bright courtyard daylight against floral greenery and a Jaipur canopy umbrella, a vibrant multicolour gemstone polki necklace transforms a sharp ivory lace pantsuit.',
          creativeDetails: {
            creativeConcept:
              'Reimagine heirloom polki outside bridal lehengas by pairing joyful multicolour drops with crisp modern tailoring.',
            visualStorytelling:
              'Alternates poised outdoor portraits, floral foreground peeks, and symmetrical split-screen macro cuts so every faceted stone shimmers cleanly.',
            jewelleryPresentation:
              'Puts one statement polki collar centre stage, highlighting its pastel pink, emerald, sapphire-blue, and ruby-toned gemstone drops.',
            intendedPurpose:
              'Show versatility for cocktail gatherings, destination brunches, and fashion-forward styling beyond wedding ceremonies.',
            intendedBrandBenefit:
              'Positions Vilasa Jaipur as a contemporary luxury jewellery house equally suited for editorial fashion and classic bridal moments.',
          },
          highlightTags: ['Modern Fusion', 'Multicolour Polki', 'Outdoor Editorial'],
        },
        {
          slideNumber: 9,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/09-reel-sacred-aarti-ritual.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/09-reel-sacred-aarti-ritual-poster.jpg',
          durationLabel: '26s',
          alt: 'Vilasa Jaipur Instagram Reel bathed in crimson drapery featuring a brass incense lamp, curling smoke, graceful hand mudras, flower-petal offerings, and close-up bridal portraits highlighting ruby-accented gold maang tikka, nath, and necklace',
          title: 'Sacred Aarti & Crimson Ritual Reel',
          creativeNote:
            'Curling incense smoke, brass ritual offerings, and flowing crimson curtains frame ruby-accented gold jewellery in an evocative ceremonial mood closing on the Vilasa signature.',
          creativeDetails: {
            creativeConcept:
              'Celebrate the sacred warmth of Indian jewellery by pairing devotional ritual elements—incense smoke, a brass lamp, and floral offerings—with crimson drapery.',
            visualStorytelling:
              'Opens on curling incense smoke before moving through backlit profiles, graceful hand mudras, delicate petal placement, an intense close-up behind incense sticks, and a raised lamp silhouette.',
            jewelleryPresentation:
              'Frames ruby-accented gold maang tikka, ornate nose ring, delicate bracelet, cocktail ring, and bridal neckline jewellery within intimate warm candlelight.',
            intendedPurpose:
              'Evoke the cultural reverence and emotional ceremony woven into heritage ornaments rather than presenting them purely as festive accessories.',
            intendedBrandBenefit:
              'Deepens Vilasa Jaipur’s artistic signature and reinforces a soulful, unforgettable narrative around heirloom craftsmanship.',
          },
          highlightTags: ['Sacred Ritual', 'Ruby & Gold', 'Cinematic Film'],
        },
        {
          slideNumber: 10,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/10-reel-karigar-goldsmith-craft.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/10-reel-karigar-goldsmith-craft-poster.jpg',
          durationLabel: '14s',
          alt: 'Vilasa Jaipur Instagram Reel showing an artisan goldsmith hands carefully setting an emerald gemstone into gold on a workshop ball vise before dissolving into warm golden bokeh and the Vilasa wordmark',
          title: 'Karigar Craftsmanship & Stone-Setting Film',
          creativeNote:
            'A quiet behind-the-scenes vignette spotlights an artisan’s steady hands setting a glowing emerald on a steel bench vise before melting into golden bokeh and the Vilasa mark.',
          creativeDetails: {
            creativeConcept:
              'Shift the lens from finished bridal glamour to the quiet human mastery behind every ornament inside the jeweller’s workshop.',
            visualStorytelling:
              'A dramatic dark reveal focuses tightly on an artisan’s steady hands setting an emerald stone on a steel vise, dissolving softly into luminous golden bokeh and the Vilasa wordmark.',
            jewelleryPresentation:
              'Highlights precision hand-setting, fine gold bezel detail, and gemstone placement at macro scale to underscore authentic Jaipur craftsmanship.',
            intendedPurpose:
              'Build trust and appreciation for the time-honoured skill invested in each bespoke piece before it reaches the bridal trousseau.',
            intendedBrandBenefit:
              'Strengthens Vilasa Jaipur’s credibility as a true craft-led fine jewellery house with heritage authenticity.',
          },
          highlightTags: ['Karigar Craft', 'Stone Setting', 'Atelier Story'],
        },
        {
          slideNumber: 11,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/11-reel-crimson-emerald-bride.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/11-reel-crimson-emerald-bride-poster.jpg',
          durationLabel: '27s',
          alt: 'Vilasa Jaipur Instagram Reel featuring a bride in a red embroidered lehenga styled with a polki sheeshpatti and maang tikka, statement nath, jhumkas, dense choker, layered emerald-and-pearl rani haar, studded bangles, and cocktail rings',
          title: 'Crimson Heritage & Emerald Rani Haar Reel',
          creativeNote:
            'Rich scarlet bridal embroidery sets off a full heirloom suite—layered emerald-and-pearl rani haar, dense polki choker, jhumkas, sheeshpatti, nath, studded bangles, and statement rings.',
          creativeDetails: {
            creativeConcept:
              'Capture classic Indian bridal opulence through the timeless union of scarlet embroidery, uncut polki sparkle, deep emeralds, and cascading pearl strands.',
            visualStorytelling:
              'Moves seamlessly between full-silhouette red lehenga frames, soft sheer veil reveals, expressive glances, and crisp macro cuts across layered necklaces, wrists, and rings.',
            jewelleryPresentation:
              'Showcases an entire heirloom bridal stack—sheeshpatti maang tikka, statement nath, jhumkas, dense polki choker, multi-strand emerald-and-pearl rani haar, studded bangles, and cocktail rings.',
            intendedPurpose:
              'Inspire traditional brides with a complete, balanced styling blueprint showing how heavy layered sets move gracefully against embroidered red silk.',
            intendedBrandBenefit:
              'Positions Vilasa Jaipur as a flagship destination for grand wedding trousseaus and classic royal bridal styling.',
          },
          highlightTags: ['Bridal Trousseau', 'Emerald Rani Haar', 'Heritage Red'],
        },
        {
          slideNumber: 12,
          mediaType: 'video',
          formatLabel: 'Instagram Reel',
          src: '/assets/aistudio/vilasa-jaipur/12-reel-silver-palace-staircase.mp4',
          posterUrl: '/assets/aistudio/vilasa-jaipur/12-reel-silver-palace-staircase-poster.jpg',
          durationLabel: '23s',
          alt: 'Vilasa Jaipur Instagram Reel filmed on a Jaipur palace staircase with traditional painted wall murals featuring a model in a silver mirror-work lehenga styled with layered polki necklaces, chained nath, earrings, haathphool, kadas, ring, and kamarbandh',
          title: 'Silver Mirror-Work & Palace Staircase Reel',
          creativeNote:
            'Framed along a mural-lined heritage staircase, metallic silver mirror-work meets layered polki necklaces, chained nath, haathphool, beaded kamarbandh, and a sweeping finale twirl.',
          creativeDetails: {
            creativeConcept:
              'Pair contemporary metallic shimmer with Jaipur palace murals and heritage architecture for a striking, modern-meets-royal reception mood.',
            visualStorytelling:
              'Combines wide stairwell entrances, triptych editorial splits, slow veil framing, crisp waist-and-wrist macro pans, and a joyous twirl ending on the Vilasa logo.',
            jewelleryPresentation:
              'Highlights cool-toned versatility across a layered polki choker and long necklace, chained nath, statement earrings, haathphool hand harness, stacked kadas, cocktail ring, and beaded kamarbandh waist chain.',
            intendedPurpose:
              'Demonstrate how classic gold-and-polki ornaments complement modern silver, mirror-work, and sangeet silhouettes with effortless cohesion.',
            intendedBrandBenefit:
              'Expands Vilasa Jaipur’s appeal among younger reception and destination-wedding brides seeking bold, architectural aesthetics.',
          },
          highlightTags: ['Mirror-Work Silver', 'Palace Mural', 'Reception Look'],
        },
      ],
    },
  },
  {
    id: 'zero-wood-homes',
    slug: 'zero-wood-homes',
    order: 8,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',
    title: 'Zero Wood Homes',
    brandName: 'Polywood / Dhabriya Group',
    subtitle: 'Polywood / Dhabriya Group · Six-Slide Instagram Carousel',
    industry: 'Home interiors and building materials',
    mediaType: 'Instagram Carousel · 6 Square Slides',
    projectTypeLabel: 'Social Media Case Study',
    contentFormat: 'One carousel · Six 1080 × 1080 slides',
    platform: 'Instagram',
    ctaLabel: 'View case study',
    secondaryCtaLabel: 'View carousel',
    shortDescription:
      '“How do you show what a wood-free finish could look like in someone’s home?”',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives'],
    skills: [
      'Carousel Storytelling',
      'Visual Direction',
      'Home Interiors Content',
      'Brand Consistency',
    ],
    role: 'Creative Stack',
    tools: ['Instagram', 'Adobe Photoshop', 'Editorial Typography'],
    yearLabel: '',
    coverImageUrl: '/assets/aistudio/zero-wood-homes/01-cover.jpg',
    coverAssetFileName: '01-cover.webp',
    coverAlt:
      'Dhabriya Group and Polywood logos above a softly focused bedroom and the headline “Ways to make your Home Sustainable”.',
    coverArtworkKey: 'zero-wood-homes',
    aspectRatioHint: '1:1',
    gallery: [],
    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },
    overview:
      'A homeowner can picture a room more easily than a material specification. I built Zero Wood Homes as a six-slide Instagram post that moves from one question about sustainability to five familiar spaces. My aim was to give people planning a renovation a visual reference they could save, compare and discuss with a designer.',
    zeroWoodHomesCaseStudy: {
      projectTitle: 'Zero Wood Homes',
      brandCredit: 'Polywood / Dhabriya Group',
      portfolioAuthor: 'Shagun Singhal',
      role: 'Creative Stack',
      industry: 'Home interiors and building materials',
      platformAndFormat: 'Instagram · One carousel · Six 1080 × 1080 slides',
      campaignDuration: '',
      overviewIntro:
        'A homeowner can picture a room more easily than a material specification. I built Zero Wood Homes as a six-slide Instagram post that moves from one question about sustainability to five familiar spaces. My aim was to give people planning a renovation a visual reference they could save, compare and discuss with a designer.',
      creativeDirection: {
        summary:
          'The green headline and leaf icon introduce the sustainability theme immediately on slide one, while orange, dark brown, cream, and graphite let each room demonstrate a different way to style a wood-free finish.',
        coverContrastNote:
          'The cover softly blurs the bedroom background behind a translucent panel so the headline leads first. Every slide that follows reveals the actual surface texture and furniture context clearly.',
        typographyNote:
          'Pairing crisp serif headlines with warm script emphasis and bold green cover text creates a calm balance between editorial interior inspiration and approachable environmental messaging.',
        swatchDisclaimer:
          'Suggested swatches inspired by the artwork—never official brand specifications.',
        suggestedSwatches: [
          { label: 'Leaf Green', hex: '#4C993F' },
          { label: 'Forest', hex: '#106448' },
          { label: 'Terracotta', hex: '#C55D1D' },
          { label: 'Walnut', hex: '#594238' },
          { label: 'Warm Ivory', hex: '#F5EFE5' },
          { label: 'Graphite', hex: '#353434' },
        ],
        preservationNote:
          'Original artwork is preserved without recolouring or regeneration. Portfolio theme accents remain separate from the campaign’s interior palette.',
      },
      strategy: {
        label: 'Proposed distribution plan',
        primaryAudience:
          'Homeowners comparing interior finishes during a renovation.',
        secondaryAudience:
          'Interior designers and architects collecting visual references to discuss with clients.',
        positioning:
          'Introduce wood-free interior choices through the lived experience of a finished room rather than abstract product specs.',
        contentPillars: [
          'Room-by-room guide',
          'Surface details',
          'Practical design choices',
        ],
        calendar: [
          {
            dayLabel: 'Monday',
            format: 'Story poll',
            topic: '“Which room would you update first, the bedroom or the kitchen?”',
            purpose: 'Identify the room people want to explore first.',
          },
          {
            dayLabel: 'Wednesday',
            format: 'One Instagram post (6 slides)',
            topic: 'Publish all six slides as ONE Instagram post.',
            purpose: 'Invite readers to save the room guide and share it with a designer.',
            isPrimaryPost: true,
          },
          {
            dayLabel: 'Friday',
            format: 'Proposed Reel',
            topic: 'Connect two contrasting interiors with a match cut on a panel edge.',
            purpose: 'Ask viewers to choose between warm or cool finishes.',
          },
          {
            dayLabel: 'Sunday',
            format: 'Story Q&A',
            topic: 'Ask which surface viewers want to see up close.',
            purpose: 'Save useful answers into a “Room Guide” Highlight.',
          },
        ],
      },
      execution: {
        completedWorkSummary:
          'Six square (1080 × 1080) Instagram carousel creatives form the completed work for Zero Wood Homes.',
        sequenceReasoning:
          'The sequence moves intentionally from a question-led cover through warm, expressive rooms—entryway, study, fluted feature wall, and bedroom—before closing on a calm, cool-grey kitchen to prove visual range while keeping text placement restrained so finishes remain legible.',
        supportingWorkNote:
          'The accompanying Polywood / Dhabriya Group door artwork is supporting campaign material kept separate from the six-slide carousel.',
        suggestedCaption:
          'Where would you start a home refresh? Swipe from a bright entryway to a quiet study, a textured feature wall, a warm bedroom and a cool grey kitchen. Save this guide for your next design conversation. Which room would you change first?',
        proposedReel: {
          title: 'Proposed follow-up Reel',
          duration: '15 seconds',
          aspectRatio: '9:16',
          coverLine: 'One finish or two?',
          beats: [
            {
              timecode: '0–2 sec',
              direction: 'Open on the bedroom wall with “Warm or cool?”',
            },
            {
              timecode: '2–5 sec',
              direction: 'Slide sideways across the raised lines of the entryway panel.',
            },
            {
              timecode: '5–8 sec',
              direction: 'Match the vertical edge to the wall behind the console.',
            },
            {
              timecode: '8–12 sec',
              direction: 'Cut from the orange bedroom to the grey kitchen on the same frame line.',
            },
            {
              timecode: '12–15 sec',
              direction: 'Hold both looks side by side and ask “Which would you save?”',
            },
          ],
        },
        shootDirection: [
          'Capture a straight-on room view, a 45-degree detail, and a close-up with side light.',
          'Keep camera height consistent to support clean match cuts between rooms.',
          'Lock white balance, preserve true surface colours, and leave clear breathing room for captions.',
        ],
        storyboardNotice:
          'Presented strictly as a proposed storyboard and Story concepts—video players, Reel covers, and behind-the-scenes galleries stay hidden until actual media exists.',
      },
      slides: [
        {
          slideNumber: 1,
          fileName: '01-cover.webp',
          originalFileName: '1(7).webp',
          imageUrl: '/assets/aistudio/zero-wood-homes/01-cover.jpg',
          title: 'Start with the homeowner',
          alt: 'Dhabriya Group and Polywood logos above a softly focused bedroom and the headline “Ways to make your Home Sustainable”.',
          creativeNote:
            'The soft-focus bedroom puts the headline first. Green type and a leaf draw attention to the theme, and “Swipe Now” gives the reader a clear next step.',
        },
        {
          slideNumber: 2,
          fileName: '02-entryway.webp',
          originalFileName: '2(5).webp',
          imageUrl: '/assets/aistudio/zero-wood-homes/02-entryway.jpg',
          title: 'Show one wall in context',
          alt: 'Orange entryway with a white bench and light vertical wall panels.',
          creativeNote:
            'The bench gives the panels a sense of scale. Warm orange walls frame the pale strips so readers can picture a feature wall in a small space.',
        },
        {
          slideNumber: 3,
          fileName: '03-study.webp',
          originalFileName: '3(6).webp',
          imageUrl: '/assets/aistudio/zero-wood-homes/03-study.jpg',
          title: 'Make room for everyday use',
          alt: 'Fitted grey and dark cabinets, a desk and open shelving in a home study.',
          creativeNote:
            'Books, a plant and a worktop turn the finish into a practical decision. A reader planning storage can see how light and dark surfaces work together.',
        },
        {
          slideNumber: 4,
          fileName: '04-feature-wall.webp',
          originalFileName: '4(6).webp',
          imageUrl: '/assets/aistudio/zero-wood-homes/04-feature-wall.jpg',
          title: 'Let the light reveal texture',
          alt: 'Side light on a fluted wall behind a pendant lamp, console and three vases.',
          creativeNote:
            'Light catches the ridges behind the console. The short headline sits above the furniture, leaving the texture visible for someone comparing finishes.',
        },
        {
          slideNumber: 5,
          fileName: '05-bedroom.webp',
          originalFileName: '5(4).webp',
          imageUrl: '/assets/aistudio/zero-wood-homes/05-bedroom.jpg',
          title: 'Bring the idea home',
          alt: 'A bed with orange cushions and a throw against a dark panelled wall.',
          creativeNote:
            'The bedroom brings back the warm tones from the entrance. Seeing the finish beside fabric and artwork helps a reader imagine a complete room.',
        },
        {
          slideNumber: 6,
          fileName: '06-kitchen.webp',
          originalFileName: '6(1).webp',
          imageUrl: '/assets/aistudio/zero-wood-homes/06-kitchen.jpg',
          title: 'Close with a change of palette',
          alt: 'Grey kitchen cabinets, a dark backsplash and the line “Modern design, earth stays green.”',
          creativeNote:
            'The shift to grey shows a second design direction. The closing line returns to the environmental theme on the cover and gives the post a clear ending.',
        },
      ],
      doorCampaign: {
        heading: 'Door campaign',
        oneSentenceIdea:
          'The open doorway connects the product with the woodland setting, while the two brand versions keep the same scene recognisable.',
        variants: [
          {
            id: 'door-composite',
            fileName: 'door-composite.jpg',
            label: 'Flat Photoshop composition',
            description: 'A flat preview of the Photoshop composition, with an open door set among trees.',
            alt: 'Open wood-tone door set in a sunlit green woodland clearing.',
          },
          {
            id: 'door-polywood',
            fileName: 'door-polywood.jpg',
            label: 'Polywood version',
            description: 'Polywood advertisement from page 1 of Zero wood homes.pdf.',
            alt: 'Polywood branded eco-friendly door advertisement set in a woodland clearing.',
          },
          {
            id: 'door-dhabriya',
            fileName: 'door-dhabriya.jpg',
            label: 'Dhabriya Group version',
            description: 'Dhabriya Group advertisement from page 2 of Zero wood homes.pdf.',
            alt: 'Dhabriya Group branded eco-friendly door advertisement set in a woodland clearing.',
          },
        ],
      },
      performance: {
        statusMessage: 'Campaign analytics are unavailable for this project.',
        whatIdMeasureHeading: 'What I’d measure',
        whatIdMeasureCopy:
          'I’d compare saves and shares with similar interior guides and review enquiries that mention a specific room.',
      },
      finalCaseStudy: {
        challenge: 'Help a homeowner imagine a wood-free finish in a real room.',
        strategy: 'Start with one question and show how the idea could work in five spaces.',
        execution:
          'Combine a branded cover, room-led images and short lines of copy in one swipeable post.',
        outcome:
          'The completed creative gives the brand a single room-by-room guide. Its intended benefit is to help people compare finishes and ask more specific questions.',
        learnings:
          'The most useful comparison is between two rooms with different moods. In a follow-up, I’d test a bedroom-versus-kitchen cover against the question-led cover and compare saves over equal periods.',
      },
    },
  },
  {
    id: 'at-the-pass',
    slug: 'at-the-pass',
    order: 9,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    staticDetailHref: 'smm-food.html#at-the-pass',
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'At the Pass',
    brandName: 'At the Pass',
    subtitle: 'Chef-led dining · The Last Ten Seconds',
    industry: 'Chef-led dining',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Concept',
    platform: 'Instagram',
    ctaLabel: 'View concept',
    shortDescription: 'Can you taste a dish before the fork reaches your mouth?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives'],
    skills: ['Food storytelling', 'Visual hierarchy', 'Hook writing'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/1_bd55addd.jpeg',
    coverAlt: 'Close-up fork lift of noodles against dark slate before hitting the pass',
    aspectRatioHint: '3:4',
    coverArtworkKey: 'mood-editorial-restaurant',
    gallery: [
      {
        id: 'at-the-pass-cover',
        title: 'At the Pass — The Last Ten Seconds',
        caption: 'Can you taste a dish before the fork reaches your mouth?',
        imageUrl: '/assets/aistudio/1_bd55addd.jpeg',
        aspectRatio: '3:4',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'I’d open on a fork lifting noodles against a dark background. A few strands still trail back to the pan. A cut to the chef and a cloud of steam tells you just how hot that first bite might be.',
    creativeConcept: 'The Last Ten Seconds',
  },
  {
    id: 'after-hours',
    slug: 'after-hours',
    order: 10,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    staticDetailHref: 'smm-food.html#after-hours',
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'After Hours',
    brandName: 'After Hours',
    subtitle: 'Bar & shared dining · One Table, Three Tastes',
    industry: 'Bar & shared dining',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Concept',
    platform: 'Instagram',
    ctaLabel: 'View concept',
    shortDescription: 'Three glasses land on the table. Which one would your best friend reach for?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives'],
    skills: ['Audience insight', 'Social copywriting', 'Feed planning'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/Cinematic_Style___Mood_ee6161a0.jpg',
    coverAlt: 'Three colourful evening drinks served together at a dimly lit shared table',
    aspectRatioHint: '9:16',
    coverArtworkKey: 'mood-cinematic-fb',
    gallery: [
      {
        id: 'after-hours-cover',
        title: 'After Hours — One Table, Three Tastes',
        caption: 'Three glasses land on the table. Which one would your best friend reach for?',
        imageUrl: '/assets/aistudio/Cinematic_Style___Mood_ee6161a0.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'I’d start with three glasses in different colours and ask everyone to pick one. Then I’d pull back to the table they could share. The group gets a small decision to make together before anyone has to settle the whole evening.',
    creativeConcept: 'One Table, Three Tastes',
  },
  {
    id: 'the-velvet-booth',
    slug: 'the-velvet-booth',
    order: 11,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    staticDetailHref: 'smm-food.html#the-velvet-booth',
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'The Velvet Booth',
    brandName: 'The Velvet Booth',
    subtitle: 'Intimate bistro · A Booth for Two',
    industry: 'Intimate bistro',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Concept',
    platform: 'Instagram',
    ctaLabel: 'View concept',
    shortDescription: 'Would you choose this table before you’d even seen the menu?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives'],
    skills: ['Visual direction', 'Audience insight', 'Composition'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/COVE_FOOD_PHOTO_para_STUD_Recoleta_27a1df95.jpg',
    coverAlt: 'White ceramic plate framed against deep velvet bistro booth seating at eye level',
    aspectRatioHint: '9:16',
    coverArtworkKey: 'mood-dark-luxury',
    gallery: [
      {
        id: 'the-velvet-booth-cover',
        title: 'The Velvet Booth — A Booth for Two',
        caption: 'Would you choose this table before you’d even seen the menu?',
        imageUrl: '/assets/aistudio/COVE_FOOD_PHOTO_para_STUD_Recoleta_27a1df95.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'I’d set the camera at a seated guest’s eye level and frame the white plate against red velvet. Just as the sauce hits the plate, a second fork would enter from across the table. One small gesture puts someone in the opposite seat.',
    creativeConcept: 'A Booth for Two',
  },
  {
    id: 'dinner-light',
    slug: 'dinner-light',
    order: 12,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    staticDetailHref: 'smm-food.html#dinner-light',
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Dinner Light',
    brandName: 'Dinner Light',
    subtitle: 'Evening dining · The Golden Hour',
    industry: 'Evening dining',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Concept',
    platform: 'Instagram',
    ctaLabel: 'View concept',
    shortDescription: 'If the light is part of dinner, what time should you book?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives'],
    skills: ['Feed planning', 'Typography', 'Call-to-action writing'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.27_PM_66680722.jpeg',
    coverAlt: 'Golden-hour typography invitation framed over blue bistro chairs and softly lit tables',
    aspectRatioHint: '4:5',
    coverArtworkKey: 'mood-editorial-restaurant',
    gallery: [
      {
        id: 'dinner-light-cover',
        title: 'Dinner Light — The Golden Hour',
        caption: 'If the light is part of dinner, what time should you book?',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.27_PM_66680722.jpeg',
        aspectRatio: '4:5',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'I’d keep the invitation in the centre and use the corners for opening hours, drinks and food. Between the headlines, the blue seats and softly lit table give guests a glimpse of where they could spend the evening.',
    creativeConcept: 'The Golden Hour',
  },
  {
    id: 'the-roast-room',
    slug: 'the-roast-room',
    order: 13,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    staticDetailHref: 'smm-food.html#the-roast-room',
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'The Roast Room',
    brandName: 'The Roast Room',
    subtitle: 'Neighbourhood café · A Table for One',
    industry: 'Neighbourhood café',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Concept',
    platform: 'Instagram',
    ctaLabel: 'View concept',
    shortDescription: 'Ever walked past a café because you couldn’t see where you’d sit alone?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives'],
    skills: ['Audience empathy', 'Café storytelling', 'Visual direction'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.45_PM_02bf50ca.jpeg',
    coverAlt: 'Quiet solo café corner beside bookshelves with a ceramic coffee cup on wood',
    aspectRatioHint: '9:16',
    coverArtworkKey: 'brew-bite-cafe',
    gallery: [
      {
        id: 'the-roast-room-cover',
        title: 'The Roast Room — A Table for One',
        caption: 'Ever walked past a café because you couldn’t see where you’d sit alone?',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_11.50.45_PM_02bf50ca.jpeg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'I’d begin with the empty chair beside the bookshelves. A cup landing on the table and the sound of a page turning would follow. For someone stepping into a café alone, that small ritual can make the room feel familiar.',
    creativeConcept: 'A Table for One',
  },
  {
    id: 'home-craves-menu',
    slug: 'home-craves-menu',
    order: 14,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Home Craves',
    brandName: 'Home Craves',
    subtitle: 'Snack menu & quick dining · The Menu You Can Hear',
    industry: 'Snack menu & quick dining',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Video Concept',
    platform: 'Instagram Reels',
    ctaLabel: 'View concept',
    shortDescription: 'What happens when a printed menu starts clicking like a cursor?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives', 'Reels & Video Content'],
    skills: ['Hook writing', 'Sound-led pacing', 'Menu storytelling'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/concepts/home-craves-menu-poster.jpg',
    coverAlt: 'Home Craves printed menu on sunlit café table beside crisp cutlets and dipping sauce',
    aspectRatioHint: '9:16',
    coverArtworkKey: 'brew-bite-cafe',
    gallery: [
      {
        id: 'home-craves-menu-cover',
        title: 'Home Craves — The Menu You Can Hear',
        caption: 'What happens when a printed menu starts clicking like a cursor?',
        imageUrl: '/assets/aistudio/concepts/home-craves-menu-poster.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'I’d keep the camera locked on the sunlit table and let the cursor move straight down the printed Home Craves menu while crisp clicking sounds punctuate each row. Keeping the golden cutlets and dipping sauce visible beside the board connects the choice directly to the food, before cutting to the bold purple brand mark.',
    creativeConcept: 'The Menu You Can Hear',
  },
  {
    id: 'the-s-lounge-dining',
    slug: 'the-s-lounge-dining',
    order: 15,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'The S Lounge by Swagath',
    brandName: 'The S Lounge by Swagath',
    subtitle: 'Lounge & casual dining · No Occasion Needed',
    industry: 'Lounge & casual dining',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Video Concept',
    platform: 'Instagram Reels',
    ctaLabel: 'View concept',
    shortDescription: 'Who says a table full of sushi and a tall cocktail needs a special date?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives', 'Reels & Video Content'],
    skills: ['Visual storytelling', 'Kinetic typography', 'Pacing & music'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/concepts/the-s-lounge-dining-poster.jpg',
    coverAlt: 'Marble table spread with sushi platters and serif typography at The S Lounge by Swagath',
    aspectRatioHint: '9:16',
    coverArtworkKey: 'mood-editorial-restaurant',
    gallery: [
      {
        id: 'the-s-lounge-dining-cover',
        title: 'The S Lounge by Swagath — No Occasion Needed',
        caption: 'Who says a table full of sushi and a tall cocktail needs a special date?',
        imageUrl: '/assets/aistudio/concepts/the-s-lounge-dining-poster.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Opening on a guest sipping a layered red-to-green drink under bright amber lounge light sets an approachable mood straight away, underscored by upbeat music. As sushi plates glide onto the marble table, bold serif-and-yellow type reads “You Don’t Need An Occasion To Dine With Us”, ending on the Sector 18 Noida card.',
    creativeConcept: 'No Occasion Needed',
  },
  {
    id: 'the-colony-and-co-cocktails',
    slug: 'the-colony-and-co-cocktails',
    order: 16,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'The Colony & Co.',
    brandName: 'The Colony & Co.',
    subtitle: 'Cocktail bar & café · Pick Your Pour',
    industry: 'Cocktail bar & café',
    mediaType: 'Self-initiated concept',
    projectTypeLabel: 'Self-initiated concept',
    contentFormat: 'Social Media Video Concept',
    platform: 'Instagram Reels',
    ctaLabel: 'View concept',
    shortDescription: 'Which glass in the strip catches your eye first — discovery, craft or reverie?',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Instagram Creatives', 'Reels & Video Content'],
    skills: ['Visual direction', 'Format design', 'Mood sequencing'],
    role: 'Shagun Singhal · Social media concepts & copy',
    tools: [],
    yearLabel: '',

    coverImageUrl: '/assets/aistudio/concepts/the-colony-and-co-cocktails-poster.jpg',
    coverAlt: 'Floating horizontal thumbnail mood strip layered over cocktail glasses at The Colony & Co.',
    aspectRatioHint: '9:16',
    coverArtworkKey: 'mood-cinematic-fb',
    gallery: [
      {
        id: 'the-colony-and-co-cocktails-cover',
        title: 'The Colony & Co. — Pick Your Pour',
        caption: 'Which glass in the strip catches your eye first — discovery, craft or reverie?',
        imageUrl: '/assets/aistudio/concepts/the-colony-and-co-cocktails-poster.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'The clip floats a sleek horizontal thumbnail strip over each full-frame cocktail, lighting up words like ATMOSPHERE, DISCOVERY, CHARACTER, LINGER, ALCHEMY, CRAFT and REVERIE as soft shutter clicks advance the highlight box before settling on the Amar Colony reservation card.',
    creativeConcept: 'Pick Your Pour',
  },
  {
    id: 'omasra-wellness-centre',
    slug: 'omasra-wellness-centre',
    order: 17,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'OMASRA Wellness Centre, Jaipur',
    brandName: 'OMASRA Wellness Centre',
    subtitle: 'Luxury Wellness, Spa & Lifestyle · Social Media Manager',
    industry: 'Luxury Wellness, Spa & Lifestyle',
    mediaType: 'Video Content · 2 Independent Videos',
    projectTypeLabel: 'Professional Brand Work',
    contentFormat: 'Video Content · Video 01 & Video 02',
    platform: 'Instagram',
    ctaLabel: 'Video 01 · At the Waterline',
    secondaryCtaLabel: 'Video 02 · A Page of Quiet',
    shortDescription:
      'Genuine professional Social Media Management portfolio work for OMASRA Wellness Centre in Vaishali Nagar, Jaipur — featuring Video 01: At the Waterline (The Art of Slowing Down) and Video 02: A Page of Quiet (The Salt Therapy Experience).',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Reels & Video Content'],
    skills: [
      'Social Media Strategy',
      'Visual Storytelling',
      'Emotional Storytelling',
      'Audience Understanding',
    ],
    role: 'Social Media Manager',
    tools: ['Instagram', 'Content Strategy', 'Audience Communication', 'Instagram Insights'],
    yearLabel: 'Professional Brand Work',

    coverImageUrl: null,
    coverAlt:
      'OMASRA Wellness Centre, Jaipur — Professional Social Media Management Video Content (At the Waterline & Salt Therapy)',
    coverArtworkKey: 'mood-dark-luxury',
    aspectRatioHint: '16:10',
    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Professional Social Media Management work for OMASRA Wellness Centre in Jaipur, Rajasthan (A Venture from Style ’n’ Scissors) — presenting two independent widescreen brand films: Video 01 (At the Waterline · The Art of Slowing Down) and Video 02 (A Page of Quiet · The Salt Therapy Experience).',
    creativeConcept: 'Video 01: At the Waterline · Video 02: A Page of Quiet',
  },
  {
    id: 'sonatura',
    slug: 'sonatura',
    order: 18,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    smmBrandSeriesSlug: 'sonatura',
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'SONATURA',
    brandName: 'SONATURA',
    subtitle: 'Beauty · Lipstick Collection · Social Media Management — Shagun Singhal',
    industry: 'Beauty & Cosmetics',
    mediaType: 'Video Content · 1 Video (9:16)',
    projectTypeLabel: 'Professional Brand Work',
    contentFormat: 'Short-Form Video (9:16)',
    platform: 'Instagram',
    ctaLabel: 'Open Brand Project',
    secondaryCtaLabel: 'View video',
    shortDescription:
      'Professional Social Media Management portfolio work for SONATURA — spotlighting product storytelling, hook writing, and reveal-led audience engagement.',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Reels & Video Content'],
    skills: ['Product Storytelling', 'Hook Writing', 'Audience Engagement'],
    role: 'Social Media Manager',
    tools: ['Instagram', 'Hook Strategy', 'Audience Engagement'],
    yearLabel: 'Professional Brand Work',

    coverImageUrl: null,
    coverAlt: 'SONATURA — A Shade in the Dark lipstick collection video preview',
    coverArtworkKey: 'mood-dark-luxury',
    aspectRatioHint: '9:16',
    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Professional Social Media Management portfolio work for SONATURA — pairing light-reveal product motion with a two-step shade guess and daylight follow-up plan. Original video credits preserved.',
  },
  {
    id: 'sana-barreja',
    slug: 'sana-barreja',
    order: 19,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    smmBrandSeriesSlug: 'sana-barreja',
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Sana Barreja',
    brandName: 'Sana Barreja',
    subtitle: 'Festive Fashion · Ahalya (Festive 2022) · Social Media Management — Shagun Singhal',
    industry: 'Festive Fashion',
    mediaType: 'Video Content · 2 Videos (9:16)',
    projectTypeLabel: 'Professional Brand Work',
    contentFormat: 'Short-Form Video (9:16)',
    platform: 'Instagram',
    ctaLabel: 'Open Brand Project',
    secondaryCtaLabel: 'View video',
    shortDescription:
      'Professional Social Media Management portfolio work for Sana Barreja — highlighting hand-embroidered lehenga craft, yellow pleated details, and workshop storytelling from the Ahalya Festive 2022 collection.',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Reels & Video Content'],
    skills: ['Behind-the-Scenes Storytelling', 'Content Sequencing', 'Audience Engagement'],
    role: 'Social Media Manager',
    tools: ['Instagram', 'Content Planning', 'Audience Insight'],
    yearLabel: 'Professional Brand Work',

    coverImageUrl: null,
    coverAlt: 'Sana Barreja — Before the First Twirl and Pleat by Pleat reels preview',
    coverArtworkKey: 'mood-editorial-restaurant',
    aspectRatioHint: '9:16',
    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Professional Social Media Management work for Sana Barreja (featuring archival work from the Ahalya Festive 2022 collection) — pairing artisan handwork reels built around finishing details before the full reveal. Original production credits preserved.',
  },
  {
    id: 'shanti',
    slug: 'shanti',
    order: 20,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    smmBrandSeriesSlug: 'shanti',
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'SHANTI',
    brandName: 'SHANTI',
    subtitle: 'Textiles · Woven Stories • Banaras · Social Media Management — Shagun Singhal',
    industry: 'Heritage Textiles & Craft',
    mediaType: 'Video Content · 1 Video (4:5)',
    projectTypeLabel: 'Professional Brand Work',
    contentFormat: 'Short-Form Video (4:5)',
    platform: 'Instagram',
    ctaLabel: 'Open Brand Project',
    secondaryCtaLabel: 'View video',
    shortDescription:
      'Professional Social Media Management portfolio work for SHANTI (Woven Stories • Banaras) — connecting heirloom unboxing gestures with wardrobe-memory community prompts.',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Reels & Video Content'],
    skills: ['Brand Storytelling', 'Caption Writing', 'Community Engagement'],
    role: 'Social Media Manager',
    tools: ['Instagram', 'Brand Storytelling', 'Community Engagement'],
    yearLabel: 'Professional Brand Work',

    coverImageUrl: null,
    coverAlt: 'SHANTI — Inside the Carved Box Banarasi textile film preview',
    coverArtworkKey: 'mood-cinematic-fb',
    aspectRatioHint: '4:5',
    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Professional Social Media Management portfolio work for SHANTI (Woven Stories • Banaras), presented in its original 4:5 vertical frame with tactile box-unfolding storytelling and community prompts. Original video credits preserved.',
  },
  {
    id: 'koashee-by-shubhitaa',
    slug: 'koashee-by-shubhitaa',
    order: 21,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    smmBrandSeriesSlug: 'koashee-by-shubhitaa',
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'KOASHEÉ by Shubhitaa',
    brandName: 'KOASHEÉ by Shubhitaa',
    subtitle: 'Festive & Occasion Wear · Social Media Management — Shagun Singhal',
    industry: 'Festive & Occasion Wear',
    mediaType: 'Video Content · 3 Videos (9:16)',
    projectTypeLabel: 'Professional Brand Work',
    contentFormat: 'Short-Form Video (9:16)',
    platform: 'Instagram',
    ctaLabel: 'Open Brand Project',
    secondaryCtaLabel: 'View video',
    shortDescription:
      'Professional Social Media Management portfolio work for KOASHEÉ by Shubhitaa — spotlighting belted drape movement, floral collar-to-hem embroidery, and rapid colour-recall storytelling.',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Reels & Video Content'],
    skills: ['Product Storytelling', 'Hook Writing', 'Fashion Copywriting'],
    role: 'Social Media Manager',
    tools: ['Instagram', 'Styling Content', 'Community Engagement'],
    yearLabel: 'Professional Brand Work',

    coverImageUrl: null,
    coverAlt:
      'KOASHEÉ by Shubhitaa — Blush in Motion, A Second Look at the Flowers, and The Colour You Remember video previews',
    coverArtworkKey: 'mood-editorial-restaurant',
    aspectRatioHint: '9:16',
    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Professional Social Media Management work for KOASHEÉ by Shubhitaa across three festive and occasion looks — answering how belted silhouettes fall in motion, guiding viewers from hem motifs to collar blooms, and prompting colour recall across rapid transitions. Original production credits preserved.',
  },
  {
    id: 'amit-aggarwal',
    slug: 'amit-aggarwal',
    order: 22,
    publishStatus: 'published',
    featured: false,
    isTextOnlyConcept: false,
    smmBrandSeriesSlug: 'amit-aggarwal',
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'AMIT AGGARWAL',
    brandName: 'AMIT AGGARWAL',
    subtitle: 'Couture · SUPERNOVA · Social Media Management — Shagun Singhal',
    industry: 'Couture & Experimental Fashion',
    mediaType: 'Video Content · 3 Videos (9:16 & 4:5)',
    projectTypeLabel: 'Professional Brand Work',
    contentFormat: 'Short-Form Video (9:16 & 4:5)',
    platform: 'Instagram',
    ctaLabel: 'Open Brand Project',
    secondaryCtaLabel: 'View video',
    shortDescription:
      'Professional Social Media Management portfolio work for AMIT AGGARWAL — highlighting SUPERNOVA metallic line movement, couture sketch-to-pleat craft, and Colaba flagship discovery.',
    primaryCategoryLabel: 'Social Media Management',
    categories: ['Social Media Management', 'Reels & Video Content'],
    skills: ['Visual Storytelling', 'Editorial Storytelling', 'Retail Storytelling'],
    role: 'Social Media Manager',
    tools: ['Instagram', 'Hook Writing', 'Collection Positioning'],
    yearLabel: 'Professional Brand Work',

    coverImageUrl: null,
    coverAlt:
      'AMIT AGGARWAL — Follow the Lines, The Sketch Inside the Box, and Room for a Turn SUPERNOVA previews',
    coverArtworkKey: 'mood-editorial-restaurant',
    aspectRatioHint: '9:16',
    gallery: [],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Professional Social Media Management work for AMIT AGGARWAL (featuring SUPERNOVA) — built around tracking metallic pink lines, pairing a boxed illustration with a moving chevron skirt, and inviting Mumbai shoppers to explore drape movement in Colaba. Original production credits preserved.',
  },
  {
    id: 'elite-hospitality',
    slug: 'elite-hospitality',
    order: 2,
    // Temporarily unpublished — change publishStatus back to 'published' to restore Elite Hospitality & its 5 venues
    publishStatus: 'draft',
    featured: true,
    featuredRank: 1,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',
    reviewFlag:
      'Pre-publication check flagged: Verify venue address details across the 5-page presentation PDF and confirm final signage consistency for Darbar variations before public release.',

    title: 'Elite Hospitality — Multi-Venue Luxury Collection',
    brandName: 'Elite Hospitality Group',
    subtitle: 'Comprehensive Social Media, Motion Stories & Brand Showcase System',
    industry: 'Hospitality, Fine Dining & Resort Tourism',
    mediaType: '5 Static Creatives · 5 Motion Reels · 5-Page PDF Presentation',
    shortDescription:
      'Primary hospitality collection uniting five distinct dining, lounge, hotel, and mountain resort properties—bringing royal heritage storytelling, motion stories, and static creatives into one cohesive presentation.',
    primaryCategoryLabel: 'Social Media Design · Hospitality Marketing · Motion Design',
    categories: [
      'Social Media Management',
      'Graphic Design',
      'Digital Marketing',
      'Instagram Creatives',
      'Reels & Video Content',
      'Branding & Art Direction',
    ],
    skills: [
      'Hospitality Marketing',
      'Instagram Stories & Reels',
      'Architectural Storytelling',
      'Promotional Creatives',
      'Motion Design',
    ],
    role: 'Social Media Designer, Visual Storyteller & Motion Creative',
    tools: ['Adobe Photoshop', 'Canva', 'Premiere / Reels Editor', 'Meta Creative Planning'],
    yearLabel: 'Primary Featured Collection',

    coverImageUrl: null,
    coverAssetFileName: '3.webp',
    coverArtworkKey: 'elite-swarn-mahal',
    coverAlt:
      'Swarn Mahal — The Imperial Lounge featured creative artwork in rich burgundy wine and champagne gold with royal lounge styling',
    aspectRatioHint: '4:5',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'elite-swarn-mahal-creative',
        title: 'Swarn Mahal — The Imperial Lounge (Featured Cover)',
        caption:
          'Rich burgundy and golden aesthetic highlighting royal interiors, luxury beverage promotion, and evening lounge storytelling (3.webp).',
        assetFileName: '3.webp',
        artworkKey: 'elite-swarn-mahal',
        aspectRatio: '4:5',
      },
      {
        id: 'elite-kurki-heritage-creative',
        title: 'The Kurki Heritage by Elite',
        caption:
          'Architectural storytelling, fine dining atmosphere, billiards lounge leisure, and heritage hospitality promotional creative (1(1).webp).',
        assetFileName: '1(1).webp',
        artworkKey: 'elite-kurki',
        aspectRatio: '4:5',
      },
      {
        id: 'elite-darbar-lounge-creative',
        title: 'Darbar — The Sky Lounge',
        caption:
          'Rooftop evening dining ambience framed with royal architectural geometry and clear promotional hierarchy (2.webp). Includes alternate Darbar PDF composition preserved as a variation.',
        assetFileName: '2.webp',
        artworkKey: 'elite-darbar',
        aspectRatio: '4:5',
      },
      {
        id: 'elite-hunky-dory-creative',
        title: 'Hunky Dory — Dalhousie Hills by Elite',
        caption:
          'Hill-station destination storytelling, scenic resort showcase, room highlights, and travel advertising composition (4.webp).',
        assetFileName: '4.webp',
        artworkKey: 'elite-hunky-dory',
        aspectRatio: '4:5',
      },
      {
        id: 'elite-jhotwara-creative',
        title: "The Elite's — Jhotwara",
        caption:
          'Hotel marketing visual uniting banquet promotion, guest accommodation highlights, and hospitality service storytelling (5.webp).',
        assetFileName: '5.webp',
        artworkKey: 'elite-jhotwara',
        aspectRatio: '4:5',
      },
    ],

    pdfDocuments: [
      {
        title: 'Experience Fine Dining Like Never Before — Kurki Heritage (5-Page Presentation)',
        summary:
          'Complete 5-page hospitality presentation compiling overlapping campaign layouts and an alternative Darbar Sky Lounge design variation.',
        assetFileName: 'kurki-heritage-presentation.pdf',
        url: null,
      },
    ],

    overview:
      'Structured as one unified multi-property hospitality collection for Elite Hospitality Group—bringing five distinct venue personalities (Kurki Heritage, Darbar Sky Lounge, Swarn Mahal, Hunky Dory Dalhousie, and The Elite’s Jhotwara) under disciplined luxury branding.',
    brandIntroduction:
      'Elite Hospitality Group spans heritage city properties, upscale evening sky lounges, imperial lounges, banquet hotels, and hill-station leisure escapes—requiring tailored creative voices per venue while preserving shared prestige.',
    roleContribution:
      'Designed static social creatives, animated story progressions, visual hierarchy, copy direction, and multi-venue presentation compilation.',
    projectType: 'Multi-Venue Hospitality Campaign & Visual Collection',
    designBrief:
      'Deliver paired static promotional posters and animated vertical motion stories for five hospitality properties, accompanied by a structured 5-page presentation deck.',
    marketingObjective:
      'Position each Elite property around its strongest draw—royal heritage billiards & dining, rooftop twilight atmosphere, burgundy lounge luxury, Dalhousie retreat travel, or banquet celebrations.',
    targetAudience:
      'Discerning city diners, weekend luxury travellers, event/banquet planners, and regional lifestyle audiences.',
    problemStatement:
      'Multi-property hospitality brands risk diluting individual venue charm if every outlet uses identical templates—or losing group authority if visuals clash completely.',
    creativeConcept:
      'Assign each property a signature tonal mood (burgundy wine, night-gold rooftop, sandstone heritage, pine mountain retreat) tied together by editorial serif discipline and crisp framing.',
    inspirationMoodboard:
      'Palace arch silhouettes, candlelit brass interiors, warm stone courtyards, and high-contrast luxury hospitality typography.',
    colorPalette: [
      { name: 'Swarn Burgundy', hex: '#3A1014', usage: 'Swarn Mahal Imperial Lounge visual identity' },
      { name: 'Heritage Sandstone', hex: '#E7CBA4', usage: 'Display highlights & architectural frames' },
      { name: 'Antique Foil Gold', hex: '#A3713E', usage: 'Borders, crest accents & royal ornament' },
      { name: 'Evening Obsidian', hex: '#24140D', usage: 'Darbar rooftop twilight depth' },
      { name: 'Courtyard Cream', hex: '#F7EFE2', usage: 'Editorial body readability' },
    ],
    typography: [
      {
        role: 'Venue Headlines & Titles',
        family: 'Playfair Display',
        sample: 'Swarn Mahal — The Imperial Lounge',
        styleNote: 'Regal contrast serifs reflecting heritage luxury hospitality.',
      },
      {
        role: 'Service Copy & Motion Subtitles',
        family: 'Montserrat',
        sample: 'FINE DINING · SKY LOUNGE · BANQUET SUITES',
        styleNote: 'Clean geometric spacing legible on mobile Story frames.',
      },
    ],
    strategy:
      'Pair high-impact 4:5 static discovery posters with bite-sized 9:16 animated Story reels so prospective guests experience both architectural composition and kinetic venue mood.',
    designProcess: [
      'Audited all 5 venue positioning angles across dining, nightlife, banquet hosting, and tourism.',
      'Designed paired static artwork (1(1).webp–5.webp) and matching animated story motion sequences (1.mp4–5.mp4).',
      'Compiled multi-venue deck featuring Kurki Heritage and an alternate Darbar layout variation without duplicating archive entries.',
    ],
    toolsUsedDetails: [
      { tool: 'Adobe Photoshop & Canva', purpose: 'Key visual compositing, light grading & story layouts' },
      { tool: 'Motion / Reels Tooling', purpose: 'Animated typography and paced vertical story sequences' },
      { tool: 'Editorial Presentation Deck', purpose: 'Structured 5-page hospitality showcase compilation' },
    ],
    finalDesignsSummary:
      'All 5 static artworks, 5 animated stories, and 5 presentation pages are unified inside the interactive tabbed showcase below without creating redundant cards.',
    mockupsApplications: '4:5 Instagram feed creatives, 9:16 vertical animated Stories, and multi-page showcase PDF.',
    videoContentSummary:
      'Five vertical motion sequences mapped 1:1 to their companion properties (muted by default with full user playback controls).',
    resultsOutcomes:
      'Prepared as a cohesive brand & portfolio hospitality showcase. Pending review verification of property address details across variations prior to final publication.',
    keyLearnings: [
      'Consolidating multi-outlet work into one interactive tabbed collection avoids repetitive scrolling while letting recruiters inspect every venue deeply.',
      'Pre-publication QA must verify property address consistency across overlapping PDF variations.',
    ],

    hospitalityCollection: {
      collectionNote:
        'Five distinct Elite Hospitality properties organized in one unified showcase. Overlapping creatives and the alternative Darbar concept from the presentation PDF are preserved as inspectable variations rather than duplicate cards.',
      reviewFlag:
        'Address Verification Notice: Cross-check venue street/property address strings between the static creatives and the 5-page Kurki Heritage PDF presentation prior to public campaign launch.',
      venues: [
        {
          code: 'A',
          name: 'The Kurki Heritage by Elite',
          subtitle: 'Heritage Hospitality · Luxury Dining · Billiards Experience',
          highlights: [
            'Heritage hospitality & regal architectural storytelling',
            'Luxury dining experiences & culinary framing',
            'Promotional creatives & Instagram Story rollouts',
            'Signature billiards lounge experience',
          ],
          staticAssetFile: '1(1).webp',
          videoAssetFile: '3.mp4',
          artworkKey: 'elite-kurki',
        },
        {
          code: 'B',
          name: 'Darbar — The Sky Lounge',
          subtitle: 'Rooftop Dining · Royal Architecture · Twilight Ambience',
          highlights: [
            'Open-air rooftop dining & royal skyline framing',
            'Royal architectural aesthetics & lattice geometry',
            'Evening ambience & luxury restaurant promotion',
            'Animated promotional Story transitions',
          ],
          staticAssetFile: '2.webp',
          videoAssetFile: '2.mp4',
          artworkKey: 'elite-darbar',
          variationNote:
            'Includes an alternative Darbar Sky Lounge composition inside the 5-page presentation PDF—preserved here as a design variation.',
        },
        {
          code: 'C',
          name: 'Swarn Mahal — The Imperial Lounge',
          subtitle: 'Featured Cover · Royal Interiors · Burgundy & Gold Aesthetics',
          highlights: [
            'Premium imperial lounge lifestyle storytelling',
            'Rich burgundy velvet wine & antique gold palette',
            'Curated beverage promotion framing',
            'Featured visual anchor for the Elite Hospitality collection',
          ],
          staticAssetFile: '3.webp',
          videoAssetFile: '1.mp4',
          artworkKey: 'elite-swarn-mahal',
        },
        {
          code: 'D',
          name: 'Hunky Dory — Dalhousie Hills by Elite',
          subtitle: 'Travel & Tourism · Resort Showcase · Destination Storytelling',
          highlights: [
            'Hill-station destination travel & tourism marketing',
            'Resort architecture, suites & room showcases',
            'Hospitality escape promotional advertising',
            'Paired animated escape Story clip',
          ],
          staticAssetFile: '4.webp',
          videoAssetFile: '5.mp4',
          artworkKey: 'elite-hunky-dory',
        },
        {
          code: 'E',
          name: "The Elite's — Jhotwara",
          subtitle: 'Hotel Marketing · Banquet Halls · Accommodation Suites',
          highlights: [
            'Event banquet celebration & wedding venue promotion',
            'Comfortable urban hotel accommodation showcases',
            'Full-service hospitality communication',
            'Promotional social media stories',
          ],
          staticAssetFile: '5.webp',
          videoAssetFile: '4.mp4',
          artworkKey: 'elite-jhotwara',
        },
      ],
      pdfPresentation: {
        title: 'Kurki Heritage & Elite Properties — 5-Page Visual Deck',
        openingQuote: '“Experience fine dining like never before. Kurki Heritage”',
        pdfFileName: 'kurki-heritage-presentation.pdf',
        pages: [
          {
            pageNumber: 1,
            title: 'Experience Fine Dining Like Never Before · Kurki Heritage',
            headline: 'Architectural Heritage & Culinary Opening Spread',
            highlights: [
              'Sets heritage tone with fine-dining photography & billiards lounge leisure.',
              'Flagged note: confirm displayed Kurki Heritage venue address line before live export.',
            ],
            artworkKey: 'elite-kurki',
          },
          {
            pageNumber: 2,
            title: 'Swarn Mahal — The Imperial Lounge Spotlight',
            headline: 'Rich Burgundy & Gold Lifestyle Storytelling',
            highlights: [
              'Featured collection visual combining royal interior depth with beverage positioning.',
            ],
            artworkKey: 'elite-swarn-mahal',
          },
          {
            pageNumber: 3,
            title: 'Darbar — The Sky Lounge (Alternative Variation)',
            headline: 'Rooftop Architectural Typography Variation',
            highlights: [
              'Alternate rooftop composition preserved from deck without splitting into a duplicate project card.',
              'Variation focuses on evening seating layout & golden headline contrast.',
            ],
            artworkKey: 'elite-darbar',
            variationNote: 'Alternative Darbar PDF design variation preserved alongside primary 2.webp',
          },
          {
            pageNumber: 4,
            title: 'Hunky Dory — Dalhousie Hills Resort Overview',
            headline: 'Mountain Destination & Suite Showcase',
            highlights: [
              'Shifts creative warmth toward scenic travel escape and resort hospitality.',
            ],
            artworkKey: 'elite-hunky-dory',
          },
          {
            pageNumber: 5,
            title: "The Elite's Jhotwara — Banquets & Services Closing Page",
            headline: 'Accommodation Suites, Banquet Bookings & Brand Contact Block',
            highlights: [
              'Cleanly separates artwork contact lines from Shagun Singhal’s personal portfolio details.',
              'Address discrepancy audit recommended prior to public print/PDF distribution.',
            ],
            artworkKey: 'elite-jhotwara',
          },
        ],
      },
    },
  },

  {
    id: 'hangrr-india',
    slug: 'hangrr-india',
    order: 2,
    publishStatus: 'published',
    featured: true,
    featuredRank: 2,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'HANGRR INDIA — Menswear Social Media Design',
    brandName: 'HANGRR INDIA',
    subtitle: 'Menswear Social Media Design',
    credit: 'Social media design by Shagun Singhal',
    format: '16 square creatives · 1080 × 1080 px',
    industry: 'Fashion & Luxury Menswear Tailoring',
    mediaType: '16 Square Creatives · 1080 × 1080 px',
    shortDescription:
      'From a full-length suit to a single stitched button, this series explores how tailoring looks at different distances. I paired portraits with close-ups of lapels, cuffs and fabric, giving each post a different reason to pause.',
    primaryCategoryLabel: 'Social Media · Instagram Post Designs · Graphic Design',
    categories: [
      'Social Media Management',
      'Instagram Creatives',
      'Graphic Design',
      'Digital Marketing',
      'Branding & Art Direction',
    ],
    skills: [
      'Social Media Design',
      'Instagram Grid Architecture',
      'Fashion Copywriting',
      'Editorial Layout',
      'Visual Consistency',
    ],
    role: 'Social media design by Shagun Singhal',
    tools: ['Figma', 'Adobe Photoshop', 'Canva'],
    yearLabel: 'Menswear Social Media Design',

    coverImageUrl: '/assets/hangrr-india/hangrr-15.webp',
    coverAssetFileName: 'hangrr-15.webp',
    coverArtworkKey: 'hangrr-suit',
    coverAlt:
      'Burgundy suit portrait by a window with an espresso cup',
    aspectRatioHint: '1:1',
    ctaLabel: 'View campaign',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'hangrr-15',
        title: 'Post 15 · Burgundy Suit Portrait',
        caption: 'Burgundy suit portrait by a window with an espresso cup.',
        imageUrl: '/assets/hangrr-india/hangrr-15.webp',
        assetFileName: 'hangrr-15.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'hangrr-01',
        title: 'Post 01 · Full-length Sage Suit',
        caption: 'Full-length sage suit with confidence headline.',
        imageUrl: '/assets/hangrr-india/hangrr-01.webp',
        assetFileName: 'hangrr-01.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'hangrr-02',
        title: 'Post 02 · HANGRR INDIA Wordmark',
        caption: 'Square brand wordmark on pale grey background.',
        imageUrl: '/assets/hangrr-india/hangrr-02.webp',
        assetFileName: 'hangrr-02.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'hangrr-complete-presentation',
        title: 'HANGRR INDIA — Complete Mockup Suite',
        caption: 'Full tailoring campaign overview across posts and feed layout.',
        imageUrl: '/assets/hangrr-india/hangrr-mockup.png',
        assetFileName: 'hangrr-mockup.png',
        aspectRatio: '4:3',
      },
    ],

    overview:
      'A fashion-focused Instagram presentation system for HANGRR India dedicated to modern tailoring craft—uniting structured menswear photography, disciplined tonal balance, and elevated brand copy.',
    brandIntroduction:
      'HANGRR India embodies sharp menswear tailoring—balancing classic suiting precision with contemporary editorial restraint.',
    roleContribution:
      'Architected the holistic Instagram presentation showcasing how post-level messaging harmonizes with macro profile grid curation.',
    projectType: 'Instagram Visual Identity & Editorial Feed Presentation',
    designBrief:
      'Craft an elevated menswear feed experience covering individual carousel/single-post detail, 3-column profile rhythm, and organic Explore scroll stand-out.',
    marketingObjective:
      'Establish immediate tailoring credibility for discerning menswear shoppers visiting from Explore or Reels.',
    targetAudience:
      'Grooms, executive professionals, and stylists investing in crisp modern tailoring across India.',
    problemStatement:
      'Fashion brands often design individual posts in isolation—resulting in chaotic profile grids and disconnected messaging.',
    creativeConcept:
      'Treating the Instagram profile as a digital showroom window where every alternating neutral and suiting frame creates visual calm.',
    colorPalette: [
      { name: 'Bespoke Charcoal', hex: '#23201E', usage: 'Editorial suiting tonal anchor' },
      { name: 'Savile Cream', hex: '#F7EFE2', usage: 'Breathing space & minimal captions' },
      { name: 'Champagne Gold', hex: '#A3713E', usage: 'Buttons, stitching accents & tailoring details' },
      { name: 'Burgundy Silk', hex: '#3A1014', usage: 'Rich pocket-square accent contrast' },
    ],
    typography: [
      {
        role: 'Lookbook Headings',
        family: 'Playfair Display',
        sample: 'The Art of Modern Tailoring',
        styleNote: 'Sharp contrast serif proportions evoking sartorial heritage.',
      },
      {
        role: 'Grid Captions & Fit Specs',
        family: 'Montserrat',
        sample: 'HAND-CANVASSED LAPEL · STRUCTURED FIT',
        styleNote: 'Disciplined uppercase tracking for apparel craftsmanship notes.',
      },
    ],
    strategy:
      'Balance detail close-ups (lapel stitching, cloth drape) alongside confident full-suit portraits and quiet typographic craftsmanship pauses across the 3-column grid.',
    resultsOutcomes:
      'Interactive feed presentation focuses strictly on visual composition, messaging, and tailoring storytelling—zero placeholder follower counts, likes, or engagement figures presented as real results.',
    keyLearnings: [
      'Viewing Instagram simultaneously across Single Post, Profile Grid, and Explore exposes crop & contrast gaps before publishing.',
      'Tailoring photography reads most luxurious when copy stays terse and architectural.',
    ],

    instagramFocusShowcase: {
      assetFileName: 'hangr.webp',
      artworkKey: 'hangrr-suit',
      highlights: [
        'Instagram feed planning across alternating editorial cadence',
        'Unmistakable visual consistency across posts and grids',
        'Authentic menswear brand storytelling & craft heritage',
        'Sharp fashion-focused copywriting without cliché hype',
        'Tonal colour coordination across neutral & suiting fabrics',
        'Balanced 3×3 grid composition preventing visual crowding',
        'Detail-led product presentation (lapel, drape, tailoring fit)',
        'Clear aspirational brand messaging',
      ],
      metricsNote:
        'Presentation strictly highlights creative direction & UI composition—no simulated follower counts, likes, or engagement metrics are misrepresented as campaign performance.',
      views: [
        {
          id: 'post',
          label: 'Instagram Post',
          caption: 'Hero Tailoring Frame & Caption Hierarchy',
          focusDescription:
            'Inspects single-post focal hierarchy, garment silhouette clarity, and editorial headline placement before fold truncation.',
          zoomScale: 1.38,
          focalOrigin: '24% 48%',
        },
        {
          id: 'grid',
          label: 'Profile Grid',
          caption: '3×3 Feed Consistency & Tonal Spacing',
          focusDescription:
            'Examines how alternating neutral frames, tailoring close-ups, and editorial statements create a calm luxury profile grid.',
          zoomScale: 1.42,
          focalOrigin: '52% 52%',
        },
        {
          id: 'explore',
          label: 'Explore Page',
          caption: 'Discovery Thumbnail Stand-Out & Framing',
          focusDescription:
            'Validates how crisp high-contrast menswear framing stops fast vertical scrolling inside dense Instagram Explore tiles.',
          zoomScale: 1.38,
          focalOrigin: '80% 48%',
        },
      ],
    },
  },

  {
    id: 'lyef-meta-rebalance',
    slug: 'lyef-meta-rebalance',
    order: 11.95,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Collaborative Agency Work',
    creditOrigin: 'Collaborative Agency Work',

    title: 'Lyef Meta Re:Balance',
    brandName: 'Tell-a-Tale Studios · Lyef Meta Re:Balance',
    subtitle: 'Product advertisement, 4×5 · Tell-a-Tale Studios',
    credit: 'Tell-a-Tale Studios',
    format: '4:5 Portrait Product Advertisement · 1080 × 1350 px',
    industry: 'Wellness Product Advertising',
    mediaType: 'Product advertisement, 4×5',
    shortDescription:
      'An emerald pack, a gold accent and a dark stone pedestal draw the eye to the label.',
    primaryCategoryLabel: 'Social Media Design & Motion · 02 Wellness',
    categories: [
      'Graphic Design',
      'Digital Marketing',
      'Social Media Management',
      'Instagram Creatives',
    ],
    skills: [
      'Product Visualisation',
      'Visual Hierarchy',
      'Advertising Layout',
    ],
    role: 'Visual Designer · Tell-a-Tale Studios',
    tools: [],
    yearLabel: 'Social Media Design & Motion',

    coverImageUrl: '/assets/social-motion/tell-a-tale-lyef.webp',
    coverAssetFileName: 'tell-a-tale-lyef.webp',
    coverArtworkKey: 'lyef-wellness',
    coverAlt:
      'Lyef Meta Re:Balance 4:5 dark green and gold product advertisement on a tiered dark stone pedestal with Tell-a-Tale Studios emblem.',
    aspectRatioHint: '4:5',
    ctaLabel: 'View Design',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'lyef-product-plate',
        title: 'Lyef Meta Re:Balance — Product advertisement, 4×5',
        caption:
          'An emerald pack, a gold accent and a dark stone pedestal draw the eye to the label.',
        imageUrl: '/assets/social-motion/tell-a-tale-lyef.webp',
        assetFileName: 'tell-a-tale-lyef.webp',
        artworkKey: 'lyef-wellness',
        aspectRatio: '4:5',
      },
    ],

    overview:
      'An emerald pack, a gold accent and a dark stone pedestal draw the eye to the label. Presented strictly as a visual product advertisement design with preserved Tell-a-Tale Studios branding and zero health or efficacy claims.',
    colorPalette: [
      { name: 'Emerald Green', hex: '#14291E', usage: 'Deep botanical pack and backdrop tone' },
      { name: 'Gold Accent', hex: '#C79B4B', usage: 'Fine collar highlight and typographic warmth' },
      { name: 'Warm Ivory', hex: '#F3EAD8', usage: 'Primary label and headline contrast' },
      { name: 'Dark Stone', hex: '#0C1711', usage: 'Pedestal shadow and ground' },
    ],
    resultsOutcomes:
      'Presented transparently as visual product advertisement work for Tell-a-Tale Studios, without health or clinical efficacy claims.',
  },

  {
    id: 'pav-bhaji-food-campaign',
    slug: 'pav-bhaji-food-campaign',
    order: 4,
    // Temporarily unpublished — change publishStatus back to 'published' to restore Pav Bhaji Carousel Cover
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Pav Bhaji — From Ingredients to Appetite',
    brandName: 'Editorial Food Series',
    subtitle: 'AI-Assisted Food Styling Concept & Instagram Carousel Cover Design',
    industry: 'Food & Culinary Advertising',
    mediaType: 'Instagram Carousel Cover Creative (AI-Assisted)',
    shortDescription:
      'Mouth-watering warm-toned food promotional cover pairing toasted butter pav warmth, spiced bhaji texture depth, bold editorial hooks, and transparent AI-assisted image concept exploration.',
    primaryCategoryLabel: 'Food Advertising · Content Creation · AI-Assisted Creativity',
    categories: ['Graphic Design', 'Instagram Creatives', 'AI-Assisted Creativity'],
    skills: [
      'Food Styling Direction',
      'Carousel Cover Hooks',
      'Editorial Typography',
      'AI Prompt Art Direction',
    ],
    role: 'Art Director, Prompt Engineer & Editorial Layout Designer',
    tools: ['ChatGPT Image Concepting', 'Adobe Photoshop', 'Canva', 'Typography Hierarchy'],
    yearLabel: 'AI-Assisted Culinary Concept',

    coverImageUrl: null,
    coverAssetFileName: 'ChatGPT Image Jul 14, 2025, 01_11_29 PM.webp',
    coverArtworkKey: 'pav-bhaji-cover',
    coverAlt:
      'Pav Bhaji — From Ingredients to Appetite warm buttered street-food editorial Instagram carousel cover',
    aspectRatioHint: '4:5',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'pav-bhaji-slide-1',
        title: 'Carousel Cover Design — From Ingredients to Appetite (ChatGPT Image Jul 14, 2025)',
        caption:
          'Standalone Slide 01 carousel cover framing steam warmth, glistening melted butter over Pav, and appetite-driven typographic hooks.',
        assetFileName: 'ChatGPT Image Jul 14, 2025, 01_11_29 PM.webp',
        artworkKey: 'pav-bhaji-cover',
        aspectRatio: '4:5',
      },
    ],

    overview:
      'An appetizing culinary social media cover designed specifically as Slide 01 of an Instagram food storytelling carousel—balancing AI-assisted food visual prototyping with editorial typography and appetite hooks.',
    creativeConcept:
      'Warm street-cart tungsten glow meets structured editorial typography: lead viewers from spice aromatics straight to first bite.',
    aiModule: {
      problemStatement:
        'Explore mouth-watering editorial Pav Bhaji cover framing ready for Instagram swipe hooks without losing authentic buttered texture.',
      whyAi:
        'Rapidly prototype studio-lit butter & spice photography compositions without booking a full culinary studio shoot, keeping copy hierarchy and colour tuning under human art direction.',
      toolSelection: 'ChatGPT Image generation paired with manual colour warmth tuning & headline composition.',
      promptEngineering:
        'Directed close-up overhead angle, glistening toasted butter pav, rich crimson-terracotta bhaji masala depth, fresh coriander & lime accents.',
      promptText:
        'Overhead food editorial still of Mumbai street-style butter Pav Bhaji in a hammered brass pan, rich crimson spiced bhaji with melting golden butter pat, crisp toasted pav buns alongside lime wedge and red onion rings, warm tungsten side light, clean dark negative space across upper third for editorial serif typography.',
      workflowSteps: [
        'Research — Audited appetite-triggering food carousel covers across Mumbai & Jaipur café creators.',
        'Ideation — Mapped a 4:5 Slide 01 hook pairing texture close-up with curiosity headline.',
        'Prompt Development — Specified brass plating, melting butter highlight, and upper negative space.',
        'AI Output — Generated initial food composition testing gloss & crimson contrast.',
        'Human Refinement — Cropped to strict 4:5 social proportions and tuned appetite typography hierarchy.',
        'Final Creative — Delivered standalone Slide 01 Carousel Cover with honest AI disclosure.',
      ],
      initialOutput: 'Raw plated food visual requiring stronger typographic hierarchy and top clearspace.',
      humanRefinement:
        'Balanced crop rhythm and content hook framing to read clearly as an Instagram carousel Slide 01.',
      finalResult: 'Single cohesive Carousel Cover creative; extra slide arrows unlock only once follow-up slides exist.',
      limitationsLearnings:
        'AI culinary photography captures steam & glaze fast, while human design direction guarantees crisp text contrast and honest scope.',
    },
    perspectives: [
      {
        id: 'designer',
        tabLabel: 'The Designer',
        headline: 'Warm Tungsten Palette & Appetite Hierarchy',
        summary:
          'Balanced toasted amber bread highlights against spiced terracotta reds so the upper headline remains effortlessly scannable on small mobile screens.',
        decisions: [
          'Kept upper third uncluttered for editorial headline balance.',
          'Paired high-contrast cream typography with natural garnish colour cues.',
        ],
        deliverables: ['4:5 Carousel Cover Artwork', 'Ingredient Texture Zoom Zones'],
      },
      {
        id: 'social-media',
        tabLabel: 'The Social Media Manager',
        headline: 'First-Second Appetite Hook for Swipe Retention',
        summary:
          'Framed specifically as Slide 01 of a storytelling carousel rather than an isolated poster, giving viewers a tactile reason to swipe or save.',
        decisions: [
          'Centered hook around sensory transformation (“From Ingredients to Appetite”).',
          'Explicitly withheld swipe arrows until follow-up recipe/process slides are added.',
        ],
        deliverables: ['Instagram Slide 01 Hook Spec', 'Save & Share Prompt Strategy'],
      },
      {
        id: 'ai-workflow',
        tabLabel: 'The AI-Assisted Workflow',
        headline: 'Human-Directed Culinary Prompt Engineering',
        summary:
          'Used ChatGPT visual generation strictly as a concept prototyping stage while controlling composition crops, lens zoom storytelling, and disclosure.',
        decisions: [
          'Iterated lighting keywords to avoid plastic AI specular highlights.',
          'Disclosed AI origin transparently inside caption & case study metadata.',
        ],
        deliverables: ['Structured Food Prompt Spec', '6-Stage AI Pipeline Breakdown'],
      },
    ],
    resultsOutcomes:
      'Confirmed AI-assisted visual concept paired with human editorial art direction. Carousel swipe navigation intentionally stays single-cover until Slides 2+ are added.',
    keyLearnings: [
      'Food hooks perform best when viewer eyes hit crispy buttered crust textures within the first half-second.',
    ],

    productMagnifierShowcase: {
      assetFileName: 'ChatGPT Image Jul 14, 2025, 01_11_29 PM.webp',
      artworkKey: 'pav-bhaji-cover',
      mode: 'carousel-cover',
      badgeCredit: 'Carousel Cover Design · AI-Assisted Culinary Visual',
      enableCarouselNavigation: false,
      carouselSlideCount: 1,
      disclaimer:
        'Presented cleanly as a Carousel Cover (1 available cover slide). Next/Previous slide navigation activates automatically once additional recipe/story slides are supplied.',
      designElements: [
        'Warm amber & spiced tomato food-styling colour direction evoking fresh skillet heat',
        'Crisp headline typography contrasting cleanly above rich savoury textures',
        'Appetite-driven opening content hook pulling viewers toward a swipe reveal',
        'Ingredient framing highlighting butter, lime, crisp red onion, and coriander accents',
        'AI-assisted concept creation transparently disclosed and directed visually by Shagun',
      ],
      zoomZones: [
        {
          id: 'full-cover',
          label: '1x Full Carousel Cover',
          detail: 'Inspects overall vertical 4:5 balance between copy hook and food plate.',
          origin: '50% 50%',
          scale: 1,
        },
        {
          id: 'pav-crust',
          label: '1.9x Buttered Pav Detail',
          detail: 'Focuses on golden toasted bread sheen and warm highlight contrast.',
          origin: '65% 58%',
          scale: 1.9,
        },
        {
          id: 'bhaji-spice',
          label: '2.1x Masala Bhaji Texture',
          detail: 'Zooms into rich spiced curry colour gradients, melting butter pat, and cilantro.',
          origin: '38% 66%',
          scale: 2.1,
        },
      ],
    },
  },

  {
    id: 'multilingual-diwali-creative',
    slug: 'multilingual-diwali-creative',
    order: 5,
    // Temporarily unpublished — change publishStatus back to 'published' to restore Multilingual Diwali Creative
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',
    festiveLightReveal: true,

    title: 'Multilingual Diwali Creative — One Festival, Many Languages',
    brandName: 'Seasonal Festival Campaign',
    subtitle: 'Cultural Storytelling, Multilingual Greeting Typography & Traditional Motifs',
    industry: 'Cultural & Seasonal Brand Marketing',
    mediaType: 'Festival Graphic Creative (Frohes Diwali)',
    shortDescription:
      'Celebratory multilingual Diwali artwork blending international German greeting (“Frohes Diwali”) with intricate traditional Indian rangoli symmetry, illuminated clay diyas, and warm festive palette preservation.',
    primaryCategoryLabel: 'Festival Marketing · Graphic Design · Cultural Campaigns',
    categories: ['Graphic Design', 'Digital Marketing', 'Instagram Creatives'],
    skills: [
      'Cultural Campaigns',
      'Multilingual Typography',
      'Decorative Composition',
      'Festival Social Creatives',
    ],
    role: 'Graphic Designer & Cultural Campaign Creative',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Canva'],
    yearLabel: 'Festival Creative',

    coverImageUrl: null,
    coverAssetFileName: 'Frohes Diwali.webp',
    coverArtworkKey: 'frohes-diwali',
    coverAlt:
      'Frohes Diwali multilingual greeting creative with luminous diyas, symmetrical rangoli ornamentation, and preserved festive colour palette',
    aspectRatioHint: '4:5',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'diwali-artwork',
        title: 'Frohes Diwali Multilingual Festival Greeting (Frohes Diwali.webp)',
        caption:
          'Preserves complete original colours and cultural motifs—uniting German greeting typography with warm glowing earthen diyas and geometric rangoli framing.',
        assetFileName: 'Frohes Diwali.webp',
        artworkKey: 'frohes-diwali',
        aspectRatio: '4:5',
      },
    ],

    overview:
      'A cross-cultural festival campaign creative connecting German-speaking audiences with Indian Diwali traditions through respectful motif integration and bilingual typographic harmony.',
    creativeConcept:
      '“One Festival, Many Languages” — keeping traditional clay diya glow and rangoli mandala balance central so the greeting transcends language barriers instinctively.',
    designBrief:
      'Build an inclusive seasonal social post extending warm Diwali wishes (“Frohes Diwali”) without losing artisanal Indian warmth.',
    targetAudience:
      'Multicultural communities, international brand teams, and festive followers engaging across global regions.',
    colorPalette: [
      { name: 'Diya Amber Glow', hex: '#E09F3E', usage: 'Lamp flame highlights & golden accents' },
      { name: 'Marigold Vermilion', hex: '#9E2A2B', usage: 'Traditional floral & border warmth' },
      { name: 'Night Indigo / Wine', hex: '#3A1014', usage: 'Deep evening backdrop contrast for luminous flame' },
      { name: 'Rangoli Cream', hex: '#F7EFE2', usage: 'Clean greeting typography & fine symmetry lines' },
    ],
    typography: [
      {
        role: 'Multilingual Greeting Headline',
        family: 'Playfair Display',
        sample: 'Frohes Diwali · One Light Across Borders',
        styleNote: 'Celebratory serif grace paired cleanly with structured geometric sublines.',
      },
    ],
    strategy:
      'Use golden radial glow sparingly around preserved diya centers to guide warmth outward while leaving original vector motif geometry completely untouched.',
    resultsOutcomes:
      'Preserves original artwork palette cleanly with subtle ambient golden framing reveal and reduced-motion safety.',
    keyLearnings: [
      'Cross-border festival creatives succeed when regional greeting accuracy pairs respectfully with timeless traditional craft patterns.',
    ],
  },

  {
    id: 'restaurant-visual-direction',
    slug: 'restaurant-visual-direction',
    order: 6,
    // Temporarily unpublished — change publishStatus back to 'published' to restore Restaurant Visual Direction & moodboards
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Visual Research & Moodboard',
    creditOrigin: 'Creative Reference',

    title: 'Restaurant Visual Direction — The Art of Dining',
    brandName: 'Curated Dining Moodboards',
    subtitle: 'Three Atmospheric Visual Directions, Palette Extraction & Research Curation',
    industry: 'Hospitality, Fine Dining & Editorial F&B',
    mediaType: '3 Curated Visual Moodboard Collections',
    shortDescription:
      'Structured art-direction research study mapping three distinct dining aesthetics—Dark Luxury Dining, Cinematic Food & Beverage, and Editorial Restaurant Aesthetics—with palette extraction and content strategy guidance.',
    primaryCategoryLabel: 'Moodboards · Creative Direction · Visual Research',
    categories: ['Moodboards', 'Branding & Art Direction', 'Instagram Creatives'],
    skills: [
      'Visual Research',
      'Moodboard Curation',
      'Palette Extraction',
      'F&B Feed Planning',
    ],
    role: 'Creative Director & Visual Researcher',
    tools: ['Figma', 'Colour Sampling', 'Instagram Aesthetic Grid Planning'],
    yearLabel: 'Art Direction Reference',

    coverImageUrl: null,
    coverAssetFileName: '1.webp',
    coverArtworkKey: 'mood-dark-luxury',
    coverAlt:
      'Restaurant Visual Direction — The Art of Dining moodboard combining olive, deep burgundy, amber cocktails, and fine dining plating',
    aspectRatioHint: '4:3',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'mood-1-dark-luxury',
        title: '01 · Dark Luxury Dining (1.webp)',
        caption:
          'Olive green shadows, muted antique gold details, dramatic fine-dining lighting, and architectural table textures. Curation reference for moody upscale brands.',
        assetFileName: '1.webp',
        artworkKey: 'mood-dark-luxury',
        aspectRatio: '4:3',
        attribution: 'Curated visual research reference (1.webp) — not claimed as original client shoot.',
      },
      {
        id: 'mood-2-cinematic-fb',
        title: '02 · Cinematic Food & Beverage (Cinematic Style & Mood.webp)',
        caption:
          'Warm amber glassware reflections, lively cocktail service, intimate candlelit table energy, and candid dining movement.',
        assetFileName: 'Cinematic Style & Mood.webp',
        artworkKey: 'mood-cinematic-fb',
        aspectRatio: '4:3',
        attribution:
          'Curated inspiration study (Cinematic Style & Mood.webp) — presented strictly as visual direction reference.',
      },
      {
        id: 'mood-3-editorial-restaurant',
        title: '03 · Editorial Restaurant Aesthetics (COVE FOOD PHOTO para STUD Recoleta.webp)',
        caption:
          'Deep burgundy & forest tones, minimalist sculptural plating, bold high-contrast framing, and magazine-grade spatial stillness.',
        assetFileName: 'COVE FOOD PHOTO para STUD Recoleta.webp',
        artworkKey: 'mood-editorial-restaurant',
        aspectRatio: '4:3',
        attribution:
          'Third-party photography reference (COVE FOOD PHOTO para STUD Recoleta.webp) — credited transparently as editorial research reference.',
      },
    ],

    overview:
      'A comparative moodboard and visual direction system examining how lighting temperature, glassware reflections, and shadow density communicate distinct dining price tiers across Instagram feeds.',
    inspirationMoodboard:
      'Reference images were curated intentionally to define clear pre-shoot aesthetic lanes for hospitality clients—transparently distinguished from Shagun’s original photography.',
    colorPalette: [
      { name: 'Dark Luxury Olive', hex: '#434A32', usage: 'Moodboard 01 shadowy table upholstery & foliage' },
      { name: 'Muted Antique Gold', hex: '#A3713E', usage: 'Cutlery highlights & menu foil cues' },
      { name: 'Cocktail Amber Glow', hex: '#D48A3B', usage: 'Moodboard 02 warm tungsten atmosphere' },
      { name: 'Editorial Burgundy', hex: '#4B151B', usage: 'Moodboard 03 wine pours & rich editorial backdrops' },
      { name: 'Forest Velvet', hex: '#1F3A2B', usage: 'High-contrast botanical framing' },
    ],
    resultsOutcomes:
      'Delivers three clear visual briefs ready to brief restaurant photographers cleanly. Third-party editorial imagery is explicitly labeled as curated visual research without misleading authorship.',

    moodboardCollection: {
      attributionPolicy:
        'Attribution Transparency: Photographs in this moodboard study serve strictly as curated visual research, inspiration, and creative direction benchmarks. Third-party photography credits belong to their respective original creators.',
      themes: [
        {
          indexLabel: '01',
          title: 'Dark Luxury Dining',
          assetFileName: '1.webp',
          artworkKey: 'mood-dark-luxury',
          traits: [
            'Olive green tonal upholstery',
            'Muted antique gold ambient highlights',
            'Dramatic sculptural chiaroscuro shadows',
            'Refined fine-dining architectural lines',
            'Precision sophisticated plating close-ups',
          ],
          extractedPalette: [
            { name: 'Olive Noir', hex: '#3A422B' },
            { name: 'Muted Gold', hex: '#A3713E' },
            { name: 'Charcoal Stone', hex: '#231D19' },
            { name: 'Linen Highlight', hex: '#E6D6BC' },
          ],
          visualObservation:
            'Disciplined directional side-lighting carves texture across dark marble and olive fabrics, elevating quiet architectural exclusivity over brightly lit food volume.',
          contentDirection:
            'Best deployed for chef tasting menus, private dining room announces, and late-evening reservation carousels paired with serif headlines.',
          attributionNote: 'Reference asset: 1.webp · Curated Visual Research',
        },
        {
          indexLabel: '02',
          title: 'Cinematic Food & Beverage',
          assetFileName: 'Cinematic Style & Mood.webp',
          artworkKey: 'mood-cinematic-fb',
          traits: [
            'Warm amber candlelight refraction',
            'Signature cocktail glass & garnish action',
            'Candid lifestyle hospitality photography',
            'Immersive evening restaurant atmosphere',
            'Authentic human hands, cheers & conversation cues',
          ],
          extractedPalette: [
            { name: 'Amber Spirit', hex: '#C77D32' },
            { name: 'Warm Tungsten', hex: '#E5B26E' },
            { name: 'Mahogany Bar', hex: '#3E2214' },
            { name: 'Espresso Dusk', hex: '#1E110A' },
          ],
          visualObservation:
            'Captures motion and human warmth around glassware, replacing sterile empty table shots with inviting social energy.',
          contentDirection:
            'Ideal for Friday-night cocktail Reels, happy-hour Story teasers, and mixology craft sequences.',
          attributionNote:
            'Reference asset: Cinematic Style & Mood.webp · Visual Direction Benchmark',
        },
        {
          indexLabel: '03',
          title: 'Editorial Restaurant Aesthetics',
          assetFileName: 'COVE FOOD PHOTO para STUD Recoleta.webp',
          artworkKey: 'mood-editorial-restaurant',
          traits: [
            'Deep burgundy wine & glaze richness',
            'Forest green botanical stillness',
            'Minimal sculptural plate compositions',
            'Luxury modern culinary framing',
            'Crisp high-contrast flash/daylight balance',
          ],
          extractedPalette: [
            { name: 'Deep Burgundy', hex: '#4E141A' },
            { name: 'Forest Pine', hex: '#1C3628' },
            { name: 'Bone Porcelain', hex: '#F3EAE0' },
            { name: 'Bitter Espresso', hex: '#281813' },
          ],
          visualObservation:
            'Treats each plated course like an architectural magazine still life—leaning on bold deep reds/greens and crisp porcelain contrast.',
          contentDirection:
            'Suited for seasonal menu launches, chef collaboration editorials, and stylized grid anchors.',
          attributionNote:
            'Reference asset: COVE FOOD PHOTO para STUD Recoleta.webp · External Photography Reference (Not claimed as Shagun’s original shoot)',
        },
      ],
    },
  },

  {
    id: 'food-beverage-reels',
    slug: 'food-beverage-reels',
    order: 7,
    // Temporarily unpublished — change publishStatus back to 'published' to restore Food & Beverage Reels (Home Craves & S Lounge)
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Creative Concept / Pending Credit Verification',
    creditOrigin: 'Pending Verification',
    reviewFlag:
      'Credits verification required prior to public publishing: confirm original editing vs. creative reference attribution for both Klickpin vertical MP4 videos.',

    title: 'Food & Beverage Reels — Short-Form Dining Concepts',
    brandName: 'Home Craves & The S Lounge by Swagath',
    subtitle: '9:16 Vertical Motion Gallery, Menu Storytelling & Kinetic Typography',
    industry: 'Food & Hospitality Short-Form Video',
    mediaType: '2 Vertical 9:16 Reels Videos (MP4)',
    shortDescription:
      'Interactive vertical Instagram Reels showcase compiling the Home Craves interactive menu concept and The S Lounge by Swagath lifestyle dining experience with custom muted playback controls.',
    primaryCategoryLabel: 'Short-Form Video · Reels · Food Marketing',
    categories: ['Reels & Video Content', 'Digital Marketing', 'Social Media Management'],
    skills: [
      'Vertical 9:16 Pacing',
      'Interactive Reel Concepts',
      'Food Motion Storytelling',
      'Typography Overlays',
    ],
    role: 'Short-Form Concept Curator & Video Showcase Designer (Pending Credit Review)',
    tools: ['9:16 Vertical Video Formatting', 'Klickpin Reference Reel Archive', 'Custom Web Player'],
    yearLabel: 'Vertical Reels Gallery',

    coverImageUrl: null,
    coverAssetFileName: 'klickpin-home-craves.mp4',
    coverArtworkKey: 'reel-home-craves',
    coverAlt:
      'Food & Beverage Reels vertical showcase for Home Craves interactive menu concept and The S Lounge by Swagath',
    aspectRatioHint: '9:16',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'reel-thumb-home-craves',
        title: 'A · Home Craves — Interactive Menu Concept',
        caption:
          'Fast-paced 9:16 menu-selection visual cycling rotating comfort dishes cleanly.',
        artworkKey: 'reel-home-craves',
        aspectRatio: '9:16',
      },
      {
        id: 'reel-thumb-s-lounge',
        title: 'B · The S Lounge by Swagath — Dining Experience',
        caption:
          'Hospitality atmosphere Reel blending kinetic title cards, customer seating energy, and plated dishes.',
        artworkKey: 'reel-s-lounge',
        aspectRatio: '9:16',
      },
    ],

    overview:
      'A mobile-native 9:16 Reels exhibition pairing menu interactivity concepts with hospitality lifestyle motion—built with muted-by-default accessible playback, swipe controls, and auto-pause on viewport exit.',
    videoContentSummary:
      'Reels open muted by default with custom Play/Pause, Mute/Unmute, scrubbable progress track, thumbnail selector, Previous/Next switching, swipe support, and viewport auto-pause.',
    resultsOutcomes:
      'Credit classification remains openly editable and flagged (`Original / Collaborative / Creative Reference — Pending Verification`) so authorship is verified before live portfolio release.',
    keyLearnings: [
      'Muted-by-default autoplay prevention + scroll-exit pausing keeps long portfolio sessions calm and battery friendly.',
    ],

    reelsCollection: {
      reviewNote:
        'Editorial Governance Notice: Confirm exact production credit (`Original Work`, `Collaborative Work`, or `Creative Reference`) for both Klickpin MP4 reels before final public publication.',
      reels: [
        {
          id: 'home-craves',
          code: 'Reel A',
          title: 'Home Craves — Interactive Menu Concept',
          brand: 'Home Craves',
          assetFileName: 'klickpin-home-craves.mp4',
          artworkKey: 'reel-home-craves',
          creditStatus: 'Pending Verification',
          reviewFlag: 'Verify original edit vs. creative reference attribution before publication.',
          description:
            'Dynamic 9:16 menu-selection reel featuring rapid changing dish frames paired with interactive tap-inspired menu hooks.',
          aspectLabel: '9:16 Vertical · Food Menu Selection',
          storyboardBeats: [
            '0–2s · Tap prompt inviting viewers to pause on their comfort craving',
            '2–6s · Crisp jump-cut sequence swapping hot comfort mains cleanly',
            '6–9s · Closing menu callout linking bio for weekend order specials',
          ],
        },
        {
          id: 's-lounge-swagath',
          code: 'Reel B',
          title: 'The S Lounge by Swagath — Dining Experience',
          brand: 'The S Lounge by Swagath',
          assetFileName: 'klickpin-s-lounge.mp4',
          artworkKey: 'reel-s-lounge',
          creditStatus: 'Pending Verification',
          reviewFlag: 'Confirm collaborative hospitality production credit before publication.',
          description:
            'Restaurant lifestyle video pairing ambient table moments, dish service, and bold kinetic overlay typography.',
          aspectLabel: '9:16 Vertical · Hospitality Lifestyle',
          storyboardBeats: [
            '0–2s · Atmospheric lounge doorway opening with animated serif title overlay',
            '2–7s · Table-to-plate rhythm highlighting guest warmth & signature pours',
            '7–10s · Ambient dining close with reservation location prompt',
          ],
        },
      ],
    },
  },

  {
    id: 'personal-portfolio-social-edit',
    slug: 'personal-portfolio-social-edit',
    order: 8,
    // Temporarily unpublished — change publishStatus back to 'published' to restore The Social Edit project listing
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Live Interactive Build',
    creditOrigin: 'Original Work',

    title: 'The Social Edit — Interactive 3D Portfolio Web App',
    brandName: 'Shagun Singhal',
    subtitle: 'Three.js Spine Folio · React 19 · GSAP Motion Architecture',
    industry: 'Creative Technology & Editorial Web',
    mediaType: 'Live Interactive Portfolio Website',
    shortDescription:
      'Designed and built this live portfolio inside the current workspace—uniting an interactive Three.js cloth-bound 3D campaign folio, “One Scarf, Three Plans” campaign chapters, and dynamic project case studies.',
    primaryCategoryLabel: 'Web Development · UI/UX Design · Creative Technology',
    categories: ['Web Development', 'UI/UX Design', 'Branding & Art Direction'],
    skills: [
      'React 19 & TypeScript',
      'Three.js 3D Interaction',
      'GSAP Motion Design',
      'Editorial UI/UX',
    ],
    role: 'Creative Technologist, UI/UX Designer & Front-End Developer',
    tools: ['React 19', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS v4', 'Vite'],
    yearLabel: 'Live Build · Current Workspace',

    coverImageUrl: null,
    coverArtworkKey: 'portfolio-folio',
    coverAlt:
      'The Social Edit interactive Three.js Rich Wine folio cover with gold embossed SS monogram and arched block-print reveal',
    aspectRatioHint: '4:3',

    links: {
      liveUrl: '#section-01-cover',
      githubUrl: 'https://github.com/shagunsinghaljpr/Personal-Portfolio',
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
      inPageAnchor: '#section-01-cover',
    },

    gallery: [
      {
        id: 'portfolio-hero-spread',
        title: 'Editorial Cover & 3D Three.js Spine Folio',
        caption:
          'Interactive WebGL wine book cover with arched cutout revealing the repeating block-print pattern inside this portfolio.',
        artworkKey: 'portfolio-hero',
        aspectRatio: '16:9',
      },
    ],

    overview:
      'Live creative-technology portfolio built in React, Three.js, GSAP, and Tailwind CSS—designed to present multidisciplinary marketing, graphic design, UI/UX, and full-stack MCA capabilities inside one unified editorial monograph.',
    brandIntroduction:
      'Combines Shagun Singhal’s Jaipur design identity (#3A1014 Rich Wine, #E7CBA4 Champagne, #A3713E Antique Gold) with fast client-side engineering.',
    colorPalette: [
      { name: 'Rich Wine', hex: '#3A1014', usage: 'Folio cover, headings & primary actions' },
      { name: 'Champagne Paper', hex: '#E7CBA4', usage: 'Book edges, secondary buttons & accents' },
      { name: 'Pale Champagne', hex: '#F7EFE2', usage: 'Calm long-form reading canvas' },
      { name: 'Antique Gold', hex: '#A3713E', usage: 'Fine foil hairlines & rules' },
      { name: 'Espresso Ink', hex: '#422515', usage: 'Editorial body copy' },
    ],
    typography: [
      {
        role: 'Editorial Display',
        family: 'Playfair Display',
        sample: 'Where Strategy Meets Creativity.',
        styleNote: 'Italic reserved intentionally for expressive emphasis phrases.',
      },
      {
        role: 'Interface & Body',
        family: 'Montserrat',
        sample: 'Selected Works · Filter · Explore Case Study',
        styleNote: 'Single-line crisp navigation and tabular metrics alignment.',
      },
    ],
    resultsOutcomes:
      'Live workspace web build serving as the interactive host application inspected directly in browser.',
    keyLearnings: [
      'Modular TypeScript project registries allow unlimited new case studies without touching core layout components.',
    ],

    perspectives: [
      {
        id: 'designer',
        tabLabel: 'The Designer',
        headline: 'Tactile Cloth-Bound Folio Aesthetic',
        summary:
          'Translated Jaipur jharokha arches, warm parchment, and Rich Wine bookcloth into a calm editorial monograph without noisy tech clichés.',
        decisions: [
          'Enforced strictly accessible high-contrast pairings (#3A1014 on #E7CBA4 / #F7EFE2).',
          'Reserved italic Playfair Display for intentional emotional emphasis.',
        ],
        deliverables: ['Visual Design Token System', 'Jaipur Block-Print SVG Identity'],
      },
      {
        id: 'marketer',
        tabLabel: 'The Marketer',
        headline: '5-Second Recruiter Value Proposition',
        summary:
          'Structured the above-the-fold spread and case studies so hiring managers immediately verify strategy, storytelling, and real work without hype.',
        decisions: [
          'Framed “One Scarf, Three Plans” around transparent save-rate math & A/B hypotheses.',
          'Prohibited fabricated analytics, follower figures, or fake endorsements.',
        ],
        deliverables: ['7-Day Campaign Narrative', 'Illustrative Analytics Diagnostic'],
      },
      {
        id: 'uiux',
        tabLabel: 'The UI/UX Designer',
        headline: 'Shareable Case Study URL Architecture & Scroll Restoration',
        summary:
          'Preserves gallery filter state and exact scroll position across URL-synced case study inspections and keyboard-accessible dialogs.',
        decisions: [
          'Implemented `?project=<slug>` query sync with browser Back/Forward history restoration.',
          'Supported full keyboard navigation across 18 purposeful motion transitions.',
        ],
        deliverables: ['Responsive Grid Architecture', 'WCAG Keyboard & Focus System'],
      },
      {
        id: 'developer',
        tabLabel: 'The Developer',
        headline: 'React 19 + Three.js + GSAP Performance Engineering',
        summary:
          'Lazy-loads the Three.js WebGL scene with intersection-observer pausing, software WebGL optimization, and automatic SVG/Static fallback.',
        decisions: [
          'Protected pure registry and calculation helpers with `node:test` unit suites.',
          'Automatic Vite asset resolution for uploaded imagery, reels, PDFs, and certificates.',
        ],
        deliverables: ['Demand-Frameloop 3D Folio Engine', 'Extensible Registry Pipeline'],
      },
    ],

    webDevModule: {
      techStack: ['React 19', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS v4', 'Vite'],
      features: [
        'Three.js 3D tactile spine folio opening cleanly in 850ms on CTA interaction',
        'Zero-duplication multi-category project filters & animated project counter',
        'Dedicated URL-synced project case study views with full media & PDF presentation controls',
        'Accessible reduced-motion & non-WebGL static graceful degradation',
      ],
      frontendBackend:
        'Client-side React 19 SPA with Vite automatic uploaded-asset glob resolution and zero-latency URL History state.',
      databaseApi:
        'Strongly typed centralized registry (`projectsData.ts`, `projectTemplates.ts`) backed by pure `node:test` suites.',
      challenges:
        'Preserving crisp 3D depth on software WebGL contexts while guaranteeing zero horizontal overflow across 320px–1920px viewports.',
      mockupUrlLabel: 'shagunsinghal.portfolio · /',
      desktopSummary: '12-column editorial asymmetric grids + 3D Wine folio cover.',
      tabletSummary: 'Balanced stacked modules & responsive tabbed case-study viewers.',
      mobileSummary: 'Single-column touch-friendly hierarchy with mobile navigation drawer.',
    },
  },

  {
    id: 'campus-pulse-ai',
    slug: 'campus-pulse-ai',
    order: 9,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Live Interactive Build',
    creditOrigin: 'Original Work',

    title: 'CampusPulse AI',
    brandName: 'CampusPulse AI',
    subtitle: 'AI-Powered Smart College Management System',
    industry: 'EdTech & Smart Campus Platform',
    mediaType: 'Full-Stack MERN & AI Web Application',
    projectTypeLabel: 'Academic Project',
    contentFormat: 'PWA Web App · Desktop Electron · 42-Collection API',
    platform: 'Vercel Web · Render API · Docker Compose',
    ctaLabel: 'Visit Live Website',
    secondaryCtaLabel: 'View Case Study',
    shortDescription:
      'Unified smart college management platform connecting students, faculty, and administrators with role-based dashboards, QR/roster attendance, AI campus assistance, real-time Socket.IO quizzes, and 42 MongoDB collections.',
    primaryCategoryLabel: 'Full Stack Development | UI/UX Design | Artificial Intelligence',
    categories: [
      'Full Stack Development',
      'UI/UX Design',
      'Artificial Intelligence',
      'Web Development',
      'AI-Assisted Creativity',
    ],
    skills: [
      'MERN Architecture',
      'Role-Based Access Control',
      'UI/UX Design System',
      'Optional Gemini AI Grounding',
      'Real-Time Socket.IO',
    ],
    role: 'Full-Stack Developer, UI/UX Designer & System Architect',
    tools: [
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
    ],
    yearLabel: 'Academic Project · Live Website on Vercel',

    coverImageUrl: '/assets/aistudio/campus_pulse_ai_logo_ef4af003.jpeg',
    coverAssetFileName: 'campus_pulse_ai_logo_ef4af003.jpeg',
    coverArtworkKey: 'campus-pulse-ai',
    coverAlt:
      'CampusPulse AI original glowing butterfly wings and central star emblem on deep midnight navy backdrop',
    aspectRatioHint: '16:10',

    links: {
      liveUrl: 'https://campus-pulse-ai-smart-college-manag.vercel.app/',
      githubUrl: 'https://github.com/shagunsinghaljpr/CampusPulse-AI-Smart-College-Management-System',
      behanceUrl: null,
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'campus-pulse-emblem-identity',
        title: 'CampusPulse AI — Original Butterfly & Star Emblem',
        caption:
          'Four luminous butterfly wings arranged symmetrically around a central 8-point AI star in deep midnight navy, electric cobalt, and violet glow.',
        imageUrl: '/assets/aistudio/campus_pulse_ai_logo_ef4af003.jpeg',
        assetFileName: 'campus_pulse_ai_logo_ef4af003.jpeg',
        artworkKey: 'campus-pulse-ai',
        aspectRatio: '1:1',
      },
    ],

    overview:
      'Designed and built as a comprehensive MCA Academic Project addressing fractured campus workflows across timetables, expiring QR attendance, coursework grading, Service Desk requests, lost-and-found claims, digital library reservations, Food Hub demo ordering, and AI-guided circular lookups.',
    brandIntroduction:
      'CampusPulse AI connects Students, Faculty Coordinators, and Campus Administrators through strictly scoped role-based portals on a calm midnight-navy and electric-violet interface.',
    roleContribution:
      'Authored the complete brand logo concept, dark navy UI/UX design system, React 18 / Vite 6 frontend, Express 4 + Mongoose 8 backend modules, 44-test suite, PWA shell, and Render/Vercel deployment setup.',
    projectType: 'Academic Project · MCA Full-Stack, UI/UX & AI Engineering Showcase',
    problemStatement:
      'Campus circulars, timetable updates, attendance logs, and support tickets routinely fragment across chat groups and static PDFs, causing missed deadlines and delayed institutional coordination.',
    creativeConcept:
      'Four circular butterfly wings orbiting a glowing eight-pointed AI core star—translating fragmented institutional administration into one connected academic pulse.',
    colorPalette: [
      { name: 'Midnight Campus Navy', hex: '#040B24', usage: 'Primary logo stage and immersive dark workspace backdrop' },
      { name: 'Electric Pulse Blue', hex: '#2563EB', usage: 'Interactive actions, butterfly wing luminance, and role active states' },
      { name: 'AI Core Violet', hex: '#7C3AED', usage: 'Assistant accents, spatial highlights, and gradient transitions' },
      { name: 'Portal Slate Surface', hex: '#0B1538', usage: 'Structured analytics panels, timetables, and mobile drawers' },
      { name: 'Crisp Starlight Ink', hex: '#F1F5F9', usage: 'High-contrast workspace headings and tabular schedule data' },
    ],
    typography: [
      {
        role: 'Emblem & Showcase Titles',
        family: 'Playfair Display',
        sample: 'CampusPulse AI Academic Ecosystem',
        styleNote: 'Pairs editorial authority with structured administrative summaries.',
      },
      {
        role: 'Role Dashboards & Tables',
        family: 'Montserrat',
        sample: 'ATTENDANCE QR · TIMETABLE · 42 COLLECTIONS',
        styleNote: 'Geometric sans-serif clarity across schedules, status flags, and audit reports.',
      },
    ],
    resultsOutcomes:
      'Verified across 44/44 backend unit & integration tests, 3/3 Electron static-server checks, 18/18 authenticated Admin CSV/PDF exports, isolated MongoDB restart persistence checks, offline npm audit (0 vulnerabilities), and a passing 3,274-module Vite build—while transparently flagging recorded lectures as preview-only and live Gemini as key-dependent.',
    keyLearnings: [
      'Enforcing role-scoped middleware alongside faculty approval gates prevents privilege leakage beyond client UI hiding.',
      'Shipping explicit fallback indicators (gemini vs campus-knowledge) builds user trust whenever optional AI providers lack keys or quota.',
      'Separating simulated demo checkout state cleanly into dedicated collections preserves institutional integrity.',
    ],
  },

  {
    id: 'aurana-luxury-beauty',
    slug: 'aurana-luxury-beauty',
    order: 10,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    projectTypeLabel: 'Self-initiated concept project',
    ctaLabel: 'View case study',
    creditOrigin: 'Original Work',

    title: 'AURANA – An Imaginary Beauty Brand',
    brandName: 'AURANA',
    subtitle: 'SELF-INITIATED CONCEPT PROJECT · Beauty brand identity, packaging and digital experience',
    industry: 'Beauty & Personal Care',
    mediaType: 'Brand Identity & Digital Experience',
    shortDescription:
      'SELF-INITIATED CONCEPT PROJECT exploring how a shopper tells the difference between a glow, a flush and a tint across identity, packaging, marketing, UI/UX, a simulated concept shop, scripted AI, and analytics.',
    primaryCategoryLabel: 'SELF-INITIATED CONCEPT PROJECT · Branding & Digital Experience',
    categories: [
      'Branding & Art Direction',
      'Graphic Design',
      'Digital Marketing',
      'Social Media Management',
    ],
    skills: ['Brand Identity', 'Packaging Direction', 'Editorial Art Direction', 'Digital Experience'],
    role: 'Brand & Visual Designer (Self-Initiated Concept)',
    tools: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
    yearLabel: 'SELF-INITIATED CONCEPT PROJECT',

    coverImageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.05_AM_beaea28c.jpeg',
    coverAssetFileName: undefined,
    coverArtworkKey: 'aurana-luxury',
    coverAlt:
      'AURANA Aura Tint editorial poster showing a frosted rose glass bottle with a sage green cap on stone beside white baby’s breath flowers',
    aspectRatioHint: '4:5',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'aurana-aura-tint-poster',
        title: 'A little colour. Your natural aura.',
        caption:
          'Aura Tint key poster pairing a frosted rose bottle and sage cap on travertine stone with soft botanical shadows.',
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.05_AM_beaea28c.jpeg',
        aspectRatio: '4:5',
      },
    ],

    overview:
      'SELF-INITIATED CONCEPT PROJECT: End-to-end skincare brand concept exploring how minimalist apothecary packaging, tactile lighting, and educational social storytelling build trust with ingredient-conscious shoppers.',
    brandIntroduction:
      'AURANA is an imagined luxury botanical skincare label crafted to balance quiet tactile warmth with transparent ingredient education.',
    roleContribution:
      'Defined brand positioning, typography pairing, packaging material palette, 4-stage marketing funnel, and Instagram launch campaign architecture.',
    projectType: 'SELF-INITIATED CONCEPT PROJECT · Brand Identity & Launch Marketing',
    designBrief:
      'Craft an editorial beauty identity that avoids sterile clinical white templates in favor of warm sunlit apothecary glass and textured cream stocks.',
    targetAudience:
      'Skincare buyers aged 24–38 seeking purposeful multi-active formulations and restrained aesthetic packaging.',
    creativeConcept:
      '“Quiet Botanical Rituals” — pairing frosted amber glass textures, travertine limestone surfaces, and airy serif headlines.',
    colorPalette: [
      { name: 'Warm Apothecary Amber', hex: '#9A6332', usage: 'UV-protective glass bottle & warm refraction' },
      { name: 'Travertine Cream', hex: '#F3EAE0', usage: 'Carton stocks & editorial breathing room' },
      { name: 'Noir Burgundy', hex: '#3A1014', usage: 'Serif display ink & seal accents' },
      { name: 'Muted Brass', hex: '#A3713E', usage: 'Foil rim rules & ingredient indices' },
    ],
    typography: [
      {
        role: 'Wordmark & Editorial Headlines',
        family: 'Playfair Display',
        sample: 'AURANA · Botanical Glow Serum',
        styleNote: 'Wide-tracked capitals paired with soft italic sub-claims.',
      },
      {
        role: 'Ingredient Labels & Routine Steps',
        family: 'Montserrat',
        sample: 'STEP 02 · COLD-PRESSED SAFFRON & NIACINAMIDE',
        styleNote: 'Ultra-clean small packaging label readability.',
      },
    ],
    graphicDesignModule: {
      logoConstruction: 'Balanced serif wordmark paired with delicate double-arch crest motif.',
      brandGuidelines: 'Generous whitespace (45%+ clear zone) around primary bottle silhouette.',
      mockupApplications: ['Amber Dropper Bottle', 'Textured Outer Carton', '4:5 Instagram Routine Carousel'],
    },
    marketingFunnel: {
      personaName: 'Ritual-Focused Riya (28)',
      personaSummary: 'Buys slow skincare after reading ingredient breakdowns and observing real texture close-ups—skeptical of exaggerated beauty claims.',
      awareness: '15s ASMR texture Reel & sunlit travertine mood posts establishing tactile brand recall.',
      consideration: 'Ingredient-decode carousels answering “Why cold-pressed saffron?” and AM/PM layering order.',
      conversion: 'First-ritual starter kit landing block with clear ingredient glossary and usage guide.',
      retention: 'Day-14 & Day-30 routine check-in Story templates inviting community routine shares.',
    },
    resultsOutcomes:
      'Labeled transparently as a SELF-INITIATED CONCEPT PROJECT. Concept packaging photography renders placeholder mood wording (“AVENIR”); no client commission, dermatological trial data, or live sales are claimed.',
    keyLearnings: [
      'Luxury skincare trust rises when packaging copy prioritizes clear routine sequence over vague poetic adjectives.',
    ],
    perspectives: [
      {
        id: 'designer',
        tabLabel: 'The Designer',
        headline: 'Tactile Apothecary Minimalism',
        summary: 'Paired amber bottle warmth against limestone textures and high-contrast Playfair typography.',
        decisions: [
          'Substituted harsh clinical whites with parchment travertine tones.',
          'Documented clear label zone spacing ahead of final print vectorization.',
        ],
        deliverables: ['Visual Identity Moodboard', 'Packaging Material & Colour Spec'],
      },
      {
        id: 'marketer',
        tabLabel: 'The Marketer',
        headline: 'Ingredient Transparency Launch Funnel',
        summary: 'Structured awareness-to-retention touchpoints solving consumer skepticism around active skincare claims.',
        decisions: [
          'Built persona-driven routine carousels before direct product offers.',
          'Avoided unverified clinical percentage promises.',
        ],
        deliverables: ['4-Stage Beauty Launch Funnel', 'Buyer Persona Brief'],
      },
      {
        id: 'social-media',
        tabLabel: 'The Social Media Manager',
        headline: 'Texture-First Instagram Storytelling',
        summary: 'Planned sensory swatch Reels and saveable AM/PM routine guides anchored in calm visual cadence.',
        decisions: [
          'Alternated macro bottle compositions with educational ingredient index posts.',
          'Added Story Q&A hooks around sensitive skin compatibility.',
        ],
        deliverables: ['Instagram Pillar Plan', 'Routine Carousel Concept'],
      },
    ],
  },

  {
    id: 'brew-and-bite-cafe',
    slug: 'brew-and-bite-cafe',
    order: 11,
    // Temporarily unpublished — change publishStatus back to 'published' to restore BREW & BITE Concept
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',
    reviewFlag:
      'SELF-INITIATED CONCEPT PROJECT: Concept visual artwork features café cup branding “THE OAK & VINE / O&V”; bespoke Brew & Bite custom cups will replace placeholder artwork before live brand use.',

    title: 'BREW & BITE — Artisan Café & Community Concept',
    brandName: 'BREW & BITE Café',
    subtitle: 'Hospitality Branding · Local Social Strategy · Visual Storytelling',
    industry: 'Artisan Coffeehouse & Bakery',
    mediaType: 'Café Branding & Local Marketing Concept',
    shortDescription:
      'Self-initiated concept project envisioning a neighbourhood café identity anchored around warm hospitality, latte-hour community rituals, local SEO discovery, and Instagram Reel hooks.',
    primaryCategoryLabel: 'SELF-INITIATED CONCEPT PROJECT · Branding & Social Media Strategy',
    categories: [
      'Social Media Management',
      'Digital Marketing',
      'Branding & Art Direction',
      'Graphic Design',
    ],
    skills: ['Local Marketing', 'Content Creation Direction', 'Hospitality Branding', 'Campaign Planning'],
    role: 'Brand & Social Media Strategist (Self-Initiated Concept)',
    tools: ['Canva', 'Adobe Photoshop', 'Content Calendar Planning', 'Local Marketing Research'],
    yearLabel: 'SELF-INITIATED CONCEPT PROJECT',

    coverImageUrl: null,
    coverAssetFileName: 'brew_bite_cafe_1798264031020.jpg',
    coverArtworkKey: 'brew-bite-cafe',
    coverAlt:
      'Brew & Bite café concept flatlay showing warm ceramic cups, takeaway packaging and pastry hospitality atmosphere',
    aspectRatioHint: '4:3',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'brew-bite-packaging-mood',
        title: 'BREW & BITE Concept — Morning Pour & Hospitality Flatlay',
        caption:
          'Café ambience visual reference highlighting kraft sleeve textures and warm crema tones (cup artwork currently displays “THE OAK & VINE” mood text pending bespoke Brew & Bite mockups).',
        assetFileName: 'brew_bite_cafe_1798264031020.jpg',
        artworkKey: 'brew-bite-cafe',
        aspectRatio: '4:3',
      },
    ],

    overview:
      'SELF-INITIATED CONCEPT PROJECT: Local hospitality brand concept demonstrating how independent cafés drive repeat foot traffic through geo-tagged Reels, morning ritual storytelling, and cohesive cup/menu aesthetics.',
    brandIntroduction:
      'BREW & BITE imagines a warm sunlit neighbourhood espresso bar and bakehouse serving remote workers, students, and weekend brunch regulars.',
    projectType: 'SELF-INITIATED CONCEPT PROJECT · Hospitality & Local Social Strategy',
    targetAudience:
      'Remote professionals searching for quiet morning workspace cafés and weekend foodies hunting signature pour-overs & pastries.',
    creativeConcept:
      '“Your Third Place Before Noon” — leaning into warm roast browns, sunlit timber, and approachable neighbourhood conversation.',
    colorPalette: [
      { name: 'Roasted Espresso', hex: '#311B0E', usage: 'Primary wordmark ink & sleeve stamps' },
      { name: 'Oat Crema', hex: '#E7CBA4', usage: 'Paper pastry bags & warm menu cards' },
      { name: 'Terracotta Spice', hex: '#A3542A', usage: 'Seasonal brew specials & badges' },
      { name: 'Parchment Chalk', hex: '#FBF6EE', usage: 'High-readability Instagram quote tiles' },
    ],
    marketingFunnel: {
      personaName: 'Remote Creative Kabir (25)',
      personaSummary: 'Explores neighbourhood Instagram location tags every Friday to pick a reliable coffee-and-Wi-Fi spot with great pastry craft.',
      awareness: 'Local geo-tagged 9 AM espresso-pull Reels & sunlit seating corner tours.',
      consideration: 'Menu pairing guides (“Which roast matches your morning bake?”) & Stories showing power-outlet workspace friendliness.',
      conversion: 'Weekday morning coffee + croissant bundle Story CTA linking map directions.',
      retention: 'Community chalkboard prompt & tagged customer cup repost rituals.',
    },
    resultsOutcomes:
      'Presented honestly as a SELF-INITIATED CONCEPT PROJECT. Mood photography includes “THE OAK & VINE” sample cup branding; no restaurant footfall metrics or client claims are invented.',
    keyLearnings: [
      'Hospitality social content converts better when logistics (seating light, wifi vibe, signature pairing) accompany aesthetic pours.',
    ],
    perspectives: [
      {
        id: 'designer',
        tabLabel: 'The Designer',
        headline: 'Tactile Kraft & Espresso Materiality',
        summary: 'Defined warm stamp-ready typography and menu contrast designed around kraft paper and stoneware.',
        decisions: [
          'Kept cup stamp geometry simple for crisp single-ink rubber stamping.',
          'Paired warm terracotta highlights with dark roast espresso backgrounds.',
        ],
        deliverables: ['Café Colour & Typography System', 'Flatlay Art Direction Brief'],
      },
      {
        id: 'marketer',
        tabLabel: 'The Marketer',
        headline: 'Neighbourhood Foot-Traffic & Local Discovery Funnel',
        summary: 'Focused digital channels on high-intent local search terms, seating discovery, and morning pairing bundles.',
        decisions: [
          'Structured local SEO bio cues + map action prompts ahead of follower volume.',
          'Separated weekday workspace audience hooks from weekend brunch hooks.',
        ],
        deliverables: ['Local Discovery Funnel', 'Audience Persona & Pairing Strategy'],
      },
      {
        id: 'social-media',
        tabLabel: 'The Social Media Manager',
        headline: 'Ritual-Driven Reels & Story Polls',
        summary: 'Mapped weekly pour-over Reels, baker behind-the-scenes clips, and interactive roast-preference Stories.',
        decisions: [
          'Scheduled recurring morning timing cues (8:30 AM Story polls before commute).',
          'Encouraged organic user-generated check-ins via photogenic table corners.',
        ],
        deliverables: ['Weekly Café Content Pillars', 'Story Poll Engagement Prompts'],
      },
    ],
  },

  {
    id: 'meeoow-club',
    slug: 'meeoow-club',
    order: 11.5,
    publishStatus: 'published',
    featured: true,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Meeoow Club — Packaging & Motion Design',
    brandName: 'Meeoow Club',
    subtitle: 'Green-and-White Facial Mask Pouch & Wax Range Launch Motion Ad',
    industry: 'Skincare & Beauty Packaging',
    mediaType: '10 Mockups & 20s Motion Ad',
    projectTypeLabel: 'Packaging & Motion Design Case Study',
    contentFormat: '10 Packaging Mockups & 1 Vertical Motion Ad',
    platform: 'Print & Instagram',
    ctaLabel: 'View Case Study',
    shortDescription:
      'I designed a green-and-white facial mask pouch around the shape and colour of sliced aloe. Nine mockups show how the design looks in the studio and by the sea. A separate motion ad introduces the brand’s wax range.',
    primaryCategoryLabel: 'Graphic Design',
    categories: ['Graphic Design', 'Branding & Art Direction', 'Reels & Video Content'],
    skills: ['Packaging Design', 'Motion Design', 'Visual Identity', 'Art Direction'],
    role: 'Packaging Designer & Motion Art Director',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe After Effects', 'Figma'],
    yearLabel: 'Self-Initiated Concept Project',

    coverImageUrl: '/assets/aistudio/MOCKUP_1_15dfb08e.jpg',
    coverAlt: 'Meeoow Club skincare display on a stone pedestal with both pouches and leafy setting',
    coverArtworkKey: 'aurana-luxury',
    aspectRatioHint: '4:3',

    gallery: [
      {
        id: 'meeoow-1',
        title: 'Opening Showcase · Pedestal & Setting',
        caption: 'Meeoow Club facial mask pouches on stone pedestal.',
        assetFileName: 'MOCKUP_1_15dfb08e.jpg',
        aspectRatio: '4:3',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'A comprehensive packaging and motion design case study for Meeoow Club featuring 10 distinct packaging mockups of the Aloe Vera and Salicylic Acid Essence Facial Mask (25ml) across studio and coastal settings, paired with a 20-second Wax Range Launch motion ad.',
    resultsOutcomes:
      'Presented as a Self-Initiated Concept Project. Complete visual documentation of packaging design, ingredient typography, studio shadow studies, coastal context rendering, and motion launch sequence.',
  },

  {
    id: 'pranmaya-brand-identity',
    slug: 'pranmaya',
    order: 11.6,
    publishStatus: 'published',
    featured: true,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'PRANMAYA — Brand Identity & Garment Hang Tag',
    brandName: 'PRANMAYA',
    subtitle: 'Brand Identity & Garment Hang Tag',
    industry: 'Fashion & Garment Branding',
    mediaType: 'Brand Identity & Garment Hang Tag',
    projectTypeLabel: 'Brand Identity & Garment Hang Tag',
    contentFormat: 'Illustrated Logo Artwork & Two-Sided Garment Tag',
    platform: 'Print Design & Garment Packaging',
    ctaLabel: 'View Case Study',
    shortDescription:
      'An illustrated identity for a garment tag that carries the brand on one side and care instructions on the other.',
    primaryCategoryLabel: 'Graphic Design',
    categories: ['Graphic Design', 'Branding & Art Direction'],
    skills: ['Brand Identity', 'Print Design', 'Typography', 'Garment Tag Design'],
    role: 'Designed by Shagun Singhal',
    tools: ['Brand Identity', 'Print Design', 'Typography'],
    yearLabel: 'Brand Identity & Print Design',

    coverImageUrl: '/assets/pranmaya/pranmaya-logo.webp',
    coverAssetFileName: 'pranmaya-logo.webp',
    coverAlt:
      'PRANMAYA square logo artwork featuring an illustrated hand holding a flower bud above serif wordmark on warm sand',
    coverArtworkKey: 'aurana-luxury',
    aspectRatioHint: '1:1',

    gallery: [
      {
        id: 'pranmaya-logo-art',
        title: 'PRANMAYA Square Logo Artwork',
        caption:
          'An illustrated identity for a garment tag that carries the brand on one side and care instructions on the other.',
        imageUrl: '/assets/pranmaya/pranmaya-logo.webp',
        assetFileName: 'pranmaya-logo.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'pranmaya-tag-front-art',
        title: 'PRANMAYA Garment Hang Tag · Front',
        caption:
          'The pointed tag echoes the upward shape of the flower bud. Open space around the mark keeps the front simple.',
        imageUrl: '/assets/pranmaya/pranmaya-tag-front.webp',
        assetFileName: 'pranmaya-tag-front.webp',
        aspectRatio: '2:3',
      },
      {
        id: 'pranmaya-tag-back-art',
        title: 'PRANMAYA Garment Hang Tag · Reverse',
        caption:
          'Four line icons guide the eye down the tag, each paired with a short care heading.',
        imageUrl: '/assets/pranmaya/pranmaya-tag-back.webp',
        assetFileName: 'pranmaya-tag-back.webp',
        aspectRatio: '2:3',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'An illustrated identity for a garment tag that carries the brand on one side and care instructions on the other.',
    resultsOutcomes:
      'The finished set brings the PRANMAYA wordmark, illustrated emblem and two-sided garment tag together.',
  },

  {
    id: 'revora-brand-introduction-poster',
    slug: 'revora',
    order: 11.7,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'REVORA',
    brandName: 'REVORA',
    subtitle: 'Brand Introduction Poster',
    credit: 'Poster design by Shagun Singhal',
    industry: 'Luxury Branding & Digital Agency',
    mediaType: '4:5 Portrait Poster · 1080 × 1350 px',
    shortDescription: 'A single letter frames the story of a luxury branding agency.',
    primaryCategoryLabel: 'Graphic Design · Editorial Typography',
    categories: ['Graphic Design', 'Branding & Art Direction'],
    skills: ['Editorial Typography', 'Poster Layout', 'Visual Hierarchy'],
    role: 'Poster design by Shagun Singhal',
    tools: [],
    yearLabel: 'Brand Introduction Poster',

    coverImageUrl: '/assets/revora/revora-poster.webp',
    coverAssetFileName: 'revora-poster.webp',
    coverArtworkKey: 'aurana-luxury',
    coverAlt:
      'Revora poster with an oversized white R surrounding the agency introduction on a deep burgundy background.',
    aspectRatioHint: '4:5',
    ctaLabel: 'View Poster',

    gallery: [
      {
        id: 'revora-poster-art',
        title: 'REVORA — Brand Introduction Poster',
        caption: 'A single letter frames the story of a luxury branding agency.',
        imageUrl: '/assets/revora/revora-poster.webp',
        assetFileName: 'revora-poster.webp',
        aspectRatio: '4:5',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Introduce Revora and its services in a single portrait post, with a clear reading order from the first glance to the final line.',
    creativeConcept:
      'I used the R in Revora as the frame for the introduction. A break in the upright stroke makes space for the copy, while the long curved leg draws the eye towards the wordmark.',
    colorPalette: [
      { name: 'Deep Burgundy', hex: '#430103', usage: 'Poster background ground' },
      { name: 'White', hex: '#FFFFFF', usage: 'Oversized R frame, body copy and wordmark' },
    ],
  },

  {
    id: 'product-advertising-colour-light-texture',
    slug: 'product-advertising',
    order: 11.8,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Product Advertising',
    brandName: 'Product Advertising',
    subtitle: 'Colour, Light & Texture',
    credit: 'Social media ad design by Shagun Singhal',
    format: 'Three square ads · 1080 × 1080 px each',
    industry: 'Consumer & Lifestyle Advertising',
    mediaType: 'Three square ads · 1080 × 1080 px each',
    shortDescription:
      'How do you make a product stand out in a busy feed? I explored three ways to draw the eye. Colour sets the scene for Holi, sunlight frames a jar of soap, and texture brings a leather bag into focus.',
    primaryCategoryLabel: 'Graphic Design · Social Media Ads',
    categories: [
      'Graphic Design',
      'Digital Marketing',
      'Instagram Creatives',
      'Social Media Management',
    ],
    skills: [
      'Social Media Ad Design',
      'Visual Hierarchy',
      'Colour & Light Framing',
      'Product Typography',
    ],
    role: 'Social media ad design by Shagun Singhal',
    tools: [],
    yearLabel: 'Colour, Light & Texture',

    coverImageUrl: '/assets/product-ads/01-craft-vatika-holi.webp',
    coverAssetFileName: '01-craft-vatika-holi.webp',
    coverArtworkKey: 'pav-bhaji-cover',
    coverAlt:
      'Red Craft Vatika gulal box between bowls of coloured powder on a street during Holi.',
    aspectRatioHint: '1:1',
    ctaLabel: 'View designs',

    gallery: [
      {
        id: 'product-ad-01-colour',
        title: '01 Colour — Craft Vatika Holi Gulal',
        caption:
          'Red Craft Vatika gulal box between bowls of coloured powder on a street during Holi.',
        imageUrl: '/assets/product-ads/01-craft-vatika-holi.webp',
        assetFileName: '01-craft-vatika-holi.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'product-ad-02-light',
        title: '02 Light — Devi Ayurveda Black Moroccan Beldi Soap',
        caption:
          'Devi Ayurveda Black Moroccan Beldi Soap in a gold-lidded jar, surrounded by sunlit leaves and olives.',
        imageUrl: '/assets/product-ads/02-devi-ayurveda-soap.webp',
        assetFileName: '02-devi-ayurveda-soap.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'product-ad-03-texture',
        title: '03 Texture — Premium Leather Bags',
        caption:
          'Burgundy, brown and black leather work bags on a wooden desk beside a notebook and pen.',
        imageUrl: '/assets/product-ads/03-premium-leather-bags.webp',
        assetFileName: '03-premium-leather-bags.webp',
        aspectRatio: '1:1',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'How do you make a product stand out in a busy feed? I explored three ways to draw the eye. Colour sets the scene for Holi, sunlight frames a jar of soap, and texture brings a leather bag into focus.',
  },

  {
    id: 'snackezy-food-packaging-mockups',
    slug: 'snackezy',
    order: 11.91,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'SNACKEZY',
    brandName: 'SNACKEZY',
    subtitle: 'Food Packaging Mockups',
    credit: 'Packaging mockup series by Shagun Singhal',
    format: 'Brand mark & multi-format packaging mockups',
    industry: 'Food & Snack Packaging',
    mediaType: 'Brand Mark & Packaging Mockup Series',
    shortDescription:
      'One bite-shaped mark across a yogurt cup, two snack pouches and a biscuit wrapper.',
    primaryCategoryLabel: 'Packaging Design · Brand Applications',
    categories: ['Graphic Design', 'Branding & Art Direction'],
    skills: ['Packaging Design', 'Brand Applications', 'Mockup Presentation', 'Visual Consistency'],
    role: 'Packaging mockup series by Shagun Singhal',
    tools: [],
    yearLabel: 'Packaging Design · Brand Applications',

    coverImageUrl: '/assets/snackezy/snackezy-yogurt-angled.webp',
    coverAssetFileName: 'snackezy-yogurt-angled.webp',
    coverArtworkKey: 'aurana-luxury',
    coverAlt:
      'Tilted SNACKEZY strawberry yogurt cup mockup showing the pink bite-shaped mark on both the lid and cup wrap.',
    aspectRatioHint: '4:3',
    ctaLabel: 'View Case Study',

    gallery: [
      {
        id: 'snackezy-logo-art',
        title: 'SNACKEZY Brand Mark',
        caption: 'Circular pink bite-shaped mark paired with a half-bitten biscuit emblem.',
        imageUrl: '/assets/snackezy/snackezy-logo.webp',
        assetFileName: 'snackezy-logo.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'snackezy-yogurt-front-art',
        title: 'Yogurt Cup — Front View',
        caption: 'Strawberry wrap paired with the pink bite mark on the cup face.',
        imageUrl: '/assets/snackezy/snackezy-yogurt-front.webp',
        assetFileName: 'snackezy-yogurt-front.webp',
        aspectRatio: '4:3',
      },
      {
        id: 'snackezy-yogurt-lid-art',
        title: 'Yogurt Cup — Lid View',
        caption: 'Top lid application scaling the circular bite mark across the foil seal.',
        imageUrl: '/assets/snackezy/snackezy-yogurt-lid.webp',
        assetFileName: 'snackezy-yogurt-lid.webp',
        aspectRatio: '4:3',
      },
      {
        id: 'snackezy-yogurt-angled-art',
        title: 'Yogurt Cup — Angled View',
        caption: 'Angled mockup connecting the lid emblem to the front cup label.',
        imageUrl: '/assets/snackezy/snackezy-yogurt-angled.webp',
        assetFileName: 'snackezy-yogurt-angled.webp',
        aspectRatio: '4:3',
      },
      {
        id: 'snackezy-chips-art',
        title: 'Chips Pouch Mockup',
        caption: 'The pink circle mark applied above script packaging typography on a chips pouch.',
        imageUrl: '/assets/snackezy/snackezy-chips.webp',
        assetFileName: 'snackezy-chips.webp',
        aspectRatio: '1:1',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'How can a snack brand stay recognisable when the shape of the pack changes? The pink circle carries the bite motif from the cup lid to the pouches and wrapper. Strawberries wrap around the white yogurt cup, while the same mark stands out against the blue namkeen pouch. On the clear biscuit wrapper, the biscuit itself becomes the background.',
  },

  {
    id: 'veda-treat-website-launch-visuals',
    slug: 'veda-treat',
    order: 11.92,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Collaborative Agency Work',
    creditOrigin: 'Collaborative Agency Work',

    title: 'VEDA TREAT',
    brandName: 'Veda Treat',
    subtitle: 'Website Launch Visuals',
    credit: 'Website by Unixo Digital · Launch graphics and mockup presentation by Shagun Singhal',
    format: '3 Device Mockups · 5-Slide Launch Carousel · 5-Page PDF',
    industry: 'Ayurvedic Wellness · Digital Campaigns',
    mediaType: '3 Laptop Mockups · 5-Slide Launch Carousel',
    shortDescription:
      'A website launch told through three laptop mockups and a five-slide social carousel.',
    primaryCategoryLabel: 'Digital Campaigns · Device Mockups',
    categories: [
      'Graphic Design',
      'Digital Marketing',
      'Instagram Creatives',
      'Social Media Management',
    ],
    skills: ['Digital Campaigns', 'Device Mockups', 'Launch Carousel Design', 'Visual Storytelling'],
    role: 'Launch graphics and mockup presentation',
    tools: [],
    yearLabel: 'Digital Campaigns · Device Mockups',

    coverImageUrl: '/assets/vedatreat/vedatreat-steps.webp',
    coverAssetFileName: 'vedatreat-steps.webp',
    coverArtworkKey: 'lyef-wellness',
    coverAlt:
      'Laptop displaying the green and cream Veda Treat homepage resting on sunlit stone steps.',
    aspectRatioHint: '4:3',
    ctaLabel: 'View Case Study',

    gallery: [
      {
        id: 'vedatreat-steps-art',
        title: 'Sunlit Steps Mockup',
        caption: 'Sunlit steps bring out the laptop silhouette with the green and cream homepage.',
        imageUrl: '/assets/vedatreat/vedatreat-steps.webp',
        assetFileName: 'vedatreat-steps.webp',
        aspectRatio: '4:3',
      },
      {
        id: 'vedatreat-living-room-art',
        title: 'Living Room Mockup',
        caption: 'The living room table gives the screen a familiar everyday scale.',
        imageUrl: '/assets/vedatreat/vedatreat-living-room.webp',
        assetFileName: 'vedatreat-living-room.webp',
        aspectRatio: '4:3',
      },
      {
        id: 'vedatreat-floating-art',
        title: 'Floating Laptops Mockup',
        caption: 'Two floating white laptops show two parts of the page at once.',
        imageUrl: '/assets/vedatreat/vedatreat-floating.webp',
        assetFileName: 'vedatreat-floating.webp',
        aspectRatio: '16:9',
      },
      {
        id: 'vedatreat-slide-01-art',
        title: 'Launch Carousel Slide 01 — Cover',
        caption: 'Cover slide with both logos and the laptop on the sunlit steps.',
        imageUrl: '/assets/vedatreat/vedatreat-slide-01.webp',
        assetFileName: 'vedatreat-slide-01.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'vedatreat-slide-02-art',
        title: 'Launch Carousel Slide 02 — Launch Announcement',
        caption: 'Launch announcement slide reading Experience innovation! Vedatreat.com is live, crafted by Unixo Digital.',
        imageUrl: '/assets/vedatreat/vedatreat-slide-02.webp',
        assetFileName: 'vedatreat-slide-02.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'vedatreat-slide-03-art',
        title: 'Launch Carousel Slide 03 — Living Room',
        caption: 'Laptop in the living room reading Elevate your digital presence Vedatreat.com by Unixo Digital is here!',
        imageUrl: '/assets/vedatreat/vedatreat-slide-03.webp',
        assetFileName: 'vedatreat-slide-03.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'vedatreat-slide-04-art',
        title: 'Launch Carousel Slide 04 — Laptop and Tablet',
        caption: 'Laptop and tablet together reading Innovation unleashed! Vedatreat.com is live, thanks to Unixo Digital!',
        imageUrl: '/assets/vedatreat/vedatreat-slide-04.webp',
        assetFileName: 'vedatreat-slide-04.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'vedatreat-slide-05-art',
        title: 'Launch Carousel Slide 05 — Closing Slide',
        caption: 'Floating laptops and closing message reading Unixo Digital presents Vedatreat.com – where creativity meets functionality!',
        imageUrl: '/assets/vedatreat/vedatreat-slide-05.webp',
        assetFileName: 'vedatreat-slide-05.webp',
        aspectRatio: '1:1',
      },
    ],

    pdfDocuments: [
      {
        title: 'Launch Carousel Deck (5 pages)',
        summary: 'Complete 5-page square launch presentation PDF for Vedatreat.com.',
        assetFileName: 'vedatreat-launch.pdf',
        url: '/assets/vedatreat/vedatreat-launch.pdf',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'Website by Unixo Digital. Portfolio contribution shown here — launch graphics and mockup presentation. The green and cream homepage stays consistent as the scene changes. Sunlit steps bring out the laptop silhouette, the living room gives the screen a familiar scale, and the floating laptops show two parts of the page at once.',
  },

  {
    id: 'house-of-aks-lustrous-legacy',
    slug: 'house-of-aks',
    order: 11.93,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Collaborative Agency Work',
    creditOrigin: 'Collaborative Agency Work',

    title: 'HOUSE OF AKS',
    brandName: 'House of Aks',
    subtitle: 'Lustrous Legacy',
    credit: 'Banner design & typography layout by Shagun Singhal',
    format: 'Two 1280 × 800 banner treatments (8:5)',
    industry: 'Ethnic Wear · Fashion Advertising',
    mediaType: '2 Campaign Banner Treatments · 1280 × 800 px',
    shortDescription:
      'Two treatments of a Banarasi silk banner, with and without campaign copy.',
    primaryCategoryLabel: 'Fashion Advertising · Banner Design',
    categories: ['Graphic Design', 'Branding & Art Direction', 'Digital Marketing'],
    skills: ['Fashion Advertising', 'Banner Design', 'Campaign Typography', 'Visual Hierarchy'],
    role: 'Banner design and typography layout',
    tools: [],
    yearLabel: 'Fashion Advertising · Banner Design',

    coverImageUrl: '/assets/house-of-aks/aks-lustrous-legacy.webp',
    coverAssetFileName: 'aks-lustrous-legacy.webp',
    coverArtworkKey: 'aurelle-fashion',
    coverAlt:
      'House of Aks Lustrous Legacy banner featuring women draped in rose and gold Banarasi silk sarees with rose display headline.',
    aspectRatioHint: '16:10',
    ctaLabel: 'View Case Study',

    gallery: [
      {
        id: 'aks-lustrous-legacy-art',
        title: 'Campaign Layout — With Copy (Lustrous Legacy)',
        caption:
          'Lustrous Legacy banner pairing the House of Aks mark with rose display typography and smaller white copy above the seated figure.',
        imageUrl: '/assets/house-of-aks/aks-lustrous-legacy.webp',
        assetFileName: 'aks-lustrous-legacy.webp',
        aspectRatio: '16:10',
      },
      {
        id: 'aks-image-led-art',
        title: 'Image-Led Layout — Without Copy',
        caption:
          'Clean image-led composition retaining the warm umber studio ground, models in silk sarees, and the House of Aks logo.',
        imageUrl: '/assets/house-of-aks/aks-image-led.webp',
        assetFileName: 'aks-image-led.webp',
        aspectRatio: '16:10',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: null,
      figmaUrl: null,
    },

    overview:
      'The open space between the standing figures gives the headline a natural home. The rose lettering picks up the colour of the sarees, and the smaller line of white type sits above the seated figure.',
  },

  {
    id: 'tell-a-tale-food-collection',
    slug: 'tell-a-tale-food',
    order: 11.94,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Collaborative Agency Work',
    creditOrigin: 'Collaborative Agency Work',

    title: 'Tell-a-Tale Studios — Food & Carousel Design',
    brandName: 'Tell-a-Tale Studios',
    subtitle: '01 Food · Square feed posts & 2×3 portrait carousel cover',
    credit: 'Tell-a-Tale Studios & Standalone Carousel Cover',
    format: 'Square feed posts · 2×3 Portrait carousel cover',
    industry: 'Food & Culinary Social Media',
    mediaType: 'Social Media Posts & Carousel Cover',
    shortDescription:
      'Kebabs with green chutney, Indian thali, and a standalone Pav Bhaji portrait carousel cover curated under Food.',
    primaryCategoryLabel: 'Social Media Design & Motion · 01 Food',
    categories: ['Graphic Design', 'Social Media Management', 'Instagram Creatives'],
    skills: ['Social Media Design', 'Food Visual Hierarchy', 'Carousel Cover Design'],
    role: 'Visual & Social Media Designer',
    tools: [],
    yearLabel: 'Social Media Design & Motion',

    coverImageUrl: '/assets/social-motion/tell-a-tale-kebabs.webp',
    coverAssetFileName: 'tell-a-tale-kebabs.webp',
    coverArtworkKey: 'pav-bhaji-cover',
    coverAlt:
      'Kebabs with green chutney square feed post for Tell-a-Tale Studios showing spiced kebabs against dark wood.',
    aspectRatioHint: '1:1',
    ctaLabel: 'View Food Series',

    gallery: [
      {
        id: 'tell-a-tale-kebabs-item',
        title: 'Kebabs with green chutney',
        caption:
          'Square feed post · White serif lettering opens the line, and a handwritten yellow phrase finishes it against the dark wood.',
        imageUrl: '/assets/social-motion/tell-a-tale-kebabs.webp',
        assetFileName: 'tell-a-tale-kebabs.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'tell-a-tale-thali-item',
        title: 'Indian thali',
        caption:
          'Square feed post · Terracotta bowls and folded flatbread frame the meal. The arrows visible in this artwork are part of the image.',
        imageUrl: '/assets/social-motion/tell-a-tale-thali.webp',
        assetFileName: 'tell-a-tale-thali.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'pav-bhaji-cover-item',
        title: 'Pav Bhaji — Portrait carousel cover, 2×3',
        caption: 'Standalone design (2×3 portrait carousel cover).',
        imageUrl: '/assets/social-motion/pav-bhaji-cover.webp',
        assetFileName: 'pav-bhaji-cover.webp',
        aspectRatio: '2:3',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'Food social media designs for Tell-a-Tale Studios paired with a standalone 2×3 portrait Pav Bhaji carousel cover comparing headline-first and dish-first framing.',
  },

  {
    id: 'interiors-social-designs-collection',
    slug: 'interiors-social-designs',
    order: 11.96,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Interiors — Retail Promotion & Instagram Mockup',
    brandName: 'Interiors Collection',
    subtitle: '03 Interiors · Two independent social media designs',
    credit: 'Social media visual design by Shagun Singhal',
    format: 'Square retail promotion · Uncropped Instagram mockup',
    industry: 'Interiors & Living Spaces',
    mediaType: 'Two Independent Interior Designs',
    shortDescription:
      'Two independent interior social media designs: Modern Furniture Sale square promotion and a complete GoodHomes Instagram post mockup.',
    primaryCategoryLabel: 'Social Media Design & Motion · 03 Interiors',
    categories: ['Graphic Design', 'Social Media Management', 'Instagram Creatives'],
    skills: ['Retail Promotion Layout', 'Collage Composition', 'Instagram Mockup Design'],
    role: 'Visual & Social Media Designer',
    tools: [],
    yearLabel: 'Social Media Design & Motion',

    coverImageUrl: '/assets/social-motion/modern-furniture-sale.webp',
    coverAssetFileName: 'modern-furniture-sale.webp',
    coverArtworkKey: 'zero-wood-homes',
    coverAlt:
      'Modern Furniture Sale square retail promotion framing the offer over a neutral velvet sofa.',
    aspectRatioHint: '1:1',
    ctaLabel: 'View Designs',

    gallery: [
      {
        id: 'modern-furniture-sale-item',
        title: 'Modern Furniture Sale',
        caption: 'Square retail promotion · A fine border frames the offer over a neutral sofa.',
        imageUrl: '/assets/social-motion/modern-furniture-sale.webp',
        assetFileName: 'modern-furniture-sale.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'goodhomes-mockup-item',
        title: 'GoodHomes',
        caption:
          'Instagram post mockup · A warm collage brings a home bar, dining area and bedroom into one composition.',
        imageUrl: '/assets/social-motion/goodhomes-mockup.webp',
        assetFileName: 'goodhomes-mockup.webp',
        aspectRatio: '3:4',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'Two independent interior compositions: Modern Furniture Sale (square retail offer layout) and a full GoodHomes Instagram post mockup frame.',
  },

  {
    id: 'campus-jecrc-motion-collection',
    slug: 'campus-jecrc-motion',
    order: 11.97,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'JECRC University & JU Makerspace Club — Poster & Motion',
    brandName: 'JECRC University · JU Makerspace Club',
    subtitle: '04 Campus · Maker-X Bootcamp poster & two 9:16 vertical festival videos',
    credit: 'JECRC University & JU Makerspace Club',
    format: '1:1 Poster · Two 9:16 Vertical Motion Videos',
    industry: 'Campus Technical Club & University Greetings',
    mediaType: 'Poster & Vertical Motion Greetings (9:16)',
    shortDescription:
      'Maker-X Bootcamp robotics workshop poster paired with two vertical festival greetings: Gandhi Jayanti (5s, silent) and Happy Dussehra (11.6s, with audio).',
    primaryCategoryLabel: 'Social Media Design & Motion · 04 Campus & Reels',
    categories: [
      'Graphic Design',
      'Social Media Management',
      'Instagram Creatives',
      'Reels & Video Content',
    ],
    skills: ['Poster Design', 'Vertical Motion Greetings', 'Campus Visual Identity'],
    role: 'Poster & Motion Designer',
    tools: [],
    yearLabel: 'Social Media Design & Motion',

    coverImageUrl: '/assets/social-motion/maker-x-bootcamp.webp',
    coverAssetFileName: 'maker-x-bootcamp.webp',
    coverArtworkKey: 'campus-pulse-ai',
    coverAlt:
      'Maker-X Bootcamp robotics workshop poster featuring cobalt blue and yellow paint strokes, robots, and JECRC University and JU Makerspace Club emblems.',
    aspectRatioHint: '1:1',
    ctaLabel: 'Open Campus & Reels',

    gallery: [
      {
        id: 'maker-x-bootcamp-item',
        title: 'Maker-X Bootcamp',
        caption:
          'Robotics workshop poster · Blue and yellow brush strokes frame the robots and the event details.',
        imageUrl: '/assets/social-motion/maker-x-bootcamp.webp',
        assetFileName: 'maker-x-bootcamp.webp',
        aspectRatio: '1:1',
      },
      {
        id: 'gandhi-jayanti-poster-item',
        title: 'Gandhi Jayanti — 5 seconds, vertical, silent',
        caption:
          'An illustrated walk toward a monument with a message about truth and peace.',
        imageUrl: '/assets/social-motion/gandhi-jayanti-poster.webp',
        assetFileName: 'gandhi-jayanti-poster.webp',
        aspectRatio: '9:16',
      },
      {
        id: 'dussehra-poster-item',
        title: 'Happy Dussehra — 11.6 seconds, vertical, with audio',
        caption: 'A red and orange composition reveals an archer silhouette.',
        imageUrl: '/assets/social-motion/dussehra-poster.webp',
        assetFileName: 'dussehra-poster.webp',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'Campus visual design and vertical greetings for JECRC University and JU Makerspace Club, uniting the past Maker-X Bootcamp poster with the Gandhi Jayanti and Happy Dussehra 9:16 motion reels.',
  },

  {
    id: 'the-world-speaks-more-than-english',
    slug: 'the-world-speaks-more-than-english',
    order: 11.981,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'The World Speaks More Than English',
    brandName: 'Educational Carousel',
    subtitle: 'Six-slide educational carousel · Social Media Design',
    format: 'Six portrait slides (1350 × 1688 px) · PDF source',
    industry: 'Education & Foreign Languages',
    mediaType: 'Educational Carousel (6 Slides)',
    shortDescription:
      'What can one word express that takes a whole sentence to explain? This six-slide carousel uses numbered cards, a soft lilac gradient and bold serif headings to introduce expressions from three languages.',
    primaryCategoryLabel: 'Social Media Design · Educational Carousel',
    categories: ['Social Media Management', 'Graphic Design', 'Instagram Creatives'],
    skills: ['Carousel Storytelling', 'Editorial Typography', 'Card Hierarchy'],
    role: 'Social Media & Visual Designer',
    tools: [],
    yearLabel: 'Educational Carousel',

    coverImageUrl: '/assets/media/previews/languages-01.jpg',
    coverAssetFileName: 'languages-01.jpg',
    coverArtworkKey: 'portfolio-hero',
    coverAlt:
      'Slide 1 of 6: White framed card on a soft lilac gradient asking “What if the words you know aren’t enough to feel everything the world has to say?” above a rounded badge reading “WORLD’S TOP 3 SECRETS”.',
    aspectRatioHint: '4:5',
    ctaLabel: 'View carousel',

    gallery: [
      {
        id: 'languages-slide-01',
        title: 'Slide 1 — Opening question',
        caption: 'Opening hook over a soft lilac gradient.',
        imageUrl: '/assets/media/previews/languages-01.jpg',
        assetFileName: 'languages-01.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'languages-slide-02',
        title: 'Slide 2 — Card 01 Introduction',
        caption: 'The World Speaks More Than English.',
        imageUrl: '/assets/media/previews/languages-02.jpg',
        assetFileName: 'languages-02.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'languages-slide-03',
        title: 'Slide 3 — Card 02 L’esprit d’escalier',
        caption: 'French expression introduced with serif heading.',
        imageUrl: '/assets/media/previews/languages-03.jpg',
        assetFileName: 'languages-03.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'languages-slide-04',
        title: 'Slide 4 — Card 03 Komorebi',
        caption: 'Japanese expression for sunlight filtering through leaves.',
        imageUrl: '/assets/media/previews/languages-04.jpg',
        assetFileName: 'languages-04.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'languages-slide-05',
        title: 'Slide 5 — Card 04 Fernweh',
        caption: 'German card in the numbered lilac series.',
        imageUrl: '/assets/media/previews/languages-05.jpg',
        assetFileName: 'languages-05.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'languages-slide-06',
        title: 'Slide 6 — Card 05 Closing invitation',
        caption: 'Final invitation to the Centre for Foreign Languages.',
        imageUrl: '/assets/media/previews/languages-06.jpg',
        assetFileName: 'languages-06.jpg',
        aspectRatio: '4:5',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'What can one word express that takes a whole sentence to explain? This six-slide carousel uses numbered cards, a soft lilac gradient and bold serif headings to introduce expressions from three languages.',
  },

  {
    id: 'spa-and-wellness-trifold-brochure',
    slug: 'spa-and-wellness-trifold-brochure',
    order: 11.982,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Spa & Wellness',
    brandName: 'Spa & Wellness Brochure',
    subtitle: 'Tri-fold brochure · Six panels across two landscape sheets',
    format: 'Two landscape tri-fold sheets (11 × 8.5 in) · PDF source',
    industry: 'Hospitality & Wellness Print Design',
    mediaType: 'Tri-fold Brochure (2 Sheets)',
    shortDescription:
      'Candlelit photography, curved panels and warm browns set a quiet tone. Six panels guide the reader from the spa introduction to treatments and reservation details.',
    primaryCategoryLabel: 'Graphic Design · Tri-fold Brochure',
    categories: ['Graphic Design'],
    skills: ['Print Layout', 'Tri-fold Panel Flow', 'Typography & Imagery'],
    role: 'Graphic & Print Designer',
    tools: [],
    yearLabel: 'Tri-fold Brochure',

    coverImageUrl: '/assets/media/previews/spa-01.jpg',
    coverAssetFileName: 'spa-01.jpg',
    coverArtworkKey: 'portfolio-hero',
    coverAlt:
      'Complete outside tri-fold brochure sheet showing three landscape panels with candlelit bath imagery, herbal poultices, massage and facial highlights, spa introduction, QR code, and front cover panel.',
    aspectRatioHint: '4:3',
    ctaLabel: 'Explore brochure',

    gallery: [
      {
        id: 'spa-sheet-outside',
        title: 'Sheet 1 — Outside (3 panels)',
        caption: 'Complete outside tri-fold sheet preserved intact.',
        imageUrl: '/assets/media/previews/spa-01.jpg',
        assetFileName: 'spa-01.jpg',
        aspectRatio: '4:3',
      },
      {
        id: 'spa-sheet-inside',
        title: 'Sheet 2 — Inside (3 panels)',
        caption: 'Complete inside tri-fold sheet preserved intact.',
        imageUrl: '/assets/media/previews/spa-02.jpg',
        assetFileName: 'spa-02.jpg',
        aspectRatio: '4:3',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'Candlelit photography, curved panels and warm browns set a quiet tone. Six panels guide the reader from the spa introduction to treatments and reservation details.',
  },

  {
    id: 'frosted-edge-march-2025',
    slug: 'frosted-edge-march-2025',
    order: 11.983,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Frosted Edge | March 2025',
    brandName: 'Frosted Edge',
    subtitle: 'Food magazine issue · 12 PDF views (covers & wide spreads)',
    format: '2 portrait covers & 10 wide two-page spreads · PDF source',
    industry: 'Food Editorial & Print Design',
    mediaType: 'Food Magazine (12 Views)',
    shortDescription:
      'A waffle cover opens this dessert issue. Inside, full-page photographs sit beside colour-coded recipe columns that separate ingredients from method.',
    primaryCategoryLabel: 'Graphic Design · Food Magazine',
    categories: ['Graphic Design'],
    skills: ['Editorial Layout', 'Magazine Spreads', 'Colour-Coded Columns'],
    role: 'Editorial & Graphic Designer',
    tools: [],
    yearLabel: 'March 2025',

    coverImageUrl: '/assets/media/previews/frosted-edge-01.jpg',
    coverAssetFileName: 'frosted-edge-01.jpg',
    coverArtworkKey: 'pav-bhaji-cover',
    coverAlt:
      'Frosted Edge March 2025 portrait front cover featuring a stack of syrup-drizzled waffles with fresh raspberries and strawberries.',
    aspectRatioHint: '4:5',
    ctaLabel: 'Browse magazine',

    gallery: [
      {
        id: 'frosted-view-01',
        title: 'View 1 — Front cover',
        caption: 'Portrait waffle cover.',
        imageUrl: '/assets/media/previews/frosted-edge-01.jpg',
        assetFileName: 'frosted-edge-01.jpg',
        aspectRatio: '3:4',
      },
      {
        id: 'frosted-view-02',
        title: 'View 2 — Table of Contents',
        caption: 'Wide two-page Contents spread.',
        imageUrl: '/assets/media/previews/frosted-edge-02.jpg',
        assetFileName: 'frosted-edge-02.jpg',
        aspectRatio: '16:10',
      },
      {
        id: 'frosted-view-04',
        title: 'View 4 — Coffee & Walnut Cake',
        caption: 'Wide two-page recipe spread with colour-coded columns.',
        imageUrl: '/assets/media/previews/frosted-edge-04.jpg',
        assetFileName: 'frosted-edge-04.jpg',
        aspectRatio: '16:10',
      },
      {
        id: 'frosted-view-12',
        title: 'View 12 — Back cover',
        caption: 'Portrait blueberry cheesecake back cover.',
        imageUrl: '/assets/media/previews/frosted-edge-12.jpg',
        assetFileName: 'frosted-edge-12.jpg',
        aspectRatio: '3:4',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'A waffle cover opens this dessert issue. Inside, full-page photographs sit beside colour-coded recipe columns that separate ingredients from method.',
  },

  {
    id: 'maaza-mango-in-motion',
    slug: 'maaza-mango-in-motion',
    order: 11.984,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Maaza | Mango in Motion',
    brandName: 'Maaza (Concept Study)',
    subtitle: 'Product ad concept · 8-second vertical 9:16 spot with audio',
    format: 'Vertical video (1080 × 1920 px, ~8s, original audio)',
    industry: 'Beverage Motion Design Concept',
    mediaType: 'Product Ad Concept (9:16)',
    shortDescription:
      'A yellow sunburst draws the eye to a ring of mangoes. The eight-second spot moves from the fruit to a bottle reveal against oversized red lettering.',
    primaryCategoryLabel: 'Reels & Video Content · Product Ad Concept',
    categories: ['Reels & Video Content', 'Graphic Design'],
    skills: ['Motion Design', 'Product Reveal Pacing', 'Vertical Video Framing'],
    role: 'Motion & Visual Concept Designer',
    tools: [],
    yearLabel: 'Product Ad Concept',

    coverImageUrl: '/assets/media/previews/maaza-poster.jpg',
    coverAssetFileName: 'maaza-poster.jpg',
    coverArtworkKey: 'portfolio-hero',
    coverAlt:
      'Vertical 9:16 Maaza product ad concept poster showing chilled mango drink bottles revealed in front of oversized red lettering on a sunlit yellow backdrop.',
    aspectRatioHint: '4:5',
    ctaLabel: 'Play ad',

    gallery: [
      {
        id: 'maaza-poster-frame',
        title: 'Product reveal frame (near 7.1s)',
        caption: 'Poster frame from the 8-second vertical product ad concept.',
        imageUrl: '/assets/media/previews/maaza-poster.jpg',
        assetFileName: 'maaza-poster.jpg',
        aspectRatio: '9:16',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'A yellow sunburst draws the eye to a ring of mangoes. The eight-second spot moves from the fruit to a bottle reveal against oversized red lettering.',
  },

  {
    id: 'adobe-illustrator-portfolio',
    slug: 'adobe-illustrator-portfolio',
    order: 11.985,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Adobe Illustrator Portfolio',
    brandName: 'Adobe Illustrator',
    subtitle: 'Vector Illustration & Packaging · 16-page PDF portfolio',
    format: '16 landscape pages (1440 × 810 pt) · Original PDF',
    industry: 'Vector Illustration, Print & Packaging Design',
    mediaType: 'PDF Portfolio (16 Pages)',
    shortDescription:
      'Vector stickers, product danglers, Haldi ceremony invitations, gradient mesh art, digital inking, line art, character infographics and Serene Glow packaging designs across 16 pages.',
    primaryCategoryLabel: 'Graphic Design · Vector Illustration & Packaging',
    categories: ['Graphic Design'],
    skills: ['Vector Illustration', 'Digital Inking', 'Line Art', 'Infographics', 'Packaging Design'],
    role: 'Graphic & Vector Illustrator',
    tools: ['Adobe Illustrator'],
    yearLabel: '16 Pages',

    coverImageUrl: '/assets/portfolios/previews/illustrator/page-01.jpg',
    coverAssetFileName: 'page-01.jpg',
    coverArtworkKey: 'portfolio-hero',
    coverAlt:
      'Adobe Illustrator Portfolio cover featuring deep blue and teal marbled fluid artwork with translucent horizontal title band.',
    aspectRatioHint: '4:3',
    ctaLabel: 'View Illustrator Portfolio',

    gallery: [
      {
        id: 'illustrator-page-01',
        title: 'Page 1 — Cover',
        caption: 'Adobe Illustrator Portfolio cover.',
        imageUrl: '/assets/portfolios/previews/illustrator/page-01.jpg',
        assetFileName: 'page-01.jpg',
        aspectRatio: '16:9',
      },
      {
        id: 'illustrator-page-06',
        title: 'Page 6 — Digital Inking (Mandala Owl)',
        caption: 'Detailed mandala owl vector digital inking.',
        imageUrl: '/assets/portfolios/previews/illustrator/page-06.jpg',
        assetFileName: 'page-06.jpg',
        aspectRatio: '16:9',
      },
      {
        id: 'illustrator-page-11',
        title: 'Page 11 — Packaging Dieline (Serene Glow)',
        caption: 'Flat packaging carton dieline design.',
        imageUrl: '/assets/portfolios/previews/illustrator/page-11.jpg',
        assetFileName: 'page-11.jpg',
        aspectRatio: '16:9',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'A 16-page vector design showcase spanning character stickers, retail danglers, Haldi ceremony invitations, gradient mesh product art, digital inking, continuous line art, character infographics, and Serene Glow packaging dielines with mockups.',
  },

  {
    id: 'nugget-jewels-coreldraw-portfolio',
    slug: 'nugget-jewels-coreldraw-portfolio',
    order: 11.988,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Client & Brand Portfolio',
    creditOrigin: 'Original Work',

    title: 'Nugget Jewels – Branding & Visual Identity',
    brandName: 'Nugget Jewels',
    subtitle: 'Brand Identity & Print Design · 52-page CorelDRAW portfolio',
    format: '52 A4 landscape pages (842 × 595 pt) · Original PDF',
    industry: 'Jewellery Branding, Print Collateral & Digital Marketing',
    mediaType: 'PDF Portfolio (52 Pages)',
    shortDescription:
      'A jewellery branding and visual identity portfolio showcasing logo variations, colour palette, typography, business stationery, brochures, posters, table tents, billboards, web layouts and social creatives across 52 pages.',
    primaryCategoryLabel: 'Graphic Design · Branding & Visual Identity',
    categories: ['Graphic Design'],
    skills: [
      'Brand Identity',
      'Logo Variations',
      'Stationery Design',
      'Print Collateral',
      'Advertising & Billboards',
      'Digital & Social Design',
    ],
    role: 'Brand Identity & Print Designer',
    tools: ['CorelDRAW'],
    yearLabel: '52 Pages',

    coverImageUrl: '/assets/portfolios/coreldraw/page-25.jpg',
    coverAssetFileName: 'page-25.jpg',
    coverArtworkKey: 'portfolio-hero',
    coverAlt:
      'Complete stationery suite for Nugget Jewels featuring letterhead, five logo colourway variations, envelope, business cards, paperclips, and branded pens.',
    aspectRatioHint: '4:3',
    ctaLabel: 'View Portfolio',

    gallery: [
      {
        id: 'coreldraw-page-25',
        title: 'Page 25 — Complete Stationery Set',
        caption: 'Unified Nugget Jewels stationery suite.',
        imageUrl: '/assets/portfolios/coreldraw/page-25.jpg',
        assetFileName: 'page-25.jpg',
        aspectRatio: '4:3',
      },
      {
        id: 'coreldraw-page-01',
        title: 'Page 1 — Portfolio Cover',
        caption: 'CorelDRAW portfolio cover for Shagun Singhal.',
        imageUrl: '/assets/portfolios/coreldraw/page-01.jpg',
        assetFileName: 'page-01.jpg',
        aspectRatio: '4:3',
      },
      {
        id: 'coreldraw-page-49',
        title: 'Page 49 — Highway Billboard Mockup',
        caption: 'Outdoor billboard advertising installation for Nugget Jewels.',
        imageUrl: '/assets/portfolios/coreldraw/page-49.jpg',
        assetFileName: 'page-49.jpg',
        aspectRatio: '4:3',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'Nugget Jewels is a jewellery branding and visual identity project exploring the relationship between elegance, creativity and consistent brand communication across logo development, colour palette, typography, stationery, print advertising, and digital marketing applications.',
  },

  {
    id: 'adobe-photoshop-portfolio',
    slug: 'adobe-photoshop-portfolio',
    order: 11.989,
    publishStatus: 'published',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'Adobe Photoshop – Creative Advertising & Digital Design',
    brandName: 'Adobe Photoshop',
    subtitle: 'Digital Advertising & Visual Communication · 21-page portfolio',
    format: '21 landscape pages (1403 × 1123 px · 5:4) · Original PDF',
    industry: 'Advertising, Print Media & Digital Marketing Creatives',
    mediaType: 'PDF Portfolio (21 Pages)',
    shortDescription:
      'A creative collection of advertising and graphic design projects developed using Adobe Photoshop, exploring visual storytelling, image manipulation, typography, composition and brand communication across 21 pages.',
    primaryCategoryLabel: 'Graphic Design · Creative Advertising & Digital Design',
    categories: ['Graphic Design'],
    skills: [
      'Social Media Design',
      'Photo Manipulation',
      'Digital Advertising',
      'Typography',
      'Visual Hierarchy',
      'Creative Composition',
      'Print Media Design',
      'Outdoor Advertising',
      'Brand Communication',
      'Promotional Design',
      'Mockup Presentation',
    ],
    role: 'Graphic & Digital Advertising Designer',
    tools: ['Adobe Photoshop'],
    yearLabel: '21 Pages',

    coverImageUrl: '/assets/portfolios/photoshop/page-11.jpg',
    coverAssetFileName: 'page-11.jpg',
    coverArtworkKey: 'portfolio-hero',
    coverAlt:
      'Outdoor brick-wall billboard advertisement for Delicious Pizza featuring overhead pizza photography, 20% off offer badge, and delivery scooter illustration.',
    aspectRatioHint: '4:3',
    ctaLabel: 'View Portfolio',

    gallery: [
      {
        id: 'photoshop-page-11',
        title: 'Page 11 — Delicious Pizza Billboard',
        caption: 'Wide-format outdoor brick-wall billboard advertisement.',
        imageUrl: '/assets/portfolios/photoshop/page-11.jpg',
        assetFileName: 'page-11.jpg',
        aspectRatio: '4:3',
      },
      {
        id: 'photoshop-page-01',
        title: 'Page 1 — Portfolio Cover',
        caption: 'Adobe Photoshop portfolio cover for Shagun Singhal.',
        imageUrl: '/assets/portfolios/photoshop/page-01.jpg',
        assetFileName: 'page-01.jpg',
        aspectRatio: '4:3',
      },
      {
        id: 'photoshop-page-17',
        title: 'Page 17 — iPhone 14 Pro Max Web Banner',
        caption: 'Angled hero web banner composition on deep violet backdrop.',
        imageUrl: '/assets/portfolios/photoshop/page-17.jpg',
        assetFileName: 'page-17.jpg',
        aspectRatio: '4:3',
      },
    ],

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    overview:
      'A creative collection of advertising and graphic design projects developed using Adobe Photoshop, exploring visual storytelling, image manipulation, typography, composition and brand communication across social media marketing, print advertising, outdoor campaigns, promotional designs and digital platforms.',
  },

  {
    id: 'nexora-ecommerce',
    slug: 'nexora-ecommerce',
    order: 12,
    // Temporarily unpublished — change publishStatus back to 'published' to restore NEXORA E-Commerce Concept
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'NEXORA — Responsive E-Commerce Experience',
    brandName: 'NEXORA Commerce',
    subtitle: 'UI/UX Design · E-Commerce Storefront Development · Conversion Funnel',
    industry: 'Modern D2C & Digital Commerce',
    mediaType: 'E-Commerce Web Architecture & UI/UX Concept',
    shortDescription:
      'Self-initiated concept project uniting modern e-commerce storefront UI, responsive product filtering architecture, funnel conversion strategy, and my public MERN/Web e-commerce repository.',
    primaryCategoryLabel: 'SELF-INITIATED CONCEPT PROJECT · UI/UX · Web Development · Marketing',
    categories: [
      'UI/UX Design',
      'Web Development',
      'Digital Marketing',
      'AI-Assisted Creativity',
    ],
    skills: ['E-Commerce UI/UX', 'React Storefront', 'Conversion Strategy', 'Responsive Engineering'],
    role: 'UI/UX Designer, Strategist & Web Developer (Self-Initiated Concept)',
    tools: ['React.js', 'Figma', 'Tailwind CSS', 'Node.js / Express', 'GitHub'],
    yearLabel: 'SELF-INITIATED CONCEPT PROJECT · GitHub Repository Linked',

    coverImageUrl: null,
    coverAssetFileName: 'nexora_ecommerce_web_1798264029873.jpg',
    coverArtworkKey: 'nexora-ecommerce',
    coverAlt:
      'NEXORA modern responsive e-commerce concept showcase presenting clean navigation, product grid, and shopping UX',
    aspectRatioHint: '16:10',

    links: {
      liveUrl: null,
      githubUrl: 'https://github.com/shagunsinghaljpr/e-commerce-project',
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'nexora-storefront-preview',
        title: 'NEXORA Storefront — Responsive Commerce Concept Plate',
        caption:
          'Concept web interface highlighting high-clarity category discovery, streamlined cart drawer access, and editorial merchandising hierarchy.',
        assetFileName: 'nexora_ecommerce_web_1798264029873.jpg',
        artworkKey: 'nexora-ecommerce',
        aspectRatio: '16:10',
      },
    ],

    overview:
      'SELF-INITIATED CONCEPT PROJECT: Demonstrates how all five Creative Technologist disciplines converge on a modern storefront—from visual merchandising and buyer psychology to wireframes, React storefront code, and AI-assisted optimization.',
    brandIntroduction:
      'NEXORA is designed as a clean direct-to-consumer flagship commerce concept focused on removing checkout friction and visual clutter.',
    projectType: 'SELF-INITIATED CONCEPT PROJECT · Full-Stack UI/UX & Commerce Funnel',
    problemStatement:
      'Busy e-commerce homepages often overwhelm mobile shoppers with competing promo banners before showing clear category entry points or transparent product specs.',
    creativeConcept:
      '“Browse Without Friction” — pairing breathable editorial merchandising cards with instant filter chips and distraction-free product quick-inspect panels.',
    colorPalette: [
      { name: 'Editorial Dark Ink', hex: '#231D19', usage: 'Primary commerce typography & action CTAs' },
      { name: 'Warm Sand Canvas', hex: '#F7EFE2', usage: 'Clean distraction-free product cards' },
      { name: 'Accent Bronze', hex: '#A3713E', usage: 'Category focus underlines & borders' },
      { name: 'Burgundy Highlight', hex: '#3A1014', usage: 'Add-to-Bag primary state & active tags' },
    ],
    beforeAfter: {
      title: 'Storefront Wireframe to Conversion-Focused UI',
      beforeLabel: 'Cluttered Promo Wireframe',
      beforeSummary: 'Multi-banner layout pushing product grid far below mobile fold.',
      beforeVariant: 'wireframe',
      afterLabel: 'NEXORA Clean Merchandising UI',
      afterSummary: 'Surfaces concise category bar, hero product spotlight, and rapid cart access cleanly.',
      afterVariant: 'final-ui',
    },
    marketingFunnel: {
      personaName: 'First-Time D2C Browser Meera (26)',
      personaSummary: 'Discovers products via Instagram Reels and drops quickly if mobile sizing or shipping costs require hunting.',
      awareness: 'Clean social landing cards matching the ad visual promise 1:1.',
      consideration: 'Inline sizing/material expandable rows directly beside primary CTA.',
      conversion: 'Transparent single-page cart summary without forced account gates.',
      retention: 'Post-purchase care checklist email & curated repeat accessory pairing.',
    },
    uiuxModule: {
      userResearch: 'Analyzed common mobile D2C abandonment friction patterns (hidden shipping, buried filters).',
      userPersona: 'Mobile-first shoppers evaluating fit, fabric specs, and return policies in under 45 seconds.',
      userJourney: [
        '01. Land directly on seasonal collection strip.',
        '02. Filter by category/price in a single tap without full page reloads.',
        '03. Inspect product specs and add to persistent cart drawer seamlessly.',
      ],
      wireframes: 'Modular responsive 12-col desktop / 1-col mobile wireframes.',
      designSystem: 'Strict spacing rhythm and high-contrast focus indicators.',
      finalUiScreens: 'Storefront homepage, filter grid, and slide-over bag preview.',
      designDecisions: 'Eliminated nested dropdown menus on mobile in favor of horizontal filter chips.',
    },
    webDevModule: {
      techStack: ['React.js', 'JavaScript / TypeScript', 'Tailwind CSS', 'Node.js / Express (Repo)', 'REST APIs'],
      features: [
        'Responsive category filtering & stateful cart/wishlist interactions',
        'Mobile-optimized drawer layout matching desktop merchandising hierarchy',
        'Public GitHub codebase (`e-commerce-project`) backing implementation concepts',
      ],
      frontendBackend: 'React UI component storefront linked with public e-commerce repository foundations.',
      databaseApi: 'JSON/Mongo-ready product & order item structures.',
      challenges: 'Keeping multi-image product grids lightweight and instant across 375px cellular connections.',
      mockupUrlLabel: 'nexora.concept · /shop',
      desktopSummary: 'Editorial 3-up catalog cards with sticky filter bar.',
      tabletSummary: 'Balanced 2-column merchandising grid.',
      mobileSummary: 'Single-column thumb-friendly scroll with sticky quick-filter bar.',
    },
    aiModule: {
      problemStatement: 'Drafting consistent scannable product microcopy and edge-case QA test states across varied catalog SKUs.',
      whyAi: 'Accelerated copy matrix variations and accessibility audit checklists without replacing final human editorial voice.',
      toolSelection: 'ChatGPT & code assistant workflows verified manually against semantic HTML criteria.',
      promptEngineering: 'Requested concise 2-line product feature bullets capped under 90 characters to keep card heights uniform.',
      promptText:
        'Generate 3 concise spec bullets (max 85 chars each) focusing on tactile material, care, and everyday fit—zero superlative marketing filler.',
      workflowSteps: [
        'Research — Audited leading D2C product cards for scannable spec length.',
        'Ideation — Defined fixed 2-line card copy rhythm.',
        'Prompt Development — Constrained character counts and tone rules.',
        'AI Output — Drafted initial SKU spec table.',
        'Human Refinement — Edited copy for uniform voice and verified real GitHub integration.',
        'Final Creative — Combined storefront UI, marketing funnel, and codebase cleanly.',
      ],
      initialOutput: 'Wordy generic e-commerce blurbs breaking 3-column card baseline.',
      humanRefinement: 'Trimmed to uniform scannable bullets and tightened responsive breakpoints.',
      finalResult: 'Cohesive NEXORA case study backed by public GitHub `e-commerce-project` code.',
      limitationsLearnings: 'Synthetic product text still requires strict length discipline and manual contrast QA across every breakpoint.',
    },
    resultsOutcomes:
      'Documented truthfully as a SELF-INITIATED CONCEPT PROJECT paired with public GitHub repository `e-commerce-project`. Zero fabricated store revenue or conversion lift percentages.',
    perspectives: [
      {
        id: 'designer',
        tabLabel: 'The Designer',
        headline: 'Editorial Restraint Inside Digital Commerce',
        summary: 'Treated each product tile like a magazine spread rather than a discounted coupon banner.',
        decisions: [
          'Enforced consistent aspect ratios and generous beige card breathing space.',
          'Used rich wine strictly for highest-priority Add-to-Bag states.',
        ],
        deliverables: ['Commerce Design Language', 'Category Card System'],
      },
      {
        id: 'marketer',
        tabLabel: 'The Marketer',
        headline: 'Acquisition-to-Cart Positioning Strategy',
        summary: 'Aligned landing visual messaging directly with social discovery hooks to reduce bounce curiosity.',
        decisions: [
          'Mapped explicit Awareness -> Retention funnel around D2C trust signals.',
          'Surfaced shipping clarity ahead of checkout.',
        ],
        deliverables: ['D2C Conversion Funnel', 'Persona Messaging Alignment'],
      },
      {
        id: 'uiux',
        tabLabel: 'The UI/UX Designer',
        headline: 'Frictionless Navigation & Wireframe-to-UI Iteration',
        summary: 'Simplified mobile catalog discovery from multi-level flyouts into crisp single-tap filter chips.',
        decisions: [
          'Validated scroll depth budget so primary collection loads immediately.',
          'Constructed accessible keyboard filter states.',
        ],
        deliverables: ['User Journey Flow', 'Before/After Storefront Wireframe'],
      },
      {
        id: 'developer',
        tabLabel: 'The Developer',
        headline: 'Component Architecture & GitHub Codebase',
        summary: 'Implemented responsive React storefront architecture referencing real e-commerce codebase structures.',
        decisions: [
          'Linked verified public GitHub repository (`e-commerce-project`).',
          'Built responsive device switcher validating desktop, tablet, and mobile layouts.',
        ],
        deliverables: ['GitHub Source Repository', 'Responsive Viewport Simulator'],
      },
      {
        id: 'ai-workflow',
        tabLabel: 'The AI-Assisted Workflow',
        headline: 'Uniform Microcopy Constraint & Engineering Speed',
        summary: 'Used prompt constraints to keep SKU descriptions uniform in height while authoring final JSX manually.',
        decisions: [
          'Capped spec copy character limits so cards never stagger awkwardly.',
          'Human-reviewed every UI state and keyboard interaction.',
        ],
        deliverables: ['6-Stage AI Pipeline Visualization', 'Microcopy Constraint Spec'],
      },
    ],
  },

  {
    id: 'aurelle-fashion-campaign',
    slug: 'aurelle-fashion-campaign',
    order: 13,
    // Temporarily unpublished — change publishStatus back to 'published' to restore AURELLE Fashion Campaign Concept
    publishStatus: 'draft',
    featured: false,
    conceptStatus: 'Self-Initiated Concept',
    creditOrigin: 'Original Work',

    title: 'AURELLE — Luxury Fashion Editorial Campaign',
    brandName: 'AURELLE Fashion',
    subtitle: 'Creative Direction · Visual Identity · Editorial Campaign Strategy',
    industry: 'Luxury Womenswear & Editorial Fashion',
    mediaType: 'Fashion Campaign & Creative Direction Concept',
    shortDescription:
      'Self-initiated concept project exploring expressive haute-editorial fashion art direction—merging sculptural silhouette framing, serif masthead typography, lookbook social cadence, and luxury positioning.',
    primaryCategoryLabel: 'SELF-INITIATED CONCEPT PROJECT · Creative Direction · Fashion Campaign',
    categories: [
      'Branding & Art Direction',
      'Graphic Design',
      'Social Media Management',
      'Instagram Creatives',
    ],
    skills: ['Creative Direction', 'Fashion Editorial', 'Brand Identity', 'Visual Storytelling'],
    role: 'Creative Director & Visual Brand Strategist (Self-Initiated Concept)',
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Editorial Grid Layout'],
    yearLabel: 'SELF-INITIATED CONCEPT PROJECT',

    coverImageUrl: null,
    coverAssetFileName: 'aurelle_fashion_editorial_1798264028891.jpg',
    coverArtworkKey: 'aurelle-fashion',
    coverAlt:
      'AURELLE luxury fashion editorial campaign plate showcasing expressive styling composition and refined editorial branding',
    aspectRatioHint: '3:4',

    links: {
      liveUrl: null,
      githubUrl: null,
      behanceUrl: 'https://www.behance.net/shagunsinghal3',
      figmaUrl: null,
    },

    gallery: [
      {
        id: 'aurelle-editorial-cover',
        title: 'AURELLE Editorial Campaign — Primary Lookbook Plate',
        caption:
          'Editorial fashion campaign direction uniting dramatic shadow drape, masthead serif contrast, and luxury social story pacing.',
        assetFileName: 'aurelle_fashion_editorial_1798264028891.jpg',
        artworkKey: 'aurelle-fashion',
        aspectRatio: '3:4',
      },
    ],

    overview:
      'SELF-INITIATED CONCEPT PROJECT: A creative direction and social launch blueprint for an imaginary luxury couture capsule—demonstrating editorial magazine pacing, dramatic silhouette storytelling, and Instagram Story teasers.',
    brandIntroduction:
      'AURELLE channels sculptural minimalism, fluid tailoring drape, and timeless warm-earth tones into a cohesive runway-to-social presence.',
    projectType: 'SELF-INITIATED CONCEPT PROJECT · Fashion Identity & Campaign Direction',
    targetAudience:
      'Design-conscious fashion audiences, editorial stylists, and modern occasion-wear buyers drawn to architectural tailoring.',
    creativeConcept:
      '“Architecture in Motion” — letting fabric fold and quiet gesture speak louder than loud promotional badges.',
    colorPalette: [
      { name: 'Velvet Wine', hex: '#3A1014', usage: 'Capsule masthead accents & deep garment drape' },
      { name: 'Silk Champagne', hex: '#E7CBA4', usage: 'Editorial frame ink & soft reflected highlights' },
      { name: 'Obsidian Espresso', hex: '#26140C', usage: 'Shadow ground & studio contrast' },
      { name: 'Brushed Brass', hex: '#A3713E', usage: 'Hairline editorial rules & lookbook folio numbers' },
    ],
    graphicDesignModule: {
      logoConstruction: 'High-contrast serif wordmark anchored by clean baseline spacing.',
      brandGuidelines: 'Zero sticker overlays over garment silhouettes; keep campaign titles anchored strictly in safe margin zones.',
      mockupApplications: ['Digital Lookbook Cover', '3-Panel Instagram Carousel', 'Private Preview Invitation Card'],
    },
    marketingFunnel: {
      personaName: 'Editorial Collector Tara (30)',
      personaSummary: 'Follows independent couture capsules via Instagram lookbooks before booking studio fittings or private look previews.',
      awareness: 'Teaser backstage silhouette clips & high-contrast lookbook cover plates.',
      consideration: 'Detailed fabric provenance & draping story carousels highlighting silhouette fit.',
      conversion: 'Direct studio appointment or private trunk-show RSVP link.',
      retention: 'Seasonal archive index preserving past capsule craftsmanship.',
    },
    resultsOutcomes:
      'Presented transparently as a SELF-INITIATED CONCEPT PROJECT for creative direction and luxury campaign portfolio demonstration.',
    perspectives: [
      {
        id: 'designer',
        tabLabel: 'The Designer',
        headline: 'Magazine Masthead Composition',
        summary: 'Treated Instagram frames as quiet print spreads—never crowding fabric drape with noisy badges.',
        decisions: [
          'Enforced asymmetric negative space around primary editorial figure.',
          'Paired timeless Playfair Italic accents with minimal caption indices.',
        ],
        deliverables: ['Lookbook Identity Direction', 'Editorial Masthead Rules'],
      },
      {
        id: 'marketer',
        tabLabel: 'The Marketer',
        headline: 'Scarcity & Appointment-Led Fashion Funnel',
        summary: 'Positioned capsule visibility around private fitting curiosity rather than mass discount urgency.',
        decisions: [
          'Framed campaign milestones from Backstage Teaser -> Lookbook -> Studio Preview.',
          'Elevated craftsmanship provenance to justify heirloom positioning.',
        ],
        deliverables: ['Luxury Capsule Funnel', 'Appointment Conversion Narrative'],
      },
      {
        id: 'social-media',
        tabLabel: 'The Social Media Manager',
        headline: 'Runway-to-Feed Carousel Pacing',
        summary: 'Structured full-look reveals beside close-up weave macros so followers linger longer across swipes.',
        decisions: [
          'Paced teaser Reels in slow-burn 1.8s–3s editorial cuts.',
          'Designed caption index tags listing garment silhouettes concisely.',
        ],
        deliverables: ['Lookbook Rollout Sequence', 'Instagram Creative Pacing Spec'],
      },
    ],
  },
];
