import { test, expect } from '@playwright/test';

test('csk points xpath', async ({ page }) => {
    await page.goto('https://www.iplt20.com/matches/points-table');
    await page.waitForLoadState('networkidle');

    const cskRow = page.locator('tbody#pointsdata tr', { hasText: 'Chennai Super Kings' });
    await expect(cskRow).toBeVisible({ timeout: 10000 });

    let cskPoints = await cskRow.locator('td').nth(5).textContent();
    if (!cskPoints?.trim()) {
        cskPoints = await cskRow.locator('td').last().textContent();
    }

    expect(cskPoints?.trim()).toBeTruthy();
    console.log('CSK Points:', cskPoints?.trim());
});