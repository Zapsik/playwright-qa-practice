# Playwright QA Practice

A learning project by Inna Zapselska, Software QA Engineer, while upskilling in test automation with **Playwright + TypeScript**.

The tests run against [SauceDemo](https://www.saucedemo.com/), a public practice e-commerce site made for testing exercises. This is a practice project, not production code.

## What is covered

- Login: successful login, invalid credentials, locked-out user
- Inventory: products are displayed after login
- Cart: adding an item updates the cart badge

## Run locally

```bash
npm install
npx playwright install
npm test
```

## Notes

- Tests use the public demo account published by SauceDemo for practice purposes.
- Structure will grow as I learn: page objects, fixtures, API tests, and CI.
