//const { default: playwrightConfig } = require("../playwright.config");
const {test, expect} = require('@playwright/test');
const { request } = require('node:http');
const { only } = require('node:test');

test('Browser Context Playwright test', async ({browser})=>
{
    //chrome - plugins/cookies
    const context=await browser.newContext();
    const page=await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  //   { timeout: 60000 });
  // await page.waitForLoadState('domcontentloaded');
   const title = await page.title();
   console.log('Page title:', title);
  // expect(title).toContain("Microsoft");

  //css , xpath
  await page.locator('#username').fill("rahulshetty");
  await page.locator("[type='password']").fill("learning");
  await page.locator('#signInBtn').click();

  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");
});

test.only('Browser Context -Validating -Error Login', async ({browser})=>
{
    //chrome - plugins/cookies
    
    const context=await browser.newContext();
    const page=await context.newPage();
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    page.on('request',request=> console.log(request.url));
    page.on ('response',response => console.log (response.url(),response.status()));
   page.route('**/*.{jpg,png,jpeg}',route =>route.abort());

    const cardTitles = page.locator(".card-body a");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   //const title = await page.title();
   console.log(await page.title());
  // expect(title).toContain("Microsoft");

  //css , xpath
  await userName.fill("rahulshetty");
  await page.locator("[type='password']").fill("Learning@830$3mK2");
  await signIn.click();

  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");

  //type - fill
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();

 // console.log(await cardTitles.first().textContent());
//  console.log(await cardTitles.nth(1).textContent());
//  console.log(await cardTitles.nth(2).textContent());

  const allTitles= await cardTitles.allTextContents();
  console.log(allTitles);

});


test('Page Playwright test', async ({page})=>
{
   await page.goto("https://www.google.com")
   //get title - assertion

    await page.waitForLoadState('networkidle');
    const title = await page.title();
    console.log('Page title:', title);
    expect(title).toContain("Google");

});

test('UI controls test', async ({page})=>
{
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   //get title - assertion

    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const documentLink= page.locator("a[href*='documents-request']");
    const dropdown = page.locator("select.form-control");
   

    await dropdown.selectOption("consult");
    
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();


    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();

    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();

    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    await expect(documentLink).toHaveAttribute("class","blinkingText");

   // await page.pause();

});


test('Child Window Handling', async ({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator('#username');

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentLink= page.locator("a[href*='documents-request']");

   const [newPage] =await Promise.all([

   context.waitForEvent('page'), // listen for any new pages to open
   documentLink.click(),
  ])

  const text = await newPage.locator(".red").textContent();
  const arrayText=text.split("@");
  const domain = arrayText[1].split(" ")[0] // trim to remove any leading or trailing whitespace
  console.log(domain);

  await page.locator('#username').fill(domain);
  await page.pause();
  console.log(await page.locator('#username').inputValue());
   
   
});

test('Child Window Handling with Promise.all', async ({browser})=>
{
  const context = await browser.newContext();
  const page = await context.newPage();
  
  const userName = page.locator('#username');
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink= page.locator("a[href*='documents-request']");

  const [newPage] =await Promise.all([
   context.waitForEvent('page'), // listen for any new pages to open  
    documentLink.click(),
  ])
  const text = await newPage.locator(".red").textContent();
  const arrayText=text.split("@");
  const domain = arrayText[1].split(" ")[0] // trim to remove any leading or trailing whitespace
  //console.log(arrayText);
  console.log(domain);
  await page.locator('#username').fill(domain);
  await page.pause();
  console.log(await page.locator('#username').textContent());
});