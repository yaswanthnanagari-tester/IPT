const { test, expect } = require('@playwright/test');

test('myntra', async ({ page }) => {
    await page.goto('https://www.myntra.com/boy-tshirts', { waitUntil: 'domcontentloaded' });
    const tshirt = page.locator('//li[@class ="product-base"]');
    await page.waitForSelector('//li[@class ="product-base"]');
    console.log(await tshirt.count());
});