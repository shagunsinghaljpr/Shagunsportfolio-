import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CORELDRAW_PORTFOLIO_DATA,
  ILLUSTRATOR_PORTFOLIO_DATA,
  PHOTOSHOP_PORTFOLIO_DATA,
  buildPortfolioAssetUrl,
  clampPortfolioPage,
  formatChapterRange,
  formatPortfolioPageCounter,
  getActivePortfolioChapter,
  getPortfolioAspectClass,
  getPortfolioCoverPage,
  getSoftwarePdfPortfolioBySlug,
  parseDirectPageInput,
  stepPortfolioPage,
} from '../data/softwarePdfPortfoliosData';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { getPublishedProjects } from './projectRegistry';

test('pagination and direct page input helpers clamp and parse cleanly', () => {
  assert.equal(clampPortfolioPage(-3, 16), 0);
  assert.equal(clampPortfolioPage(0, 16), 0);
  assert.equal(clampPortfolioPage(15, 16), 15);
  assert.equal(clampPortfolioPage(99, 16), 15);
  assert.equal(clampPortfolioPage(0, 0), 0);

  assert.equal(stepPortfolioPage(0, 'prev', 16), 0);
  assert.equal(stepPortfolioPage(0, 'next', 16), 1);
  assert.equal(stepPortfolioPage(15, 'next', 16), 15);
  assert.equal(stepPortfolioPage(15, 'prev', 16), 14);

  assert.equal(parseDirectPageInput('1', 16), 0);
  assert.equal(parseDirectPageInput('16', 16), 15);
  assert.equal(parseDirectPageInput(' 8 ', 16), 7);
  assert.equal(parseDirectPageInput('0', 16), null);
  assert.equal(parseDirectPageInput('17', 16), null);
  assert.equal(parseDirectPageInput('abc', 16), null);

  assert.equal(formatPortfolioPageCounter(0, 16), 'Page 1 of 16');
  assert.equal(formatPortfolioPageCounter(15, 16), 'Page 16 of 16');
  assert.equal(buildPortfolioAssetUrl('/assets/aistudio/ADOBE_ILLUSTRATOR_PORTFOLIO_94801c24.pdf'), '/assets/aistudio/ADOBE_ILLUSTRATOR_PORTFOLIO_94801c24.pdf');
});

test('Adobe Illustrator Portfolio PDF and all 16 preview JPEGs exist on disk and match registry', () => {
  const portfolio = getSoftwarePdfPortfolioBySlug('adobe-illustrator-portfolio');
  assert.ok(portfolio, 'Expected adobe-illustrator-portfolio config');
  if (!portfolio) throw new Error('Expected adobe-illustrator-portfolio config');
  assert.equal(portfolio.totalPages, 16);
  assert.equal(portfolio.pages.length, 16);
  assert.equal(portfolio.pdfPath, 'assets/aistudio/ADOBE_ILLUSTRATOR_PORTFOLIO_94801c24.pdf');

  const pdfDiskPath = path.resolve(process.cwd(), 'public', ILLUSTRATOR_PORTFOLIO_DATA.pdfPath);
  assert.ok(fs.existsSync(pdfDiskPath), `Missing PDF at ${pdfDiskPath}`);
  assert.ok(fs.statSync(pdfDiskPath).size > 30_000_000, 'Expected full Adobe Illustrator PDF file size');

  portfolio.pages.forEach((item, i) => {
    assert.equal(item.pageNumber, i + 1);
    const imgPath = path.resolve(process.cwd(), 'public', item.previewUrl);
    assert.ok(fs.existsSync(imgPath), `Missing preview image: ${imgPath}`);
    assert.ok(fs.statSync(imgPath).size > 10_000, `Preview image too small: ${imgPath}`);
  });

  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const matchingEntries = published.filter((p) => p.slug === 'adobe-illustrator-portfolio');
  assert.equal(matchingEntries.length, 1, 'Expected exactly one published Illustrator portfolio entry');
  assert.ok(matchingEntries[0].categories.includes('Graphic Design'));
  assert.equal(matchingEntries[0].ctaLabel, 'View Illustrator Portfolio');
});

