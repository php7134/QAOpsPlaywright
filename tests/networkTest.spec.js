import {test, expect, request} from '@playwright/test';
import {apiUtils} from '../utils/apiUtils.js';
const loginPayLoad = {userEmail:"php7134@outlook.com",userPassword:"Pawan@16"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
const fakePayLoadOrders= {data:[],message:"No Orders"};


let response;

test.beforeAll( async()=>
{
    //Login API
    const apiContext = await request.newContext();
    const apiUTils = new apiUtils (apiContext,loginPayLoad);
    response = await apiUTils.createOrder(orderPayLoad);
})

test('Place an Order By Skipping Login',  async ({page})=>
{
 
    page.addInitScript(value =>{
        window.localStorage.setItem('token',value);    
    }, response.token)

    await page.goto("https://rahulshettyacademy.com/client");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route =>
        {
           const response= await page.request.fetch(route.request());
           let body =JSON.stringify(fakePayLoadOrders);
           route.fulfill(
            {
                response,
                body,
            });
            //intercepting response - API response -> {playright fakeresponse} -> browser -> render data on front end

    });
        //await page.pause();

           await page.locator("button[routerlink*='myorders']").click();
           await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");

           console.log(await page.locator(".mt-4").textContent());

});


          
    



