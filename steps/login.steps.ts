import { Given, When, Then } from '../fixtures/index';
import { expect } from '@playwright/test';

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.goto();
});

When('I enter username {string} and password {string}', async ({ loginPage }, username: string, password: string) => {
  await loginPage.login(username, password);
});

Then('I should be redirected to the products page', async ({ loginPage }) => {
  await loginPage.assertProductsPage();
});

Then('I should see an error message {string}', async ({ page }, errorMessage: string) => {
  await page.locator('[data-test="error"]').waitFor({ state: 'visible', timeout: 5000 });
  await expect(page.locator('[data-test="error"]')).toHaveText(errorMessage);
});