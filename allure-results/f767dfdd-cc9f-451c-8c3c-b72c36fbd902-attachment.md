# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidations.spec.js >> @Web Visual Test
- Location: tests\moreValidations.spec.js:46:6

# Error details

```
Error: A snapshot doesn't exist at D:\PlayWrightAutomation\tests\moreValidations.spec.js-snapshots\landing-ChromeExecution-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - link "Small FlightAware airplane logo" [ref=e5] [cursor=pointer]:
      - /url: https://www.flightaware.com/
      - img "Small FlightAware airplane logo" [ref=e6]
    - button "Toggle navigation menu Menu" [ref=e9] [cursor=pointer]:
      - generic [ref=e10]: Toggle navigation menu
      - generic [ref=e11]: Menu
  - main [ref=e12]:
    - generic [ref=e13]:
      - generic:
        - img "hero background" [ref=e14]
        - link "Photo by concord977" [ref=e15] [cursor=pointer]:
          - /url: https://www.flightaware.com/photos/view/269247-1d5bc85681c81ea2da5fba8527aeb5348718ed52/all/sort/votes/page/2
          - img [ref=e16]
          - generic [ref=e18]: Photo by concord977
      - generic [ref=e19]:
        - heading "FlightAware is Central to Aviation" [level=1] [ref=e20]:
          - generic [ref=e21]: FlightAware
          - text: is Central to Aviation
        - generic [ref=e23]:
          - img [ref=e25]
          - generic [ref=e27]:
            - textbox [ref=e28]
            - generic:
              - generic: Search for
              - generic: tail
    - generic [ref=e29]:
      - generic [ref=e33]:
        - region "Map" [ref=e34]
        - link "© OpenStreetMap" [ref=e39] [cursor=pointer]:
          - /url: http://www.openstreetmap.org/copyright
      - generic [ref=e40]:
        - heading "Connect our global flight map to your digital platforms." [level=2] [ref=e41]
        - link "Optimize your experience" [ref=e42] [cursor=pointer]:
          - /url: https://www.flightaware.com/commercial/integrated-maps/
          - generic [ref=e43]:
            - text: Optimize your experience
            - img [ref=e44]
    - generic [ref=e47]:
      - generic [ref=e48]:
        - heading "Innovative products powered by best-in-class data." [level=2] [ref=e49]
        - heading "Elevate your business with AI-assisted technology from FlightAware Foresight." [level=3] [ref=e50]
        - link "Learn more about FlightAware Foresight" [ref=e51] [cursor=pointer]:
          - /url: https://www.flightaware.com/commercial/foresight/
          - generic [ref=e52]:
            - text: Learn more about FlightAware Foresight
            - img [ref=e53]
        - img "Elevate your business with AI-assisted technology from FlightAware Foresight." [ref=e56]
      - generic [ref=e58]:
        - heading "Delivering data to developers on demand." [level=2] [ref=e59]
        - heading "AeroAPI is a robust, query-based API giving developers access to a huge amount of FlightAware’s current and historical data." [level=3] [ref=e60]
        - link "Integrate AeroAPI into your platform" [ref=e61] [cursor=pointer]:
          - /url: https://www.flightaware.com/commercial/aeroapi/
          - generic [ref=e62]:
            - text: Integrate AeroAPI into your platform
            - img [ref=e63]
      - generic [ref=e67]:
        - heading "Unlock real-time global flight tracking and ADS-B flight data." [level=2] [ref=e68]
        - heading "Tap into the data feed inside FlightAware Firehose to access the status and information for all flights on the ground and in the air." [level=3] [ref=e69]
        - link "Discover more about FlightAware Firehose" [ref=e70] [cursor=pointer]:
          - /url: https://www.flightaware.com/commercial/firehose/
          - generic [ref=e71]:
            - text: Discover more about FlightAware Firehose
            - img [ref=e72]
      - link "See all products" [ref=e75] [cursor=pointer]:
        - /url: https://www.flightaware.com/commercial
        - generic [ref=e76]:
          - text: See all products
          - img [ref=e77]
    - generic [ref=e81]:
      - heading "Secure, private fleet tracking." [level=2] [ref=e82]
      - heading "Keep track of every aircraft in your private fleet—including helicopters—with customized monitoring packages tailored to operations of any size." [level=3] [ref=e83]
      - heading "Compare tiers" [level=4] [ref=e84]:
        - link "Compare tiers" [ref=e85] [cursor=pointer]:
          - /url: https://www.flightaware.com/commercial/global
          - generic [ref=e86]:
            - text: Compare tiers
            - img [ref=e87]
    - generic [ref=e90]:
      - heading "Watch the world take flight." [level=2] [ref=e91]
      - heading "Explore dynamic photos of aircraft taken and shared by the FlightAware community." [level=3] [ref=e92]
      - generic [ref=e93]:
        - img "Airbus A320 (EC-MQE)" [ref=e95]
        - img "Cessna Caravan (N558EX)" [ref=e97]
        - img "Gulfstream Aerospace Gulfstream G650 (N312AT)" [ref=e99]
        - img "Warbirds" [ref=e101]
        - img "Piper Tomahawk with Dog" [ref=e103]
        - img "Boeing 747-400 (PH-BFG)" [ref=e105]
        - img "Boeing 757-200" [ref=e107]
        - img "Boeing 777-200 (N852FD)" [ref=e109]
        - img "De Havilland Mosquito (N474PZ)" [ref=e111]
        - img "Boeing 787-8 (N787BA)" [ref=e113]
        - img "Canadair CL-415 SuperScooper (N385AC)" [ref=e115]
        - img "TFL3131" [ref=e117]
      - heading "See all photos" [level=4] [ref=e119]:
        - link "See all photos" [ref=e120] [cursor=pointer]:
          - /url: https://www.flightaware.com/photos
          - generic [ref=e121]:
            - text: See all photos
            - img [ref=e122]
    - generic [ref=e127]:
      - heading "Worldwide tracking, in your hands." [level=2] [ref=e128]
      - paragraph [ref=e129]: Download the FlightAware app to stay up to date on the go.
      - generic [ref=e130]:
        - link "apple-app-store" [ref=e131] [cursor=pointer]:
          - /url: https://apps.apple.com/us/app/live-flight-tracker/id316793974
          - img "apple-app-store" [ref=e132]
        - link "play-store" [ref=e133] [cursor=pointer]:
          - /url: https://play.google.com/store/apps/details?id=com.flightaware.android.liveFlightTracker
          - img "play-store" [ref=e134]
    - generic [ref=e136]:
      - heading "Customize your tracking." [level=2] [ref=e137]
      - paragraph [ref=e138]: Create your free FlightAware account and unlock real-time tracking, custom alerts, and more.
      - link "Sign up" [ref=e140] [cursor=pointer]:
        - /url: https://login.flightaware.com/signup
  - contentinfo [ref=e141]:
    - generic [ref=e143]:
      - img "FlightAware logo" [ref=e145]
      - generic [ref=e146]:
        - generic [ref=e147]:
          - button "About" [ref=e149] [cursor=pointer]
          - separator [ref=e150]
        - generic [ref=e151]:
          - button "Community" [ref=e153] [cursor=pointer]
          - separator [ref=e154]
          - button "Tracking" [ref=e156] [cursor=pointer]
          - separator [ref=e157]
        - generic [ref=e158]:
          - button "Products" [ref=e160] [cursor=pointer]
          - separator [ref=e161]
        - generic [ref=e162]:
          - button "Customer Service" [ref=e164] [cursor=pointer]
          - separator [ref=e165]
          - generic [ref=e166]:
            - link "Get our mobile apps" [ref=e167] [cursor=pointer]:
              - /url: https://www.flightaware.com/apps
              - img [ref=e168]
              - text: Get our mobile apps
            - navigation [ref=e170]:
              - list [ref=e171]:
                - listitem [ref=e172]:
                  - link "Facebook" [ref=e173] [cursor=pointer]:
                    - /url: https://www.facebook.com/FlightAware
                    - img [ref=e174]
                - listitem [ref=e176]:
                  - link "Instagram" [ref=e177] [cursor=pointer]:
                    - /url: https://www.instagram.com/flightaware/
                    - img [ref=e178]
                - listitem [ref=e180]:
                  - link "LinkedIn" [ref=e181] [cursor=pointer]:
                    - /url: https://www.linkedin.com/company/flightaware/
                    - img [ref=e182]
                - listitem [ref=e184]:
                  - link "X" [ref=e185] [cursor=pointer]:
                    - /url: https://twitter.com/flightaware
                    - img [ref=e186]
      - navigation [ref=e188]:
        - list [ref=e189]:
          - listitem [ref=e190]: © 2026 FlightAware
          - listitem [ref=e191]:
            - link "Privacy" [ref=e192] [cursor=pointer]:
              - /url: https://www.flightaware.com/about/privacy
          - listitem [ref=e193]:
            - text: /
            - link "Terms of Use" [ref=e194] [cursor=pointer]:
              - /url: https://www.flightaware.com/about/terms-of-use
          - listitem [ref=e195]:
            - link "Cookie Settings" [ref=e196] [cursor=pointer]:
              - /url: "#"
  - alert [ref=e197]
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
  48 |         await page.goto("https://www.flightaware.com/");
> 49 |         expect(await page.screenshot()).toMatchSnapshot('landing.png');
     |                                         ^ Error: A snapshot doesn't exist at D:\PlayWrightAutomation\tests\moreValidations.spec.js-snapshots\landing-ChromeExecution-win32.png, writing actual.
  50 | 
  51 | 
  52 |     })
  53 | 
  54 | 
```