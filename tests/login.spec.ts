import { test, expect } from '@playwright/test';

// SauceDemo is a public practice site; these demo credentials are published on its login page.
const DEMO_USER = 'standard_user';
const DEMO_PASSWORD = 'secret_sauce';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('successful login opens the inventory page', async ({ page }) => {
    await page.fill('[data-test="username"]', DEMO_USER);
    await page.fill('[data-test="password"]', DEMO_PASSWORD);
    await page.click('[data-test="login-button"]');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.inventory_item').first()).toBeVisible();
  });

  test('invalid password shows an error', async ({ page }) => {
    await page.fill('[data-test="username"]', DEMO_USER);
    await page.fill('[data-test="password"]', 'wrong_password');
    await page.click('[data-test="login-button"]');

    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match',
    );
  });

  test('empty fields show validation errors', async ({ page }) => {
    await page.click('[data-test="login-button"]');

    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });

  test('locked out user cannot log in', async ({ page }) => {
    await page.fill('[data-test="username"]', 'locked_out_user');
    await page.fill('[data-test="password"]', DEMO_PASSWORD);
    await page.click('[data-test="login-button"]');

    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });
});
