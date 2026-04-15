# E2E.FEATURE DRY RUN ANALYSIS

## Feature: SauceDemo User Workflows

### SCENARIO 1: Successful login with valid credentials
**Tag**: @smoke @login

**Background:**
- ✅ Given `the user navigates to "https://www.saucedemo.com"`
  Location: common.steps.ts:10

**Steps:**
1. ✅ When `the user enters username "standard_user"` 
   Location: common.steps.ts:25
   
2. ✅ And `the user enters password "secret_sauce"`
   Location: common.steps.ts:29
   
3. ✅ And `the user clicks the login button`
   Location: common.steps.ts:33
   
4. ✅ Then `the user should be on the products page`
   Location: navigation.steps.ts:10
   
5. ✅ And `the page title should display "Products"`
   Location: navigation.steps.ts:22

---

### SCENARIO 2: Login fails with invalid credentials
**Tag**: @regression @login

**Background:**
- ✅ Given `the user navigates to "https://www.saucedemo.com"`
  Location: common.steps.ts:10

**Steps:**
1. ✅ When `the user enters username "invalid_user"`
   Location: common.steps.ts:25
   
2. ✅ And `the user enters password "wrong_password"`
   Location: common.steps.ts:29
   
3. ✅ And `the user clicks the login button`
   Location: common.steps.ts:33
   
4. ✅ Then `an error message should be displayed`
   Location: common.steps.ts:43
   
5. ✅ And `the user should remain on the login page`
   Location: common.steps.ts:47

---

### SCENARIO 3: Add product to cart from products page
**Tag**: @smoke @cart

**Setup:**
- ✅ Given `the user is logged in as "standard_user" with password "secret_sauce"`
  Location: common.steps.ts:14

**Steps:**
1. ✅ When `the user clicks "Add to cart" for product "Sauce Labs Backpack"`
   Location: product.steps.ts:16
   
2. ✅ Then `the cart badge should display "1"`
   Location: product.steps.ts:32

---

### SCENARIO 4: Complete checkout with one product
**Tag**: @regression @checkout

**Setup:**
- ✅ Given `the user is logged in as "standard_user" with password "secret_sauce"`
  Location: common.steps.ts:14
  
- ❌ And `the user has added "Sauce Labs Backpack" to the cart`
  **STATUS: MISSING** - Need to add to product.steps.ts or common.steps.ts

**Steps:**
1. ✅ When `the user navigates to the cart page`
   Location: cart.steps.ts:14
   
2. ✅ And `the user clicks the "Checkout" button`
   Location: checkout.steps.ts:20 (generic button click)
   
3. ✅ And `the user enters checkout information:`
   Location: checkout.steps.ts:10 (with DataTable)
   ```
   | First Name | John   |
   | Last Name  | Doe    |
   | Zip Code   | 560001 |
   ```
   
4. ✅ And `the user clicks the "Continue" button`
   Location: checkout.steps.ts:20 (generic button click)
   
5. ✅ And `the user clicks the "Finish" button`
   Location: checkout.steps.ts:20 (generic button click)
   
6. ✅ Then `the order confirmation message should be displayed`
   Location: checkout.steps.ts:39

---

### SCENARIO 5: User logs out successfully
**Tag**: @regression @logout

**Setup:**
- ✅ Given `the user is logged in as "standard_user" with password "secret_sauce"`
  Location: common.steps.ts:14

**Steps:**
1. ✅ When `the user opens the menu`
   Location: common.steps.ts:57
   
2. ⚠️  And `the user clicks the "Logout" button`
   Location: checkout.steps.ts:20 (generic button click - checks if any button has "Logout" text)
   **Note**: Will work if button exists with text "Logout"
   
3. ✅ Then `the user should be redirected to the login page`
   Location: common.steps.ts:62

---

## SUMMARY

**Total Unique Steps: 18**

✅ **Defined: 17**
❌ **Missing: 1**

### Missing Step:
```typescript
Given('the user has added {string} to the cart', async ({ productPage }, productName: string) => {
  // Implementation needed
});
```

**Location where it should go**: `steps/product.steps.ts`

---

## STEP DEFINITION DISTRIBUTION

| File | Total Steps | Status |
|------|------------|--------|
| common.steps.ts | 8 | ✅ COMPLETE |
| product.steps.ts | 5 | ⚠️ Missing 1 (need to add "has added ... to cart") |
| cart.steps.ts | 7 | ✅ COMPLETE |
| checkout.steps.ts | 3 | ✅ COMPLETE |
| navigation.steps.ts | 4 | ✅ COMPLETE |

---

## ACTION REQUIRED

**Add missing step to `steps/product.steps.ts`:**

```typescript
Given('the user has added {string} to the cart', async ({ productPage }, productName: string) => {
  await productPage.addProductToCart(productName);
  await page.waitForLoadState('networkidle');
});
```

---

## EXECUTION READINESS

🔴 **Not Ready** - 1 step missing
⚠️ **After fix: READY** - All steps will be defined

