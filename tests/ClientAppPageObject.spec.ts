import { test, expect } from '@playwright/test';
import {customTest} from '../utils_TS/test-base.js';
import {PageObjectManager as PageObjectManager_TS} from '../pageObject_TS/PageObjectManager.js';
import placeOrderTestData from '../utils_TS/placeOrderTestData.json' with { type: "json" };


//Json ->String -> Js object

const dataSet = JSON.parse(JSON.stringify(placeOrderTestData));


for(const data of dataSet)
{

customTest(`@Web Client App1 Login for - ${data.productName}`, async ({ page }) => {
   const poManager = new PageObjectManager_TS(page);
   
    

    const loginPage1 = poManager.getLoginPage();
    await loginPage1.goTo();
    await loginPage1.validLogin(data.userName, data.password);
    
    const dashBoardPage1 = poManager.getDashBoardPage();
    await dashBoardPage1.searchProductAddToCart(data.productName);
    await dashBoardPage1.navigateToCart();



    

           await page.locator("div li").first().waitFor();
           const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
           expect(bool).toBeTruthy();

            await page.locator("text=Checkout").click();

            await page.locator("[placeholder*='Country']").type("ind",{delay:100});
           const dropdown= page.locator(".ta-results");
           await dropdown.waitFor();
           const optionsCount = await dropdown.locator("button").count();
           for(let i=0; i<optionsCount;i++)
           {
            const text= await dropdown.locator("button").nth(i).textContent();
             if(text=== " India")
             {
                //click
                await dropdown.locator("button").nth(i).click();
                break;
             }

           }

           //await page.pause();
           await expect(page.locator(".user__name  [type='text']").first()).toHaveText(data.userName);
           await page.locator(".action__submit").click();
           await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
          let orderID:any;

          orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
           console.log(orderID);
           await page.locator("button[routerlink*='myorders']").click();
           await page.locator("tbody").waitFor();
           const rows=await page.locator("tbody tr");


           for(let i=0; i<await rows.count();i++ )
           {

            const rowOrderId = await  rows.nth(i).locator("th").textContent();
            if (orderID.includes (rowOrderId))
            {
              await  rows.nth(i).locator("button").first().click();
              break;
            }

           }

           const orderIdDeatils= await page.locator(".col-text").textContent();
           expect(orderID.includes (orderIdDeatils)).toBeTruthy();

});

}

customTest.only(`Client App1 Login`, async ({ page, testDataForOrder }) => {
   const poManager = new PageObjectManager_TS(page);
   
    

    const loginPage1 = poManager.getLoginPage();
    await loginPage1.goTo();
    await loginPage1.validLogin(testDataForOrder.userName, testDataForOrder.password);
    
    const dashBoardPage1 = poManager.getDashBoardPage();
    await dashBoardPage1.searchProductAddToCart(testDataForOrder.productName);
    await dashBoardPage1.navigateToCart();



    

           await page.locator("div li").first().waitFor();
           const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
           expect(bool).toBeTruthy();

            await page.locator("text=Checkout").click();

            await page.locator("[placeholder*='Country']").type("ind",{delay:100});
           const dropdown= page.locator(".ta-results");
           await dropdown.waitFor();
           const optionsCount = await dropdown.locator("button").count();
           for(let i=0; i<optionsCount;i++)
           {
            const text= await dropdown.locator("button").nth(i).textContent();
             if(text=== " India")
             {
                //click
                await dropdown.locator("button").nth(i).click();
                break;
             }

           }

           //await page.pause();
           await expect(page.locator(".user__name  [type='text']").first()).toHaveText(testDataForOrder.userName);
           await page.locator(".action__submit").click();
           await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
           let orderID:any;
           orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
           console.log(orderID);
           await page.locator("button[routerlink*='myorders']").click();
           await page.locator("tbody").waitFor();
           const rows=await page.locator("tbody tr");

           for(let i=0; i<await rows.count();i++ )
           {

            const rowOrderId = await  rows.nth(i).locator("th").textContent();
            if (orderID.includes (rowOrderId))
            {
              await  rows.nth(i).locator("button").first().click();
              break;
            }

           }

           const orderIdDeatils= await page.locator(".col-text").textContent();
           expect(orderID.includes (orderIdDeatils)).toBeTruthy();

});

//test files will trigger parallel
// individual tests in the file will run in a sequence.




