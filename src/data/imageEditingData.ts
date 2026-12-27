export interface ImageEditItem {
  id: string;
  number: string;
  title: string;
  category: 'Architecture & Travel' | 'Couple Portraits';
  imageAsset: string;
  hook: string;
  editNote: string;
  settingsTags: string[];
  learnt: string;
  reciprocalLinkId?: string;
  reciprocalLinkTitle?: string;
}

export const IMAGE_EDITING_DATA: {
  heading: string;
  collectionTitle: string;
  introduction: string;
  credit: string;
  skills: string[];
  edits: ImageEditItem[];
} = {
  heading: 'Image Editing',
  collectionTitle: 'Where the Light Falls',
  introduction:
    'I use Lightroom Classic to refine color, control contrast, and draw the eye across travel, architecture, and portrait photography.',
  credit: 'Image editing by Shagun Singhal · Adobe Lightroom Classic',
  skills: ['Colour Grading', 'Exposure & Contrast', 'Visual Storytelling'],
  edits: [
    {
      id: 'edit-01',
      number: '01',
      title: 'Taj Mahal Morning Light',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__1__97ea3148.png',
      hook: 'Restoring atmospheric warmth and early morning haze over the marble dome.',
      editNote:
        'Adjusted global exposure, lifted shadow details in the garden enclosure, and applied split toning to emulate dawn golden hour without crushing highlight detail on the white marble.',
      settingsTags: ['Highlights -22', 'Shadows +18', 'Temp +450K'],
      learnt:
        'Balancing morning haze with architectural clarity requires protecting highlight luminance while warming up ambient shadows.',
    },
    {
      id: 'edit-02',
      number: '02',
      title: 'Amber Fort Courtyard Sunlight',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__2__516a2a85.png',
      hook: 'Emphasizing golden sandstone warmth and deep architectural arch shadows.',
      editNote:
        'Tuned contrast curve to accentuate historic stonework, boosted orange and yellow saturation in the HSL panel, and added a subtle vignette to focus attention on courtyard depth.',
      settingsTags: ['Tone Curve (Medium Contrast)', 'HSL Orange +15', 'Vignette -12'],
      learnt:
        'Rajasthan historic architecture benefits from deepening shadow contrast while keeping stone texture crisp.',
    },
    {
      id: 'edit-03',
      number: '03',
      title: 'Qutub Minar Cyan Sky & Warm Stone',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__3__8ee93b14.png',
      hook: 'A cool cyan sky interpretation contrasting against warm red sandstone.',
      editNote:
        'Shifted sky luminance towards cool cyan/teal and enhanced red/orange channel vibrance on the minaret masonry for striking chromatic separation.',
      settingsTags: ['HSL Blue Hue -15', 'Color Grading (Shadows Teal)', 'Clarity +12'],
      learnt:
        'Complementary colour separation between cool sky and warm stone dramatically heightens architectural grandeur.',
      reciprocalLinkId: 'edit-04',
      reciprocalLinkTitle: 'See the other colour edit: Qutub Minar Golden Hour Warmth',
    },
    {
      id: 'edit-04',
      number: '04',
      title: 'Qutub Minar Golden Hour Warmth',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__4__4b577efd.png',
      hook: 'A warm sunset colour grading treatment across the historic minaret.',
      editNote:
        'Shifted white balance towards amber sunset warmth, dialed back blues, and lifted midtone contrast to create a unified golden hour atmosphere.',
      settingsTags: ['Temp +900K', 'Tint +8', 'Shadows +25'],
      learnt:
        'A unified golden palette creates a cohesive, cinematic mood compared to high-contrast complementary splits.',
      reciprocalLinkId: 'edit-03',
      reciprocalLinkTitle: 'See the other colour edit: Qutub Minar Cyan Sky & Warm Stone',
    },
    {
      id: 'edit-05',
      number: '05',
      title: 'Hawa Mahal Facade Contrast',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__5__37353a04.png',
      hook: 'Highlighting intricate pink sandstone jharokhas against an open sky.',
      editNote:
        'Applied localized clarity and texture brushes to latticed windows, balancing local exposure to reveal fine architectural relief.',
      settingsTags: ['Texture +20', 'Clarity +15', 'Dehaze +8'],
      learnt:
        'Local masking preserves facade detail without artificially blowing out background brightness.',
    },
    {
      id: 'edit-06',
      number: '06',
      title: 'City Palace Archway Shadows',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__6__bfaaf4b4.png',
      hook: 'Drawing the eye through layered palace archways into inner courtyards.',
      editNote:
        'Deepened foreground shadows to create frame-within-a-frame depth, while lifting highlights in the sunlit background arch.',
      settingsTags: ['Radial Filter (Exposure +0.5)', 'Shadows -15', 'Contrast +10'],
      learnt:
        'Strategic vignette and radial burning direct the viewer gaze effortlessly through complex interior arches.',
    },
    {
      id: 'edit-07',
      number: '07',
      title: 'Red Fort Wall Texture & Tone',
      category: 'Architecture & Travel',
      imageAsset: '/assets/aistudio/Screenshot__7__2e16f534.png',
      hook: 'Bringing out rugged brick texture and historic patina of monumental walls.',
      editNote:
        'Enhanced local contrast, added micro-sharpening, and enriched red/brown saturation to emphasize centuries of stone texture.',
      settingsTags: ['Sharpening Amount 45', 'Clarity +18', 'Vibrance +10'],
      learnt:
        'Emphasizing micro-texture turns flat stone surfaces into tactile, story-rich visual elements.',
    },
    {
      id: 'edit-08',
      number: '08',
      title: 'Taj Mahal Couple Portrait',
      category: 'Couple Portraits',
      imageAsset: '/assets/aistudio/Screenshot__8__8129b0d8.png',
      hook: 'Softening skin tones and enriching golden backlight around the couple.',
      editNote:
        'Balanced exposure between bright marble background and foreground subjects, warming skin tones and adding a gentle soft-focus vignette.',
      settingsTags: ['HSL Orange Luminescence +12', 'Vignette -18', 'Tone Curve (Soft)'],
      learnt:
        'Portrait retouching in Lightroom requires protecting natural skin tones while enhancing atmospheric romance.',
    },
    {
      id: 'edit-09',
      number: '09',
      title: 'Historic Archway Couple Proposal',
      category: 'Couple Portraits',
      imageAsset: '/assets/aistudio/Screenshot__9__99a53f62.png',
      hook: 'Juxtaposing vibrant turquoise attire against golden sandstone ruins.',
      editNote:
        'Boosted aqua and blue saturation in the HSL panel to make attire pop, while warming up golden lighting on the kneeling proposal.',
      settingsTags: ['HSL Aqua Saturation +25', 'Temp +600K', 'Highlights -15'],
      learnt:
        'Selective HSL saturation boosts on clothing elements create powerful focal points in travel portraiture.',
    },
    {
      id: 'edit-10',
      number: '10',
      title: 'Garden Corridor Couple Stroll',
      category: 'Couple Portraits',
      imageAsset: '/assets/aistudio/Screenshot__10__1c2d430a.png',
      hook: 'Creating a balanced, airy mood along a pillared garden colonnade.',
      editNote:
        'Lifted overall exposure, reduced highlights on sunlit pillars, and warmed midtones for an inviting, timeless aesthetic.',
      settingsTags: ['Exposure +0.25', 'Highlights -20', 'Shadows +15'],
      learnt:
        'Airy, high-key grading enhances the grace and romance of classic architectural corridors.',
    },
    {
      id: 'edit-11',
      number: '11',
      title: 'Palace Courtyard Silhouette',
      category: 'Couple Portraits',
      imageAsset: '/assets/aistudio/Screenshot__11__9d6bd874.png',
      hook: 'Framing a romantic silhouette against glowing sunset architecture.',
      editNote:
        'Crushed blacks on subjects for clean silhouette, while maximizing sunset gradient warmth across palace stone backdrop.',
      settingsTags: ['Blacks -30', 'Graduated Filter (Orange +1.2)', 'Vibrance +15'],
      learnt:
        'Silhouette contrast highlights sculptural grace of poses against dramatic background skies.',
    },
    {
      id: 'edit-12',
      number: '12',
      title: 'Jharokha Framing Portrait',
      category: 'Couple Portraits',
      imageAsset: '/assets/aistudio/Screenshot__12__df1a0f39.png',
      hook: 'Intimate framing through traditional carved stone windows.',
      editNote:
        'Vignetted outer stone frame to draw focus to subjects inside, enhancing local contrast and warm skin tones.',
      settingsTags: ['Post-Crop Vignetting -25', 'Clarity +12', 'Temp +400K'],
      learnt:
        'Natural architectural framing combined with targeted vignetting focuses narrative intimacy instantly.',
    },
  ],
};
