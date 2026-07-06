// import { test } from '@playwright/test';

// test('count and min price', async ({ page }) => {

//   await page.goto('https://www.myntra.com/boy-tshirts');

//   await page.waitForSelector('.product-base');

//   const count = await page.locator('.product-base').count();

//   const prices = await page.locator('.product-discountedPrice').allTextContents();

//   //Convert price strings to numbers and ignore non-numeric entries
//   const numericPrices = prices
//     .map(p => parseInt(p.replace(/\D/g, ''), 10))
//     .filter(n => !Number.isNaN(n));

//   const minPrice = numericPrices.length > 0 ? Math.min(...numericPrices) : 0;

//   console.log('Minimum Price:', minPrice);
//   console.log('Product Count:', count);
// });