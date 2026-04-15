import { Given } from '../fixtures/index';

Given('I am logged in', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});