import assert from 'node:assert/strict';
import test from 'node:test';
import { BLOG_POSTS, getBlogPostBySlug, getFeaturedBlogPost } from '../data/blogData.ts';
import {
  calculateReadingTimeMinutes,
  dedupeBlogPosts,
  evaluateQuizAnswer,
  filterBlogPosts,
  getTopicCounts,
  mergeBlogPosts,
  parseArticleBlocks,
  writeSavedStorySlugs,
  type BlogPost,
} from './blogEngine.ts';

test('BLOG_POSTS contains 10 unique published stories with exact topic counts', () => {
  assert.equal(BLOG_POSTS.length, 10);

  const uniqueSlugs = new Set(BLOG_POSTS.map((p) => p.slug));
  assert.equal(uniqueSlugs.size, 10);

  const counts = getTopicCounts(BLOG_POSTS);
  assert.equal(counts.All, 10);
  assert.equal(counts.Marketing, 2);
  assert.equal(counts.Design, 3);
  assert.equal(counts.Technology, 2);
  assert.equal(counts.Photography, 2);
  assert.equal(counts.Writing, 1);

  const featured = getFeaturedBlogPost();
  assert.equal(featured?.slug, 'the-empty-chair');
});

test('dedupeBlogPosts removes duplicate slugs while preserving first entry order', () => {
  const duplicated = dedupeBlogPosts([BLOG_POSTS[0], BLOG_POSTS[1], BLOG_POSTS[0]]);
  assert.equal(duplicated.length, 2);
  assert.equal(duplicated[0].slug, BLOG_POSTS[0].slug);
  assert.equal(duplicated[1].slug, BLOG_POSTS[1].slug);
});

test('mergeBlogPosts preserves existing manual edits while appending new slugs once', () => {
  const manualFirst: BlogPost = {
    ...BLOG_POSTS[0],
    title: 'Manual custom title',
  };
  const importedDuplicateWithQuiz: BlogPost = {
    ...BLOG_POSTS[0],
    title: 'Imported old title',
    test: ['Question?', ['Option A', 'Option B'], 1, 'Option B is correct.'],
  };
  const newImported: BlogPost = {
    ...BLOG_POSTS[1],
    slug: 'half-a-card',
    title: 'Would you give a friend half a card?',
    topic: 'Marketing',
  };

  const merged = mergeBlogPosts([manualFirst], [importedDuplicateWithQuiz, newImported, newImported]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].title, 'Manual custom title');
  assert.equal(merged[0].test?.[2], 1);
  assert.equal(merged[1].slug, 'half-a-card');
});

test('evaluateQuizAnswer checks two-option index and returns explanation', () => {
  const quiz = [
    'Which measure avoids double-counting repeat views?',
    ['Impressions', 'Accounts reached'] as const,
    1 as const,
    'Accounts reached counts unique people rather than repeat impressions.',
  ] as const;

  const wrong = evaluateQuizAnswer(quiz, 0);
  assert.equal(wrong.isCorrect, false);
  assert.equal(wrong.correctIndex, 1);

  const right = evaluateQuizAnswer(quiz, 1);
  assert.equal(right.isCorrect, true);
  assert.equal(right.explanation, quiz[3]);
});

test('writeSavedStorySlugs deduplicates and falls back safely in non-browser runtimes', () => {
  const saved = writeSavedStorySlugs(['the-empty-chair', 'aurana-logo-on-a-lid', 'the-empty-chair']);
  assert.deepEqual(saved, ['the-empty-chair', 'aurana-logo-on-a-lid']);
});

test('filterBlogPosts handles case-insensitive search and topic combinations', () => {
  const auranaMatches = filterBlogPosts(BLOG_POSTS, 'All', 'aurana');
  assert.equal(auranaMatches.length, 2);

  const lightroomMatches = filterBlogPosts(BLOG_POSTS, 'Photography', 'Lightroom');
  assert.equal(lightroomMatches.length, 1);
  assert.equal(lightroomMatches[0].slug, 'two-edits-one-monument');

  const reactMatches = filterBlogPosts(BLOG_POSTS, 'Technology', 'React');
  assert.ok(reactMatches.some((p) => p.slug === 'back-to-the-right-photo'));

  const mernMatches = filterBlogPosts(BLOG_POSTS, 'Technology', 'MERN');
  assert.equal(mernMatches.length, 1);
  assert.equal(mernMatches[0].slug, 'back-to-the-right-photo');

  const noMatch = filterBlogPosts(BLOG_POSTS, 'All', 'nonexistent-keyword-xyz');
  assert.equal(noMatch.length, 0);
});

test('calculateReadingTimeMinutes computes 200 wpm rounded up with 1 min minimum', () => {
  assert.equal(calculateReadingTimeMinutes('Short note.'), 1);
  const words405 = Array.from({ length: 405 }, () => 'word').join(' ');
  assert.equal(calculateReadingTimeMinutes(words405), 3);
});

test('parseArticleBlocks preserves four poem stanzas in the-page-i-didnt-turn', () => {
  const poemPost = getBlogPostBySlug('the-page-i-didnt-turn');
  assert.ok(poemPost);
  const blocks = parseArticleBlocks(poemPost.body);
  const quoteBlock = blocks.find((b) => b.type === 'blockquote');
  assert.ok(quoteBlock && quoteBlock.type === 'blockquote');
  assert.equal(quoteBlock.stanzas.length, 4);
  assert.equal(quoteBlock.stanzas[0][0], 'I brought a book');
  assert.equal(quoteBlock.stanzas[3][1], 'exactly where I’d left it.');
});
