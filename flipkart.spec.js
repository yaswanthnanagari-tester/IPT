//const { test, expect } = require('@playwright/test');

//test('Flipkart login', async ({ page }) => {
   // await page.goto("https://www.flipkart.com/", { waitUntil: "domcontentloaded" });
    
    // Close login popup if present
    //if (await page.locator("button:has-text('✕')").isVisible()) {
   //     await page.locator("button:has-text('✕')").click();
   // }
    
    // Hover and click
    //await page.locator("xpath=//span[text()='Login']").hover();
    //await page.locator("text=Sign Up").click();
    
   // await page.waitForURL("**/account/login**");  // Flipkart uses same URL for login/signup
//});


//const { test, expect } = require('@playwright/test');

//test('Flipkart signup via hover', async ({ page }) => {
  // Increase timeout for this test since Flipkart is slow
  //test.setTimeout(60000);

 // await page.goto("https://www.flipkart.com/", { waitUntil: "domcontentloaded" });

  // Close login popup if present - use waitFor with timeout:0 to avoid waiting
 // const closeBtn = page.locator("button:has-text('✕')");
  //if (await closeBtn.isVisible({ timeout: 3000 })) {
   // await closeBtn.click();
  //}

  // Make sure Login span is actually there before hover
  //const loginSpan = page.locator("xpath=//span[text()='Login']");
  //await expect(loginSpan).toBeVisible({ timeout: 10000 });
  
  // Hover and click
 // await loginSpan.hover();
  
  // Flipkart renders the dropdown async, so wait for Sign Up to appear
 // const signupLink = page.locator("text=Sign Up");
  //await expect(signupLink).toBeVisible({ timeout: 5000 });
  //await signupLink.click();

  // Flipkart uses same URL but shows signup form
  //await expect(page.locator("text=Enter Mobile number")).toBeVisible();
//});



const { test, expect } = require('@playwright/test');

test('Flipkart login with mobile number', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto("https://www.flipkart.com/", { waitUntil: "domcontentloaded" });

  const closeBtn = page.locator("button:has-text('✕')");
  if (await closeBtn.isVisible({ timeout: 3000 })) {
    await closeBtn.click();
  }

  // Click Login to open modal
  const loginSpan = page.locator("xpath=//span[text()='Login']");
  await expect(loginSpan).toBeVisible({ timeout: 10000 });
  await loginSpan.click();

  // FIX: Login modal uses different placeholder
  const mobileInput = page.locator("input[placeholder='Enter Email/Mobile Number']");
  await expect(mobileInput).toBeVisible({ timeout: 10000 });
  await mobileInput.fill('9676798039');

  // This modal uses "Request OTP" button, not "CONTINUE"
  const otpBtn = page.locator("button:has-text('Request OTP')");
  await expect(otpBtn).toBeEnabled();
  await otpBtn.click();

  await expect(page.locator("text=Please enter the OTP")).toBeVisible({ timeout: 10000 });
  console.log("OTP sent to 9676798039");
});