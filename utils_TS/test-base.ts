import { test as baseTest } from '@playwright/test';

export interface TestDataForOrder {
    userName: string;
    password: string;
    productName: string;
}

export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>({
    testDataForOrder: async ({}, use) => {
        await use({
            userName: "php7134@outlook.com",
            password: "Pawan@16",
            productName: "ZARA COAT 3",
        });
    },
});