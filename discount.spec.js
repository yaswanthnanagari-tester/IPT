import { test } from '@playwright/test';

test('Robust price extraction', async ({ page }) => {

  await page.goto('https://www.myntra.com/boy-tshirts');

  const products = page.locator('.product-base');
  const count = await products.count();

  for (let i = 0; i < count; i++) {
    const product = products.nth(i);

    const name = await product.locator('.product-product').textContent();

    const discounted = await product
      .locator('.product-discountedPrice')
      .textContent();

    const original = await product
      .locator('.product-strike')
      .textContent()
      .catch(() => 'No Discount');

    console.log(`${name} | ${discounted} | ${original}`);
  }
});