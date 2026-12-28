import { mergeBlogPosts, type BlogPost } from '../utils/blogEngine';

export const BLOG_COPY = {
  navTitle: 'Blog',
  editorialLine: 'Notes from my desk',
  intro:
    'I’m Shagun, a Creative Technologist in Jaipur. I write about the decisions behind my work, from the opening shot of a Reel to what happens when you press Back.',
  byline: 'Shagun Singhal',
  authorBio:
    'Shagun Singhal is a Creative Technologist and poet based in Jaipur. Her work spans social media, visual identity, photography and web development.',
  indexAction: 'Read all articles',
  returnLink: 'Back to Blog',
  relatedHeading: 'Read next',
  contactAction: 'Let’s connect',
  searchLabel: 'Search articles',
  searchHint: 'Try AURANA, Lightroom or React',
  emptyState: 'No articles match your search. Try a different word or clear the filters.',
  resetAction: 'Clear filters',
} as const;

const RAW_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'the-empty-chair',
    author: 'Shagun Singhal',
    group: 'Social media',
    topic: 'Marketing',
    title: 'The first shot of my café Reel is an empty chair',
    excerpt:
      'For The Roast Room, I planned a nine-second invitation for someone deciding whether to walk into a café alone.',
    tags: ['Social media management', 'Reel planning', 'Café copy'],
    featured: true,
    relatedSlugs: ['give-ai-a-shot-list', 'the-page-i-didnt-turn'],
    projectMatch: {
      type: 'concept',
      slug: 'the-roast-room',
      label: 'Open The Roast Room concept',
    },
    coverEyebrow: '“Coming in on your own?”',
    body: `A close-up of an espresso pour would tell me the café sells coffee. Standing outside on my own, I already know that. What I want to know is where I could sit without feeling as if I’m taking somebody else’s table.

That small hesitation gave me the brief for The Roast Room, a self-initiated social media concept. I planned the Reel around the few seconds before a person decides to walk in.

## Nine seconds by the window

**0–3 seconds.** Hold on the empty chair beside the bookshelves. Keep enough of the room in the frame to show how far the table sits from the next one. Put the question in the quiet space above the chair. “Coming in on your own?”

**3–6 seconds.** Let a hand place a cup on the table. Shoot from the height of a seated guest. This is where I’d let the viewer borrow the seat.

**6–9 seconds.** A page turns. The cup stays in the same corner of the frame. I’d leave the last second still, with the line “A table for one, by the books.”

## What I’d ask before filming

I’d check whether that seat is actually available to a solo visitor. If the table is shared, the caption needs to say so. A beautiful invitation can become an awkward experience if it promises something the room can’t offer.

For the caption, I’d keep one question that a person could answer on the way home.

“Window seat or the corner by the shelves? I know which one I’d look for first.”

I’d read the replies for the details people mention. Someone asking about a plug point gives me a useful idea for the next post. I’d photograph what’s within reach of the chair.`,
  },
  {
    slug: 'aurana-logo-on-a-lid',
    author: 'Shagun Singhal',
    group: 'Graphic design',
    topic: 'Design',
    title: 'Will the AURANA logo fit on a lid?',
    excerpt:
      'A compact, a business card and an app icon gave me three different ways to test the same mark.',
    tags: ['Brand identity', 'Logo design', 'Packaging'],
    featured: false,
    relatedSlugs: ['two-questions-about-blush', 'two-edits-one-monument'],
    projectMatch: {
      type: 'project',
      slug: 'aurana-luxury-beauty',
      label: 'Explore the AURANA identity',
    },
    coverImageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.41.02_AM__1__14574ebe.jpeg',
    coverImageAlt: 'Closed ivory AURANA compact flatlay showing the embossed monogram and wordmark.',
    body: `On a presentation slide I can give a logo as much space as I like. On a compact, I have a circle, a hinge, a rim that catches the light and a name I still want someone to read.

For AURANA, my self-initiated beauty concept, I looked at the two A shapes, the little flower between them and the wordmark as separate decisions. Each needs a reason to stay when the available space gets smaller.

## Start with the lid

I put the compact image at the size it might appear in a phone gallery. The lid is angled. A bright reflection takes up part of the surface. I look for the outline of the two letters first, then check whether I can still read AURANA underneath.

If the name starts to disappear, my first move is to make room around it. Enlarging everything together can push the lettering closer to that bright rim.

## Turn the card over

The business card gives me a luxury the lid doesn’t have. It has a second side.

On the front, the monogram can sit on its own. On the reverse, the name and contact information have space to line up. I like putting these two views beside the compact because the difference is easy to see. The same mark changes size and takes on a different job.

## Try the smallest version

For an app icon, I’d take the wordmark away and compare the monogram on light and dark grounds. At a small size, I check the gap beneath the flower. If that gap closes, the two letters can read as a single dark shape.

That little space is the detail I’d take back to the drawing board. It tells me more about the next version than a full-screen logo ever could.`,
  },
  {
    slug: 'what-a-saved-post-means',
    author: 'Shagun Singhal',
    group: 'Digital marketing',
    topic: 'Marketing',
    title: 'What a saved post can tell me about dinner',
    excerpt:
      'My sample report for Dinner Light separates interest in a sunset table from an actual booking.',
    tags: ['Analytics', 'Reporting', 'Campaign strategy'],
    featured: false,
    relatedSlugs: ['the-empty-chair', 'two-questions-about-blush'],
    projectMatch: {
      type: 'concept',
      slug: 'dinner-light',
      label: 'View the Dinner Light concept',
    },
    coverEyebrow: '36 ÷ 1,200 × 100 = 3% saves (invented sample)',
    body: `“Ask us for a table at sunset.”

I wrote that line for Dinner Light, a restaurant content concept. I like how it puts a specific moment in someone’s head. It also gives me a question for the report. How would I know if the invitation helped someone plan an evening?

## Work backwards from the table

A saved post tells me somebody wanted to keep it. A message asking about sunset tells me somebody has a more specific question. A confirmed table belongs in the restaurant’s reservation records.

I’d give each action a separate row. Otherwise, it’s very easy to write an impressive sentence about bookings when all I have is a screenshot of saves.

## A sample I could explain in a meeting

These are invented numbers for a reporting exercise.

Suppose an invitation reached 1,200 accounts, received 36 saves and led to six messages asking about tables. I’d write “3 saves per 100 accounts reached” and show the calculation, 36 ÷ 1,200 × 100. For messages, I’d keep the count at six and read the questions before drawing a conclusion.

Imagine four of those messages ask what time to arrive. That’s a clue about missing information. The photo shows the light beautifully, but the guest still has to work out when to leave home.

## The edit I’d recommend

I’d ask the team to confirm a suitable arrival window for that week. Then I’d add the time near the invitation and leave the photo, audience and offer alone for the next comparison.

I’d watch for a change in the questions. “Can we get a table for two on Friday?” would be more useful to the person handling reservations. Even if the inbox got quieter, the post might be doing a better job.`,
  },
  {
    slug: 'two-questions-about-blush',
    author: 'Shagun Singhal',
    group: 'UI/UX',
    topic: 'Design',
    title: 'Two questions before choosing a blush',
    excerpt:
      'In my AURANA prototype, a visitor can ask for a soft flush and then choose the detail they want to inspect.',
    tags: ['UI/UX design', 'Product discovery', 'Microcopy'],
    featured: false,
    relatedSlugs: ['aurana-logo-on-a-lid', 'back-to-the-right-photo'],
    projectMatch: {
      type: 'project',
      slug: 'aurana-luxury-beauty',
      label: 'Explore the AURANA prototype',
      hash: 'find-your-finish-section',
    },
    coverEyebrow: '“What would you like to see?”',
    body: `I can tell you I want a little colour on my cheeks. I might have no idea which of the names on a beauty shelf means that.

That’s the moment I wanted to design for in AURANA, a self-initiated beauty concept. My idea for “Find your finish” starts with the words someone might use while looking in a mirror.

## First, ask about the finish

“What would you like to see?”

I’d put three choices underneath that line. A touch of light. A soft flush. A wash of colour.

There’s a weakness in this wording. A flush and a wash of colour can sound almost identical. I’d keep the short labels and try adding a second line to each choice. “Powder on the cheeks” and “A liquid tint” give a visitor something concrete to compare.

## Then ask what would help

After “A soft flush”, the next question is “What would help you decide?”

Someone who wants to recognise the compact can choose “See the packaging”. Someone curious about the powder can choose “See the texture”. Both paths lead to Glow Veil. I’d change the detail I point out on the artwork and keep the full board available to zoom.

## Give the visitor a way back

If I press Back from the texture view, I want to see my earlier choice. I might only want to check the packaging. Making me answer the first question again would turn a quick comparison into a small chore.

The test I’d run is simple. I’d hand someone the prototype and say, “Show me the powder, then find the closed compact.” I’d listen for the words they use when they hesitate. Those are the words I’d try on the buttons next.`,
  },
  {
    slug: 'back-to-the-right-photo',
    author: 'Shagun Singhal',
    group: 'Web development',
    topic: 'Technology',
    title: 'The Back button is part of my gallery design',
    excerpt:
      'A practical React design for returning to the right photograph, with the same filter, scroll position and keyboard focus.',
    tags: ['React', 'MERN', 'Accessibility'],
    featured: false,
    relatedSlugs: ['rajasthan-backwards', 'two-questions-about-blush'],
    projectMatch: {
      type: 'project',
      slug: 'mobile-photography',
      label: 'Browse The Long Way to Dusk',
    },
    coverEyebrow: 'Filter · Scroll position · Keyboard focus',
    body: `Imagine finding a photograph called “Rajasthan, Backwards” near the end of a gallery. You open it, look at the figure beyond the letters and press Back. Suddenly you’re at the cover, dozens of photographs away.

I think about that jump when I plan a React gallery. A good return feels uneventful. The photograph you chose is still under your thumb.

## Give the photograph a stable name

For my mobile series The Long Way to Dusk, I’d give each photograph an ID such as mp-rajasthan-backwards. A number like 74 is useful in a sequence, but it can point to a different picture as soon as I filter the list.

The URL can carry the active collection and filter. I’d keep the selected image ID and return position with the current navigation entry. That way, two tabs can remember two different places.

## Wait until there is somewhere to land

If the visitor reached the photograph through “Load more”, I need to restore enough items for that card to exist again. I’d reserve space for photographs using their real dimensions so the page stays steady while images load.

Once the card exists, I’d restore its position and move keyboard focus to its link without making the page jump a second time.

## Test a different way in

A friend might open a shared image link in a fresh tab. There’s no earlier gallery position in that tab. I’d provide a real “Back to The Long Way to Dusk” link with a sensible starting view.

My last check takes one keyboard. Open a photo, return, then press Tab. If the next photograph receives focus, the visitor can carry on with the walk.`,
  },
  {
    slug: 'give-ai-a-shot-list',
    author: 'Shagun Singhal',
    group: 'AI & automation',
    topic: 'Technology',
    title: 'The shot list I give AI before asking for a caption',
    excerpt:
      'A food concept, a forkful of noodles and a brief that keeps invented details out of the final line.',
    tags: ['AI tools', 'Content creation', 'Workflow'],
    featured: false,
    relatedSlugs: ['the-empty-chair', 'the-page-i-didnt-turn'],
    projectMatch: {
      type: 'concept',
      slug: 'at-the-pass',
      label: 'Read the At the Pass concept',
    },
    coverEyebrow: '“Watch the last strand leave the pan.”',
    body: `A fork lifts noodles against a dark background. Steam is visible in another frame. I can see the chef under warm light. I can’t tell you when the noodles were made, what oil is in the pan or which dish sells out first.

That’s enough material for a caption. It’s also enough room for an AI assistant to make up a menu.

## Write down what the camera can prove

For At the Pass, a self-initiated food concept, I used ChatGPT to explore how a still image could suggest movement. Here’s the kind of brief I’d use for a second round.

> Write three opening lines for a planned Reel. The first shot is a fork lifting noodles. A few strands trail towards the pan. The next shots show a chef and steam. Keep each line under twelve words. Use only what is visible. Leave out ingredients, preparation time, awards and customer reactions.

## Edit the first verb

“Discover a delicious plate of noodles” takes me straight to an opinion about the food. I’d try “Watch the last strand leave the pan.”

The word “watch” gives the viewer something to do. “Last strand” tells me where the cut could happen. If I only have a still, I’d keep the line as a storyboard note until I have footage that actually shows the movement.

## The part I’d automate

For a batch of drafts, I’d ask a tool to return the opening line, word count and any claim that needs checking. Then I’d put each line beside the picture and read it aloud.

My favourite check takes a second. Can I point to the detail that earned the sentence? If I can’t, the sentence gets another draft.`,
  },
  {
    slug: 'rajasthan-backwards',
    author: 'Shagun Singhal',
    group: 'Mobile photography',
    topic: 'Photography',
    title: 'Why I kept Rajasthan backwards',
    excerpt:
      'On a walk with my phone, the back of a sign gave me a photograph with a point of view.',
    tags: ['Mobile photography', 'Composition', 'Rajasthan'],
    featured: false,
    relatedSlugs: ['two-edits-one-monument', 'back-to-the-right-photo'],
    projectMatch: {
      type: 'project',
      slug: 'mobile-photography',
      label: 'See Rajasthan, Backwards',
      photoId: 'mp-rajasthan-backwards',
    },
    coverImageUrl: '/assets/aistudio/IMG-20250117-WA0044_62fa0aae.jpg',
    coverImageAlt: 'Mobile photograph Rajasthan, Backwards taken from behind the large sign in its true orientation.',
    body: `I can still read the word Rajasthan from the back of the sign. It takes me a little longer to find the person standing on the other side.

That second discovery is why I like this frame in my mobile photography series, The Long Way to Dusk. The sign tells you roughly where you are. The reversed letters tell you exactly where I was standing.

## What would happen if I walked around?

From the front, I could make the word easy to read. I might lose the distance between those big letters and the small figure beyond them. I’d also be standing in a different patch of light.

For this picture I like the extra work the eye has to do. First the word, then the person, then the steps and the circle in the courtyard. By the time I reach the tree I’m thinking about how big the space is.

## What I’d change on a second walk

I’d stay on the same side of the sign. I’d lower the exposure a little and check whether more of the leaves survived the bright sky. Then I’d move a step sideways to see how close the figure came to the edge of a letter.

That gives me two comparisons I can actually learn from. The first is about light. The second is about where I stood.

Here’s a small exercise for the next time you’re out with your phone. Photograph a familiar sign from the side where everyone reads it. Walk around it and wait for something else to enter the frame.

When you look at the two pictures later, cover the words. Which photograph still tells you where you were?`,
  },
  {
    slug: 'two-edits-one-monument',
    author: 'Shagun Singhal',
    group: 'Image editing',
    topic: 'Photography',
    title: 'I edited the same monument twice. Look at the leaves.',
    excerpt:
      'Two Lightroom Classic edits share a red sandstone building. The colour of the trees changes how I read the stone.',
    tags: ['Lightroom Classic', 'Colour grading', 'Before and after'],
    featured: false,
    relatedSlugs: ['rajasthan-backwards', 'aurana-logo-on-a-lid'],
    projectMatch: {
      type: 'project',
      slug: 'image-editing',
      label: 'Compare the two Lightroom edits',
    },
    coverEyebrow: 'Temp +35 vs Temp +2 · Two Lightroom studies',
    body: `When I put these two edits next to each other, I’m tempted to stare at the red sandstone. It’s the biggest thing in the picture. But the easiest way to understand what changed is to look at the leaves.

In Where the Light Falls, my Lightroom Classic editing collection, I kept two versions of this scene. They give me a useful way to talk about a colour choice and what it cost.

## Under a Golden Canopy

In the warmer version I set Temperature to +35, lifted Shadows to +68 and brought Clarity down to −40. The trees take on the colour of the light. The edges around the arches soften and the scene starts to feel like late afternoon.

The sky loses some of its separation from the leaves. For a picture about warmth, I can live with that. If the brief were about the architecture, I’d want another option.

## Red Stone, Green Frame

The second edit uses Temperature +2, Shadows +74 and Clarity +33. The green returns to the trees. The white lines around the arches become easier to follow, and the red stone has a cooler colour beside it.

Both versions lift the shadows quite a bit. The difference I notice first comes from what happens around the building.

## A quick way to compare

I’d look at both images at thumbnail size, then enlarge the same small corner of each arch. One view tells me where my attention goes. The other tells me what detail I’ve given up.

Those settings belong to these edits. For the next photograph, I’d start with the question again. What do I want someone to see first?`,
  },
  {
    slug: 'the-earring-in-profile',
    author: 'Shagun Singhal',
    group: 'Creative direction',
    topic: 'Design',
    title: 'An earring needs a profile shot',
    excerpt:
      'A bridal turn in Vilasa Jaipur’s Whispers of Gold shows what a front-facing portrait can leave out.',
    tags: ['Jewellery', 'Styling', 'Reels'],
    featured: false,
    relatedSlugs: ['the-empty-chair', 'aurana-logo-on-a-lid'],
    projectMatch: {
      type: 'project',
      slug: 'vilasa-jaipur',
      label: 'Explore Whispers of Gold',
    },
    coverEyebrow: '“Which part of your earrings disappears when you wear your hair down?”',
    body: `A front-facing portrait gives me the balance of a bridal look. I can see the line of the necklace and where the hair is parted. There’s one question I still want to ask about the earrings. Do they sit against the hair, or do they move clear of it?

In the ivory look from Vilasa Jaipur’s Whispers of Gold, a turn of the head gives me the view I was waiting for.

## Hold the shot through the turn

If I were writing a shot list for this look, I’d start with the face in three-quarter view. I’d leave room beside the ear for the final position and hold the camera steady while the wearer turns.

I’d keep the moment just after the turn, too. Hair settles. A drop earring can keep moving for a beat. Cutting as soon as the face reaches profile would lose that small difference.

## Change the question with the next frame

For the layered necklace, I want to see how much fabric is visible between the choker and the longer pendant. A tighter crop might give me a beautiful stone and take away every clue about the spacing.

I’d pull back until both pieces and the neckline are visible together. Then I’d cut to the detail.

## Write the caption after choosing the frame

“Which part of your earrings disappears when you wear your hair down?”

I like that question for a styling post because a reader can answer it from her own jewellery box. It also tells me what to plan next. Show the same earrings with hair pinned up and worn loose, keeping the angle and light consistent.`,
  },
  {
    slug: 'the-page-i-didnt-turn',
    author: 'Shagun Singhal',
    group: 'Writing & poetry',
    topic: 'Writing',
    title: 'The page I didn’t turn',
    excerpt:
      'I gave the same café table to a poem and a caption. Only one of them needed to tell you where to sit.',
    tags: ['Poetry', 'Caption writing', 'Storytelling'],
    featured: false,
    relatedSlugs: ['the-empty-chair', 'give-ai-a-shot-list'],
    projectMatch: {
      type: 'concept',
      slug: 'the-roast-room',
      label: 'See the café concept',
    },
    coverEyebrow: 'A poem & a caption for the same table',
    writingInsetPortrait: true,
    body: `There’s an empty chair by a bookshelf in The Roast Room, a café concept in my portfolio. When I was thinking about what a person might do there, the obvious answer was read. Then I pictured someone sitting with a book open for a long time, perfectly happy on the same page.

That felt like the beginning of a poem.

## A table for one

> I brought a book
> so the chair across from me
> would have an explanation.
>
> The tea went cold.
> A square of sun
> travelled from my sleeve
> to the sugar bowl.
>
> By the time it reached
> the other chair,
> I had stopped explaining.
>
> I took my bookmark home
> exactly where I’d left it.

## Now give the same table a caption

“Coming in on your own? There’s a seat by the bookshelves, with room for a cup and an open book.”

The poem gets to keep a secret for a few lines. The caption has a visitor standing at the door. I want her to find the chair quickly.

I tried adding “a moment of peace” to the caption. When I read it aloud, I took it out. Peace is a big promise for a café on a busy afternoon. The cup, the chair and the shelf are things I can show.

That’s one habit I carry from poetry into social copy. When a sentence starts telling someone how they’ll feel, I go back to the scene and look for a small object that can do the work.

This time it was a bookmark.`,
  },
];

function loadImportedJournalPosts(): BlogPost[] {
  try {
    const loader = (import.meta as unknown as {
      glob?: (pattern: string, opts: { eager: boolean }) => Record<string, { posts?: BlogPost[]; default?: { posts?: BlogPost[] } }>;
    }).glob;
    if (!loader) return [];
    const modules = loader('/src/data/shagun-import/blog-posts.json', { eager: true });
    const collected: BlogPost[] = [];
    for (const mod of Object.values(modules)) {
      const payload = mod?.default ?? mod;
      if (Array.isArray(payload?.posts)) {
        for (const item of payload.posts) {
          if (item && typeof item.slug === 'string' && typeof item.body === 'string') {
            collected.push(item);
          }
        }
      }
    }
    return collected;
  } catch {
    return [];
  }
}

export const BLOG_POSTS: readonly BlogPost[] = mergeBlogPosts(
  RAW_BLOG_POSTS,
  loadImportedJournalPosts(),
);

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getFeaturedBlogPost(): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
}
