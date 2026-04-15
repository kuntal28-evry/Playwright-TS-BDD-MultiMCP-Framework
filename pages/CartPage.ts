import { Page } from '@playwright/test';
import { Utility } from '../utility/generalUtilities';

export class CartPage {
  private utility: Utility;

  constructor(private page: Page) {
    this.utility = new Utility(page);
  }

  async proceedToCheckout() {
    await this.utility.clickElement(this.page.locator('[data-test="checkout"]'));
  }
}