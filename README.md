# Playwright Automation Project

End-to-end UI and API test automation using Playwright (JavaScript).

## What it covers
- UI tests on SauceDemo: login, wrong password, add to cart
- Page Object Model (pages/LoginPage.js, pages/InventoryPage.js)
- API tests on JSONPlaceholder: GET, POST, 404
- Cross-browser: Chromium, Firefox, WebKit
- CI: GitHub Actions runs all tests on every push

## How to run
npm install
npx playwright install
npx playwright test
npx playwright show-report