import { expect, test as setup } from '@playwright/test';

// The user the app's own seeds make, with the password from app.seed, for a throwaway database only.
setup('log in', async ({ page }) => {
  await page.goto('/users/login');
  await page.locator('input[name="login[login]"]').fill('admin');
  await page.locator('input[name="login[password]"]').fill('pairrun-test-only');
  await page.locator('button[type="submit"]').click();
  await expect(page).not.toHaveURL(/users\/login/);
});
