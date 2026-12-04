import { expect, scrollThrough, test } from './fixtures';

const RECO = 'ReCo: Response-Consistent Locomotion with Policy-Aware MPC for Legged Manipulation media';

test.describe('home page', () => {
  test('renders every section without runtime or network errors', async ({ page, pageErrors }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Kefan Zhao — Robotics & Embodied AI');
    for (const id of ['about', 'research', 'projects', 'experience', 'education']) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
    }
    await scrollThrough(page);
    expect(pageErrors).toEqual([]);
  });

  test('every card links to a working project page', async ({ page, request }) => {
    await page.goto('/');
    const links = await page.$$eval('.research-card h3 a, .project-card h3 a', (as) =>
      as.map((a) => a.getAttribute('href') ?? ''),
    );
    expect(links.length).toBeGreaterThanOrEqual(4);
    expect(new Set(links).size).toBe(links.length);
    for (const href of links) {
      expect(href).toMatch(/^\/projects\/[\w-]+\.html$/);
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });

  test('category filter shows only matching projects and can be reset', async ({ page }) => {
    await page.goto('/');
    const grid = page.locator('[data-project-grid] > li');
    const total = await grid.count();
    const chip = page.locator('[data-filter] button[data-category="dexterous-hands"]');
    const expected = Number(await chip.locator('.count').textContent());
    await chip.click();
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
    await expect(grid.filter({ visible: true })).toHaveCount(expected);
    for (const item of await grid.filter({ visible: true }).all()) {
      await expect(item).toHaveAttribute('data-categories', /\bdexterous-hands\b/);
    }
    await page.locator('[data-filter] button[data-category="all"]').click();
    await expect(grid.filter({ visible: true })).toHaveCount(total);
  });

  test('in-page navigation targets exist and the CV link works', async ({ page, isMobile }) => {
    await page.goto('/');
    const hrefs = await page.$$eval('.site-nav a', (links) => links.map((a) => a.getAttribute('href') ?? ''));
    for (const href of hrefs.filter((h) => h.startsWith('#'))) {
      await expect(page.locator(href)).toBeAttached();
    }
    if (isMobile) await page.getByRole('button', { name: 'Toggle navigation' }).click();
    await page.locator('.site-nav .nav-cta').click();
    await expect(page).toHaveURL(/\/cv(\.html)?$/);
    await expect(page.locator('h1')).toHaveText('Kefan Zhao');
  });
});

test.describe('project pages', () => {
  test('load all media and link to neighbours', async ({ page, request, pageErrors }) => {
    await page.goto('/');
    const pages = await page.$$eval('.research-card h3 a, .project-card h3 a', (as) =>
      as.map((a) => a.getAttribute('href') ?? ''),
    );
    for (const href of pages) {
      await page.goto(href);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('.gallery')).toBeVisible();
      await expect(page.locator('.project-pager a').first()).toBeVisible();
      const media = await page.$$eval('.gallery img, .gallery video', (els) =>
        els.flatMap((el) => [
          el.dataset['src'] ?? el.getAttribute('src') ?? '',
          el instanceof HTMLVideoElement ? el.poster.replace(location.origin, '') : '',
        ]),
      );
      for (const src of media.filter((s) => s.startsWith('/'))) {
        expect((await request.get(src)).status(), `${href} → ${src}`).toBe(200);
      }
    }
    expect(pageErrors).toEqual([]);
  });

  test('pager navigates to the next project', async ({ page }) => {
    await page.goto('/projects/reco-legged-manipulation.html');
    const next = page.locator('.project-pager a.next');
    const href = await next.getAttribute('href');
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.project-pager a.prev')).toContainText('ReCo');
  });

  test('clips play while visible and carry a poster', async ({ page }) => {
    await page.goto('/projects/dynamic-manipulator-planning.html');
    const video = page.locator('.gallery__slide.is-active video');
    await expect(video).toHaveAttribute('poster', /\.webp$/);
    await video.scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true);
  });
});

