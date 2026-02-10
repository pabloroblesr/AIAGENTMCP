const { test, expect } = require('@playwright/test');

test('purchase iphone X and verify in cart', async ({ page }) => {
  // Navigate directly to the shop page to ensure products are visible
  await page.goto('https://rahulshettyacademy.com/angularpractice/shop');
  await page.waitForSelector('.card');

  // Find and add iPhone X to cart
  const products = page.locator('.card');
  const count = await products.count();
  console.log('found product cards:', count);
  for (let i = 0; i < count; ++i) {
    const productCard = products.nth(i);
    const title = (await productCard.locator('h4').textContent()) || '';
    console.log(`product[${i}] = ${title.trim()}`);
    if (title.trim().toLowerCase().includes('iphone x')) {
      // Click the first button in the card (Add to Cart)
      console.log('clicking add for product', title.trim());
      await productCard.locator('button').first().click();
      break;
    }
  }

  // Click the checkout link on the top right
  console.log('entering here');
  const checkoutLink = page.locator('a:has-text("Checkout")').first();
  console.log('clicking checkout link at:', await checkoutLink.textContent());

  await checkoutLink.click();
  await page.waitForLoadState('networkidle');

  // Verify iPhone X is in the cart - check all text on the page
  const pageContent = await page.content();
  const iphoneFound = pageContent.toLowerCase().includes('iphone x');
  
  expect(iphoneFound).toBe(true);
});
