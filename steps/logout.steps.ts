import { Given, When, Then } from '../fixtures/index';
import { expect } from '@playwright/test';



When('I click on the logout button', async ({ productsPage }) => {
  await productsPage.logout();
});

Then('I should be logged out and redirected to the login page', async ({ page, loginPage }) => {
  await loginPage.assertVisibility(page.locator('[data-test="username"]'));
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});