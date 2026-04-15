# Playwright BDD Test Automation Framework

## 📚 Framework Overview

This is a complete Playwright-based BDD (Behavior-Driven Development) test automation framework for UI testing using Gherkin feature files and the Page Object Model pattern.

### 🏗️ Architecture Components

- **Playwright** - Cross-browser automation testing
- **Playwright-BDD** - BDD syntax with Gherkin support
- **Page Object Model (POM)** - Maintainable UI element interactions
- **TypeScript** - Type-safe test development
- **Fixtures** - Shared test dependencies and page instances

---

## 📁 Project Structure

```
project/
├── features/
│   └── homePage.feature          # Gherkin feature files for scenarios
├── pages/
│   ├── BasePage.ts               # Base class with common utilities
│   ├── HomePage.ts               # Homepage interactions
│   ├── LoginPage.ts              # Login page interactions
│   ├── ProductPage.ts            # Product details page interactions
│   └── CartPage.ts               # Shopping cart interactions
├── steps/
│   └── homePage.steps.ts         # BDD step definitions
├── fixtures/
│   └── index.ts                  # Shared test fixtures and page instances
├── tests/
│   └── example.spec.ts           # Test specifications
├── utility/
│   └── generalUtilities.ts       # Utility functions (CSV, Excel parsing)
├── plan.md                       # Test automation plan
├── playwright.config.ts          # Playwright configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- VS Code (optional but recommended)

### Installation

1. **Clone/Navigate to the project**
   ```bash
   cd bdd_web_and_mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

### Configuration

1. **Create .env file** (if needed)
   ```bash
   REACT_APP_URL=http://localhost:3000
   ```

2. **Update playwright.config.ts** with your base URL and browser settings

---

## 🧪 Running Tests

### Run all tests
```bash
npm run test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests with UI
```bash
npm run test:ui
```

### View test report
```bash
npm run report
```

### Run specific test file
```bash
npx playwright test tests/example.spec.ts
```

### Run tests by tag
```bash
npx playwright test --grep @web-only
```

---

## 📖 Framework Usage

### Page Object Model

Each page class extends `BasePage` and contains:

#### **BasePage.ts** - Common utilities
```typescript
- navigateTo()      - Navigate to URL
- waitForElement()  - Wait for element visibility
- click()          - Click element
- fill()           - Fill input field
- getText()        - Get element text
- isVisible()      - Check visibility
- assertVisible()  - Assert element is visible
```

#### **HomePage.ts** - Homepage interactions
```typescript
- navigate()                       - Navigate to home
- verifyOnHomePage()              - Verify on homepage
- clickLoginButton()              - Click login button
- clickOnFirstProductCard()       - Click first product
- enterValueInSearchInput()       - Enter search term
- clickSearchButton()             - Click search
- verifySearchedProductisDisplayed() - Verify search results
- clickMenuButton()               - Click menu (mobile)
- clickFilterButton()             - Click filter
- clickMiniCartButton()           - Click mini cart
```

#### **LoginPage.ts** - Login interactions
```typescript
- verifyOnLoginPage()      - Verify on login page
- login()                 - Login with credentials
- enterEmail()            - Enter email
- enterPassword()         - Enter password
- clickLoginButton()      - Click login submit
- clickForgotPasswordLink() - Click forgot password
- clickSignupLink()       - Click sign up
```

#### **ProductPage.ts** - Product interactions
```typescript
- verifyOnProductPage()    - Verify on product page
- getProductName()        - Get product name
- getProductPrice()       - Get product price
- getProductDescription() - Get product description
- clickAddToCartButton()  - Click add to cart
- clickMinicartButton()   - Click mini cart
- setQuantity()           - Set product quantity
- clickBackButton()       - Click back button
```

#### **CartPage.ts** - Cart interactions
```typescript
- verifyOnCartPage()           - Verify on cart page
- verifyProductAdded()         - Verify product in cart
- getCartItemCount()           - Get number of items
- getCartTotal()               - Get cart total
- clickCheckoutButton()        - Click checkout
- clickContinueShopping()      - Click continue shopping
- removeProduct()              - Remove product from cart
- verifyCartIsEmpty()          - Verify cart is empty
```

---

## 📝 BDD Step Definitions

All steps are defined in `steps/homePage.steps.ts` using the `Given-When-Then` pattern:

### GIVEN Steps
```gherkin
Given the webapplication is launched
→ Navigates to the application
```

### WHEN Steps
```gherkin
When the login button is clicked
When a product card is clicked
When the user searches for product "<productName>"
When add to cart button is clicked
When the minicart button is clicked
When the menu button is clicked
When the user clicks on the filter button
```

### THEN Steps
```gherkin
Then homepage should be loaded successfully
Then the login page should be displayed
Then the product page must be loaded
Then the product "<productName>" must be displayed
Then the product must be displayed in the cart page
```

---

## 🔧 Test Fixtures

The `fixtures/index.ts` provides shared test dependencies:

```typescript
type MyFixtures = {
  scenarioState: ScenarioState;   // Shared state across steps
  homePage: HomePage;             // Homepage instance
  loginPage: LoginPage;           // Login page instance
  productPage: ProductPage;       // Product page instance
  cartPage: CartPage;             // Cart page instance
};
```

### Using Fixtures in Tests

```typescript
test('example test', async ({ homePage, loginPage, scenarioState }) => {
  await homePage.navigate();
  const productName = await homePage.getProductName();
  scenarioState.productName = productName; // Store for later use
});
```

---

## 📋 Feature File Examples

### Single Scenario
```gherkin
Scenario: Verify homepage loads successfully
  Given the webapplication is launched
  Then homepage should be loaded successfully
