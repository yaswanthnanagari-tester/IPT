import { test, expect } from '@playwright/test';

test('google suggestions xpath', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.locator('textarea[aria-label="Search"]').fill('india');
  
  // Wait for suggestions to load
  await page.waitForSelector("//ul[@role='listbox']");

  // Get all suggestions using XPath
  const suggestions = page.locator("//ul[@role='listbox']//li");

  // Click first suggestion
  const indiaSuggestion = page.locator("//ul[@role='listbox']//li").first();
  await expect(indiaSuggestion).toBeVisible();
  await indiaSuggestion.click();
});