test('no horizontal overflow on any page type', async ({ page }) => {
  for (const path of ['/', '/projects/reco-legged-manipulation.html', '/cv.html']) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test.describe('carousel', () => {
  test('next/prev/dots cycle slides, lazy-load images and keep hidden slides inert', async ({ page }) => {
    await page.goto('/');
    const carousel = page.getByRole('region', { name: RECO });
    await carousel.scrollIntoViewIfNeeded();
    const slides = carousel.locator('.gallery__slide');
    const count = await slides.count();
    expect(count).toBeGreaterThan(2);

    const second = slides.nth(1).locator('img');
    await expect(second).toHaveAttribute('data-src', /reco/);
    await expect(slides.nth(1)).toHaveAttribute('inert');

    await carousel.locator('.gallery__btn.next').dispatchEvent('click');
    await expect(slides.nth(1)).toHaveClass(/is-active/);
    await expect(slides.nth(1)).not.toHaveAttribute('inert');
    await expect(slides.nth(0)).toHaveAttribute('inert');
    await expect(second).not.toHaveAttribute('data-src');
    await expect.poll(() => second.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(1);

    await carousel.locator('.gallery__btn.prev').dispatchEvent('click');
    await carousel.locator('.gallery__btn.prev').dispatchEvent('click');
    await expect(slides.nth(count - 1)).toHaveClass(/is-active/);

    await carousel.locator('.gallery__dot').nth(2).dispatchEvent('click');
    await expect(slides.nth(2)).toHaveClass(/is-active/);
    await expect(carousel.locator('.gallery__dot').nth(2)).toHaveAttribute('aria-current', 'true');
  });

  test('the cross-page transition name follows the visible slide', async ({ page }) => {
    await page.goto('/');
    const carousel = page.getByRole('region', { name: RECO });
    const name = await carousel.getAttribute('data-vt-name');
    expect(name).toBeTruthy();
    const media = carousel.locator('.gallery__slide img');
    await expect(media.nth(0)).toHaveCSS('view-transition-name', name ?? '');
    await carousel.locator('.gallery__btn.next').dispatchEvent('click');
    await expect(media.nth(1)).toHaveCSS('view-transition-name', name ?? '');
    await expect(media.nth(0)).toHaveCSS('view-transition-name', 'none');
  });

  test('horizontal swipes change slides; vertical scrolling gestures do not', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'touch gestures');
    await page.goto('/');
    const carousel = page.getByRole('region', { name: RECO });
    await carousel.scrollIntoViewIfNeeded();
    const swipe = (dx: number, dy: number) =>
      carousel.evaluate(
        (el, { dx, dy }) => {
          const r = el.getBoundingClientRect();
          const x = r.left + r.width / 2;
          const y = r.top + r.height / 2;
          const touch = (cx: number, cy: number) =>
            new Touch({ identifier: 1, target: el, clientX: cx, clientY: cy });
          el.dispatchEvent(new TouchEvent('touchstart', { touches: [touch(x, y)], bubbles: true }));
          el.dispatchEvent(
            new TouchEvent('touchend', {
              changedTouches: [touch(x + dx, y + dy)],
              bubbles: true,
            }),
          );
        },
        { dx, dy },
      );
    const slides = carousel.locator('.gallery__slide');
    await swipe(-60, 120);
    await expect(slides.nth(0)).toHaveClass(/is-active/);
    await swipe(-80, 10);
    await expect(slides.nth(1)).toHaveClass(/is-active/);
    await swipe(80, -10);
    await expect(slides.nth(0)).toHaveClass(/is-active/);
  });
});

test.describe('lightbox', () => {
  test('opens from a gallery image, navigates, and closes with focus restored', async ({ page }) => {
    await page.goto('/');
    const carousel = page.getByRole('region', { name: RECO });
    await carousel.scrollIntoViewIfNeeded();
    const first = carousel.locator('.gallery__slide.is-active img');
    await first.focus();
    await page.keyboard.press('Enter');

    const lightbox = page.getByRole('dialog', { name: 'Media viewer' });
    await expect(lightbox).toBeVisible();
    await expect(lightbox.locator('.lb-caption')).toHaveText(/· 1 \/ 8$/);
    await expect(page.locator('body')).toHaveClass(/lightbox-open/);
    await page.keyboard.press('ArrowRight');
    await expect(lightbox.locator('.lb-caption')).toHaveText(/· 2 \/ 8$/);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(lightbox.locator('.lb-caption')).toHaveText(/· 8 \/ 8$/);
    await page.keyboard.press('Escape');
    await expect(lightbox).toBeHidden();
    await expect(first).toBeFocused();
  });

  test('keeps keyboard focus inside the open dialog', async ({ page }) => {
    await page.goto('/');
    const carousel = page.getByRole('region', { name: RECO });
    await carousel.scrollIntoViewIfNeeded();
    await carousel.locator('.gallery__slide.is-active img').dispatchEvent('click');
    const lightbox = page.getByRole('dialog', { name: 'Media viewer' });
    await expect(lightbox.locator('.lb-close')).toBeFocused();
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => !!document.activeElement?.closest('.media-lightbox'));
      expect(inside, `focus escaped after ${i + 1} Tab presses`).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('main')).not.toHaveAttribute('inert');
  });
});

