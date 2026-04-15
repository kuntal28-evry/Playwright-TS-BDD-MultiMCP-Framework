// Generated from: features\login.feature
import { test } from "../../fixtures/index.ts";

test.describe('User Login', () => {

  test('Successful login with valid credentials', async ({ Given, When, Then, loginPage }) => { 
    await Given('I am on the login page', null, { loginPage }); 
    await When('I enter username "standard_user" and password "secret_sauce"', null, { loginPage }); 
    await Then('I should be redirected to the products page', null, { loginPage }); 
  });

  test('Failed login with invalid credentials', async ({ Given, When, Then, loginPage, page }) => { 
    await Given('I am on the login page', null, { loginPage }); 
    await When('I enter username "invalid_user" and password "wrong_password"', null, { loginPage }); 
    await Then('I should see an error message "Epic sadface: Username and password do not match any user in this service"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I enter username \"standard_user\" and password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":17,"value":"\"standard_user\"","children":[{"start":18,"value":"standard_user","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":46,"value":"\"secret_sauce\"","children":[{"start":47,"value":"secret_sauce","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the products page","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I enter username \"invalid_user\" and password \"wrong_password\"","stepMatchArguments":[{"group":{"start":17,"value":"\"invalid_user\"","children":[{"start":18,"value":"invalid_user","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":45,"value":"\"wrong_password\"","children":[{"start":46,"value":"wrong_password","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should see an error message \"Epic sadface: Username and password do not match any user in this service\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Epic sadface: Username and password do not match any user in this service\"","children":[{"start":31,"value":"Epic sadface: Username and password do not match any user in this service","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end