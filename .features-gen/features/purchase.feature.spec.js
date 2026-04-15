// Generated from: features\purchase.feature
import { test } from "../../fixtures/index.ts";

test.describe('End to End Purchase', () => {

  test('User completes full purchase flow', async ({ Given, When, Then, And, cartPage, checkoutPage, loginPage, productsPage }) => { 
    await Given('I am logged in', null, { loginPage }); 
    await When('I add a product to the cart', null, { productsPage }); 
    await And('I go to the cart', null, { productsPage }); 
    await And('I proceed to checkout', null, { cartPage }); 
    await And('I enter my information', null, { checkoutPage }); 
    await And('I finish checkout', null, { checkoutPage }); 
    await Then('I should see the order confirmation', null, { checkoutPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\purchase.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged in","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I add a product to the cart","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I go to the cart","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And I enter my information","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I finish checkout","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then I should see the order confirmation","stepMatchArguments":[]}]},
]; // bdd-data-end