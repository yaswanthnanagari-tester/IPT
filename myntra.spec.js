const { test } = require('@playwright/test');

test('get min price', async ({ page }) => {
  await page.goto('https://www.myntra.com/boy-tshirts');
  
  // 1. Use XPath to get all price elements
  const priceElements = await page.locator("xpath=//span[@class='product-discountedPrice']").all();
  
  // 2. Extract text and convert to numbers
  const prices = [];
  for (const element of priceElements) {
    const text = await element.textContent(); // "Rs. 199"
    const num = parseInt(text.replace(/[^0-9]/g, '')); // 199
    prices.push(num);
  }
  
  // 3. Find min
  const minPrice = Math.min(...prices);
  console.log('Min price:', minPrice); // 199
});