import { Page } from '@playwright/test';
import { Utility } from '../utility/generalUtilities';

export class CheckoutPage {
  private utility: Utility;

  constructor(private page: Page) {
    this.utility = new Utility(page);
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.utility.fillInput(this.page.locator('[data-test="firstName"]'), firstName);
    await this.utility.fillInput(this.page.locator('[data-test="lastName"]'), lastName);
    await this.utility.fillInput(this.page.locator('[data-test="postalCode"]'), postalCode);
    await this.utility.clickElement(this.page.locator('[data-test="continue"]'));
  }

  async finishCheckout() {
    await this.utility.clickElement(this.page.locator('[data-test="finish"]'));
  }

  async assertOrderConfirmation() {
    await this.utility.assertVisibility(this.page.locator('[data-test="complete-header"]'));
    await this.utility.assertText(this.page.locator('[data-test="complete-header"]'), 'Thank you for your order!');
  }
}