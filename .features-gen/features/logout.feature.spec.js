// Generated from: features\logout.feature
import { test } from "../../fixtures/index.ts";

test.describe('Logout Functionality', () => {

  test('User Logs out Successfully', async ({ Given, When, Then, loginPage, page, productsPage }) => { 
    await Given('I am logged in', null, { loginPage }); 
    await When('I click on the logout button', null, { productsPage }); 
    await Then('I should be logged out and redirected to the login page', null, { loginPage, page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\logout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged in","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I click on the logout button","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then I should be logged out and redirected to the login page","stepMatchArguments":[]}]},
]; // bdd-data-end