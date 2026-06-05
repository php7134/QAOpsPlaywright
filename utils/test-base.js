const base = require("@playwright/test");


exports.customTest = base.test.extend(
    {
testDataForOrder:
{
    userName:"php7134@outlook.com",
    password:"Pawan@16",
    productName :"ZARA COAT 3"
    }
}
)