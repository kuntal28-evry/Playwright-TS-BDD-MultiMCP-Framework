import { Given, When, Then } from '../fixtures/index';



When('I add a product to the cart', async ({ productsPage }) => {
  await productsPage.addProductToCart();
});

When('I go to the cart', async ({ productsPage }) => {
  await productsPage.goToCart();
});

When('I proceed to checkout', async ({ cartPage }) => {
  await cartPage.proceedToCheckout();
});

When('I enter my information', async ({ checkoutPage }) => {
  await checkoutPage.fillInformation('John', 'Doe', '12345');
});

When('I finish checkout', async ({ checkoutPage }) => {
  await checkoutPage.finishCheckout();
});

Then('I should see the order confirmation', async ({ checkoutPage }) => {
  await checkoutPage.assertOrderConfirmation();
});