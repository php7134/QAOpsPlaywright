import {test, expect} from "@playwright/test";

test.describe.configure({mode:'parallel'}) // to run tests in parallel
test("@Web Popup Validations",async ({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com");
    // await page.goBack();
    // await page.goForward();

    await expect (page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect (page.locator("#displayed-text")).toBeHidden();
    await page.pause();

    //Handling dialog
    await page.locator("#confirmbtn").click();
    page.on('dialog',dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    //Handling Hover
    await page.locator("#mousehover").hover();

    //Handling Frames
    const framesPage= page.frameLocator("#courses-iframe");
    
})

test("@Web Screenshot & Visual Comparison", async({page}) =>
    {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect (page.locator("#displayed-text")).toBeVisible();
    await page.locator('#displayed-text').screenshot({path:'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();

    await page.screenshot({path: 'screenshot.png'});
    await expect (page.locator("#displayed-text")).toBeHidden();

    });


    // Visual testing screenshot to screenshot comparison

test.only("@Web Visual Test", async({page})=>
    {
        await page.goto("https://www.flightaware.com/");
        expect(await page.screenshot()).toMatchSnapshot('landing.png');


    })

