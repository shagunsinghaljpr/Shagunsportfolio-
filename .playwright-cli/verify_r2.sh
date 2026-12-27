#!/usr/bin/env bash
set -euo pipefail
trap 'playwright-cli close >/dev/null 2>&1 || true' EXIT

playwright-cli open --browser=chromium http://localhost:3000
playwright-cli run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(450);

  const sectionProjects = page.locator('#section-projects');
  await sectionProjects.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  // 1. Verify category filter labels & counts (no hidden draft projects)
  const filterLabels = await sectionProjects.locator('button[aria-pressed]').allTextContents();
  const allCardsCount = await sectionProjects.locator('article').count();

  const smFilter = sectionProjects.getByRole('button', { name: /Social Media Management/i }).first();
  await smFilter.click();
  await page.waitForTimeout(250);
  const cardsInSm = await sectionProjects.locator('article').count();

  const reelsFilter = sectionProjects.getByRole('button', { name: /Reels & Video Content/i }).first();
  await reelsFilter.click();
  await page.waitForTimeout(250);
  const cardsInReels = await sectionProjects.locator('article').count();
  const reelsTitles = await sectionProjects.locator('article h3').allTextContents();

  // Switch back to Social Media Management for back-navigation restoration check
  await smFilter.click();
  await page.waitForTimeout(250);

  const scrollBeforeOpen = await page.evaluate(() => window.scrollY);
  await page.screenshot({ path: '.playwright-cli/sb-r2-desktop-grid.png', fullPage: false });

  // 2. Click 'View Carousel' on Six Brands, Six Stories
  const viewCarouselBtn = sectionProjects.getByRole('button', { name: /View Carousel: Six Brands, Six Stories/i });
  await viewCarouselBtn.click();
  await page.waitForTimeout(600);

  const urlAfterViewCarousel = page.url();
  const counterAtOpen = await page.getByTestId('six-brands-slide-counter').textContent();

  // Click Back to Projects and confirm filter + scroll restoration
  await page.getByRole('button', { name: /Back to Projects/i }).first().click();
  await page.waitForTimeout(450);
  const scrollAfterBack = await page.evaluate(() => window.scrollY);
  const filterStillPressed = await smFilter.getAttribute('aria-pressed');

  // 3. Click 'Explore Case Study' to open at Section 01
  const exploreBtn = sectionProjects.getByRole('button', { name: /Explore Case Study: Six Brands, Six Stories/i });
  await exploreBtn.click();
  await page.waitForTimeout(550);

  // Verify unconfirmed My role / Project duration are omitted & all 7 sections exist
  const sectionCheck = await page.evaluate(() => {
    const body = document.body.textContent || '';
    return {
      hasSec01: Boolean(document.getElementById('section-01-overview')),
      hasSec02: Boolean(document.getElementById('section-02-moodboard')),
      hasSec03: Boolean(document.getElementById('section-03-strategy')),
      hasSec04: Boolean(document.getElementById('section-04-execution')),
      hasSec05: Boolean(document.getElementById('section-05-gallery')),
      hasSec06: Boolean(document.getElementById('section-06-performance')),
      hasSec07: Boolean(document.getElementById('section-07-final')),
      hasOpeningQuote: body.includes('where they’ll wake up'),
      hasUnavailableLine: body.includes('Campaign-wide performance data is unavailable.'),
      hasSnapshotLabel: body.includes('Hair Masters · single-post snapshot'),
      omitsMyRoleLabel: !Array.from(document.querySelectorAll('#section-01-overview dt')).some(dt => dt.textContent?.trim() === 'My role'),
      omitsDurationLabel: !Array.from(document.querySelectorAll('#section-01-overview dt')).some(dt => dt.textContent?.trim() === 'Project duration'),
      noFilenameLeaks: !/\.(webp|mp4|jpeg|jpg)\b/i.test(body),
    };
  });

  // 4. Test all 6 chapter links (01, 03, 05, 07, 09, 11) + transition 10 -> 11 + final slide 13 + videos
  const carouselRegion = page.locator('[aria-roledescription=\"carousel\"]').first();
  await carouselRegion.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  const chapterResults = [];
  for (const label of ['Hunky Dory', 'The Kurki Heritage', 'The Elite’s', 'Darbar', 'Swarn Mahal', 'Hair Masters']) {
    await page.locator('#section-05-gallery nav').getByRole('button', { name: new RegExp(label, 'i') }).click();
    await page.waitForTimeout(150);
    chapterResults.push(await page.getByTestId('six-brands-slide-counter').textContent());
  }

  // Test transition 10 -> 11
  await page.getByRole('button', { name: /Open Slide 10/i }).click();
  await page.waitForTimeout(150);
  const at10 = await page.getByTestId('six-brands-slide-counter').textContent();

  // Check video playback & auto-pause on navigation
  const videoTestResult = await page.evaluate(async () => {
    const videos = Array.from(document.querySelectorAll('#section-05-gallery video'));
    const video10 = videos[4]; // slide 10 is the 5th video
    const loadedSrcs = videos.map(v => ({
      src: v.getAttribute('src'),
      readyState: v.readyState,
      networkState: v.networkState
    }));
    let played = false;
    try {
      await video10.play();
      played = !video10.paused;
    } catch {
      video10.muted = true;
      await video10.play().catch(() => {});
      played = !video10.paused;
    }
    return { count: videos.length, loadedSrcs, playedBeforeStep: played };
  });

  // Navigate Next -> should pause video 10 and arrive cleanly at Slide 11
  await page.locator('[aria-roledescription=\"carousel\"]').getByRole('button', { name: 'Next slide' }).click();
  await page.waitForTimeout(250);
  const at11AndPaused = await page.evaluate(() => {
    const videos = Array.from(document.querySelectorAll('#section-05-gallery video'));
    const anyPlaying = videos.some(v => !v.paused);
    return {
      counter: document.querySelector('[data-testid=\"six-brands-slide-counter\"]')?.textContent,
      allVideosPausedAfterStep: !anyPlaying
    };
  });

  // Keyboard ArrowRight to 12 and 13
  await carouselRegion.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(150);
  const at13Counter = await page.getByTestId('six-brands-slide-counter').textContent();
  const at13Editorial = await page.evaluate(() => {
    const el = document.querySelector('[data-testid=\"active-slide-editorial-note\"]');
    const style = el ? getComputedStyle(el) : null;
    const dots = Array.from(document.querySelectorAll('#section-05-gallery [role=\"tablist\"] button'));
    const dotTops = new Set(dots.map(d => Math.round(d.getBoundingClientRect().top)));
    return {
      text: el?.textContent?.trim() ?? '',
      opacity: style?.opacity ?? '',
      dotCount: dots.length,
      dotRowsDesktop: dotTops.size
    };
  });

  // Screenshot Slide 13 + desktop carousel + side editorial panel
  await page.screenshot({ path: '.playwright-cli/sb-r2-desktop-carousel.png', fullPage: false });

  // Open Fullscreen and verify Escape closes + restores focus
  const fsTrigger = page.getByRole('button', { name: /Open full-screen viewer/i });
  await fsTrigger.click();
  await page.waitForTimeout(200);
  const fsCounter = await page.getByTestId('six-brands-fullscreen-counter').textContent();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  const fsClosed = (await page.locator('[role=\"dialog\"]').count()) === 0;
  const focusRestored = await page.evaluate(() =>
    document.activeElement?.getAttribute('aria-label')?.includes('Open full-screen viewer') ?? false
  );

  // Verify direct page refresh on deep link
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(350);
  const urlAfterReload = page.url();
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // 5. Mobile viewport test (390x844) + touch swipe + zero horizontal overflow
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  await page.locator('#section-05-gallery').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  const mobileStage = page.getByTestId('six-brands-slide-stage');
  const stageBox = await mobileStage.boundingBox();
  if (stageBox) {
    await page.mouse.move(stageBox.x + stageBox.width * 0.75, stageBox.y + stageBox.height * 0.45);
    await page.mouse.down();
    await page.mouse.move(stageBox.x + stageBox.width * 0.25, stageBox.y + stageBox.height * 0.45, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(250);
  }
  const mobileCounterAfterSwipe = await page.getByTestId('six-brands-slide-counter').textContent();
  const mobileMetrics = await page.evaluate(() => {
    const dots = Array.from(document.querySelectorAll('#section-05-gallery [role=\"tablist\"] button'));
    const dotTops = new Set(dots.map(d => Math.round(d.getBoundingClientRect().top)));
    const stickyHeader = document.querySelector('header');
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      dotRowsMobile: dotTops.size,
      stickyBarHeight: stickyHeader ? Math.round(stickyHeader.getBoundingClientRect().height) : 0
    };
  });
  await page.screenshot({ path: '.playwright-cli/sb-r2-mobile-carousel.png', fullPage: false });

  // Verify all 8 image assets loaded naturally
  const imageReadiness = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('#section-05-gallery img'));
    return imgs.map(img => ({
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight
    }));
  });

  // Test closing CTA 'Discuss a Social Media Project' -> #section-12-contact
  await page.setViewportSize({ width: 1440, height: 900 });
  const discussBtn = page.getByRole('button', { name: 'Discuss a Social Media Project' });
  await discussBtn.click();
  await page.waitForTimeout(450);
  const contactReached = await page.evaluate(() => Boolean(document.getElementById('section-12-contact')));

  const result = {
    filterLabels,
    allCardsCount,
    cardsInSm,
    cardsInReels,
    reelsTitles,
    urlAfterViewCarousel,
    counterAtOpen,
    scrollBeforeOpen,
    scrollAfterBack,
    filterStillPressed,
    sectionCheck,
    chapterResults,
    at10,
    videoTestResult,
    at11AndPaused,
    at13Counter,
    at13Editorial,
    fsCounter,
    fsClosed,
    focusRestored,
    urlAfterReload,
    desktopOverflow,
    mobileCounterAfterSwipe,
    mobileMetrics,
    imageCount: imageReadiness.length,
    allImagesLoaded: imageReadiness.every(i => i.complete && i.naturalWidth > 0),
    contactReached
  };
  return JSON.stringify(result, null, 2);
}"
playwright-cli console error || true
