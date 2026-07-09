// tests/sample.spec.js
const { test, expect } = require('@playwright/test');
const { waitForDebugger } = require('node:inspector');

test.describe('Sample Playwright Tests', () => {

  test('should open Google and check title', async ({ page }) => {
    // Go to Google
    await page.goto('https://www.google.com');
    
    // Expect title to contain "Google"
    await expect(page).toHaveTitle(/Google/);
  });

  test('should search for Playwright', async ({ page }) => {
    await page.goto('https://www.google.com');

    // Fill search box - Google uses textarea[name="q"] now
    await page.locator('textarea[name="q"]').fill('Playwright');
    
    // Press Enter
    await page.keyboard.press('Enter');
    
    // Wait for results and check
    await expect(page.locator('h3').first()).toBeVisible();
    await expect(page).toHaveURL(/search/);
    waitForDebugger
  });

  test('should take screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await page.screenshot({ path: 'playwright-home.png' });
  });

});  
//abc
//abcd