```

### Scenario with Actions
```gherkin
Scenario: Validate login page loads successfully
  Given the webapplication is launched
  When the login button is clicked
  Then the login page should be displayed
```

### Scenario with Examples
```gherkin
Scenario Outline: Search for products
  Given the webapplication is launched
  When the user searches for product "<productName>"
  Then the product "<productName>" must be displayed

  Examples:
    | productName |
    | Adjustable Wrench |
    | Circular Saw |
```

---

## 🎯 Locator Strategy

All page classes use flexible locator strategies to handle different scenarios:

```typescript
// Data test IDs (recommended)
page.locator('[data-testid="login-button"]')

// Button text
page.locator('button:has-text("Login")')

// CSS selectors
page.locator('[class*="product"]')

// Fallback options
page.locator('..., button:has-text("Login"), a:has-text("Login")')
```

---

## 🛠️ Extending the Framework

### Adding a New Page Class

1. **Create new page file** `pages/NewPage.ts`
   ```typescript
   import { Page, Locator } from '@playwright/test';
   import { BasePage } from './BasePage';

   export class NewPage extends BasePage {
     private readonly element: Locator;

     constructor(page: Page) {
       super(page);
       this.element = page.locator('[data-testid="element"]');
     }

     async clickElement(): Promise<void> {
       await this.click(this.element);
     }
   }
   ```

2. **Add to fixtures** in `fixtures/index.ts`
   ```typescript
   newPage: async ({ page }, use) => {
     await use(new NewPage(page));
   },
   ```

3. **Use in tests**
   ```typescript
   test('example', async ({ newPage }) => {
     await newPage.clickElement();
   });
   ```

### Adding New Step Definitions

Add to `steps/homePage.steps.ts`:

```typescript
When('specific action is performed', async ({ homePage }) => {
  await homePage.someMethod();
});
```

---

## 🔍 Best Practices

1. **Use Data Test IDs** - Add `data-testid` attributes to elements for reliable identification
2. **Explicit Waits** - Use `waitForElement()` instead of fixed `sleep()`
3. **Descriptive Names** - Use clear method and step names
4. **DRY Principle** - Keep common methods in `BasePage`
5. **Scenario State** - Use `scenarioState` to share data between steps
6. **Error Handling** - Throw meaningful errors when assertions fail
7. **Logging** - Add console logs for debugging test execution

---

## 📊 Test Reports

After running tests, reports are generated:

- **Interactive Report** - `npx playwright show-report`
- **HTML Report** - Located in `playwright-report/`
- **JSON Report** - Defined in `playwright.config.ts`

---

## 🐛 Debugging Tests

### Debug Mode
```bash
npx playwright test --debug
```

### Headed Mode
```bash
npm run test:headed
```

### Inspector
```bash
npx playwright test --debug
# Then use Playwright Inspector to step through tests
```

---

## 📚 Useful Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright BDD](https://vitalets.github.io/playwright-bdd/)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

---

## 📝 License

This project is part of the BDD Web and Mobile testing framework.

---

## ✉️ Support

For questions or issues, refer to the framework documentation or test plan (`plan.md`).

---

**Generated by:** Playwright BDD Framework Generator
**Last Updated:** April 2026
