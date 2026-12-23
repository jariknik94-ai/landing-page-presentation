import { expect, test } from '@playwright/test';

const phone = { width: 390, height: 664 };

test('mobile menu follows an anchor and returns focus on Escape', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/');
  const header = page.getByRole('banner');
  await expect(header).toHaveAttribute('data-enhanced', '');

  const menu = header.locator('details');
  const toggle = menu.locator('summary');
  const education = menu.locator('a[href="#education"]');

  await toggle.click();
  await expect(education).toBeVisible();
  await education.focus();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(menu).toHaveJSProperty('open', false);

  await toggle.click();
  await education.click();
  await expect(page).toHaveURL(/#education$/);
  await expect(page.locator('#education')).toBeFocused();
  await expect(menu).toHaveJSProperty('open', false);
  await expect(education).toHaveAttribute('aria-current', 'location');
});

test.describe('mobile menu without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: phone });

  test('opens and follows an anchor', async ({ page }) => {
    await page.goto('/');
    await page.locator('header summary').click();
    await page.locator('#site-nav').getByRole('link', { name: 'Проекты' }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator('#projects h2')).toBeInViewport();
  });
});

test('career links identify their cases and the PDF files respond directly', async ({ page }) => {
  await page.goto('/');
  const caseLinks = page.locator('#experience a[href^="#project-"]');
  const links = await caseLinks.evaluateAll((elements) =>
    elements.map((element) => ({
      name: element.getAttribute('aria-label'),
      target: element.getAttribute('href'),
    })),
  );

  expect(links.length).toBeGreaterThan(0);
  expect(new Set(links.map(({ name }) => name)).size).toBe(links.length);
  for (const { name, target } of links) {
    const heading = page.locator(`${target} h3`);
    await expect(heading).toBeAttached();
    expect(name).toBe(`Смотреть кейс «${await heading.textContent()}»`);
  }

  await expect(page.locator('#contact a[download]')).toHaveCount(0);
  for (const profile of ['system-analyst', 'solution-architect', 'cybersecurity']) {
    const response = await page.request.get(`/resumes/vladimir-skvortsov-${profile}.pdf`);
    await expect(response).toBeOK();
    expect(response.headers()['content-type']).toContain('application/pdf');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
});

test('both hero links fit on short screens', async ({ page }) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 534, height: 320 },
    { width: 667, height: 310 },
    { width: 1000, height: 500 },
    { width: 1001, height: 500 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready.then(() => null));
    for (const name of ['Связаться', 'Посмотреть результаты']) {
      await expect(page.locator('#top').getByRole('link', { name })).toBeInViewport({
        ratio: 0.99,
      });
    }
  }
});

test('mobile case shows the result first and forced colors preserve controls', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  const menuLine = page.locator('header summary span').first();
  await expect(menuLine).toHaveCSS('border-top-style', 'solid');
  await expect(menuLine).toHaveCSS('border-top-width', '1px');

  await page.locator('#top').getByRole('link', { name: 'Посмотреть результаты' }).click();
  const feature = page.locator('#project-sber-dfa');
  await expect(feature.getByRole('heading', { level: 4 }).first()).toHaveText('Результат');
  await expect(feature.getByRole('heading', { name: 'Результат' })).toBeInViewport();

  const indicator = await feature
    .locator('summary')
    .evaluate((summary) => getComputedStyle(summary, '::after').backgroundImage);
  expect(indicator).toContain('linear-gradient');
});
