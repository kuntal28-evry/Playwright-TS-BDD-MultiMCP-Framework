Feature: Logout Functionality

  Scenario: User Logs out Successfully
    Given I am logged in
    When I click on the logout button
    Then I should be logged out and redirected to the login page