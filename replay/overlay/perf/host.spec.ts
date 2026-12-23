import { expect, test } from '@playwright/test';

test('host', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/new/hosts/host20.pairrun.test');
    await expect(page.getByText('host20.pairrun.test').first()).toBeVisible();
  });
});
