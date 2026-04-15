Feature: End to End Purchase

  Scenario: User completes full purchase flow
    Given I am logged in
    When I add a product to the cart
    And I go to the cart
    And I proceed to checkout
    And I enter my information
    And I finish checkout
    Then I should see the order confirmation