const { test, expect } = require('@playwright/test');

test('homepage has GitHub title', async ({ page }) => {
  await page.goto('https://github.com');
  await expect(page).toHaveTitle(/GitHub/);
});
