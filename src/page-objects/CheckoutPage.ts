import { BasePage } from './BasePage';
import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  readonly successHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName  = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueBtn = page.locator('[data-test="continue"]');
    this.finishBtn   = page.locator('[data-test="finish"]');
    this.successHeader = page.locator('.complete-header');
  }

  async fillUserInfo(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueBtn.click();
  }

  async assertSuccess() {
    await expect(this.successHeader).toHaveText(/thank you for your order/i);
  }
}
