//const { default: playwrightConfig } = require("../playwright.config");
const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');


test.only('Browser Context -Validating -Error Login', async ({browser})=>
{
    //chrome - plugins/cookies
    
    const context=await browser.newContext();
    const page=await context.newPage();
    
    const email="anshika@gmail.com";
    const productName= 'ZARA COAT 3';
    const products= page.locator(".card-body");

    await page.goto("https://rahulshettyacademy.com/client/");
    //const userName = page.locator('#userEmail');
    //const password = page.locator('#userPassword');

    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Iamking@000");

    await page.getByRole("button",{name:"Login"}).click();

    // wait for all the netework calls to complete
    await page.waitForLoadState('networkidle');

    await page.locator(".card-body b").first().waitFor();

    await page.locator(".card-body").filter({hasText:'ZARA COAT 3'})
    .getByRole("button",{name:"Add to Cart"}).click();

    await page.getByRole("listitem").getByRole('button', {name:"Cart"}).click();
    

    
           await page.locator("div li").first().waitFor();

           await expect(page.getByText("ZARA COAT 3")).toBeVisible();

           await page.getByRole("button",{name:"Checkout"}).click();

         
           await page.getByPlaceholder("Select Country").pressSequentially("ind");
           
           await page.getByRole("button",{name:"India"}).nth(1).click();


           //await page.pause();
           //expect(page.locator(".user__name  [type='text']").first()).toHaveText(email);
           await page.getByText("Place Order ").click();
           await expect (page.getByText("Thankyou for the order.")).toBeVisible();
});


