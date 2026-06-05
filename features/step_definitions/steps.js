import { When, Then, Given, setDefaultTimeout, Before, After } from "@cucumber/cucumber";
import { PageObjectManager } from '../../pageObject/PageObjectManager.js';
import { expect } from '@playwright/test';
import { chromium } from '@playwright/test';

setDefaultTimeout(10000);

Given('a login to ecommerce application with {string} and {string}', async function (username, password) {
  const products = this.page.locator(".card-body");
  const loginPage1 = this.poManager.getLoginPage();
  await loginPage1.goTo();
  await loginPage1.validLogin(username, password);
});

When('add {string} to the cart', async function (string) {
  this.dashBoardPage1 = this.poManager.getDashBoardPage();
  await this.dashBoardPage1.searchProductAddToCart(string);
  await this.dashBoardPage1.navigateToCart();
});


Given('a login to ecommerce2 application with {string} and {string}', async function (username, password) {


  const userName = this.page.locator('#username');
  const signIn = this.page.locator('#signInBtn');
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());

  //css , xpath
  await userName.fill(username);
  await this.page.locator("[type='password']").fill(password);
  await signIn.click();

});

Then('verify error message is displayed', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});






/*
Then('verify {string} is displayed in the cart', async function (string) {
  // Write code here that turns the phrase above into concrete actions
  const dashBoardPage1 = this.poManager.getDashBoardPage();
  await dashBoardPage1.verifyproductisdisplayedincart(data.productName);
  await dashBoardPage1.navigateToCart();
});

When('enter valid details and place the order', async function () {
  // Write code here that turns the phrase above into concrete actions
  const dashBoardPage1 = this.poManager.getDashBoardPage();
  await dashBoardPage1.navigateToCart();
});
*/