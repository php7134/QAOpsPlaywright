import { chromium } from '@playwright/test';
import { PageObjectManager } from '../../pageObject/PageObjectManager.js';
import { Before, After, BeforeStep, AfterStep, Status} from '@cucumber/cucumber';

Before(async function () {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  this.page = await context.newPage();
  this.poManager = new PageObjectManager(this.page);
});

After(async function () {
  console.log("I'm the last to execute.");
});

BeforeStep(async function () {
  console.log("I'm executing before every step.");
});

AfterStep(async function ({result}) {
if (result.Status === "failed") {
    await this.page.screenshot({ path: `screenshot-${Date.now()}.png` });
    }
});
