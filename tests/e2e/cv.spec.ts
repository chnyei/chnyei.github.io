import { cv } from '../../src/data/cv';
import { expect, test } from './fixtures';

test('CV renders every entry and links back to the portfolio', async ({ page, request, pageErrors }) => {
  await page.goto('/cv.html');
  await expect(page).toHaveTitle(cv.title);
  await expect(page.locator('main h2')).toHaveText([
    ...cv.sections.map((s) => s.heading),
    'Technical Skills',
  ]);
  // The published CV never carries phone numbers or the removed Automation line.
  await expect(page.locator('main')).not.toContainText('+65');
  await expect(page.locator('main')).not.toContainText('+86');
  await expect(page.locator('.skills')).not.toContainText('Automation:');
  const entries = cv.sections.flatMap((section) => section.entries);
  await expect(page.locator('.entry-head strong')).toHaveText(entries.map((e) => e.title));

  const saveLink = page.getByRole('link', { name: 'Save PDF' });
  await expect(saveLink).toBeVisible();
  await expect(saveLink).toHaveAttribute('download', 'Kefan_Zhao_CV.pdf');
  expect((await request.get('/assets/Kefan_Zhao_CV.pdf')).status()).toBe(200);

  await page.getByRole('link', { name: '← Portfolio' }).click();
  await expect(page.locator('.hero__name')).toBeVisible();
  expect(pageErrors).toEqual([]);
});
