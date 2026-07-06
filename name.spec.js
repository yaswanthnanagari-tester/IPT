import { test, expect } from '@playwright/test';

test('get cheapest product on Myntra', async ({ page }) => {
  await page.goto('https://www.myntra.com/boy-tshirts');

  // Wait for products to load
  await page.waitForSelector('//li[@data-id]', { timeout: 30000 });

  // Scroll to load more products - optional
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1500);
  }

  // Get all product data in one go using XPath
  const products = await page.locator('//li[@data-id]').evaluateAll(cards =>
    cards.map(card => {
      const priceEl = card.querySelector('[class*="product-"][class*="Price"]');
      const brandEl = card.querySelector('.product-brand');
      const nameEl = card.querySelector('.product-product');

      const price = priceEl? Number(priceEl.textContent.replace(/\D/g, '')) : null;

      return {
        brand: brandEl?.textContent?.trim() || 'N/A',
        name: nameEl?.textContent?.trim() || 'N/A',
        price: price
      };
    }).filter(p => p.price)
  );

  const count = products.length;
  const cheapest = products.reduce((min, p) => p.price < min.price? p : min);

  console.log('Number of products loaded:', count);
  console.log('Minimum Price:', cheapest.price);
  console.log('Product Name:', cheapest.name);
  console.log('Brand:', cheapest.brand);

  expect(count).toBeGreaterThan(0);
  expect(cheapest.price).toBeGreaterThan(0);
});