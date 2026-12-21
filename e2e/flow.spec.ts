import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tabTo } from './keyboard';

test('check an offer with the keyboard', async ({ page }) => {
  await page.goto('/');
  await tabTo(page, page.getByRole('button', { name: /Lichtenberg/ }));
  await page.keyboard.press('Enter');
  await expect(page.getByText('Nothing strange found.')).toBeVisible();
  await tabTo(page, page.getByLabel('A deposit to send me the keys by post'));
  await page.keyboard.press('Space');
  await expect(page.getByText('Do not pay.')).toBeVisible();
});

test('no accessibility violations, colour contrast included', async ({ page }) => {
  await page.goto('/');
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
  await page.getByRole('button', { name: /Prenzlauer Berg/ }).click();
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
});

test('nothing overflows sideways', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
