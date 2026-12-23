import { expect, test } from '@playwright/test';

test('hosts', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/hosts?per_page=40');
    await expect(page.getByRole('link', { name: 'host01.pairrun.test' })).toBeVisible();
  });
});