test('Nugget Jewels CorelDRAW chapter helpers, cover page 25, PDF, and all 52 preview JPEGs are valid', () => {
  const portfolio = getSoftwarePdfPortfolioBySlug('nugget-jewels-coreldraw-portfolio');
  assert.ok(portfolio, 'Expected nugget-jewels-coreldraw-portfolio config');
  if (!portfolio) throw new Error('Expected nugget-jewels-coreldraw-portfolio config');

  assert.equal(portfolio.totalPages, 52);
  assert.equal(portfolio.pages.length, 52);
  assert.equal(portfolio.pdfPath, 'assets/portfolios/coreldraw.pdf');
  assert.equal(getPortfolioAspectClass(portfolio.aspectRatio), 'aspect-[1403/992]');

  // Thumbnail must be page 25 (Complete Stationery Set)
  const cover = getPortfolioCoverPage(portfolio);
  assert.equal(cover.pageNumber, 25);
  assert.equal(cover.previewUrl, 'assets/portfolios/coreldraw/page-25.jpg');

  // Chapters cover 1..52 continuously with zero gaps or overlaps
  assert.ok(portfolio.chapters && portfolio.chapters.length === 24);
  if (!portfolio.chapters) throw new Error('Expected 24 chapters');
  let expectedStart = 1;
  for (const ch of portfolio.chapters) {
    assert.equal(ch.startPage, expectedStart, `Chapter ${ch.id} should start at ${expectedStart}`);
    assert.ok(ch.endPage >= ch.startPage);
    expectedStart = ch.endPage + 1;
  }
  assert.equal(expectedStart, 53, 'Chapters should end precisely at page 52');

  const ch1 = getActivePortfolioChapter(portfolio.chapters, 0);
  assert.equal(ch1?.id, 'cover');
  assert.equal(ch1 ? formatChapterRange(ch1) : '', 'Page 1');

  const chCards = getActivePortfolioChapter(portfolio.chapters, 12); // page 13
  assert.equal(chCards?.id, 'business-cards');
  assert.equal(chCards ? formatChapterRange(chCards) : '', 'Pages 13–21');

  const chStationery = getActivePortfolioChapter(portfolio.chapters, 24); // page 25
  assert.equal(chStationery?.id, 'stationery-set');

  const chClosing = getActivePortfolioChapter(portfolio.chapters, 51); // page 52
  assert.equal(chClosing?.id, 'closing');

  // Disk verification: actual PDF and all 52 preview JPEGs
  const pdfDiskPath = path.resolve(process.cwd(), 'public', CORELDRAW_PORTFOLIO_DATA.pdfPath);
  assert.ok(fs.existsSync(pdfDiskPath), `Missing PDF at ${pdfDiskPath}`);
  assert.ok(fs.statSync(pdfDiskPath).size > 4_000_000, 'Expected full CorelDRAW PDF file size');

  portfolio.pages.forEach((item, i) => {
    assert.equal(item.pageNumber, i + 1);
    const imgPath = path.resolve(process.cwd(), 'public', item.previewUrl);
    assert.ok(fs.existsSync(imgPath), `Missing preview image: ${imgPath}`);
    assert.ok(fs.statSync(imgPath).size > 20_000, `Preview image too small: ${imgPath}`);
  });

  // Single published registry entry visible under Graphic Design & All Projects
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const matchingEntries = published.filter((p) => p.slug === 'nugget-jewels-coreldraw-portfolio');
  assert.equal(matchingEntries.length, 1, 'Expected exactly one published CorelDRAW entry');
  assert.ok(matchingEntries[0].categories.includes('Graphic Design'));
  assert.equal(matchingEntries[0].ctaLabel, 'View Portfolio');
  assert.equal(matchingEntries[0].coverImageUrl, '/assets/portfolios/coreldraw/page-25.jpg');
});

