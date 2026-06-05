//const { loginPage} = require("../pageObject/loginPage");

import {loginPage} from "../pageObject_TS/loginPage.js";
import {dashBoardPage} from "../pageObject_TS/dashBoardPage.js";
import type { Page } from "@playwright/test";


//const { dashBoardPage } = require("../pageObject/dashBoardPage");

export class PageObjectManager
{
    loginPage1: loginPage;
    dashBoardPage1: dashBoardPage;
     page: Page;

    constructor(page: Page)
    {
            this.page=page;
            this.loginPage1 = new loginPage(page);
            this.dashBoardPage1 = new dashBoardPage(page);

    }
    getLoginPage()
    {
        return this.loginPage1;
    }
    getDashBoardPage()
    {
        return this.dashBoardPage1;
    }


}
//export default {PageObjectManager};