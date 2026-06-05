# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidations.spec.js >> @Web Visual Test
- Location: tests\moreValidations.spec.js:46:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.flightaware.com/", waiting until "load"

```

# Test source

```ts
  1  | const {test,expect} = require("@playwright/test");
  2  | 
  3  | 
  4  | test.describe.configure({mode:'parallel'}) // to run tests in sequence, by default it runs in parallel
  5  | test("@Web Popup Validations",async ({page})=>
  6  | {
  7  | 
  8  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  9  |     // await page.goto("https://www.google.com");
  10 |     // await page.goBack();
  11 |     // await page.goForward();
  12 | 
  13 |     await expect (page.locator("#displayed-text")).toBeVisible();
  14 |     await page.locator("#hide-textbox").click();
  15 |     await expect (page.locator("#displayed-text")).toBeHidden();
  16 |     await page.pause();
  17 | 
  18 |     //Handling dialog
  19 |     await page.locator("#confirmbtn").click();
  20 |     page.on('dialog',dialog => dialog.accept());
  21 |     await page.locator("#confirmbtn").click();
  22 | 
  23 |     //Handling Hover
  24 |     await page.locator("#mousehover").hover();
  25 | 
  26 |     //Handling Frames
  27 |     const framesPage= page.frameLocator("#courses-iframe");
  28 |     
  29 | })
  30 | 
  31 | test("@Web Screenshot & Visual Comparison", async({page}) =>
  32 |     {
  33 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  34 |     await expect (page.locator("#displayed-text")).toBeVisible();
  35 |     await page.locator('#displayed-text').screenshot({path:'partialScreenshot.png'});
  36 |     await page.locator("#hide-textbox").click();
  37 | 
  38 |     await page.screenshot({path: 'screenshot.png'});
  39 |     await expect (page.locator("#displayed-text")).toBeHidden();
  40 | 
  41 |     });
  42 | 
  43 | 
  44 |     // Visual testing screenshot to screenshot comparison
  45 | 
  46 | test.only("@Web Visual Test", async({page})=>
  47 |     {
> 48 |         await page.goto("https://www.flightaware.com/");
     |                    ^ Error: page.goto: Test timeout of 30000ms exceeded.
  49 |         expect(await page.screenshot()).toMatchSnapshot('landing.png');
  50 | 
  51 | 
  52 |     })
  53 | 
  54 | 
```