test('Adobe Photoshop portfolio chapters, page 11 pizza billboard cover, PDF, and all 21 preview JPEGs are valid', () => {
  const portfolio = getSoftwarePdfPortfolioBySlug('adobe-photoshop-portfolio');
  assert.ok(portfolio, 'Expected adobe-photoshop-portfolio config');
  if (!portfolio) throw new Error('Expected adobe-photoshop-portfolio config');

  assert.equal(portfolio.totalPages, 21);
  assert.equal(portfolio.pages.length, 21);
  assert.equal(portfolio.pdfPath, 'assets/portfolios/photoshop.pdf');
  assert.equal(getPortfolioAspectClass(portfolio.aspectRatio), 'aspect-[1403/1123]');
  assert.equal(portfolio.downloadFilename, 'ADOBE-PHOTOSHOP-PORTFOLIO.pdf');

  // Thumbnail must be page 11 (Delicious Pizza Billboard)
  const cover = getPortfolioCoverPage(portfolio);
  assert.equal(cover.pageNumber, 11);
  assert.equal(cover.previewUrl, 'assets/portfolios/photoshop/page-11.jpg');

  // Chapters cover 1..21 continuously with zero gaps or overlaps
  assert.ok(portfolio.chapters && portfolio.chapters.length === 15);
  if (!portfolio.chapters) throw new Error('Expected 15 chapters');
  let expectedStart = 1;
  for (const ch of portfolio.chapters) {
    assert.equal(ch.startPage, expectedStart, `Chapter ${ch.id} should start at ${expectedStart}`);
    assert.ok(ch.endPage >= ch.startPage);
    expectedStart = ch.endPage + 1;
  }
  assert.equal(expectedStart, 22, 'Chapters should end precisely at page 21');

  assert.equal(getActivePortfolioChapter(portfolio.chapters, 0)?.id, 'ps-cover');
  assert.equal(getActivePortfolioChapter(portfolio.chapters, 10)?.id, 'ps-billboards'); // page 11
  assert.equal(getActivePortfolioChapter(portfolio.chapters, 20)?.id, 'ps-closing'); // page 21

  // Structured overview sections & all 11 skills
  assert.ok(portfolio.detailSections && portfolio.detailSections.length === 7);
  assert.equal(portfolio.skills?.length, 11);

  // Disk verification: actual PDF and all 21 preview JPEGs
  const pdfDiskPath = path.resolve(process.cwd(), 'public', PHOTOSHOP_PORTFOLIO_DATA.pdfPath);
  assert.ok(fs.existsSync(pdfDiskPath), `Missing PDF at ${pdfDiskPath}`);
  assert.ok(fs.statSync(pdfDiskPath).size > 13_000_000, 'Expected full Adobe Photoshop PDF file size');

  portfolio.pages.forEach((item, i) => {
    assert.equal(item.pageNumber, i + 1);
    const imgPath = path.resolve(process.cwd(), 'public', item.previewUrl);
    assert.ok(fs.existsSync(imgPath), `Missing preview image: ${imgPath}`);
    assert.ok(fs.statSync(imgPath).size > 50_000, `Preview image too small: ${imgPath}`);
  });

  // Single published registry entry visible under Graphic Design & All Projects
  const published = getPublishedProjects(PROJECTS_REGISTRY);
  const matchingEntries = published.filter((p) => p.slug === 'adobe-photoshop-portfolio');
  assert.equal(matchingEntries.length, 1, 'Expected exactly one published Photoshop entry');
  assert.ok(matchingEntries[0].categories.includes('Graphic Design'));
  assert.equal(matchingEntries[0].ctaLabel, 'View Portfolio');
  assert.equal(matchingEntries[0].coverImageUrl, '/assets/portfolios/photoshop/page-11.jpg');
});
