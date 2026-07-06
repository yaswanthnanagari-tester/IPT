import { test, expect } from '@playwright/test';
test('flipkart', async ({page}) => {
    await page.goto("https://www.flipkart.com");
    await page.waitForTimeout(4000);
    await page.locator('//span[@role="button" and text()="✕"]').click()
    await page.locator('//a[text()="Login"]').click();
    await page.waitForTimeout(4000);
})