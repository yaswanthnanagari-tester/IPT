import { test, expect } from '@playwright/test';

test('google suggestions xpath', async ({ page }) => {
  await page.goto('https://www.google.com/');
  
  // Handle cookie popup if visible
  const acceptBtn = page.locator('button:has-text("Accept all")');
  if (await acceptBtn.isVisible()) {
    await acceptBtn.click();
  }
  
  await page.locator('textarea[aria-label="Search"]').fill('india');
  
  // Wait for suggestions to load
  await page.waitForSelector("//ul[@role='listbox']");
  
  // Get all suggestions using XPath
  const suggestions = page.locator("//ul[@role='listbox']//li");
  
  // Get count
  const count = await suggestions.count();
  console.log(`Total suggestions found: ${count}`);
  
  // Print text of each suggestion
  const allTexts = await suggestions.allTextContents();
  console.log('Suggestion list:');
  allTexts.forEach((text, index) => {
    console.log(`${index + 1}. ${text}`);
  });
  
  // Click first suggestion
  const firstSuggestion = suggestions.first();
  await expect(firstSuggestion).toBeVisible();
  await firstSuggestion.click();
});