test.describe('motion', () => {
  test('cards fade in on scroll when the page script runs', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/reveal-ready/);
    await expect(page.locator('html')).toHaveAttribute('data-reveal-active');
    const card = page.locator('.reveal').last();
    await expect(card).not.toHaveClass(/is-visible/);
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveClass(/is-visible/);
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });

  test('content stays visible when the page script fails to load', async ({ page }) => {
    await page.route(/\/_astro\/.*\.js$/, (route) => route.abort());
    await page.goto('/');
    const card = page.locator('.reveal').first();
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 }).toBe('1');
  });

  test('with reduced motion, nothing is hidden and clips do not autoplay', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/projects/dynamic-manipulator-planning.html');
    await expect(page.locator('html')).not.toHaveClass(/reveal-ready/);
    const video = page.locator('.gallery__slide.is-active video');
    await expect(video).toHaveJSProperty('controls', true);
    await page.waitForTimeout(500);
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await context.close();
  });
});

test.describe('mobile navigation', () => {
  test('menu toggles open and closes after choosing a link', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'menu button only shows on narrow screens');
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Toggle navigation' });
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(nav).toBeHidden();
    await toggle.click();
    await expect(nav).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await nav.getByRole('link', { name: 'Experience' }).click();
    await expect(nav).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('hero film', () => {
  test('loads when visible and plays', async ({ page }) => {
    await page.goto('/');
    const clip = page.locator('.hero__film video.card-clip');
    await clip.scrollIntoViewIfNeeded();
    await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => !v.paused && !!v.currentSrc)).toBe(true);
  });

  test('keeps its poster and never loads with reduced motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    const clip = page.locator('.hero__film video.card-clip');
    await page.waitForTimeout(500);
    expect(await clip.evaluate((v: HTMLVideoElement) => v.getAttribute('src'))).toBeNull();
    await expect(clip).toHaveAttribute('poster', /\.webp$/);
    await context.close();
  });
});

test('every page declares a social preview image that exists', async ({ page, request }) => {
  for (const path of ['/', '/projects/reco-legged-manipulation.html']) {
    await page.goto(path);
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image).toBe('https://chnyei.github.io/assets/og-image.jpg');
    const local = await request.get(new URL(image ?? '').pathname);
    expect(local.ok()).toBe(true);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  }
});

test.describe('hero name', () => {
  test('letters make way for the arm on wide screens and keep the accessible name', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');
    const name = page.locator('.hero__name');
    if (isMobile) {
      await expect(name.locator('.hero__ch')).toHaveCount(0);
      await expect(name).toHaveText('Kefan Zhao');
      return;
    }
    await expect(name).toHaveAttribute('aria-label', 'Kefan Zhao');
    await expect(name.locator('.hero__ch')).toHaveCount('Kefan Zhao'.length);
    await expect
      .poll(
        () =>
          name
            .locator('.hero__ch')
            .evaluateAll((els) => els.some((el) => (el as HTMLElement).style.transform)),
        { timeout: 12_000 },
      )
      .toBe(true);
  });

  test('stays plain text with reduced motion', async ({ browser }) => {
    const context = await browser.newContext({
      reducedMotion: 'reduce',
      viewport: { width: 1280, height: 800 },
    });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('.hero__name .hero__ch')).toHaveCount(0);
    await expect(page.locator('.hero__name')).toHaveText('Kefan Zhao');
    await context.close();
  });
});
