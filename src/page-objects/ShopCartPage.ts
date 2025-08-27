import { BasePage } from './BasePage';
import { Page, Locator } from '@playwright/test';

export class CartPage extends BasePage {
  readonly checkoutBtn: Locator;
  readonly cartItem: Locator;
  
  constructor(page: Page) {
    super(page);
    this.checkoutBtn = page.locator('#checkout');
    this.cartItem = page.locator('.cart_item');
  }
}
