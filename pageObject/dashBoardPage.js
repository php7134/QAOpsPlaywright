// Author: php

export class dashBoardPage
{
    constructor(page)       

    {
        this.page= page;
        this.products= page.locator(".card-body");
        this.productText= page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");

    }

    async searchProductAddToCart(productName)

    {
        await this.productText.first().waitFor({ timeout: 90000 });
        const titles = await this.productText.allTextContents();
      console.log(titles);

       const count= await this.products.count();
       for(let i=0;i<count;i++)
        {
       //locator chaining
       if (await this.products.nth(i).locator("b").textContent() === productName)
            {
        //add to cart
        console.log('Adding product at index', i);
        await this.products.nth(i).locator("b").scrollIntoViewIfNeeded();
        await this.products.nth(i).locator('button:has-text("Add To Cart")').click();
        break;

            }
          }
   }

   async navigateToCart()
   {
               await this.cart.click();

   }

}