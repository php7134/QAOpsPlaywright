@echo off
set PLAYWRIGHT_SERVICE_URL=wss://eastus.api.playwright.microsoft.com/playwrightworkspaces/3f980ddf-365f-4cfe-ae7c-02e167baa20d
npx playwright test --config=playwright.service.config.js --workers=4
pause
