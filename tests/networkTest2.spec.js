

const { test, expect } = require('@playwright/test');

test('Security test request Intercept',
    async ({ page }) => {
        //Login and reach orders page
        // const context=await browser.newContext();

        //const email = "anshika@gmail.com";
        //const productName = 'ZARA COAT 3';
        //const products = page.locator(".card-body");

        await page.goto("https://rahulshettyacademy.com/client/");
        const userName = page.locator('#userEmail');
        const password = page.locator('#userPassword');

        await userName.fill("php7134@outlook.com");
        await password.fill("Pawan@16");

        await page.locator('#login').click();
        await page.waitForLoadState('networkidle');

        await page.locator(".card-body b").first().waitFor();
        await page.locator("button[routerlink*='myorders']").click();

        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
            route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a185e1917ee3e78baa4fbc8' }))
        await page.locator("button:has-text('View')").first().click();
        await page.pause();
        await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
        

    });
