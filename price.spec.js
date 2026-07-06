import { test } from '@playwright/test';

test('Min price using complex XPath without index', async ({ page }) => {

  await page.goto('https://www.myntra.com/boy-tshirts');
  await page.waitForSelector('//li[contains(@class,"product-base")]');

  const products = page.locator('//li[contains(@class,"product-base")]');

  const minProduct = await products.evaluateAll(cards =>
    cards.map(card => {
      const priceEl = card.querySelector('.product-discountedPrice');
      const nameEl = card.querySelector('.product-product');

      const price = parseInt(priceEl?.innerText.replace(/\D/g, '')) || Infinity;

      return {
        name: nameEl?.innerText,
        price
      };
    }).reduce((a, b) => a.price < b.price ? a : b)
  );

  console.log('Minimum Price:', minProduct.price);
  console.log('Product Name:', minProduct.name);
});