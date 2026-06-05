// @ts-check
//import { test, expect, devices } from '@playwright/test';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

import { devices } from "@playwright/test";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = 
({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries: 1,
  worker: 3,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects:
   [
    {
      name: 'ChromeExecution',
      use:
       {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        trace: 'on',
        //viewport: { width: 1280, height: 720 }
      }
    },
    {
      name: 'FirefoxExecution',
      use: 
      {
        browserName: 'firefox',
        headless: false,
        screenshot: 'on',
        trace: 'on'
      }
    },
    {
      name: 'WebkitExecution',
      use:
       {
        browserName: 'webkit',
        headless: false,
        screenshot: 'off',
        trace: 'on',
        ...devices['iPhone 12'],
      }
    }

  ]

});
export default config