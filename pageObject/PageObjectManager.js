// Author: php

import {loginPage} from "./loginPage.js";
import {dashBoardPage} from "./dashBoardPage.js";

export class PageObjectManager
{
    constructor(page)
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