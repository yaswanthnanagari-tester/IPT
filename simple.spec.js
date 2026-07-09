// use this xpath and select option 1 & 3 //div[@class="tabs flex flex-wrap border-b mb-4"]/descendant::button[@data-target="simple-dropdown"]/following::div[@id="simple-dropdown"]//option

// import { test, expect } from '@playwright/test';
// test('launch a url', async ({ page }) => {
//     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
//     await page.waitForLoadState('domcontentloaded');
//     await page.locator('button[data-target="simple-dropdown"]').click();
//     // Use selectOption on the underlying <select> to avoid click issues on option elements
//     await page.selectOption('#simple-dropdown', { index: 1 });
//     await page.selectOption('#simple-dropdown', { index: 2 });

// });



// import { test, expect } from '@playwright/test';

// test('select dropdown options', async ({ page }) => {
//     await page.goto('https://testautomationcentral.com/demo/dropdown.html');

    
//     // Click the "Simple Dropdown" tab first if needed
//     await page.locator('button[data-target="simple-dropdown"]').click();
//     await page.pause(); // Opens Playwright Inspector
//     // Method 1: Select by value
//     await page.locator('#simple-dropdown select').selectOption('1'); // selects option with value="1"
    
//     // Method 2: Select by visible text
//     await page.locator('#simple-dropdown select').selectOption({ label: 'Option 3' });
    
//     // Method 3: Select by index 
//     await page.locator('#simple-dropdown select').selectOption({ index: 2 }); // 3rd option, 0-based
    
//     // Verify selection
//     await expect(page.locator('#simple-dropdown select')).toHaveValue('3');
// });

// import { test, expect } from '@playwright/test';

// test('select dropdown options', async ({ page }) => {
//     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
    
//     // 1. Click the "Simple Dropdown" tab
//     await page.locator('button[data-target="simple-dropdown"]').click();
    
//     // 2. Click the dropdown to open it
//     await page.locator('#simple-dropdown button.dropdown-toggle').click();
    
//     // 3. Click the option you want
//     await page.locator('#simple-dropdown .dropdown-menu >> text=Option 1').click();
    
//     // Verify the button text changed
//     await expect(page.locator('#simple-dropdown button.dropdown-toggle')).toContainText('Option 1');
// });


// import {test} from '@playwright/test';

// test('select dropdown options', async ({ page }) => {
//     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
    
//     // 1. Click the "Simple Dropdown" tab
//     await page.locator('button[data-target="simple-dropdown"]').click();
    
//     // 2. Click the dropdown to open it
//     await page.locator('#simple-dropdown button.dropdown-toggle').click();
    
//     // 3. Click the option you want
//     await page.locator('#simple-dropdown .dropdown-menu >> text=Option 1').click();
    
//     // Verify the button text changed
//     await expect(page.locator('#simple-dropdown button.dropdown-toggle')).toContainText('Option 1');
// });


import { test, expect } from '@playwright/test';

test('select dropdown options', async ({ page }) => {
    await page.goto('https://testautomationcentral.com/demo/dropdown.html');
    
    // 1. Click the "Simple Dropdown" tab
    await page.getByRole('button', { name: 'Simple Dropdown' }).click();
    
    // 2. Click the dropdown to open it - this site uses select tag actually
    const dropdown = page.locator('#simple-dropdown');
    await dropdown.click();
    
    // 3. Click the option
    await page.locator('#simple-dropdown option[value="1"]').click();
    
    // Verify
    await expect(dropdown).toHaveValue('1');
});