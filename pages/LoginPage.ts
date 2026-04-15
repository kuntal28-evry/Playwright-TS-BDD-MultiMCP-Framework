import { Page, Locator } from '@playwright/test';
import { Utility } from '../utility/generalUtilities';

export class LoginPage {
  private utility: Utility;

  constructor(private page: Page) {
    this.utility = new Utility(page);
  }

  async goto() {
    await this.utility.navigateTo('/');
    await this.page.waitForLoadState('networkidle');
  }

  async login(username: string, password: string) {
    await this.page.waitForSelector('[data-test="username"]', { state: 'visible', timeout: 10000 });
    await this.utility.fillInput(this.page.locator('[data-test="username"]'), username);
    await this.utility.fillInput(this.page.locator('[data-test="password"]'), password);
    await this.utility.clickElement(this.page.locator('[data-test="login-button"]'));
  }

  async assertProductsPage() {
    await this.page.waitForSelector('[data-test="title"]', { state: 'visible', timeout: 10000 });
    await this.utility.assertVisibility(this.page.locator('[data-test="title"]'));
    await this.utility.assertText(this.page.locator('[data-test="title"]'), 'Products');
  }

  // Add this method
  async assertVisibility(locator: Locator) {
    await this.utility.assertVisibility(locator);
  }
}