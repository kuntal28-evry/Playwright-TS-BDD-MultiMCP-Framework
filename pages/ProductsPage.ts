import { Page } from '@playwright/test';
import { Utility } from '../utility/generalUtilities';

export class ProductsPage {
  private utility: Utility;

  constructor(private page: Page) {
    this.utility = new Utility(page);
  }

  async addProductToCart() {
    await this.utility.clickElement(this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]'));
  }

  async goToCart() {
    await this.utility.clickElement(this.page.locator('[data-test="shopping-cart-link"]'));
  }

  async openMenu() {
    // Using XPath that worked
    await this.page.locator('//button[@id="react-burger-menu-btn"]').click();
  }

  async logout() {
    await this.openMenu();
    await this.page.waitForTimeout(500);
    // Using XPath that worked
    await this.page.locator('//a[@id="logout_sidebar_link"]').click();
  }
}