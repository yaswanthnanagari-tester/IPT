import { test, expect } from '@playwright/test';

test('get Rahul gandhi trend', async ({ page }) => {
  await page.goto('https://in.search.yahoo.com/?fr2=inr');

  const trend = page.locator('//span[text()="Trending now"]/ancestor::li[@class="last"]/descendant::a[4]');
  await expect(trend).toBeVisible();

  console.log(await trend.textContent());
});